import { create } from 'zustand';
import type { BmiResult, MeasurementSystem } from '../lib/types';
import { calcMetric } from '../lib/metric';
import { calcImperial } from '../lib/imperial';

type BmiState = {
    system: MeasurementSystem;
    heightCm: string;
    weightKg: string;
    heightFt: string;
    heightIn: string;
    weightSt: string;
    weightLbs: string;
    result: BmiResult;
};

type BmiActions = {
    /** Switches the measurement system and recalculates the result with existing values. */
    setSystem: (system: MeasurementSystem) => void;
    /** Updates height in cm and recalculates the metric BMI. */
    setHeightCm: (v: string) => void;
    /** Updates weight in kg and recalculates the metric BMI. */
    setWeightKg: (v: string) => void;
    /** Updates height in feet and recalculates the imperial BMI. */
    setHeightFt: (v: string) => void;
    /** Updates height in inches and recalculates the imperial BMI. */
    setHeightIn: (v: string) => void;
    /** Updates weight in stones and recalculates the imperial BMI. */
    setWeightSt: (v: string) => void;
    /** Updates weight in pounds and recalculates the imperial BMI. */
    setWeightLbs: (v: string) => void;
};

const initialState: BmiState = {
    system: 'metric',
    heightCm: '',
    weightKg: '',
    heightFt: '',
    heightIn: '',
    weightSt: '',
    weightLbs: '',
    result: undefined,
};

export const useBmiStore = create<BmiState & BmiActions>((set, get) => ({
    ...initialState,

    setSystem: (system) => {
        set({ system });
        const s = get();
        const result =
            system === 'metric'
                ? calcMetric(s.heightCm, s.weightKg)
                : calcImperial(s.heightFt, s.heightIn, s.weightSt, s.weightLbs);
        set({ result });
    },

    setHeightCm: (heightCm) => {
        set({ heightCm, result: calcMetric(heightCm, get().weightKg) });
    },

    setWeightKg: (weightKg) => {
        set({ weightKg, result: calcMetric(get().heightCm, weightKg) });
    },

    setHeightFt: (heightFt) => {
        const s = get();
        set({ heightFt, result: calcImperial(heightFt, s.heightIn, s.weightSt, s.weightLbs) });
    },

    setHeightIn: (heightIn) => {
        const s = get();
        set({ heightIn, result: calcImperial(s.heightFt, heightIn, s.weightSt, s.weightLbs) });
    },

    setWeightSt: (weightSt) => {
        const s = get();
        set({ weightSt, result: calcImperial(s.heightFt, s.heightIn, weightSt, s.weightLbs) });
    },

    setWeightLbs: (weightLbs) => {
        const s = get();
        set({ weightLbs, result: calcImperial(s.heightFt, s.heightIn, s.weightSt, weightLbs) });
    },
}));
