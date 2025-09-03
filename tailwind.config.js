/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220 15% 95%)',
        accent: 'hsl(180 70% 50%)',
        primary: 'hsl(240 70% 60%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 15% 20%)',
        'text-secondary': 'hsl(220 15% 50%)',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(220, 15%, 15%, 0.1)',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      transitionTimingFunction: {
        'ease-out': 'ease-out',
      },
      transitionDuration: {
        base: '200ms',
        fast: '100ms',
        slow: '300ms',
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '640px',
        },
      },
    },
  },
  plugins: [],
}

