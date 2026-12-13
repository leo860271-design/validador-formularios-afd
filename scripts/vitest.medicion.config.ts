// Configuración separada para las mediciones de tiempo: no forma parte de `npm test` ni de la cobertura.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['scripts/**/*.medir.ts'],
    environment: 'node',
    testTimeout: 120_000,
    reporters: ['verbose'],
  },
});
