import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'text-primary': '#2A3439',
        'text-secondary': '#6B7280',
        'accent': '#0D9488',
        'accent-hover': '#0f766e',
        'accent-light': '#99F6E4',
        'accent-extra-light': '#F0FDFA',
        'border-light': '#E5E7EB',
        'border-medium': '#D1D5DB',
        'bg-secondary': '#FAFAFA',
        'bg-tertiary': '#F9FAFB',
      },
      spacing: {
        'xs': '8px',
        'sm': '16px',
        'md': '24px',
        'lg': '32px',
        'xl': '48px',
        '2xl': '64px',
      },
      fontFamily: {
        'body': ['Baskerville', 'Georgia', 'serif'],
        'heading': ['Raleway', 'Helvetica', 'sans-serif'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'sm': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'lg': '0 6px 12px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
};
export default config;
