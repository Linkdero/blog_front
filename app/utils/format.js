const clockFormatter = new Intl.DateTimeFormat('es-ES', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

export function formatClock(value) {
  if (!value) {
    return '—'
  }

  const date = value instanceof Date ? value : new Date(value)

  return Number.isNaN(date.getTime()) ? '—' : clockFormatter.format(date)
}

export function formatDuration(milliseconds) {
  if (milliseconds === null || milliseconds === undefined) {
    return '—'
  }

  return `${milliseconds} ms`
}
