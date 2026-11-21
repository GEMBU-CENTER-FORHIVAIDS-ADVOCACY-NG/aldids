import { Eye, EyeOff, Star, Clock3, Mail, ShieldAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

function AdminBadge({
    children,
    icon,
    tone = 'muted',
    className,
}: {
    children: ReactNode;
    icon?: ReactNode;
    tone?: 'accent' | 'muted' | 'danger';
    className?: string;
}) {
    return (
        <Badge
            variant={tone === 'accent' ? 'default' : 'secondary'}
            className={cn(
                'gap-1 font-semibold tracking-wider uppercase',
                tone === 'danger' && 'bg-destructive/15 text-destructive',
                className,
            )}
        >
            {icon}
            {children}
        </Badge>
    );
}

export function VisibilityBadge({ visible }: { visible: boolean }) {
    return visible ? (
        <AdminBadge tone="accent" icon={<Eye />}>
            Visible
        </AdminBadge>
    ) : (
        <AdminBadge icon={<EyeOff />}>Hidden</AdminBadge>
    );
}

export function StatusBadge({ status }: { status: string }) {
    const published = status.toLowerCase() === 'published';
    return (
        <AdminBadge
            tone={published ? 'accent' : 'muted'}
            icon={published ? <Eye /> : <EyeOff />}
        >
            {status}
        </AdminBadge>
    );
}

export function FeaturedBadge() {
    return <AdminBadge icon={<Star />}>Featured</AdminBadge>;
}

export function CurrentBadge() {
    return (
        <AdminBadge tone="accent" icon={<Clock3 />}>
            Current
        </AdminBadge>
    );
}

export function NewBadge() {
    return (
        <AdminBadge tone="accent" icon={<Mail />}>
            New
        </AdminBadge>
    );
}

export function SpamBadge() {
    return (
        <AdminBadge tone="danger" icon={<ShieldAlert />}>
            Spam
        </AdminBadge>
    );
}
