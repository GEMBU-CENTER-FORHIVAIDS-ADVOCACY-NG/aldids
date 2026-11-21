import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

interface TechMarqueeProps {
    items: string[];
    className?: string;
}

export function TechMarquee({ items, className }: TechMarqueeProps) {
    const uniqueItems = Array.from(new Set(items.filter(Boolean)));

    if (uniqueItems.length === 0) return null;

    return (
        <div className={cn('overflow-hidden', className)}>
            <div className="animate-marquee flex w-max py-4 whitespace-nowrap">
                {/* Three identical tracks create a seamless loop */}
                {[0, 1, 2].map((track) => (
                    <div
                        key={track}
                        className="flex shrink-0 items-center"
                        aria-hidden={track > 0}
                    >
                        {uniqueItems.map((item) => (
                            <span
                                key={`${track}-${item}`}
                                className="inline-flex items-center gap-4 px-5 font-mono text-xs font-medium tracking-[0.18em] text-foreground/45 uppercase"
                            >
                                {item}
                                <span
                                    className="text-[8px] text-primary/60"
                                    aria-hidden="true"
                                >
                                    ◆
                                </span>
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

interface NumberCounterProps {
    end: number;
    suffix?: string;
    duration?: number;
}

export function NumberCounter({
    end,
    suffix = '',
    duration = 2000,
}: NumberCounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5 },
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [isVisible]);

    useEffect(() => {
        if (!isVisible) return;

        let startTime: number | null = null;
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isVisible, end, duration]);

    return (
        <span ref={ref}>
            {count}
            {suffix}
        </span>
    );
}
