import { Link } from '@inertiajs/react';
import { LoaderCircle, Save } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';

interface AdminFormActionsProps {
    processing: boolean;
    submitLabel?: string;
    cancelHref: string;
    cancelLabel?: string;
    extra?: ReactNode;
}

/** Shared submit/cancel footer so every admin form behaves identically. */
export function AdminFormActions({
    processing,
    submitLabel = 'Save changes',
    cancelHref,
    cancelLabel = 'Cancel',
    extra,
}: AdminFormActionsProps) {
    return (
        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
            <Button type="submit" disabled={processing}>
                {processing ? (
                    <LoaderCircle className="size-4 animate-spin" />
                ) : (
                    <Save className="size-4" />
                )}
                {processing ? 'Saving…' : submitLabel}
            </Button>
            <Button type="button" variant="outline" asChild>
                <Link href={cancelHref}>{cancelLabel}</Link>
            </Button>
            {extra}
        </div>
    );
}
