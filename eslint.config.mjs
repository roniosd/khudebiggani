import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig({
  extends: [...nextVitals],

  rules: {
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "off",
  },

  ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
});
