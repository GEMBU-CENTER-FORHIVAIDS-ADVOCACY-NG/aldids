import { cn } from '@/lib/utils';

interface SectionProps {
    id?: string;
    className?: string;
    children: React.ReactNode;
}

export function Section({ id, className, children }: SectionProps) {
    return (
        <section
            id={id}
            className={cn(
                'scroll-mt-20 bg-background py-20 sm:py-28',
                className,
            )}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </section>
    );
}

interface SectionHeadingProps {
    eyebrow?: string;
    title: React.ReactNode;
    subtitle?: string;
    align?: 'left' | 'center';
    className?: string;
}

export function SectionHeading({
    eyebrow,
    title,
    subtitle,
    align = 'left',
    className,
}: SectionHeadingProps) {
    const centered = align === 'center';

    // Eyebrows read like "03 / Selected work" — split the index numeral
    // out for the oversized ghost numeral behind the heading.
    const [indexPart, labelPart] = eyebrow
        ? eyebrow.split('/').map((part) => part.trim())
        : [];
    const ghostIndex =
        indexPart && /^\d+$/.test(indexPart) ? indexPart : undefined;
    const eyebrowLabel = ghostIndex ? (labelPart ?? eyebrow) : eyebrow;

    return (
        <div
            className={cn(
                'relative mb-12 sm:mb-16',
                centered && 'mx-auto max-w-3xl text-center',
                className,
            )}
        >
            {ghostIndex && !centered && (
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 right-0 hidden text-[clamp(5rem,12vw,9rem)] leading-none font-bold tracking-tighter text-transparent select-none sm:block"
                    style={{
                        WebkitTextStroke: '1px rgba(168, 135, 42, 0.22)',
                    }}
                >
                    {ghostIndex}
                </span>
            )}

            {eyebrow && (
                <div
                    className={cn(
                        'mb-5 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.24em] text-pf-accent uppercase',
                        centered && 'justify-center',
                    )}
                >
                    <span
                        className="h-px w-8 bg-primary/60"
                        aria-hidden="true"
                    />
                    {eyebrowLabel}
                </div>
            )}

            <div
                className={cn(
                    !centered &&
                        subtitle &&
                        'flex flex-wrap items-end justify-between gap-x-12 gap-y-5',
                )}
            >
                <h2 className="relative text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    {title}
                </h2>

                {subtitle && (
                    <p
                        className={cn(
                            'max-w-sm text-base leading-relaxed text-pf-muted sm:text-lg',
                            centered && 'mx-auto mt-5 max-w-2xl',
                            !centered && 'pb-1.5 sm:text-right lg:max-w-xs',
                        )}
                    >
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
}
