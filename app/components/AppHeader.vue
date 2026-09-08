<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  links: NavigationMenuItem[]
}>()
</script>

<template>
  <div class="fixed top-2 sm:top-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-auto z-10 flex justify-center">
    <UNavigationMenu
      :items="links"
      variant="link"
      color="neutral"
      class="w-full sm:w-auto bg-muted/75 backdrop-blur-xs rounded-full px-2 sm:px-4 border border-accented/50 shadow-lg shadow-neutral-950/5"
      :ui="{
        link: 'px-2 py-1',
        linkLeadingIcon: 'hidden'
      }"
    >
      <template #list-leading>
        <NuxtLink
          to="/"
          class="flex items-center pl-1 pr-1 py-0.5 rounded-full hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
        <ColorModeButton />
      </template>
    </UNavigationMenu>
  </div>
</template>
