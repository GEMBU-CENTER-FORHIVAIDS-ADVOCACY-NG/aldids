import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { renderToString } from 'react-dom/server';
import type { ComponentType } from 'react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { Analytics } from '@/components/analytics';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import PublicLayout from '@/layouts/public-layout';
import SettingsLayout from '@/layouts/settings/layout';

const appName = import.meta.env.VITE_APP_NAME || 'ALDIDS';

createServer((page) =>
    createInertiaApp({
        page,
        render: renderToString,
        resolve: (name: string) =>
            resolvePageComponent<ComponentType<Record<string, unknown>>>(
                `./pages/${name}.tsx`,
                import.meta.glob('./pages/**/*.tsx') as Record<
                    string,
                    () => Promise<ComponentType<Record<string, unknown>>>
                >,
            ),
        title: (title) =>
            !title
                ? appName
                : title.includes(appName)
                  ? title
                  : `${title} - ${appName}`,
        layout: (name) => {
            switch (true) {
                case name === 'welcome':
                    return null;
                case name.startsWith('auth/'):
                    return AuthLayout;
                case name.startsWith('portfolio/'):
                    return PublicLayout;
                case name.startsWith('settings/'):
                    return [AppLayout, SettingsLayout];
                default:
                    return AppLayout;
            }
        },
        setup: (options: any) => (
            <TooltipProvider delayDuration={0}>
                <options.App {...options.props} />
                <Toaster />
                <Analytics />
            </TooltipProvider>
        ),
    }),
);
