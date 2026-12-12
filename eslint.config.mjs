import astro from "eslint-plugin-astro";
import typescript from "@typescript-eslint/parser";

export default [
  ...astro.configs.recommended,
  {
    files: ["src/**/*.ts"],
    languageOptions: { parser: typescript },
    rules: {
      eqeqeq: "error",
      "no-debugger": "error",
    },
  },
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
