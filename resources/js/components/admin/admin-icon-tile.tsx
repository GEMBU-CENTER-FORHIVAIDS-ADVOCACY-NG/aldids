import type { ComponentType } from 'react';
import { cn } from '@/lib/utils';

interface AdminIconTileProps {
    icon: ComponentType<{ className?: string }>;
    className?: string;
    size?: 'sm' | 'md';
}

/**
 * Single brass-tinted icon tile used across admin cards and form sections.
 * Replaces the previous per-section blue/emerald/amber/purple palette that
 * clashed with the Brass & Slate theme.
 */
export function AdminIconTile({
    icon: Icon,
    className,
    size = 'md',
}: AdminIconTileProps) {
    return (
        <span
            className={cn(
                'flex shrink-0 items-center justify-center border border-primary/20 bg-primary/10 text-primary',
                size === 'sm' ? 'size-8' : 'size-10',
                className,
            )}
        >
            <Icon className={size === 'sm' ? 'size-4' : 'size-5'} />
        </span>
    );
}
