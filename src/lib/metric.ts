import type { BmiResult } from './types.ts';
import { calculateBMIMetric } from './utils.ts';
import { getIdealWeightMessage } from './bmiMessages.ts';

/**
 * Calculates BMI and result message from metric input values (strings from form inputs).
 *
 * @param heightCm - Height in centimeters (string from input)
 * @param weightKg - Weight in kilograms (string from input)
 * @returns Object with `bmi` and `message`, or `undefined` if values are invalid
 */
export function calcMetric(heightCm: string, weightKg: string): BmiResult {
    const h = parseFloat(heightCm);
    const w = parseFloat(weightKg);
    if (isNaN(h) || isNaN(w)) return undefined;

    const bmi = calculateBMIMetric(w, h);
    if (bmi === undefined) return undefined;

    return { bmi, message: getIdealWeightMessage(bmi, 'metric', h) };
}
