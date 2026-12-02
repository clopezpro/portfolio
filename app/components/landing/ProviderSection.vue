<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

const { global } = useAppConfig()

const props = defineProps<{
  provider: NonNullable<IndexCollectionItem['provider']>
}>()

const resolvedCtaLinks = computed(() =>
  (props.provider.ctaLinks ?? []).map(link => resolveActionLink(link, global.whatsapp))
)
</script>

<template>
  <UPageSection
    id="facturador"
    :title="provider.title"
    :description="provider.description"
    :ui="{
      container: 'py-12 sm:py-16',
      title: 'text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-highlighted max-w-3xl mx-auto text-center',
      description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
    }"
  >
    <template #headline>
      <div class="border border-accented w-fit rounded-xl gap-1.5 flex items-center text-xl sm:text-2xl font-medium px-3 py-1">
        <UIcon
          name="i-lucide-badge-check"
          class="size-6 sm:size-7 text-info"
          aria-hidden="true"
        />
        <span>{{ provider.badge || 'Acreditación Oficial SRI' }}</span>
      </div>
    </template>

    <div>
      <div class="flex flex-wrap items-center justify-center gap-2.5">
        <UBadge
          color="neutral"
          variant="subtle"
          size="md"
          :label="`RUC: ${provider.ruc}`"
        />
        <UBadge
          color="neutral"
          variant="subtle"
          size="md"
          :label="`Resolución ${provider.resolution}`"
        />
      </div>

      <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          v-if="provider.features?.length"
          class="lg:col-span-5 flex flex-wrap lg:flex-col items-center lg:items-stretch justify-center gap-2.5"
        >
          <div
            v-for="(feature, idx) in provider.features"
            :key="idx"
            :title="feature.title"
            class="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 border border-accented bg-elevated/30 text-sm"
          >
            <UIcon
              v-if="feature.icon"
              :name="feature.icon"
              class="size-5 text-primary shrink-0"
              aria-hidden="true"
            />
            <span>{{ feature.label }}</span>
          </div>
        </div>

        <div class="lg:col-span-7 flex flex-col gap-4">
          <UCard
            class="ring-1 ring-default/20 bg-default/5"
            :ui="{
              body: 'p-5 sm:p-6 space-y-5'
            }"
          >
            <div
              v-if="provider.systemImage"
              class="overflow-hidden rounded-lg ring-1 ring-default/15"
            >
              <img
                :src="provider.systemImage"
                :alt="`Interfaz del sistema ${provider.systemName}`"
                class="w-full h-44 sm:h-52 object-cover object-top hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              >
            </div>

            <ul
              v-if="provider.trustPoints?.length"
              role="list"
              class="space-y-2"
            >
              <li
                v-for="(point, pIdx) in provider.trustPoints"
                :key="pIdx"
                class="flex items-start gap-2"
              >
                <UIcon
                  name="i-lucide-circle-check"
                  class="size-4 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span class="text-xs sm:text-sm text-toned leading-relaxed">{{ point }}</span>
              </li>
            </ul>

            <div
              v-if="provider.posNote"
              class="rounded-lg bg-elevated/60 border border-default p-3 flex items-start gap-2.5 text-xs sm:text-sm text-toned"
            >
              <UIcon
                name="i-lucide-store"
                class="size-4 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{{ provider.posNote }}</span>
            </div>

            <div
              v-if="resolvedCtaLinks.length"
              class="flex flex-wrap items-center gap-3 pt-1"
            >
              <UButton
                v-for="(link, idx) in resolvedCtaLinks"
                :key="idx"
                v-bind="link"
                size="md"
              />
            </div>
          </UCard>
        </div>
      </div>
    </div>
  </UPageSection>
</template>
