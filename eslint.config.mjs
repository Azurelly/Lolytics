import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname
});

const eslintConfig = [
  {
    ignores: [
      "**/.corepack/**",
      "**/.next/**",
      "**/.pnpm-store/**",
      "**/node_modules/**",
      "**/out/**",
      "next-env.d.ts",
      "pnpm-lock.yaml"
    ]
  },
  ...compat.extends("next/core-web-vitals", "next/typescript")
];

export default eslintConfig;
