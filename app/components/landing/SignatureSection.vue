<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  signature: NonNullable<IndexCollectionItem['signature']>
}>()
</script>

<template>
  <UPageSection
    id="firmas-electronicas"
    :title="signature.title"
    :description="signature.description"
    :ui="{
      container: 'py-12 sm:py-16',
      title: 'text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-highlighted max-w-3xl mx-auto text-center',
      description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
    }"
  >
    <template #headline>
      <div class="border border-accented w-fit rounded-xl gap-1.5 flex items-center text-xl sm:text-2xl font-medium px-3 py-1">
        <UIcon
          name="i-lucide-signature"
          class="size-6 sm:size-7 text-primary"
          aria-hidden="true"
        />
        <span>{{ signature.badge || 'Firmas Electrónicas' }}</span>
      </div>
    </template>

    <div>
      <div
        v-if="signature.highlights?.length"
        class="flex flex-wrap items-center justify-center gap-2.5"
      >
        <UBadge
          v-for="(item, idx) in signature.highlights"
          :key="idx"
          color="neutral"
          variant="subtle"
          size="lg"
          :icon="item.icon"
          :label="item.label"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <UPageCard
          v-for="(plan, idx) in signature.plans"
          :key="idx"
          as="article"
          :title="plan.title"
          :description="plan.description"
          variant="subtle"
          spotlight
          spotlightColor="primary"
          :ui="{
            header: 'w-full mb-3',
            wrapper: 'w-full',
            footer: 'w-full pt-4 mt-auto border-t border-default/50'
          }"
        >
          <template #header>
            <div class="flex items-center justify-between gap-2 w-full">
              <div class="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <UIcon
                  :name="plan.icon"
                  class="size-5"
                  aria-hidden="true"
                />
              </div>
              <UBadge
                v-if="plan.badge"
                color="primary"
                variant="soft"
                size="sm"
                :label="plan.badge"
              />
            </div>
          </template>

          <template #title>
            <h3>{{ plan.title }}</h3>
          </template>

          <template #footer>
            <ul
              role="list"
              class="space-y-2"
            >
              <li
                v-for="(feature, fIdx) in plan.features"
                :key="fIdx"
                class="flex items-start gap-2"
              >
                <UIcon
                  name="i-lucide-circle-check"
                  class="size-4 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span class="text-sm text-toned">{{ feature }}</span>
              </li>
            </ul>
          </template>
        </UPageCard>
      </div>

      <div
        v-if="signature.trustNote || signature.ctaLinks?.length"
        class="mt-8 flex flex-col items-center gap-4 text-center"
      >
        <p
          v-if="signature.trustNote"
          class="text-xs sm:text-sm text-muted flex items-center justify-center gap-1.5"
        >
          <UIcon
            name="i-lucide-lock"
            class="size-4 text-primary shrink-0"
            aria-hidden="true"
          />
          <span>{{ signature.trustNote }}</span>
        </p>

        <div
          v-if="signature.ctaLinks?.length"
          class="flex flex-wrap items-center justify-center gap-3"
        >
          <UButton
            v-for="(link, idx) in signature.ctaLinks"
            :key="idx"
            v-bind="link"
            size="md"
          />
        </div>
      </div>
    </div>
  </UPageSection>
</template>
