import {
    SEVERE_THINNESS,
    MODERATE_THINNESS,
    MILD_THINNESS,
    NORMAL,
    OVERWEIGHT,
    OBESE_CLASS_I,
    OBESE_CLASS_II,
    OBESE_CLASS_III,
} from './constants.ts';

export type BMILabel =
    | typeof SEVERE_THINNESS
    | typeof MODERATE_THINNESS
    | typeof MILD_THINNESS
    | typeof NORMAL
    | typeof OVERWEIGHT
    | typeof OBESE_CLASS_I
    | typeof OBESE_CLASS_II
    | typeof OBESE_CLASS_III;

export type BMIClassification = {
    label: BMILabel;
    range: string;
};

export type BMIClassificationMax = BMIClassification & { max: number };

export type MeasurementSystem = "metric" | "imperial";

export type BMIIdealWeightMessage = {
    classification: string;
    minWeight: string;
    maxWeight: string;
    isValid: boolean;
    errorMessage?: string;
};

export type BmiResult = {
    bmi: number;
    message: BMIIdealWeightMessage;
} | undefined;
