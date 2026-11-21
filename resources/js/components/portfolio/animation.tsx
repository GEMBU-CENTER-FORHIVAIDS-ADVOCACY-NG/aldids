import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface UseScrollAnimationOptions {
    threshold?: number;
    rootMargin?: string;
}

export function useScrollAnimation({
    threshold = 0.1,
    rootMargin = '0px',
}: UseScrollAnimationOptions = {}) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            { threshold, rootMargin },
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [threshold, rootMargin]);

    return { ref, isVisible };
}

interface FadeInProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right' | 'none';
    threshold?: number;
}

const directionMap = {
    up: '-translate-y-6',
    down: 'translate-y-6',
    left: '-translate-x-6',
    right: 'translate-x-6',
    none: '',
};

export function FadeIn({
    children,
    className,
    delay = 0,
    direction = 'up',
    threshold,
}: FadeInProps) {
    const { ref, isVisible } = useScrollAnimation({ threshold });

    return (
        <div
            ref={ref}
            className={cn(
                'transition-all duration-700 ease-out',
                isVisible
                    ? 'translate-x-0 translate-y-0 opacity-100'
                    : `opacity-0 ${directionMap[direction]}`,
                className,
            )}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}

export function StaggerChildren({
    children,
    baseDelay = 100,
    staggerDelay = 80,
}: {
    children: React.ReactNode[];
    baseDelay?: number;
    staggerDelay?: number;
}) {
    return (
        <>
            {children.map((child, index) => (
                <FadeIn key={index} delay={baseDelay + index * staggerDelay}>
                    {child}
                </FadeIn>
            ))}
        </>
    );
}
