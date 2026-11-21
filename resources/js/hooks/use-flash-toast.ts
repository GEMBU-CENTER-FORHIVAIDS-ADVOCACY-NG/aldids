import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import type { FlashToast } from '@/types/ui';

export function useFlashToast(): void {
    useEffect(() => {
        return router.on('flash', (event) => {
            const flash = (event as CustomEvent).detail?.flash;

            if (!flash) {
                return;
            }

            // Handle Inertia::flash('toast', ...) format
            const toastData = flash.toast as FlashToast | undefined;
            if (toastData) {
                toast[toastData.type](toastData.message);
                return;
            }

            // Handle ->with('success', ...) and ->with('error', ...) format
            if (flash.success) {
                toast.success(flash.success as string);
                return;
            }

            if (flash.error) {
                toast.error(flash.error as string);
            }
        });
    }, []);
}
