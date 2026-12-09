import type { SVGAttributes } from 'react';

/**
 * ALDIDS brand mark: a geometric "A" monogram.
 * Inherits its colour from the current text colour.
 */
export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M256 80 L456 432 L375 432 L330 352 L182 352 L137 432 L56 432 Z M256 176 L330 304 L182 304 Z"
            />
        </svg>
    );
}
