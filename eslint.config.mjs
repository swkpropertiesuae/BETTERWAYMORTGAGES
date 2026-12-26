import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

export default [
  { ignores: ['.next/**', 'node_modules/**', 'out/**', 'dist/**', '.open-next/**', '.wrangler/**', '.next-dev/**', 'next-env.d.ts'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    rules: {
      // Loosely typed code is reported but does not fail the build; tighten file by file.
      '@typescript-eslint/no-explicit-any': 'warn',
      // motion's own hook answers before the page is matched to the server's HTML and breaks it (React error 418).
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'motion/react', importNames: ['useReducedMotion'], message: "Use '@/lib/use-reduced-motion'." },
          ],
        },
      ],
    },
  },
];
