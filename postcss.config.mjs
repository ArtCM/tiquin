// Tailwind via PostCSS: funciona tanto no Turbopack (dev) quanto no Webpack (build de produção).
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
