import { BMI_CLASSIFICATION_DISPLAY_LABELS, BMI_CLASSIFICATION_MESSAGES } from './constants.ts';
import type { BMIIdealWeightMessage, MeasurementSystem } from './types.ts';
import { getBMIClassification, normalizeHeight } from './utils.ts';
import { convertPoundsToStonesAndPounds, formatStonesAndPounds } from './imperialFormatters.ts';

/**
 * Generates the ideal weight message for a given BMI and measurement system.
 * Calculates the weight range corresponding to a BMI between 18.5 and 24.9.
 *
 * @param bmi - The calculated BMI value
 * @param system - Measurement system: "metric" or "imperial"
 * @param height - Height in meters
 * @returns Object with classification, min/max weights, and validity status
 */
export function getIdealWeightMessage(
    bmi: number,
    system: MeasurementSystem,
    height: number
): BMIIdealWeightMessage {
    const classification = getBMIClassification(bmi);
    const normalizedHeight = normalizeHeight(height);

    if (normalizedHeight === undefined) {
        return { classification: '', minWeight: '', maxWeight: '', isValid: false, errorMessage: 'Invalid height.' };
    }

    const minWeightKg = 18.5 * normalizedHeight * normalizedHeight;
    const maxWeightKg = 24.9 * normalizedHeight * normalizedHeight;
    const classificationText = BMI_CLASSIFICATION_DISPLAY_LABELS[classification.label] ?? classification.label;

    if (system === 'metric') {
        return {
            classification: classificationText,
            minWeight: `${minWeightKg.toFixed(1)}kgs`,
            maxWeight: `${maxWeightKg.toFixed(1)}kgs`,
            isValid: true,
        };
    }

    const minWeight = convertPoundsToStonesAndPounds(minWeightKg / 0.45359237);
    const maxWeight = convertPoundsToStonesAndPounds(maxWeightKg / 0.45359237);

    return {
        classification: classificationText,
        minWeight: formatStonesAndPounds(minWeight.stones, minWeight.pounds),
        maxWeight: formatStonesAndPounds(maxWeight.stones, maxWeight.pounds),
        isValid: true,
    };
}

/**
 * Returns the descriptive classification message for a given BMI value.
 * Used to display detailed text in the extended result component.
 *
 * @param bmi - The calculated BMI value
 * @returns Descriptive text for the classification (e.g. explanation for "Normal")
 */
export function getBMIClassificationMessage(bmi: number): string {
    const classification = getBMIClassification(bmi);
    return BMI_CLASSIFICATION_MESSAGES[classification.label] ?? 'Unknown BMI classification.';
}
