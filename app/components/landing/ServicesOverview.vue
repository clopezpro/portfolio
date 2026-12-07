<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  quickServices: NonNullable<IndexCollectionItem['quickServices']>
}>()

const { goToContact } = useContactIntent()
</script>

<template>
  <UPageSection
    id="servicios"
    :title="quickServices.title"
    :description="quickServices.description"
    :ui="{
      container: 'py-8 sm:py-12',
      title: 'text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-highlighted text-center',
      description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
    }"
  >
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <Motion
        v-for="(item, idx) in quickServices.items"
        :key="idx"
        :initial="{ opacity: 0, transform: 'translateY(16px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.4, delay: 0.08 * idx, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
        class="flex"
      >
        <UPageCard
          as="article"
          variant="subtle"
          spotlight
          spotlightColor="primary"
          class="w-full"
          :ui="{
            header: 'w-full mb-2',
            wrapper: 'w-full flex-1',
            footer: 'w-full pt-4 mt-auto border-t border-default/40 flex flex-wrap items-center justify-between gap-2'
          }"
        >
          <template #header>
            <div class="flex items-center justify-between gap-2 w-full">
              <div class="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <UIcon
                  :name="item.icon"
                  class="size-5"
                  aria-hidden="true"
                />
              </div>
              <UBadge
                v-if="item.badge"
                color="primary"
                variant="soft"
                size="sm"
                :label="item.badge"
              />
            </div>
          </template>

          <template #title>
            <h3 class="text-base sm:text-lg font-semibold text-highlighted">
              {{ item.title }}
            </h3>
          </template>

          <template #description>
            <p class="text-sm text-muted leading-relaxed">
              {{ item.description }}
            </p>
          </template>

          <template #footer>
            <UButton
              :to="item.to"
              :label="item.ctaLabel"
              color="neutral"
              variant="link"
              size="sm"
              trailingIcon="i-lucide-arrow-right"
              class="px-0"
            />
            <UButton
              v-if="item.contactService"
              to="/#contacto"
              label="Cotizar"
              :aria-label="`Cotizar ${item.title}`"
              color="primary"
              variant="soft"
              size="sm"
              icon="i-lucide-send"
              @click.prevent="goToContact(item.contactService)"
            />
          </template>
        </UPageCard>
      </Motion>
    </div>
  </UPageSection>
</template>
