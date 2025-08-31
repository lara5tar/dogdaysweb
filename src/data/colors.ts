/**
 * Centralized color configuration for the website using Tailwind color names
 * This allows for consistent theming and easier understanding with Tailwind classes
 */

export const colors = {
    // Brand colors
    base: 'blue-800',
    button: 'white',

    navbar: {
        background: 'blue-800',
        text: 'white',
        hover: 'blue-700',
    },


    primary: {
        main: 'blue-600',
        hover: 'blue-700',
        light: 'blue-400',
        dark: 'blue-800',
    },

    // UI colors
    ui: {
        background: {
            light: 'white',
            dark: 'gray-800',
        },
        text: {
            light: 'white',
            dark: 'gray-800',
            muted: 'gray-500',
        },
    },

    // State colors
    state: {
        success: 'emerald-500',
        error: 'red-500',
        warning: 'amber-500',
        info: 'blue-500',
    }
};