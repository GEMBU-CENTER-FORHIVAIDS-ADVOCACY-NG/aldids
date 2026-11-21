import { cn } from '@/lib/utils';

interface GridBackgroundProps {
    className?: string;
}

export function GridBackground({ className }: GridBackgroundProps) {
    return (
        <div
            className={cn(
                'pointer-events-none absolute inset-0 overflow-hidden',
                className,
            )}
        >
            {/* Grid pattern */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(168, 135, 42, 0.05) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(168, 135, 42, 0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px',
                }}
            />
            {/* Radial gradient overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'radial-gradient(ellipse at center, transparent 0%, var(--tw-bg) 75%)',
                }}
            />
        </div>
    );
}

interface GlowOrbProps {
    className?: string;
    color?: string;
    size?: string;
}

export function GlowOrb({ className, color, size = '400px' }: GlowOrbProps) {
    return (
        <div
            className={cn(
                'pointer-events-none absolute rounded-full blur-3xl',
                className,
            )}
            style={{
                width: size,
                height: size,
                background: color || 'rgba(168, 135, 42, 0.15)',
            }}
        />
    );
}
