<script setup lang="ts">
const { data: projects } = await useAsyncData('landing-projects-carousel', () =>
  queryCollection('projects').order('date', 'DESC').all()
)

const isPaused = ref(false)
const carouselRef = useTemplateRef('carouselRef')

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    isPaused.value = true
  }
})

function togglePause() {
  isPaused.value = !isPaused.value
  const plugin = carouselRef.value?.emblaApi?.plugins()?.autoScroll as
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
    v-if="projects && projects.length"
    :ui="{
      container: 'py-12 sm:py-16'
    }"
  >
    <template #headline>
      <UBadge
        color="neutral"
        variant="subtle"
        size="lg"
        class="gap-1.5 font-medium px-3 py-1"
      >
        <UIcon
          name="i-lucide-layout-grid"
          class="size-4"
          aria-hidden="true"
        />
        <span>Portafolio de software y Proyectos</span>
      </UBadge>
    </template>

    <template #title>
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-highlighted max-w-3xl mx-auto text-center">
        Sistemas y Soluciones en Producción
      </h2>
    </template>

    <template #description>
      <div class="flex flex-col items-center gap-3 mt-2">
        <p class="text-muted text-center max-w-2xl mx-auto text-sm sm:text-base">
          Plataformas web empresariales, herramientas de integración fiscal con el SRI y software desarrollado a medida.
        </p>
        <UButton
          type="button"
          size="xs"
          color="neutral"
          variant="subtle"
          :icon="isPaused ? 'i-lucide-play' : 'i-lucide-pause'"
          :label="isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'"
          @click="togglePause"
        />
      </div>
    </template>

    <div class="relative mt-8 -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden">
      <div class="pointer-events-none absolute inset-y-0 start-0 w-20 sm:w-36 lg:w-48 bg-gradient-to-r rtl:bg-gradient-to-l from-default via-default/70 to-transparent z-10" />
      <div class="pointer-events-none absolute inset-y-0 end-0 w-20 sm:w-36 lg:w-48 bg-gradient-to-l rtl:bg-gradient-to-r from-default via-default/70 to-transparent z-10" />

      <UCarousel
        ref="carouselRef"
        v-slot="{ item: project }"
        :items="projects"
        loop
        dragFree
        :autoScroll="isPaused ? false : { speed: 0.8, stopOnMouseEnter: true, stopOnInteraction: false }"
        :ui="{
          viewport: 'overflow-hidden py-4',
          container: 'flex items-stretch',
          item: 'basis-auto shrink-0 px-3'
        }"
      >
        <div class="w-72 sm:w-84 shrink-0 group h-full">
          <UCard
            class="h-full ring-1 ring-default/15 hover:ring-primary/40 transition-all duration-300 bg-default/5 hover:bg-default/10 overflow-hidden flex flex-col"
            :ui="{
              body: 'p-0 flex flex-col h-full'
            }"
          >
            <div class="relative overflow-hidden aspect-video bg-default/10">
              <img
                :src="project.image"
                :alt="`Captura del sistema ${project.title}`"
                class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              >
            </div>

            <div class="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <h3 class="font-bold text-base text-highlighted group-hover:text-primary transition-colors line-clamp-1">
                  {{ project.title }}
                </h3>
                <p class="text-xs text-muted mt-1.5 line-clamp-2 leading-relaxed">
                  {{ project.description }}
                </p>
              </div>

              <div class="flex items-center justify-between pt-3 border-t border-default/10 gap-2">
                <div class="flex flex-wrap gap-1">
                  <UBadge
                    v-for="tag in project.tags.slice(0, 2)"
                    :key="tag"
                    size="xs"
                    color="neutral"
                    variant="soft"
                  >
                    {{ tag }}
                  </UBadge>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <ULink
                    v-if="project.repoUrl"
                    :to="project.repoUrl"
                    target="_blank"
                    :aria-label="`Ver código de ${project.title} en GitHub`"
                    class="text-xs font-medium text-muted hover:text-highlighted flex items-center gap-1"
                  >
                    <UIcon
                      name="i-simple-icons-github"
                      class="size-3.5"
                      aria-hidden="true"
                    />
                  </ULink>

                  <ULink
                    v-if="project.url && project.url !== '#'"
                    :to="project.url"
                    target="_blank"
                    :aria-label="`Ver sistema ${project.title}`"
                    class="text-xs font-medium text-primary flex items-center gap-1 hover:underline"
                  >
                    <span>Ver sistema</span>
                    <UIcon
                      name="i-lucide-external-link"
                      class="size-3.5"
                      aria-hidden="true"
                    />
                  </ULink>
                  <span
                    v-else
                    class="text-xs text-muted"
                  >
                    En producción
                  </span>
                </div>
              </div>
            </div>
          </UCard>
        </div>
      </UCarousel>
    </div>

    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <UButton
        to="/projects"
        color="neutral"
        variant="subtle"
        size="md"
        label="Ver catálogo completo de proyectos"
        trailingIcon="i-lucide-arrow-right"
      />
      <UButton
        to="https://github.com/clopezpro"
        target="_blank"
        color="neutral"
        variant="outline"
        size="md"
        icon="i-simple-icons-github"
        label="Ver GitHub"
      />
    </div>
  </UPageSection>
</template>
