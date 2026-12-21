// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

/** ESLint — @nuxt/eslint tabanlı; AGENTS.md'deki TypeScript kurallarını zorlar */
export default withNuxt(
  {
    ignores: ['.output/**', '.nuxt/**', 'public/**', 'server-api/data/**'],
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      'vue/multi-word-component-names': 'off',
      // İkon yolları güvenilir, sabit bir sözlükten gelir (utils/icons.ts)
      'vue/no-v-html': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' }],
    },
  },
)
