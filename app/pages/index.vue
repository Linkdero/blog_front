<script>
import { useSystemStore } from '~/stores/system'
import livePolling from '~/mixins/livePolling'
import { formatClock, formatDuration } from '~/utils/format'

export default {
  name: 'HomePage',

  mixins: [livePolling],

  data() {
    return {
      livePollingInterval: 5000,
      topics: [
        {
          title: 'Arquitectura de software',
          description: 'Decisiones, patrones y microservicios contados desde la práctica.',
          icon: 'lucide:layers',
        },
        {
          title: 'Laravel y APIs',
          description: 'Backend limpio, estándares y contratos que envejecen bien.',
          icon: 'lucide:server',
        },
        {
          title: 'Notas de proceso',
          description: 'Aprendizajes cortos mientras construyo productos reales.',
          icon: 'lucide:notebook-pen',
        },
      ],
    }
  },

  computed: {
    system() {
      return useSystemStore()
    },

    statusTitle() {
      if (this.system.isOnline) {
        return 'Blog API operativa'
      }

      return this.system.error ? 'Blog API sin respuesta' : 'Conectando con el blog'
    },

    statusLabel() {
      if (this.system.isOnline) {
        return 'En línea'
      }

      return this.system.error ? 'Sin conexión' : 'Conectando'
    },

    statusDescription() {
      if (this.system.isOnline) {
        return 'La API del blog respondió correctamente a través del proxy y comparte la base de datos con el panel administrativo.'
      }

      if (this.system.error) {
        return 'El blog seguirá intentando conectarse automáticamente al servicio.'
      }

      return 'Estableciendo el primer contacto con Laravel.'
    },

    statusBadgeClass() {
      if (this.system.isOnline) {
        return 'border-brand-300/30 bg-brand-300/10 text-brand-200'
      }

      if (this.system.error) {
        return 'border-red-300/30 bg-red-300/10 text-red-200'
      }

      return 'border-amber-200/30 bg-amber-200/10 text-amber-100'
    },

    statusDotClass() {
      if (this.system.isOnline) {
        return 'bg-brand-300'
      }

      return this.system.error ? 'bg-red-400' : 'bg-amber-300'
    },
  },

  methods: {
    refreshData(options = {}) {
      return this.system.fetchStatus(options)
    },

    syncNow() {
      return this.system.fetchStatus({ silent: false })
    },

    formatClock(value) {
      return formatClock(value)
    },

    formatDuration(value) {
      return formatDuration(value)
    },
  },
}
</script>

