import type { BmiResult } from './types.ts';
import { calculateBMIImperial } from './utils.ts';
import { getIdealWeightMessage } from './bmiMessages.ts';

/**
 * Calculates BMI and result message from imperial input values (strings from form inputs).
 *
 * @param heightFt - Height in feet (string from input)
 * @param heightIn - Height in inches (string from input)
 * @param weightSt - Weight in stones (string from input)
 * @param weightLbs - Weight in pounds (string from input)
 * @returns Object with `bmi` and `message`, or `undefined` if values are invalid
 */
export function calcImperial(
    heightFt: string,
    heightIn: string,
    weightSt: string,
    weightLbs: string
): BmiResult {
    const ft = parseFloat(heightFt);
    const inch = parseFloat(heightIn);
    const st = parseFloat(weightSt);
    const lbs = parseFloat(weightLbs);
    if (isNaN(ft) || isNaN(inch) || isNaN(st) || isNaN(lbs)) return undefined;

    const bmi = calculateBMIImperial(st, lbs, ft, inch);
    if (bmi === undefined) return undefined;

    const heightMeters = (ft * 12 + inch) * 0.0254;
    return { bmi, message: getIdealWeightMessage(bmi, 'imperial', heightMeters) };
}
