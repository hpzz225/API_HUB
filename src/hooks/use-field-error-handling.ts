import type { FieldPath, UseFormReturn } from 'react-hook-form';

export function createFieldErrorHandlers<T extends Record<string, unknown>>(
    form: UseFormReturn<T>,
    name: FieldPath<T>
) {
    return {
        onFocus: () => {
            form.clearErrors(name);
        },
        onBlur: () => {
            form.trigger(name);
        },
    };
}
