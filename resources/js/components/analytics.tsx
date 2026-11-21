import { useEffect } from 'react';

/**
 * Loads Plausible Analytics when a domain is configured via
 * VITE_PLAUSIBLE_DOMAIN. No network request is made without that setting.
 */
export function Analytics() {
    useEffect(() => {
        const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN;
        if (!domain) return;

        const src =
            import.meta.env.VITE_PLAUSIBLE_SCRIPT ||
            'https://plausible.io/js/script.js';

        if (document.querySelector(`script[data-domain="${domain}"]`)) return;

        const script = document.createElement('script');
        script.defer = true;
        script.src = src;
        script.dataset.domain = domain;
        document.head.appendChild(script);
    }, []);

    return null;
}
