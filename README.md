# blog_front

SPA del blog personal, hecha con Nuxt 4 (`ssr: false`), Vue 3 (Options API), JavaScript, Tailwind CSS 4 e Iconify. No usa la plantilla Metronic.

- Proxy Nitro: `/backend/*` → `http://127.0.0.1:8001/api/*`.
- Actualización automática del estado cada 5 segundos.
- Recarga en caliente del frontend (HMR) y del backend `blog_api` (plugin `watchLaravelBackend`).

## Desarrollo

Requisitos: Bun 1.5+, `blog_api` corriendo en el puerto `8001`.

```bash
bun install
cp .env.example .env
bun run dev -- --host 127.0.0.1 --port 3001
```

Abre `http://localhost:3001`.

`.env` solo contiene la URL privada del backend, usada por el servidor Nuxt:

```dotenv
NUXT_BACKEND_URL=http://127.0.0.1:8001
```

## Producción

```bash
bun run build
bun run start
```

## Estructura

- `app/components/globales/`: `BlogHeader.vue`, `BlogFooter.vue`.
- `app/pages/index.vue`: portada editorial del blog y estado en vivo de `blog_api`.
- `app/stores/system.js`: estado de conexión.
- `app/mixins/livePolling.js`: polling cada 5 segundos.
- `server/routes/backend/[...path].js`: proxy BFF.

Los estándares están en `ESTANDARES_FRONTEND.md` y los del backend en `../blog_api/ESTANDARES_BACKEND.md`.
