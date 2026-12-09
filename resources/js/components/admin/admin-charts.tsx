import { Link } from '@inertiajs/react';
import { useId } from 'react';
import { cn } from '@/lib/utils';

export interface ChartPoint {
    label: string;
    count: number;
}

export interface DonutSegment {
    label: string;
    value: number;
    color: string;
}

function buildSmoothPath(points: Array<{ x: number; y: number }>): string {
    if (points.length === 0) {
        return '';
    }

    let path = `M ${points[0].x} ${points[0].y}`;

    for (let index = 1; index < points.length; index++) {
        const previous = points[index - 1];
        const current = points[index];
        const midX = (previous.x + current.x) / 2;

        path += ` C ${midX} ${previous.y}, ${midX} ${current.y}, ${current.x} ${current.y}`;
    }

    return path;
}

/**
 * Area/line chart for a short time series (used for inbox activity).
 * Rendered as plain SVG so it is SSR-safe and needs no chart dependency.
 */
export function ActivityAreaChart({
    data,
    unit = 'message',
}: {
    data: ChartPoint[];
    unit?: string;
}) {
    const gradientId = `area-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

    const width = 640;
    const height = 220;
    const padding = { top: 16, right: 14, bottom: 28, left: 30 };
    const plotWidth = width - padding.left - padding.right;
    const plotHeight = height - padding.top - padding.bottom;

    const max = Math.max(1, ...data.map((point) => point.count));
    const step = Math.max(1, Math.ceil(max / 4));
    const ceiling = step * 4;

    const points = data.map((point, index) => ({
        ...point,
        x:
            padding.left +
            (data.length <= 1
                ? plotWidth / 2
                : (index * plotWidth) / (data.length - 1)),
        y:
            padding.top +
            plotHeight -
            (point.count / ceiling) * plotHeight,
    }));

    const line = buildSmoothPath(points);
    const baseline = padding.top + plotHeight;
    const area =
        points.length > 0
            ? `${line} L ${points[points.length - 1].x} ${baseline} L ${points[0].x} ${baseline} Z`
            : '';

    const ticks = Array.from({ length: 5 }, (_, index) => index * step);
    const labelEvery = Math.max(1, Math.ceil(data.length / 6));
    const total = data.reduce((sum, point) => sum + point.count, 0);
    const average = data.length > 0 ? total / data.length : 0;

    return (
        <div className="w-full">
            <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label={`${unit} activity: ${total} total over the last ${data.length} days`}
                className="h-auto w-full"
            >
                <defs>
                    <linearGradient
                        id={gradientId}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                    >
                        <stop
                            offset="0%"
                            stopColor="var(--primary)"
                            stopOpacity={0.3}
                        />
                        <stop
                            offset="100%"
                            stopColor="var(--primary)"
                            stopOpacity={0}
                        />
                    </linearGradient>
                </defs>

                {ticks.map((tick) => {
                    const y =
                        padding.top +
                        plotHeight -
                        (tick / ceiling) * plotHeight;

                    return (
                        <g key={tick}>
                            <line
                                x1={padding.left}
                                x2={width - padding.right}
                                y1={y}
                                y2={y}
                                stroke="var(--border)"
                                strokeDasharray="3 4"
                            />
                            <text
                                x={padding.left - 8}
                                y={y + 3}
                                textAnchor="end"
                                fill="var(--muted-foreground)"
                                fontFamily="ui-monospace, monospace"
                                fontSize={9}
                            >
                                {tick}
                            </text>
                        </g>
                    );
                })}

                {area && <path d={area} fill={`url(#${gradientId})`} />}

                {line && (
                    <path
                        d={line}
                        fill="none"
                        stroke="var(--primary)"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                )}

                {points.map((point, index) => (
                    <g key={`${point.label}-${index}`}>
                        <rect
                            x={point.x - 12}
                            y={padding.top}
                            width={24}
                            height={plotHeight}
                            fill="transparent"
                        />
                        <circle
                            cx={point.x}
                            cy={point.y}
                            r={2.5}
                            fill="var(--primary)"
                            stroke="var(--card)"
                            strokeWidth={1.5}
                        />
                        <title>{`${point.label}: ${point.count} ${unit}${point.count === 1 ? '' : 's'}`}</title>
                    </g>
                ))}

                {points.map((point, index) => {
                    if (
                        index % labelEvery !== 0 &&
                        index !== points.length - 1
                    ) {
                        return null;
                    }

                    return (
                        <text
                            key={`label-${point.label}-${index}`}
                            x={point.x}
                            y={height - 8}
                            textAnchor="middle"
                            fill="var(--muted-foreground)"
                            fontFamily="ui-monospace, monospace"
                            fontSize={9}
                            letterSpacing="0.04em"
                        >
                            {point.label}
                        </text>
                    );
                })}
            </svg>

            <p className="mt-1 text-xs text-muted-foreground">
                {total} {unit}
                {total === 1 ? '' : 's'} in the last {data.length} days ·{' '}
                {average.toFixed(1)}/day average
            </p>
        </div>
    );
}

