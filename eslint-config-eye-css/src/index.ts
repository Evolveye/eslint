import { defineConfig } from "eslint/config"
import css from "@eslint/css"
import sortedProprtiesRule from "./rules/sorted-proprties.js"
import endOfFileRule from "./rules/end-of-file.js"

export const rules = {
  "sorted-proprties": sortedProprtiesRule,
  "end-of-file": endOfFileRule,
}

export const eyeCssPlugin = {
  rules,
}

export default defineConfig([
  {
    files: [ `**/*.css`, `**/*.scss` ],
    plugins: { css, eyeCssPlugin },
    language: `css/css`,
    rules: {
      "eyeCssPlugin/end-of-file": `error`,
      "eyeCssPlugin/sorted-proprties": `error`,
    },
  },
])
