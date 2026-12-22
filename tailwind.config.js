module.exports = {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}",
  ],
  // The GSF container is defined in src/styles/global.css
  corePlugins: {
    container: false,
  },
  theme: {
    extend: {
      // GSF design tokens. Values live in src/styles/global.css and mirror
      // the greensoftware.foundation website.
      fontFamily: {
        sans: ['"Nunito Sans"', "sans-serif"],
      },
      colors: {
        primary: {
          "darkest-2": "var(--primary-darkest-2)",
          darkest: "var(--primary-darkest)",
          darker: "var(--primary-darker)",
          dark: "var(--primary-dark)",
          DEFAULT: "var(--primary)",
          light: "var(--primary-light)",
          lighter: "var(--primary-lighter)",
          "lightest-2": "var(--primary-lightest-2)",
          "lightest-1": "var(--primary-lightest-1)",
        },
        accent: {
          darker: "var(--accent-darker)",
          dark: "var(--accent-dark)",
          DEFAULT: "var(--accent)",
          light: "var(--accent-light)",
          lighter: "var(--accent-lighter)",
          "lightest-2": "var(--accent-lightest-2)",
          "lightest-1": "var(--accent-lightest-1)",
        },
        gray: {
          darker: "var(--gray-darker)",
          dark: "var(--gray-dark)",
          DEFAULT: "var(--gray)",
          light: "var(--gray-light)",
          lighter: "var(--gray-lighter)",
          "lightest-2": "var(--gray-lightest-2)",
          "lightest-1": "var(--gray-lightest-1)",
        },
        greige: "var(--greige)",
        black: "var(--black)",
        border: "var(--border)",
      },
      borderColor: {
        DEFAULT: "var(--border)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
}