/**
 * Donut chart with a value in the middle, rendered with SVG strokes.
 */
export function DonutChart({
    segments,
    centerLabel = 'total',
    size = 168,
}: {
    segments: DonutSegment[];
    centerLabel?: string;
    size?: number;
}) {
    const stroke = 16;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const total = segments.reduce((sum, segment) => sum + segment.value, 0);

    let offset = 0;

    return (
        <div
            className="relative mx-auto"
            style={{ width: size, maxWidth: '100%' }}
        >
            <svg
                viewBox={`0 0 ${size} ${size}`}
                className="size-full"
                role="img"
                aria-label={segments
                    .map((segment) => `${segment.label}: ${segment.value}`)
                    .join(', ')}
            >
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--muted)"
                    strokeWidth={stroke}
                    opacity={0.55}
                />
                {segments.map((segment) => {
                    const length =
                        total > 0
                            ? (segment.value / total) * circumference
                            : 0;
                    const dashOffset = -offset;
                    offset += length;

                    return (
                        <circle
                            key={segment.label}
                            cx={size / 2}
                            cy={size / 2}
                            r={radius}
                            fill="none"
                            stroke={segment.color}
                            strokeWidth={stroke}
                            strokeDasharray={`${length} ${circumference}`}
                            strokeDashoffset={dashOffset}
                            transform={`rotate(-90 ${size / 2} ${size / 2})`}
                        >
                            <title>{`${segment.label}: ${segment.value}`}</title>
                        </circle>
                    );
                })}
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold tracking-tight tabular-nums">
                    {total}
                </span>
                <span className="font-mono text-[9px] tracking-[0.16em] text-muted-foreground uppercase">
                    {centerLabel}
                </span>
            </div>
        </div>
    );
}

/**
 * Monthly bar chart built with flexbox so it stays crisp and responsive.
 */
export function MonthlyBars({
    data,
    unit = 'message',
}: {
    data: ChartPoint[];
    unit?: string;
}) {
    const total = data.reduce((sum, point) => sum + point.count, 0);
    const max = Math.max(1, ...data.map((point) => point.count));

    if (total === 0) {
        return (
            <div className="flex h-44 items-center justify-center border border-dashed border-border">
                <p className="text-xs text-muted-foreground">
                    No {unit}s in the last {data.length} months.
                </p>
            </div>
        );
    }

    return (
        <div className="flex h-44 items-end gap-2 sm:gap-4">
            {data.map((point, index) => {
                const isCurrent = index === data.length - 1;
                const height =
                    point.count === 0
                        ? 2
                        : Math.max(8, (point.count / max) * 100);

                return (
                    <div
                        key={`${point.label}-${index}`}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                        <span
                            className={cn(
                                'font-mono text-[10px] tabular-nums text-muted-foreground',
                                isCurrent && 'font-semibold text-primary',
                            )}
                        >
                            {point.count}
                        </span>
                        <div className="flex w-full flex-1 items-end">
                            <div
                                className={cn(
                                    'w-full bg-primary/25 transition-colors hover:bg-primary/60',
                                    isCurrent && 'bg-primary/70',
                                )}
                                style={{ height: `${height}%` }}
                                title={`${point.label}: ${point.count} ${unit}${point.count === 1 ? '' : 's'}`}
                            />
                        </div>
                        <span
                            className={cn(
                                'font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase',
                                isCurrent && 'font-semibold text-primary',
                            )}
                        >
                            {point.label}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}

export interface ContentBarRow {
    label: string;
    count: number;
    href: string;
}

/**
 * Horizontal bar list used for the content library breakdown.
 */
export function ContentBars({ rows }: { rows: ContentBarRow[] }) {
    const max = Math.max(1, ...rows.map((row) => row.count));

    return (
        <div className="space-y-3.5">
            {rows.map((row) => (
                <Link
                    key={row.href}
                    href={row.href}
                    className="group block"
                >
                    <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="font-medium text-foreground/80 transition-colors group-hover:text-primary">
                            {row.label}
                        </span>
                        <span className="font-mono tabular-nums text-muted-foreground">
                            {row.count}
                        </span>
                    </div>
                    <div className="mt-1.5 h-1.5 bg-muted">
                        <div
                            className="h-full bg-primary/60 transition-all group-hover:bg-primary"
                            style={{
                                width: `${(row.count / max) * 100}%`,
                            }}
                        />
                    </div>
                </Link>
            ))}
        </div>
    );
}
