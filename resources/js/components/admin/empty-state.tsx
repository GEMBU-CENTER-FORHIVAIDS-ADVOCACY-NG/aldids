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
                'flex flex-col items-center justify-center rounded-xl border-2 border-dashed bg-muted/30 px-8 py-20 text-center transition-colors hover:bg-muted/50',
                className,
            )}
        >
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
                <Inbox className="size-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {description}
            </p>
            {actionLabel && actionHref && (
                <Button asChild className="mt-6 shadow-sm">
                    <Link href={actionHref}>
                        <Plus className="mr-2 size-4" />
                        {actionLabel}
                    </Link>
                </Button>
            )}
        </div>
    );
}
