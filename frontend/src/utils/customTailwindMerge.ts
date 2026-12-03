import { extendTailwindMerge } from "tailwind-merge";

export const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            text: [
                'display-lg',
                'headline-md',
                'headline-sm',
                'body-lg',
                'body-md',
                'body-sm',
                'code-inline',
                'code-block',
                'label-caps',
                'label-md',
                'headline-lg-mobile',
                'heading-sm',
                'heading-md',
                'heading-lg',
            ],

            // --spacing-*
            spacing: [
                'unit',
                'gutter',
                'gutter-lg',
                'margin',
                'margin-mobile',
                'margin-tablet',
                'margin-desktop',
                'space-xs',
                'space-sm',
                'space-md',
                'space-lg',
                'space-xl',
                'space-2xl',
                'sidebar-width',
                'max-width-editor',
            ],

            // --blur-overlay
            blur: ['overlay'],

            // --shadow-elev-1 / elev-2
            shadow: ['elev-1', 'elev-2'],

            // --font-weight-regular
            'font-weight': ['regular'],
        },
    },
})
