import { defineConfig } from 'vitest/config'

// GitHub Pages serves the app under the project path (https://<owner>.github.io/shipmap/).
// Cloudflare Pages sets CF_PAGES during its build and serves production and every branch
// preview from the root of its own host. VITE_BASE overrides both (local preview builds).
const base = process.env.VITE_BASE ?? (process.env.CF_PAGES ? '/' : '/shipmap/')

export default defineConfig({
  base,
  test: {
    include: ['tests/**/*.test.ts'],
  },
})
