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

    return (
        <div
            className={cn(
                'mb-10 sm:mb-14',
                centered && 'mx-auto max-w-3xl text-center',
                className,
            )}
        >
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
                    {eyebrow}
                </div>
            )}

            <h2 className="text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {title}
            </h2>

            {subtitle && (
                <p
                    className={cn(
                        'mt-5 max-w-2xl text-base leading-relaxed text-pf-muted sm:text-lg',
                        centered && 'mx-auto',
                    )}
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}
