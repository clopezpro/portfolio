<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section class="py-10 sm:py-14 ">
    <!-- Header de Sección -->
    <div class="space-y-3 mb-8 text-left ">
      <div

        class="border border-accented w-fit p-2 rounded-4xl gap-1.5 flex items-center lg:text-xl text-sm font-medium px-3 py-1"
      >
        <UIcon
          name="i-lucide-binary"
          class="md:size-8 size-4 text-primary"
        />
        {{ page.about.badge }}
      </div>

      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-highlighted">
        {{ page.about.title }}
      </h2>

      <p
        v-if="page.about.description"
        class="text-muted text-sm sm:text-base max-w-2xl leading-relaxed"
      >
        {{ page.about.description }}
      </p>
    </div>
  </section>
</template>
