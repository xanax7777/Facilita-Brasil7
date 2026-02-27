import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brandBlue: '#0B5ED7',
        brandGreen: '#169B62',
        brandLight: '#F4F9FF',
        brandDark: '#0F2233',
        cta: '#FF9D00'
      },
      boxShadow: {
        card: '0 12px 30px rgba(11, 94, 215, 0.12)'
      }
    }
  },
  plugins: []
};

export default config;
