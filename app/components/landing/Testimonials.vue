<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const isPaused = ref(false)
const carouselRef = useTemplateRef('carouselRef')

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    isPaused.value = true
  }
})

function togglePause() {
  isPaused.value = !isPaused.value
  const plugin = carouselRef.value?.emblaApi?.plugins()?.autoplay as
    | { stop?: () => void, play?: () => void }
    | undefined
  if (isPaused.value) {
    plugin?.stop?.()
  } else {
    plugin?.play?.()
  }
}
</script>

<template>
  <UPageSection
    :ui="{
      container: 'px-0 pt-0!'
    }"
  >
    <div class="flex justify-end mb-2 px-4 sm:px-0">
      <UButton
        type="button"
        size="xs"
        color="neutral"
        variant="subtle"
        :icon="isPaused ? 'i-lucide-play' : 'i-lucide-pause'"
        :label="isPaused ? 'Reanudar testimonios' : 'Pausar testimonios'"
        @click="togglePause"
      />
    </div>

    <UCarousel
      ref="carouselRef"
      v-slot="{ item }"
      :items="page.testimonials"
      :autoplay="isPaused ? false : { delay: 4000, stopOnMouseEnter: true }"
      loop
      dots
      :ui="{
        viewport: '-mx-4 sm:-mx-12 lg:-mx-16 bg-elevated/50 max-w-(--ui-container)'
      }"
    >
      <UPageCTA
        :description="item.quote"
        variant="naked"
        class="rounded-none"
        :ui="{
          container: 'sm:py-12 lg:py-12 sm:gap-8',
          description: 'text-base! text-balance before:content-[open-quote] before:text-5xl lg:before:text-7xl before:inline-block before:text-dimmed before:absolute before:-ml-6 lg:before:-ml-10 before:-mt-2 lg:before:-mt-4 after:content-[close-quote] after:text-5xl lg:after:text-7xl after:inline-block after:text-dimmed after:absolute after:mt-1 lg:after:mt-0 after:ml-1 lg:after:ml-2'
        }"
      >
        <UUser
          v-bind="item.author"
          size="xl"
          class="justify-center"
        />
      </UPageCTA>
    </UCarousel>
  </UPageSection>
</template>
