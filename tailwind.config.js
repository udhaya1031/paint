/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7EF',
        charcoal: '#201D1A',
        cherry: { DEFAULT: '#E5484D', dark: '#C53034' },
        marigold: { DEFAULT: '#F2B705', dark: '#D99E00' },
        teal: { DEFAULT: '#177E89', dark: '#0F5E66' },
        plum: { DEFAULT: '#6A4C93', dark: '#523B73' },
        sage: '#9CC5A1',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        blob: '255px 15px 225px 15px/15px 225px 15px 255px',
      },
      boxShadow: {
        chunky: '6px 6px 0px 0px rgba(32,29,26,1)',
        'chunky-sm': '4px 4px 0px 0px rgba(32,29,26,1)',
      },
      animation: {
        drip:    'drip 3s ease-in-out infinite',
        float:   'float 6s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        drip: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
