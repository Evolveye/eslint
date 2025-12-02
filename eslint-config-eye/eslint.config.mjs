import eyeCOnfig from "eslint-config-eye"
import { defineConfig } from "eslint/config"

export default defineConfig([
  eyeCOnfig,
  {
    ignores: [ `./dist/**/*` ],
  },
])
