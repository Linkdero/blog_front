/**
 * Refreshes page data on an interval and whenever the tab becomes visible again.
 * The host component must define `refreshData({ silent })` and may override
 * `livePollingInterval` (milliseconds, defaults to 5000).
 */
export default {
  data() {
    return {
      livePollingTimer: null,
      livePollingActive: false,
    }
  },

  mounted() {
    if (typeof this.refreshData !== 'function') {
      return
    }

    this.livePollingActive = true
    this.refreshData({ silent: true })

    this.livePollingTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        this.refreshData({ silent: true })
      }
    }, this.livePollingInterval || 5000)

    document.addEventListener('visibilitychange', this.handleLiveVisibilityChange)
  },

  beforeUnmount() {
    this.stopLivePolling()
  },

  methods: {
    handleLiveVisibilityChange() {
      if (document.visibilityState === 'visible' && this.livePollingActive) {
        this.refreshData({ silent: true })
      }
    },

    stopLivePolling() {
      if (this.livePollingTimer) {
        window.clearInterval(this.livePollingTimer)
        this.livePollingTimer = null
      }

      document.removeEventListener('visibilitychange', this.handleLiveVisibilityChange)
      this.livePollingActive = false
    },
  },
}
