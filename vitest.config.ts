import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

/** Birim testleri (saf yardımcılar, store hesapları) ve Express API entegrasyon testleri */
export default defineConfig({
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    env: { NODE_ENV: 'test' },
  },
})
