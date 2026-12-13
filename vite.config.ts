import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Cytoscape.js ocupa ~600 kB; se sube el límite para evitar un aviso innecesario.
    chunkSizeWarningLimit: 1000,
  },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
    coverage: {
      provider: 'v8',
      // Núcleo algorítmico-matemático: lo único que cuenta para el 70 %.
      // La interfaz (src/ui) queda fuera a propósito; se declara en el informe.
      include: ['src/core/**/*.ts', 'src/automata/**/*.ts', 'src/complementary/**/*.ts'],
      reporter: ['text', 'html', 'json-summary'],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70,
      },
    },
  },
});
