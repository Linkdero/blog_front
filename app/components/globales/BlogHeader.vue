<script>
import { useSystemStore } from '~/stores/system'

export default {
  name: 'BlogHeader',

  computed: {
    system() {
      return useSystemStore()
    },

    statusLabel() {
      if (this.system.isOnline) {
        return 'API en vivo'
      }

      return this.system.error ? 'API sin conexión' : 'Conectando…'
    },

    statusDotClass() {
      if (this.system.isOnline) {
        return 'bg-brand-500'
      }

      return this.system.error ? 'bg-red-500' : 'bg-amber-400'
    },
  },
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-ink-200/70 bg-canvas/80 backdrop-blur-xl">
    <div class="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
      <a href="#inicio" class="flex items-center gap-2.5">
        <span class="grid size-9 place-items-center rounded-xl bg-ink-950 text-brand-300">
          <Icon name="lucide:feather" class="size-[18px]" />
        </span>
        <span class="font-serif text-2xl font-semibold italic tracking-tight text-ink-950">bitácora</span>
      </a>

      <nav class="hidden items-center gap-7 text-sm font-medium text-ink-600 sm:flex" aria-label="Navegación del blog">
        <a href="#inicio" class="transition hover:text-ink-950">Inicio</a>
        <a href="#entradas" class="transition hover:text-ink-950">Entradas</a>
        <a href="#sobre" class="transition hover:text-ink-950">Sobre el blog</a>
      </nav>

      <div class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-paper px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-sm">
        <span class="relative flex size-2">
          <span class="absolute inline-flex size-full rounded-full opacity-60" :class="[statusDotClass, { 'animate-ping': system.isOnline }]" />
          <span class="relative inline-flex size-2 rounded-full" :class="statusDotClass" />
        </span>
        <span class="hidden sm:inline">{{ statusLabel }}</span>
        <span class="sm:hidden">API</span>
      </div>
    </div>
  </header>
</template>
