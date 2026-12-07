<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  clients: NonNullable<IndexCollectionItem['clients']>
}>()
</script>

<template>
  <UPageSection
    :title="clients.title"
    :description="clients.description"
    :ui="{
      container: 'py-10 sm:py-14',
      title: 'text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-highlighted text-center',
      description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm'
    }"
  >
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
      <Motion
        v-for="(client, idx) in clients.items"
        :key="idx"
        :initial="{ opacity: 0, transform: 'translateY(14px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.35, delay: 0.05 * idx, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
        class="flex"
      >
        <article class="w-full rounded-xl border border-default bg-elevated/40 p-4 flex flex-col items-center text-center gap-2.5">
          <div class="size-14 rounded-xl overflow-hidden flex items-center justify-center ring-1 ring-default/15 bg-default/80">
            <img
              v-if="client.logo"
              :src="client.logo"
              :alt="`Logo de ${client.name}`"
              class="size-full object-contain"
              loading="lazy"
            >
            <UIcon
              v-else
              name="i-lucide-building"
              class="size-7 text-muted"
              aria-hidden="true"
            />
          </div>

          <h3 class="text-sm font-semibold text-highlighted">
            {{ client.name }}
          </h3>

          <p class="text-xs text-muted">
            {{ client.description }}
          </p>
        </article>
      </Motion>
    </div>
  </UPageSection>
</template>
