# Estándares frontend — blog_front

> Citar cada norma por su ID (N1, N2, ...) al explicar cambios.

## Base

- N1. Blog_front es una SPA con Nuxt 4 (`ssr: false`), Vue 3 y Vite; solo frontend del blog.
- N2. JavaScript sin TypeScript. Componentes y páginas con Options API (`data`, `computed`, `methods`, `mounted`), sin `<script setup>`.
- N3. Bun es el gestor de paquetes y runtime: `bun install`, `bun run dev`, `bun run build`, `bun run start`.
- N4. Tailwind CSS 4 con tokens en `app/assets/css/main.css`; evitar estilos sueltos fuera de Tailwind.
- N5. No usar la plantilla Metronic en `blog_front`. Iconos con Iconify (`@nuxt/icon`): Lucide para interfaz, Phosphor y Material Design Icons como alternativas.
- N6. Estado global con Pinia en `app/stores`, con sintaxis de opciones.
- N7. Aplicar SOLID en todo el frontend.

## Carpetas y nombres

- N8. Cada página nueva va en la carpeta de su módulo: `app/pages/blog/Entradas.vue`; los modales llevan `Modal`: `EntradaModal.vue`.
- N9. Los componentes específicos de un módulo van en la carpeta del módulo: `app/components/blog/BuscadorEntradas.vue`, `TarjetaEntrada.vue`.
- N10. Los componentes globales van en `app/components/globales/`; los actuales son `BlogHeader.vue` y `BlogFooter.vue`.
- N11. Archivos y componentes en PascalCase; carpetas de módulo en minúsculas.

## APIs y datos

- N12. Las llamadas al backend se hacen solo con `useApi()` hacia `/backend/{entidad}/{funcion}`: `/backend/posts/getPosts`. Nunca escribir la URL real de Laravel en el cliente.
- N13. El proxy Nitro (`server/routes/backend/[...path].js`) reenvía `/backend/*` a `NUXT_BACKEND_URL/api/*`. Esa variable es privada del servidor, nunca `NUXT_PUBLIC_*`.
- N14. El backend responde `{status, message, data}`. Usar `response.data`; mostrar `message` en errores y, si es 422, `data.errors`.
- N15. Las funciones propias usan prefijo `get` o `set` según lo que hacen: `getEntradas`, `setEntrada`. Los hooks del framework mantienen su nombre.
- N16. El blog público solo consulta información (GET). No enviar tokens de usuario del admin ni credenciales de servicio desde el navegador.

## Actualización de datos

- N17. Las vistas que muestran registros usan el mixin `app/mixins/livePolling.js` y definen `refreshData({ silent })`; se actualizan cada 5 s y al volver a la pestaña.
- N18. Nuxt/Vite HMR recarga el frontend y `watchLaravelBackend` en `nuxt.config.js` recarga el navegador al cambiar PHP de `blog_api`. Los cambios de base de datos se detectan por polling.

## Proceso

- N19. Mantener este archivo breve: una regla concreta por línea.
- N20. Registrar aquí las reglas que indique el usuario y respetarlas en todo el proyecto.
