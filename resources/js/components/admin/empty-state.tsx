import { Link } from '@inertiajs/react';
import { Inbox, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
    title: string;
    description: string;
    actionLabel?: string;
    actionHref?: string;
    className?: string;
}

export function EmptyState({
    title,
    description,
    actionLabel,
    actionHref,
    className,
}: EmptyStateProps) {
    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center border border-dashed border-primary/30 bg-muted/20 px-8 py-16 text-center',
                className,
            )}
        >
            <div className="mb-4 flex size-14 items-center justify-center border border-primary/20 bg-primary/10">
                <Inbox className="size-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {description}
            </p>
            {actionLabel && actionHref && (
                <Button asChild className="mt-6">
                    <Link href={actionHref}>
                        <Plus className="size-4" />
                        {actionLabel}
                    </Link>
                </Button>
            )}
        </div>
    );
}
