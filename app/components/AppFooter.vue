<script setup lang="ts">
const { footer } = useAppConfig()

const footerNav = [
  { label: 'Inicio', to: '/' },
  { label: 'Firmas Electrónicas', to: '/firma-electronica-ecuador' },
  { label: 'Facturador ERP', to: '/facturador' },
  { label: 'Freelance', to: '/desarrollo-freelance' },
  { label: 'Proyectos', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'Sobre mí', to: '/about' },
  { label: 'Contacto', to: '/#contacto' }
]
</script>

<template>
  <UFooter
    class="z-10 bg-default border-t border-default/40 mt-6"
    :ui="{
      container: 'py-8 flex flex-col gap-4',
      left: 'text-muted text-xs order-2 lg:order-1',
      center: 'order-1 lg:order-2',
      right: 'order-3'
    }"
  >
    <template #left>
      {{ footer.credits }}
    </template>

    <template #default>
      <nav
        aria-label="Pie de página"
        class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted"
      >
        <NuxtLink
          v-for="item in footerNav"
          :key="item.to"
          :to="item.to"
          class="hover:text-highlighted transition-colors py-1"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
    </template>

    <template #right>
      <template v-if="footer?.links">
        <UButton
          v-for="(link, index) of footer?.links"
          :key="index"
          v-bind="{ size: 'xs', color: 'neutral', variant: 'ghost', ...link }"
        />
      </template>
    </template>
  </UFooter>
</template>
