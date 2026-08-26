/** @type {import('tailwind').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        met: {
          crimson: '#C8102E',
          darkCrimson: '#990000',
          bg: '#F8F9FA',
          surface: '#FFFFFF',
          card: '#FFFFFF',
          border: '#E5E7EB',
          text: '#111827',
          subtle: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Inter', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        card: '0 10px 30px -5px rgba(0, 0, 0, 0.04)',
        floating: '0 20px 40px -10px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};
