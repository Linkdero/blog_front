<script>
import BlogHeader from '~/components/globales/BlogHeader.vue'
import BlogFooter from '~/components/globales/BlogFooter.vue'

export default {
  name: 'DefaultLayout',

  components: {
    BlogHeader,
    BlogFooter,
  },
}
</script>

<template>
  <div class="relative min-h-screen overflow-hidden bg-canvas">
    <div class="paper-grid pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

    <div class="relative">
      <BlogHeader />

      <main>
        <slot />
      </main>

      <BlogFooter />
    </div>
  </div>
</template>
