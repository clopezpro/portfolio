<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'
import type { ContactServiceId } from '#shared/types/contact'

type HeroLink = NonNullable<IndexCollectionItem['hero']>['links'][number]

const { footer, global } = useAppConfig()
const { goToContact } = useContactIntent()

defineProps<{
  page: IndexCollectionItem
}>()

function toButtonProps(link: HeroLink) {
  const { contactService: _service, ...buttonProps } = link
  return buttonProps
}

function handleHeroClick(event: MouseEvent, to?: string, contactService?: ContactServiceId) {
  if (contactService || to === '#contacto') {
    event.preventDefault()
    goToContact(contactService)
  }
}
</script>

<template>
  <UPageHero
    :ui="{
      headline: 'flex items-center justify-center',
      title: 'text-shadow-md max-w-3xl lg:max-w-4xl mx-auto leading-tight sm:leading-snug',
      links: 'mt-4 flex-col justify-center items-center'
    }"
  >
    <template #headline>
      <Motion
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: 0.1
        }"
      >
        <UColorModeAvatar
          class="size-20 ring ring-default ring-offset-3 ring-offset-bg"
          :light="global.picture?.light!"
          :dark="global.picture?.dark!"
          :alt="global.picture?.alt!"
        />
      </Motion>
    </template>

    <template #title>
      <Motion
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: 0.1
        }"
      >
        {{ page.title }}
      </Motion>
    </template>

    <template #description>
      <Motion
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: 0.3
        }"
      >
        {{ page.description }}
      </Motion>
    </template>

    <template #links>
      <Motion
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: 0.5
        }"
      >
        <div class="flex flex-col items-center gap-3">
          <div
            v-if="page.hero?.links?.length"
            class="flex flex-wrap items-center justify-center gap-3"
          >
            <UButton
              v-for="(link, idx) in page.hero.links"
              :key="idx"
              v-bind="toButtonProps(link)"
              size="md"
              @click="(e: MouseEvent) => handleHeroClick(e, link.to, link.contactService)"
            />
          </div>

          <div class="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-muted">
            <span class="inline-flex items-center gap-1.5 text-toned font-medium">
              <span
                class="relative flex size-2"
                aria-hidden="true"
              >
                <span
                  class="absolute inline-flex size-full rounded-full opacity-75"
                  :class="global.available ? 'bg-success motion-ping' : 'bg-error'"
                />
                <span
                  class="relative inline-flex size-2 rounded-full"
                  :class="global.available ? 'bg-success' : 'bg-error'"
                />
              </span>
              <span>{{ global.available ? 'Disponible' : 'Ocupado' }}</span>
            </span>
            <span aria-hidden="true">•</span>
            <span class="font-medium text-highlighted">{{ global.legalName }}</span>
            <span aria-hidden="true">•</span>
            <span>RUC: <strong class="text-highlighted font-medium">{{ global.ruc }}</strong></span>
            <span aria-hidden="true">•</span>
            <span>{{ global.location }}</span>
          </div>
        </div>
      </Motion>

      <div class="gap-x-3 inline-flex mt-3">
        <Motion
          v-for="(link, index) of footer?.links"
          :key="index"
          :initial="{
            scale: 1.1,
            opacity: 0,
            filter: 'blur(20px)'
          }"
          :animate="{
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)'
          }"
          :transition="{
            duration: 0.6,
            delay: 0.5 + index * 0.1
          }"
        >
          <UButton
            v-bind="{ size: 'md', color: 'neutral', variant: 'ghost', ...link }"
          />
        </Motion>
      </div>
    </template>
  </UPageHero>
</template>
