import { BMI_CLASSIFICATIONS, BMI_LABELS } from './constants.ts';
import type { BMIClassification } from './types.ts';

/**
 * Normalizes height to meters.
 * If the value is already ≤ 3, it is considered to be in meters.
 * Otherwise, it is divided by 10 repeatedly until it falls below 3.
 *
 * @param height - The height to normalize (cm or m)
 * @returns Height in meters, or `undefined` if the value is ≤ 0
 */
export function normalizeHeight(height: number): number | undefined {
    if (height <= 0) return undefined;

    if (height <= 3) return height;

    let divisor = 1;
    while (height / divisor > 3) divisor *= 10;

    return height / divisor;
}

/**
 * Converts height from imperial (feet + inches) to meters.
 *
 * @param feet - Number of feet
 * @param inches - Number of inches
 * @returns Height in meters, or `undefined` if values are negative or the total is 0
 */
export function convertHeightImperialToMetric(feet: number, inches: number): number | undefined {
    if (feet < 0 || inches < 0) return undefined;

    const totalInches = feet * 12 + inches;
    if (totalInches <= 0) return undefined;

    return totalInches * 0.0254;
}

/**
 * Converts weight from imperial (stones + pounds) to kilograms.
 *
 * @param stones - Number of stones
 * @param pounds - Number of pounds
 * @returns Weight in kilograms, or `undefined` if values are negative or the total is 0
 */
export function convertWeightImperialToMetric(stones: number, pounds: number): number | undefined {
    if (stones < 0 || pounds < 0) return undefined;

    const totalPounds = stones * 14 + pounds;
    if (totalPounds <= 0) return undefined;

    return totalPounds * 0.45359237;
}

/**
 * Calculates BMI from weight (kg) and height (cm or m).
 * Height is automatically normalized to meters.
 *
 * @param mass - Weight in kilograms
 * @param height - Height in centimeters or meters
 * @returns BMI value, or `undefined` if parameters are invalid
 */
export function calculateBMIMetric(mass: number, height: number): number | undefined {
    if (mass <= 0) return undefined;

    const normalizedHeight = normalizeHeight(height);
    if (normalizedHeight === undefined) return undefined;

    return mass / (normalizedHeight * normalizedHeight);
}

/**
 * Calculates BMI from imperial values.
 * Converts to metric internally before calculating.
 *
 * @param stones - Weight in stones
 * @param pounds - Weight in pounds
 * @param feet - Height in feet
 * @param inches - Height in inches
 * @returns BMI value, or `undefined` if parameters are invalid
 */
export function calculateBMIImperial(
    stones: number,
    pounds: number,
    feet: number,
    inches: number
): number | undefined {
    const metricHeight = convertHeightImperialToMetric(feet, inches);
    const metricWeight = convertWeightImperialToMetric(stones, pounds);

    if (metricHeight === undefined || metricWeight === undefined) return undefined;

    return calculateBMIMetric(metricWeight, metricHeight);
}

/**
 * Returns the BMI classification (label and range) for a given value.
 *
 * @param bmi - The calculated BMI value
 * @returns Object with `label` (e.g. "Normal") and `range` (e.g. "18.5 - 25")
 */
export function getBMIClassification(bmi: number): BMIClassification {
    const classification = BMI_CLASSIFICATIONS.find((item) => bmi < item.max);

    return {
        label: classification?.label ?? BMI_LABELS.Normal,
        range: classification?.range ?? '',
    };
}
