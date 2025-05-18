// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: '#AA4069',
//         'soft-cream': '#FFFBE4',
//         'deep-plum': '#74456F',
//         'dusty-pink': '#BC6D82',
//         'bright-magenta': '#D0509C',
//         'light-beige': '#FFF8DC'
//       },
//       fontFamily: {
//         gilda: ['"Gilda Display"', 'serif'],
//         poppins: ['Poppins', 'sans-serif']
//       },
//     },
//   },
//   plugins: [],
// }


/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        gilda: ["Gilda Display", "serif"]
      },
      colors: {
        primary: '#AA4069',
        'soft-cream': '#FFFBE4',
        'deep-plum': '#74456F',
        'dusty-pink': '#BC6D82',
        'bright-magenta': '#D0509C',
        'light-beige': '#FFF8DC'
      },
    },
  },
  plugins: [],
}



