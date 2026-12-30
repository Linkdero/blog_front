import { defineStore } from 'pinia'
import { useApi } from '~/composables/useApi'

export const useSystemStore = defineStore('system', {
  state: () => ({
    status: null,
    error: null,
    isLoading: false,
    isRequesting: false,
    lastUpdatedAt: null,
    latencyMs: null,
    recordsRevision: null,
    activity: [],
  }),

  getters: {
    isOnline: (state) => state.status?.status === 'ok' && !state.error,
    databaseConnected: (state) => state.status?.database === 'connected',
    shortRevision: (state) => (state.recordsRevision ? state.recordsRevision.slice(0, 8) : '—'),
  },

  actions: {
    async fetchStatus({ silent = false } = {}) {
      if (this.isRequesting) {
        return
      }

      this.isRequesting = true

      if (!silent) {
        this.isLoading = true
      }

      const api = useApi()
      const startedAt = performance.now()

      try {
        const response = await api.get('/health/getHealth')
        const payload = response.data
        const previousError = this.error
        const receivedAt = new Date().toISOString()

        this.status = payload
        this.error = null
        this.lastUpdatedAt = receivedAt
        this.latencyMs = Math.round(performance.now() - startedAt)
        this.recordsRevision = payload.records_revision

        if (previousError) {
          this.pushActivity('success', 'Conexión restablecida con el blog API.')
        }
      } catch (error) {
        const message = error?.data?.message || error?.statusMessage || 'No se pudo conectar con el blog API.'

        if (this.error !== message) {
          this.pushActivity('error', message)
        }

        this.error = message
        this.status = null
        this.latencyMs = null
      } finally {
        this.isRequesting = false
        this.isLoading = false
      }
    },

    pushActivity(type, message) {
      this.activity.unshift({
        id: `${Date.now()}-${this.activity.length}`,
        type,
        message,
        at: new Date().toISOString(),
      })

      this.activity = this.activity.slice(0, 4)
    },
  },
})
