import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AdminPageHeaderProps {
    title: string;
    description?: string;
    eyebrow?: string;
    backHref?: string;
    actions?: ReactNode;
    className?: string;
}

/**
 * Consistent page heading for every admin screen.
 *
 * Uses the theme's `.page-heading` treatment (brass rule, sharp editorial
 * type) so the control panel feels like part of the same product as the
 * public portfolio instead of a generic dashboard template.
 */
export function AdminPageHeader({
    title,
    description,
    eyebrow,
    backHref,
    actions,
    className,
}: AdminPageHeaderProps) {
    return (
        <div
            className={cn(
                'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
                className,
            )}
        >
            <div className="min-w-0">
                {backHref && (
                    <Button
                        variant="link"
                        size="sm"
                        asChild
                        className="mb-1 -ml-2 h-auto px-2 text-muted-foreground"
                    >
                        <Link href={backHref}>
                            <ArrowLeft className="size-3.5" />
                            Back
                        </Link>
                    </Button>
                )}
                {eyebrow && (
                    <p className="mb-1 text-[0.625rem] font-bold tracking-[0.18em] text-primary uppercase">
                        {eyebrow}
                    </p>
                )}
                <h1 className="page-heading">{title}</h1>
                {description && (
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {actions && (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {actions}
                </div>
            )}
        </div>
    );
}
