import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))
const backendRoot = path.resolve(projectRoot, '../blog_api')
const backendWatchDirs = ['app', 'routes', 'database', 'config', 'bootstrap']
  .map((directory) => path.join(backendRoot, directory))

function watchLaravelBackend() {
  return {
    name: 'watch-laravel-backend',
    apply: 'serve',
    configureServer(server) {
      server.watcher.add(backendWatchDirs)

      const reloadOnPhpChange = (file) => {
        if (!file.endsWith('.php')) {
          return
        }

        if (!backendWatchDirs.some((directory) => file.startsWith(directory))) {
          return
        }

        server.ws.send({ type: 'full-reload' })
      }

      server.watcher.on('change', reloadOnPhpChange)
      server.watcher.on('add', reloadOnPhpChange)
      server.watcher.on('unlink', reloadOnPhpChange)
    },
  }
}

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  devtools: { enabled: true },

  modules: ['@nuxt/icon', '@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss(), watchLaravelBackend()],
  },

  icon: {
    mode: 'svg',
    serverBundle: {
      collections: ['lucide', 'ph', 'mdi'],
    },
    clientBundle: {
      scan: true,
    },
  },

  runtimeConfig: {
    // Server-only: never move this value into runtimeConfig.public.
    backendUrl: process.env.NUXT_BACKEND_URL || 'http://127.0.0.1:8001',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      title: 'Blog personal · Ideas, código y notas',
      meta: [
        { name: 'description', content: 'Blog personal: artículos sobre código, sistemas y notas de proceso.' },
        { name: 'theme-color', content: '#14201b' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
})
