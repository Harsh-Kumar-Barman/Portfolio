// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
//   darkMode: 'class',
//   theme: {
//     extend: {
//       colors: {
//         dark: '#111111',
//         light: '#f5f5f5',
//         primary: '#7c3aed', // A nice purple
//         'primary-light': '#a855f7',
//         'primary-dark': '#6d28d9',
//       },
//       fontFamily: {
//         sans: ['Inter', 'sans-serif'],
//       },
//       borderRadius: {
//         '4xl': '2rem',
//         '5xl': '3rem',
//       },
//       keyframes: {
//         'gradient-pan': {
//           '0%': { backgroundPosition: '0% 50%' },
//           '50%': { backgroundPosition: '100% 50%' },
//           '100%': { backgroundPosition: '0% 50%' },
//         },
//         'blob-spin': {
//           '0%': { transform: 'translate(-100%, -100%) rotate(0deg)' },
//           '25%': { transform: 'translate(100%, -100%) rotate(90deg)' },
//           '50%': { transform: 'translate(100%, 100%) rotate(180deg)' },
//           '75%': { transform: 'translate(-100%, 100%) rotate(270deg)' },
//           '100%': { transform: 'translate(-100%, -100%) rotate(360deg)' },
//         }
//       },
//       animation: {
//         'gradient-pan': 'gradient-pan 15s ease infinite',
//         'blob-spin': 'blob-spin 20s linear infinite',
//       },
//     },
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './index.html'],
  darkMode: 'class',
};
