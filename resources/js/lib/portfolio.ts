import type { SiteSetting } from '@/types/portfolio';

/** Format an ISO date (or date string) as e.g. "Jan 2022". */
export function formatMonthYear(value: string | null | undefined): string {
    if (!value) return 'Present';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    });
}

/** Locale- and timezone-independent date for SSR/client consistency. */
export function formatDate(value: string | null | undefined): string {
    if (!value) return '—';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'UTC',
    });
}

/** Locale- and timezone-independent date/time for SSR/client consistency. */
export function formatDateTime(value: string | null | undefined): string {
    if (!value) return '—';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'UTC',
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
    const pattern =
        /I(?:['’]|&rsquo;|&#39;|&#x27;)m\s+((?:[A-Z][\p{L}'-]+\s*){1,4})/u;

    for (const source of [settings.about_body, settings.hero_headline]) {
        const match = source?.match(pattern);
        if (match?.[1]) {
            return match[1].trim();
        }
    }

    const brand = settings.site_title?.split(/[—|-]/)[0]?.trim();

    return brand || 'Developer';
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
