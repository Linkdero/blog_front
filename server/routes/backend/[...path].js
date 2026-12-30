import { createError, getRequestURL, getRouterParam, proxyRequest } from 'h3'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const pathSegments = (getRouterParam(event, 'path') || '').split('/').filter(Boolean)

  if (pathSegments.some((segment) => segment === '.' || segment === '..')) {
    throw createError({ statusCode: 400, statusMessage: 'Ruta de proxy no válida.' })
  }

  const backendUrl = String(config.backendUrl).replace(/\/+$/, '')
  const target = `${backendUrl}/api/${pathSegments.join('/')}${getRequestURL(event).search}`

  return proxyRequest(event, target)
})
