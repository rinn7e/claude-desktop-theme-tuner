import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

// Cloudflare Web Analytics, in the built site only, so a visit to the dev
// server is never counted. No cookies and no personal data, so no consent
// banner. The token is public (it ships in every page), and `spa` counts
// each move of the app as a page view. It is the token of the `rinn7e.com`
// site in Web Analytics, set to "Enable with JS Snippet installation": the
// traffic goes straight to GitHub Pages, so Cloudflare cannot inject it.
// The privacy section of README.md names it.
const cloudflareWebAnalytics = (): Plugin => ({
  name: 'cloudflare-web-analytics',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'script',
      attrs: {
        defer: true,
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': JSON.stringify({
          token: '4aa2721b854f435d8dbd10a769b10b78',
          spa: true,
        }),
      },
      injectTo: 'body',
    },
  ],
})

// A static site with path routing (/, /legacy): asset paths are absolute
// under the base, so a deep link finds them. The base is the GitHub Pages
// project path in the deploy (VITE_BASE_URL), `/` in development.
export default defineConfig({
  base: process.env.VITE_BASE_URL ?? '/',
  plugins: [react(), tailwindcss(), cloudflareWebAnalytics()],
})
