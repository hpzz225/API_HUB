import { useEffect } from 'react';

export function useBeforeUnload(shouldWarn: boolean) {
    useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            if (shouldWarn) {
                // Standard way to show a confirmation dialog before leaving the page
                e.preventDefault();
                e.returnValue = '';
                return '';
            }
        };

        if (shouldWarn) {
            window.addEventListener('beforeunload', handleBeforeUnload);
        }

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [shouldWarn]);
}
