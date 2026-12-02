<script setup lang="ts">
const { data: page } = await useAsyncData('index', () => {
  return queryCollection('index').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  ogTitle: title,
  titleTemplate: '%s',
  description,
  ogDescription: description
})

defineOgImage('HomePreview', {
  title: page.value?.title || 'Hola, soy Christian López, desarrollador de software',
  description: page.value?.description || 'Con más de 9 años de experiencia en desarrollo de software contable fullstack vía Nuxt, TypeScript, PHP y entornos Linux.',
  avatar: '/dark-profile.png'
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: 'https://clopezpro.com'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': 'https://clopezpro.com/#person',
            'name': 'Christian López',
            'legalName': 'Christian Manuel Lopez Camacho',
            'taxID': '0931048003001',
            'identifier': '0931048003001',
            'url': 'https://clopezpro.com',
            'jobTitle': 'Desarrollador de software y Proveedor Autorizado SRI',
            'description': 'Desarrollador de software empresariales, software contable y facturación electrónica en Ecuador bajo el RUC 0931048003001 según resolución No. NAC-DGERCGC26-00000027. Desarrollador y titular del sistema Facturador.',
            'knowsAbout': [
              'Desarrollo de software Empresariales',
              'Sistemas ERP y Software Contable',
              'Facturación Electrónica SRI Ecuador',
              'Servicios Web SRI',
              'Resolución No. NAC-DGERCGC26-00000027',
              'RUC 0931048003001',
              'Arquitectura de Software Nuxt y TypeScript',
              'Firma Electrónica XAdES-BES',
              'Emisión de Firmas Electrónicas'
            ]
          },
          {
            '@type': 'ProfessionalService',
            '@id': 'https://clopezpro.com/#service',
            'name': 'Christian López - Proveedor Facturación SRI',
            'legalName': 'Christian Manuel Lopez Camacho',
            'taxID': '0931048003001',
            'identifier': '0931048003001',
            'url': 'https://clopezpro.com',
            'founder': {
              '@id': 'https://clopezpro.com/#person'
            },
            'areaServed': {
              '@type': 'Country',
              'name': 'Ecuador'
            },
            'description': 'Servicios profesionales de desarrollo de software contable, facturación electrónica autorizada por el SRI y emisión al instante de firmas electrónicas para personas naturales y compañías en Ecuador bajo el RUC 0931048003001.'
          },
          {
            '@type': 'SoftwareApplication',
            '@id': 'https://facturador.clopezpro.com/#software',
            'name': 'Facturador',
            'applicationCategory': 'BusinessApplication',
            'operatingSystem': 'Web',
            'url': 'https://facturador.clopezpro.com',
            'offers': {
              '@type': 'Offer',
              'seller': {
                '@id': 'https://clopezpro.com/#service'
              },
              'description': 'Licencias de software para emisión de facturación electrónica directa y gestión contable autorizada ante el SRI.'
            }
          }
        ]
      })
    }
  ]
})
</script>

<template>
  <UPage v-if="page">
    <LandingHero :page />

    <Motion
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingAbout :page />
    </Motion>

    <Motion
      v-if="page.provider"
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingProviderSection :provider="page.provider" />
    </Motion>

    <Motion
      v-if="page.signature"
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingSignatureSection :signature="page.signature" />
    </Motion>

    <Motion
      v-if="page.clients"
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingClients :clients="page.clients" />
    </Motion>

    <Motion
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingProjectsCarousel />
    </Motion>

    <Motion
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingTestimonials :page />
    </Motion>

    <Motion
      v-if="page.faq"
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingFAQ :page />
    </Motion>

    <Motion
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingBlog :page />
    </Motion>

    <Motion
      v-if="page.contact"
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingContactCTA :contact="page.contact" />
    </Motion>
  </UPage>
</template>
