// tailwind.config.mjs
import colors from 'tailwindcss/colors';

export default {
    content: [
        './src/**/*.{astro,html,js,jsx,ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: colors.blue[800],
                secondary: colors.gray[600],
            },
        },
    },
    plugins: [],
}
