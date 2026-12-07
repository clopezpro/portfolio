<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  links: NavigationMenuItem[]
}>()
</script>

<template>
  <header class="fixed top-2 sm:top-4 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-auto z-20 flex justify-center">
    <UNavigationMenu
      :items="links"
      variant="link"
      color="neutral"
      aria-label="Principal"
      class="site-header-nav max-w-full overflow-x-auto bg-muted/85 backdrop-blur-xs rounded-full px-2 sm:px-4 border border-accented/50 shadow-lg shadow-neutral-950/5"
      :ui="{
        list: 'flex-nowrap',
        link: 'px-2 py-1 text-xs sm:text-sm whitespace-nowrap',
        linkLeadingIcon: 'hidden'
      }"
    >
      <template #list-leading>
        <NuxtLink
          to="/"
          class="flex items-center pl-1 pr-1 py-0.5 rounded-full hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          aria-label="Ir al inicio"
        >
          <img
            src="/favicon.svg"
            alt="Logo Christian López"
            class="size-6 rounded-md shadow-xs"
          >
        </NuxtLink>
      </template>

      <template #list-trailing>
        <ColorModeButton class="shrink-0" />
      </template>
    </UNavigationMenu>
  </header>
</template>
