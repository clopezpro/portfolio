<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

const { global } = useAppConfig()

const props = defineProps<{
  contact: NonNullable<IndexCollectionItem['contact']>
}>()

const resolvedLinks = computed(() =>
  (props.contact.links ?? []).map(link => resolveActionLink(link, global.whatsapp))
)
</script>

<template>
  <UPageSection
    id="contact"
    :ui="{
      container: 'py-12 sm:py-16'
    }"
  >
    <UPageCTA
      variant="subtle"
      :links="resolvedLinks"
      :ui="{
        container: 'px-6 py-10 sm:px-12 sm:py-14 gap-6 sm:gap-8',
        body: 'mt-4',
        footer: 'mt-6'
      }"
    >
      <template #header>
        <div class="flex flex-col items-center text-center">
          <UBadge
            v-if="contact.badge"
            color="primary"
            variant="soft"
            size="lg"
            :label="contact.badge"
            class="mb-4"
          />
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-highlighted text-balance">
            {{ contact.title }}
          </h2>
          <p class="mt-3 text-sm sm:text-base text-toned max-w-2xl text-pretty">
            {{ contact.description }}
          </p>
        </div>
      </template>

      <template
        v-if="contact.services?.length"
        #body
      >
        <div class="flex flex-wrap items-center justify-center gap-2">
          <UBadge
            v-for="(service, idx) in contact.services"
            :key="idx"
            color="neutral"
            variant="soft"
            size="md"
            :label="service"
          />
        </div>
      </template>
    </UPageCTA>
  </UPageSection>
</template>
