import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // LogoBook unified colors
                primary: {
                    DEFAULT: '#7D8597',   // Cool Graphite Blue
                    dark: '#6b7383',
                    darker: '#5a6270',
                },
                accent: {
                    DEFAULT: '#887D72',   // Steel Warm Grey
                    light: '#9a8f84',
                },
                // Text
                'text-primary': '#FFFFFF',
                'text-secondary': 'rgba(255, 255, 255, 0.88)',
                'text-muted': 'rgba(255, 255, 255, 0.65)',
                // Legacy compatibility
                background: '#7D8597',
                foreground: '#ffffff',
            },
            fontFamily: {
                sans: ['var(--font-satoshi)', 'Satoshi', 'sans-serif'],
                heading: ['var(--font-bebas-neue)', 'Bebas Neue', 'sans-serif'],
                mono: ['var(--font-mono)', 'JetBrains Mono', 'SF Mono', 'monospace'],
            },
            borderRadius: {
                none: '0px',
                DEFAULT: '0px',
            },
        },
    },
    plugins: [],
};
export default config;
