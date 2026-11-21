import { Link } from '@inertiajs/react';
import type { ComponentType, ReactNode } from 'react';
import { AdminIconTile } from '@/components/admin/admin-icon-tile';
import { Card, CardContent } from '@/components/ui/card';

interface AdminStatCardProps {
    label: string;
    value: ReactNode;
    hint?: ReactNode;
    icon: ComponentType<{ className?: string }>;
    href?: string;
    linkLabel?: string;
}

/** Dashboard metric using the theme's `.stat-card` treatment. */
export function AdminStatCard({
    label,
    value,
    hint,
    icon,
    href,
    linkLabel = 'Open',
}: AdminStatCardProps) {
    return (
        <Card className="stat-card h-full">
            <CardContent className="flex h-full flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-3">
                    <p className="text-[0.625rem] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                        {label}
                    </p>
                    <AdminIconTile icon={icon} size="sm" />
                </div>
                <div className="text-3xl font-bold tracking-tight tabular-nums">
                    {value}
                </div>
                {hint && (
                    <p className="text-xs leading-relaxed text-muted-foreground">
                        {hint}
                    </p>
                )}
                {href && (
                    <Link
                        href={href}
                        className="mt-auto inline-flex w-fit items-center gap-1 pt-1 text-xs font-semibold tracking-wide text-primary uppercase hover:underline"
                    >
                        {linkLabel}
                        <span aria-hidden="true">→</span>
                    </Link>
                )}
            </CardContent>
        </Card>
    );
}
