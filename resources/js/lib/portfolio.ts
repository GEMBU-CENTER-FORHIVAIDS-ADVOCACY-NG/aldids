import type { SiteSetting } from '@/types/portfolio';

/** Format an ISO date (or date string) as e.g. "Jan 2022". */
export function formatMonthYear(value: string | null | undefined): string {
    if (!value) return 'Present';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
    });
}

/** Format a start/end pair as e.g. "Jan 2022 — Present". */
export function formatDateRange(
    start: string | null | undefined,
    end: string | null | undefined,
    isCurrent = false,
): string {
    return `${formatMonthYear(start)} — ${isCurrent ? 'Present' : formatMonthYear(end)}`;
}

/**
 * Best-effort display name extracted from the configurable hero headline.
 * Falls back to a neutral label when the headline has no personal name.
 */
export function deriveName(settings: SiteSetting): string {
    const headline = settings.hero_headline ?? '';
    const match = headline.match(/I['’]m\s+([A-Z][\p{L}'-]+)/u);
    return match?.[1] ?? 'Developer';
}

/** Number of whole years since the earliest experience started. */
export function yearsOfExperience(
    startDates: Array<string | null | undefined>,
): number {
    const years = startDates
        .filter((value): value is string => Boolean(value))
        .map((value) => new Date(value).getFullYear())
        .filter((year) => !Number.isNaN(year));

    if (years.length === 0) return 0;

    return Math.max(new Date().getFullYear() - Math.min(...years), 0);
}
