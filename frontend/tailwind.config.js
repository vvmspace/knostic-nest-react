/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Semantic Colors
                'primary': {
                    DEFAULT: '#002856', // Deep Blue
                    light: '#84C3E9', // Light Blue
                },
                'danger': '#E02328', // Red
                'accent': '#C8B07B', // Gold
                'dark-bg': '#0C0C0C', // Black
                'dark-surface': '#2A2A2A', // Dark Gray
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
    darkMode: 'class',
}
