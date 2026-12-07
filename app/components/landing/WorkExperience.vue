<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <UPageSection
    v-if="page.experience"
    :title="page.experience.title"
    :description="page.experience.description"
    :ui="{
      container: 'py-8 sm:py-12 px-0 gap-4 sm:gap-5',
      title: 'text-left text-xl sm:text-2xl font-semibold text-highlighted',
      description: 'text-left text-sm sm:text-base text-muted max-w-2xl mt-1'
    }"
  >
    <div class="flex flex-col gap-3">
      <Motion
        v-for="(experience, index) in page.experience.items"
        :key="index"
        :initial="{ opacity: 0, transform: 'translateY(16px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ delay: 0.08 * index, duration: 0.4 }"
        :inViewOptions="{ once: true }"
        class="rounded-xl border border-default/60 bg-elevated/30 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3"
      >
        <p class="text-xs sm:text-sm font-medium text-muted shrink-0 sm:w-36">
          {{ experience.date }}
        </p>

        <USeparator class="hidden sm:block flex-1 max-w-12" />

        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-1 min-w-0 text-sm">
          <span class="text-toned">
            {{ experience.position }}
          </span>
          <ULink
            v-if="experience.company.url"
            class="inline-flex items-center gap-1.5 font-medium hover:underline"
            :to="experience.company.url"
            target="_blank"
            :style="{ color: experience.company.color }"
          >
            <span>{{ experience.company.name }}</span>
            <UIcon
              :name="experience.company.logo"
              class="size-4 shrink-0"
              aria-hidden="true"
            />
          </ULink>
          <span
            v-else
            class="inline-flex items-center gap-1.5 font-medium"
            :style="{ color: experience.company.color }"
          >
            <span>{{ experience.company.name }}</span>
            <UIcon
              :name="experience.company.logo"
              class="size-4 shrink-0"
              aria-hidden="true"
            />
          </span>
        </div>
      </Motion>
    </div>
  </UPageSection>
</template>
