import astro from "eslint-plugin-astro";

export default [
  ...astro.configs.recommended,
  {
    files: ["*.mjs", "tests/**/*.mjs"],
    rules: {
      eqeqeq: "error",
      "no-debugger": "error",
      "no-undef": "error",
      "no-unused-vars": "error",
    },
  },
];
