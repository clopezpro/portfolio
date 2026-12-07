<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section class="py-10 sm:py-14">
    <div class="space-y-3 mb-8 text-left">
      <div class="border border-accented w-fit rounded-4xl gap-1.5 flex items-center lg:text-xl text-sm font-medium px-3 py-1">
        <UIcon
          name="i-lucide-binary"
          class="md:size-7 size-4 text-primary"
          aria-hidden="true"
        />
        <span>{{ page.about.badge }}</span>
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
      <Motion
        v-for="(metric, idx) in page.about.metrics"
        :key="idx"
        :initial="{ opacity: 0, transform: 'translateY(16px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.4, delay: 0.06 * idx, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
        class="flex"
      >
        <UPageCard
          as="article"
          variant="subtle"
          class="w-full"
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
      </Motion>
    </div>

    <div
      v-if="page.about.pillars?.length"
      class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
    >
      <Motion
        v-for="(pillar, idx) in page.about.pillars"
        :key="idx"
        :initial="{ opacity: 0, transform: 'translateY(16px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.4, delay: 0.06 * idx, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
        class="flex"
      >
        <UPageCard
          as="article"
          variant="outline"
          class="w-full"
          :ui="{
            container: 'p-4 sm:p-5',
            wrapper: 'w-full'
          }"
        >
          <template #body>
            <div class="flex items-start gap-3">
              <div class="size-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                <UIcon
                  :name="pillar.icon"
                  class="size-4.5"
                  aria-hidden="true"
                />
              </div>
              <div class="space-y-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-sm sm:text-base font-semibold text-highlighted">
                    {{ pillar.title }}
                  </h3>
                  <UBadge
                    v-if="pillar.badge"
                    color="neutral"
                    variant="subtle"
                    size="xs"
                    :label="pillar.badge"
                  />
                </div>
                <p class="text-xs sm:text-sm text-muted leading-relaxed">
                  {{ pillar.description }}
                </p>
              </div>
            </div>
          </template>
        </UPageCard>
      </Motion>
    </div>
  </section>
</template>
