<script setup lang="ts">
interface BreadcrumbItem {
  label: string
  to: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <nav
    aria-label="Ruta"
    class="app-breadcrumb mb-6 text-xs sm:text-sm text-muted"
  >
    <ol>
      <li
        v-for="(item, idx) in items"
        :key="item.to"
      >
        <NuxtLink
          :to="item.to"
          :aria-current="idx === items.length - 1 ? 'page' : undefined"
          class="hover:underline underline-offset-4 transition-colors py-1"
        >
          {{ item.label }}
        </NuxtLink>
      </li>
    </ol>
  </nav>
</template>
