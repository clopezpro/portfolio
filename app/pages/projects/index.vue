<script setup lang="ts">
const { data: page } = await useAsyncData('projects-page', () => {
  return queryCollection('pages').path('/projects').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: projects } = await useAsyncData('projects', () => {
  return queryCollection('projects').order('date', 'DESC').all()
})

const { global } = useAppConfig()

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: 'https://clopezpro.com/projects'
    }
  ]
})

defineOgImage('Portfolio', { title, description })

const breadcrumbs = [
  { label: 'Inicio', to: '/' },
  { label: 'Proyectos', to: '/projects' }
]
</script>

<template>
  <UPage v-if="page">
    <div class="pt-6 sm:pt-8">
      <AppBreadcrumbs :items="breadcrumbs" />
    </div>

    <UPageHero
      :title="page.title"
      :description="page.description"
      :links="page.links"
      :ui="{
        title: 'mx-0! text-left',
        description: 'mx-0! text-left',
        links: 'justify-start'
      }"
    >
      <template #links>
        <div
          v-if="page.links"
          class="flex flex-wrap items-center gap-2.5"
        >
          <UButton
            v-if="page.links[0]"
            v-bind="page.links[0]"
            :to="page.links[0].to || '/#contacto'"
          />
          <UButton
            v-if="page.links[1]"
            v-bind="page.links[1]"
            :to="page.links[1].to || `mailto:${global.email}`"
          />
          <UButton
            to="https://github.com/clopezpro"
            target="_blank"
            color="neutral"
            variant="outline"
            icon="i-simple-icons-github"
            label="Ver GitHub"
          />
        </div>
      </template>
    </UPageHero>
    <UPageSection
      :ui="{
        container: 'pt-0!'
      }"
    >
      <Motion
        v-for="(project, index) in projects"
        :key="project.title"
        :initial="{ opacity: 0, transform: 'translateY(10px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ delay: 0.1 * index }"
        :inViewOptions="{ once: true }"
      >
        <UPageCard
          :title="project.title"
          :description="project.description"
          orientation="horizontal"
          variant="naked"
          :reverse="index % 2 === 1"
          class="group"
          :ui="{
            wrapper: 'max-sm:order-last'
          }"
        >
          <template #leading>
            <span class="text-sm text-muted">
              {{ new Date(project.date).getFullYear() }}
            </span>
          </template>
          <template #footer>
            <div class="flex flex-wrap items-center gap-4">
              <ULink
                v-if="project.url && project.url !== '#'"
                :to="project.url"
                target="_blank"
                :aria-label="`Ver proyecto ${project.title}`"
                class="text-sm text-primary flex items-center gap-1 hover:underline"
              >
                <span>Ver proyecto</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-4 text-primary transition-all group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ULink>
              <span
                v-else
                class="text-xs text-muted"
              >
                Sistema privado en producción
              </span>

              <ULink
                v-if="project.repoUrl"
                :to="project.repoUrl"
                target="_blank"
                :aria-label="`Código de ${project.title} en GitHub`"
                class="text-sm text-muted hover:text-highlighted flex items-center gap-1.5"
              >
                <UIcon
                  name="i-simple-icons-github"
                  class="size-4"
                  aria-hidden="true"
                />
                <span>Código en GitHub</span>
              </ULink>
            </div>
          </template>
          <img
            :src="project.image"
            :alt="`Captura del sistema ${project.title}`"
            class="object-cover w-full h-48 rounded-lg"
            loading="lazy"
          >
        </UPageCard>
      </Motion>
    </UPageSection>
  </UPage>
</template>
