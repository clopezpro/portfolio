<script setup lang="ts">
const { data: page } = await useAsyncData('about', () => {
  return queryCollection('about').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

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
      href: 'https://clopezpro.com/about'
    }
  ]
})

defineOgImage('Portfolio', { title, description })

const breadcrumbs = [
  { label: 'Inicio', to: '/' },
  { label: 'Sobre mí', to: '/about' }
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
      orientation="horizontal"
      :ui="{
        container: 'lg:flex sm:flex-row items-center',
        title: 'mx-0! text-left',
        description: 'mx-0! text-left',
        links: 'justify-start'
      }"
    >
      <UColorModeAvatar
        class="sm:rotate-4 size-36 rounded-lg ring ring-default ring-offset-3 ring-offset-bg"
        :light="global.picture?.light!"
        :dark="global.picture?.dark!"
        :alt="global.picture?.alt!"
      />
    </UPageHero>
    <UPageSection
      :ui="{
        container: 'pt-0!'
      }"
    >
      <div class="max-w-3xl space-y-6 text-base text-muted leading-relaxed">
        <MDC :value="page.content" />
      </div>

      <div class="mt-8 rounded-xl border border-default bg-elevated/40 p-5 sm:p-6 max-w-3xl space-y-4">
        <div class="space-y-1">
          <h2 class="text-base sm:text-lg font-semibold text-highlighted">
            Respaldo profesional y servicios en Ecuador
          </h2>
          <p class="text-xs sm:text-sm text-muted leading-relaxed">
            Opero formalmente como <strong class="text-highlighted">{{ global.legalName }}</strong> (RUC <strong class="text-highlighted">{{ global.ruc }}</strong>): proveedor autorizado de firmas electrónicas en Ecuador (ARCOTEL), autor y único distribuidor oficial del sistema contable Facturador ERP (Res. SRI {{ global.sriResolution }}) y desarrollador de sistemas freelance.
          </p>
        </div>

        <div class="flex flex-wrap gap-2.5">
          <UButton
            to="/firma-electronica-ecuador"
            color="neutral"
            variant="subtle"
            size="sm"
            icon="i-lucide-signature"
            label="Firmas Electrónicas"
          />
          <UButton
            to="/facturador"
            color="neutral"
            variant="subtle"
            size="sm"
            icon="i-lucide-receipt"
            label="Facturador ERP"
          />
          <UButton
            to="/desarrollo-freelance"
            color="neutral"
            variant="subtle"
            size="sm"
            icon="i-lucide-code-2"
            label="Desarrollo Freelance"
          />
          <UButton
            to="/#contacto"
            color="primary"
            variant="soft"
            size="sm"
            icon="i-lucide-send"
            label="Enviar consulta"
          />
        </div>
      </div>

      <div class="py-8">
        <div class="flex flex-row justify-center items-center py-4 -space-x-6 sm:-space-x-8 overflow-x-auto max-w-full px-4">
          <PolaroidItem
            v-for="(image, index) in page.images"
            :key="index"
            :image="image"
            :index="index"
          />
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>
