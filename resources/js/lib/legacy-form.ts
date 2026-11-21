import {
    useForm as useInertiaForm,
    type InertiaFormProps,
} from '@inertiajs/react';
import type { ChangeEvent } from 'react';

type ChangeableElement =
    | HTMLInputElement
    | HTMLTextAreaElement
    | HTMLSelectElement;

/**
 * Inertia v3 removed the v2 form proxy (`form.title`, `form.handleChange`).
 * This hook restores that ergonomic API on top of the v3 `useForm` so existing
 * admin forms keep working without a page-by-page rewrite.
 */
export type LegacyForm<TForm extends Record<string, unknown>> =
    InertiaFormProps<TForm> &
        TForm & {
            handleChange: (event: ChangeEvent<ChangeableElement>) => void;
        };

export function useForm<TForm extends Record<string, unknown>>(
    data: TForm | (() => TForm),
): LegacyForm<TForm> {
    const form = useInertiaForm(
        data as never,
    ) as unknown as InertiaFormProps<TForm>;
    const setData = form.setData as unknown as (
        key: string,
        value: unknown,
    ) => void;

    const handleChange = (event: ChangeEvent<ChangeableElement>) => {
        const target = event.target;
        const name = target.name;
        if (!name) return;

        const value =
            'type' in target && target.type === 'checkbox'
                ? (target as HTMLInputElement).checked
                : target.value;

        setData(name, value);
    };

    return new Proxy(form, {
        get(target, property, receiver) {
            if (property === 'handleChange') return handleChange;
            if (property in target)
                return Reflect.get(target, property, receiver);

            return (target.data as Record<string, unknown>)[property as string];
        },
        set(target, property, value) {
            if (property in target) {
                return Reflect.set(target, property, value);
            }

            setData(property as string, value);
            return true;
        },
    }) as unknown as LegacyForm<TForm>;
}
