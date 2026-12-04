/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { ink: '#101d35', gold: '#d6ad59', cream: '#faf7f0' }, fontFamily: { sans: ['DM Sans', 'Noto Sans Tamil', 'sans-serif'], tamil: ['Noto Sans Tamil', 'sans-serif'] } } },
  plugins: [],
};
