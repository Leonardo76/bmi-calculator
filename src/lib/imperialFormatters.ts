/**
 * Converts a weight in pounds to stones and remaining pounds.
 *
 * @param pounds - Total weight in pounds
 * @returns Object with `stones` and remaining `pounds`
 */
export function convertPoundsToStonesAndPounds(pounds: number): { stones: number; pounds: number } {
    const stones = Math.floor(pounds / 14);
    const remainingPounds = Math.round(pounds % 14);

    if (remainingPounds === 14) return { stones: stones + 1, pounds: 0 };

    return { stones, pounds: remainingPounds };
}

/**
 * Formats stones and pounds as a display string.
 * If pounds is 0, returns only stones (e.g. "12st").
 *
 * @param stones - Number of stones
 * @param pounds - Remaining pounds
 * @returns Formatted string (e.g. "12st 4lbs" or "12st")
 */
export function formatStonesAndPounds(stones: number, pounds: number): string {
    if (pounds === 0) return `${stones}st`;
    return `${stones}st ${pounds}lbs`;
}