<template>
  <div id="inicio">
    <section class="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 lg:pb-20 lg:pt-20">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <p class="eyebrow inline-flex items-center gap-2">
            <span class="h-px w-6 bg-brand-500" />
            Blog personal
          </p>

          <h1 class="mt-5 font-serif text-5xl font-medium leading-[0.96] tracking-[-0.035em] text-ink-950 sm:text-6xl lg:text-7xl">
            Notas sobre código, sistemas y las ideas que
            <span class="italic text-brand-700">quedan</span>
            en el camino.
          </h1>

          <p class="mt-6 max-w-xl text-base leading-7 text-ink-600">
            Un espacio para escribir con calma sobre arquitectura de software, Laravel, APIs y
            todo lo que aprendo construyendo productos reales.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#entradas"
              class="inline-flex h-12 items-center gap-2 rounded-full bg-ink-950 px-6 text-sm font-bold text-white shadow-lg shadow-ink-950/15 transition hover:bg-ink-800"
            >
              Explorar entradas
              <Icon name="lucide:arrow-down" class="size-4" />
            </a>

            <a
              href="/backend/health/getHealth"
              target="_blank"
              rel="noreferrer"
              class="inline-flex h-12 items-center gap-2 rounded-full border border-ink-200 bg-paper px-6 text-sm font-bold text-ink-700 transition hover:border-ink-300 hover:text-ink-950"
            >
              <Icon name="lucide:braces" class="size-4 text-ink-500" />
              Estado de la API
            </a>
          </div>

          <div class="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink-200/80 pt-5 text-xs font-medium text-ink-500">
            <span class="inline-flex items-center gap-2">
              <span class="size-1.5 rounded-full bg-brand-500" />
              Contenido público de solo lectura
            </span>
            <span class="inline-flex items-center gap-2">
              <span class="size-1.5 rounded-full bg-clay-500" />
              Publicado desde el panel administrativo
            </span>
          </div>
        </div>

        <div class="lg:col-span-5">
          <section class="relative overflow-hidden rounded-[32px] bg-ink-950 p-6 text-white shadow-float sm:p-7" aria-label="Estado del blog API">
            <div class="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-brand-500/25 blur-3xl" />
            <div class="pointer-events-none absolute -bottom-24 -left-10 size-56 rounded-full bg-clay-500/15 blur-3xl" />

            <div class="relative flex items-start justify-between gap-4">
              <div>
                <p class="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-300/80">Servicio del blog</p>
                <h2 class="mt-2 font-serif text-3xl font-medium tracking-tight">{{ statusTitle }}</h2>
                <p class="mt-2 text-sm leading-6 text-ink-300">{{ statusDescription }}</p>
              </div>

              <span class="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold" :class="statusBadgeClass">
                <span class="relative flex size-2">
                  <span class="absolute inline-flex size-full rounded-full opacity-60" :class="[statusDotClass, { 'animate-ping': system.isOnline }]" />
                  <span class="relative inline-flex size-2 rounded-full" :class="statusDotClass" />
                </span>
                {{ statusLabel }}
              </span>
            </div>

            <div class="relative mt-7 grid grid-cols-3 gap-2.5">
              <div class="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">Latencia</p>
                <p class="mt-1.5 font-mono text-sm font-semibold text-white">{{ formatDuration(system.latencyMs) }}</p>
              </div>

              <div class="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">Revisión</p>
                <p class="mt-1.5 font-mono text-sm font-semibold text-white">{{ system.shortRevision }}</p>
              </div>

              <div class="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">Último chequeo</p>
                <p class="mt-1.5 font-mono text-sm font-semibold text-white">{{ formatClock(system.lastUpdatedAt) }}</p>
              </div>
            </div>

            <div class="relative mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-xs text-ink-300">
              <span class="flex items-center gap-2">
                <Icon name="lucide:radio-tower" class="size-4 text-brand-300" />
                Consulta automática cada 5 s
              </span>
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold text-white transition hover:bg-white/10 disabled:opacity-60"
                :disabled="system.isLoading"
                @click="syncNow"
              >
                <Icon name="lucide:refresh-cw" class="size-3.5" :class="{ 'animate-spin': system.isLoading }" />
                Sincronizar
              </button>
            </div>

            <div v-if="system.error" class="relative mt-4 flex items-start gap-2.5 rounded-2xl border border-red-300/20 bg-red-400/10 px-4 py-3 text-xs leading-5 text-red-200">
              <Icon name="lucide:triangle-exclamation-point" class="mt-0.5 size-4 shrink-0" />
              <span>{{ system.error }}</span>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section id="entradas" class="mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 sm:px-8 lg:pb-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="eyebrow">Publicaciones</p>
          <h2 class="mt-2 font-serif text-4xl font-medium tracking-tight text-ink-950 sm:text-5xl">Últimas entradas</h2>
        </div>

        <span class="rounded-full border border-ink-200 bg-paper px-3 py-1.5 text-xs font-semibold text-ink-500">
          Contenido próximamente
        </span>
      </div>

      <div class="mt-6 grid gap-5 lg:grid-cols-12">
        <div class="rounded-[32px] border border-ink-200/80 bg-paper p-7 shadow-card sm:p-10 lg:col-span-7">
          <span class="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <Icon name="lucide:pen-line" class="size-6" />
          </span>

          <h3 class="mt-6 font-serif text-3xl font-medium tracking-tight text-ink-950">
            Todavía no hay publicaciones.
          </h3>
          <p class="mt-3 max-w-md text-sm leading-6 text-ink-600">
            La conexión con el blog API ya está lista. Cuando publiquemos las primeras entradas
            desde el panel administrativo, aparecerán aquí automáticamente.
          </p>

          <div class="mt-7 inline-flex items-center gap-2 rounded-full bg-ink-50 px-4 py-2 text-xs font-semibold text-ink-600">
            <Icon name="lucide:rss" class="size-4 text-clay-500" />
            El feed vivirá en esta misma portada
          </div>
        </div>

        <div class="grid gap-4 lg:col-span-5">
          <article
            v-for="topic in topics"
            :key="topic.title"
            class="flex items-start gap-4 rounded-[24px] border border-ink-200/80 bg-paper p-5 shadow-card"
          >
            <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-ink-50 text-ink-700">
              <Icon :name="topic.icon" class="size-5" />
            </span>
            <div>
              <h3 class="text-sm font-bold text-ink-950">{{ topic.title }}</h3>
              <p class="mt-1 text-xs leading-5 text-ink-500">{{ topic.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="sobre" class="scroll-mt-24 border-t border-ink-200/80 bg-paper/60">
      <div class="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-5">
            <p class="eyebrow">Sobre este blog</p>
            <h2 class="mt-2 font-serif text-4xl font-medium tracking-tight text-ink-950">
              Un blog pequeño, con una base seria.
            </h2>
          </div>

          <div class="grid gap-4 text-sm leading-6 text-ink-600 lg:col-span-7 sm:grid-cols-2">
            <div class="rounded-2xl border border-ink-200/80 bg-paper p-5">
              <Icon name="lucide:monitor-smartphone" class="size-5 text-brand-700" />
              <p class="mt-3 font-semibold text-ink-900">Frontend SPA</p>
              <p class="mt-1 text-xs leading-5 text-ink-500">Nuxt 4 y Vue 3 con Options API, sin plantilla administrativa.</p>
            </div>

            <div class="rounded-2xl border border-ink-200/80 bg-paper p-5">
              <Icon name="lucide:shield-check" class="size-5 text-brand-700" />
              <p class="mt-3 font-semibold text-ink-900">Solo lectura</p>
              <p class="mt-1 text-xs leading-5 text-ink-500">Los lectores consultan el contenido; las escrituras vienen del servicio admin.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
