import * as React from 'react';
import { SidebarInset } from '@/components/ui/sidebar';
import { appContainerClass } from '@/lib/layout';
import { cn } from '@/lib/utils';
import type { AppVariant } from '@/types';

type Props = React.ComponentProps<'main'> & {
    variant?: AppVariant;
};

export function AppContent({ variant = 'sidebar', children, ...props }: Props) {
    if (variant === 'sidebar') {
        return <SidebarInset {...props}>{children}</SidebarInset>;
    }

    return (
        <main
            className={cn(
                appContainerClass,
                'flex h-full flex-1 flex-col gap-4',
            )}
            {...props}
        >
            {children}
        </main>
    );
}
