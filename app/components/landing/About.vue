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

    <div
      v-if="page.about.metrics?.length"
      class="grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      <UPageCard
        v-for="(metric, idx) in page.about.metrics"
        :key="idx"
        as="article"
        variant="subtle"
        :ui="{
          container: 'p-4 sm:p-5',
          wrapper: 'w-full'
        }"
      >
        <template #body>
          <div class="space-y-1">
            <p class="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
              {{ metric.value }}
            </p>
            <h3 class="text-sm font-semibold text-highlighted">
              {{ metric.label }}
            </h3>
            <p
              v-if="metric.description"
              class="text-xs text-muted leading-relaxed"
            >
              {{ metric.description }}
            </p>
          </div>
        </template>
      </UPageCard>
    </div>
  </section>
</template>
