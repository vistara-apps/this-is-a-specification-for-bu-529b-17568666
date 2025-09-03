/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(240 70% 60%)',
        accent: 'hsl(180 70% 50%)',
        bg: 'hsl(220 15% 95%)',
        surface: 'hsl(0 0% 100%)',
        textPrimary: 'hsl(220 15% 20%)',
        textSecondary: 'hsl(220 15% 50%)',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(220, 15%, 15%, 0.1)',
      },
    },
  },
  plugins: [],
};

