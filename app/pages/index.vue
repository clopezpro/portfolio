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
  title: page.value?.title || 'Hola, soy Christian López, desarrollador de sistemas en Ecuador',
  description: page.value?.description || 'Proveedor autorizado de Firmas Electrónicas (RUC 0931048003001), autor y único distribuidor de Facturador ERP y desarrollador freelance.',
  avatar: '/dark-profile.png'
})

const faqEntities = computed(() =>
  (page.value?.faq?.categories ?? []).flatMap(category =>
    category.questions.map(q => ({
      '@type': 'Question',
      'name': q.label,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': q.content
      }
    }))
  )
)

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
            'alternateName': [
              'Christian Manuel López Camacho',
              'clopezpro'
            ],
            'taxID': '0931048003001',
            'identifier': '0931048003001',
            'email': 'clopezpro@outlook.com',
            'image': 'https://clopezpro.com/dark-profile.png',
            'url': 'https://clopezpro.com',
            'address': {
              '@type': 'PostalAddress',
              'addressCountry': 'EC'
            },
            'sameAs': [
              'https://github.com/clopezpro',
              'https://x.com/dev_clopez',
              'https://facturador.clopezpro.com'
            ],
            'jobTitle': 'Desarrollador de Sistemas Freelance, Autor y Único Distribuidor de Facturador ERP y Proveedor Autorizado de Firmas Electrónicas',
            'description': 'Christian Manuel López Camacho (RUC 0931048003001). Desarrollador fullstack de sistemas con más de 9 años de experiencia en Ecuador, proveedor autorizado de firmas electrónicas acreditadas por ARCOTEL, autor y único distribuidor oficial de Facturador ERP bajo resolución SRI No. NAC-DGERCGC26-00000027 y disponible para proyectos freelance.',
            'knowsAbout': [
              'Firmas Electrónicas Ecuador',
              'Certificación Digital ARCOTEL',
              'Proveedor Autorizado RUC 0931048003001',
              'Facturador ERP',
              'Facturación Electrónica SRI Ecuador',
              'Plan de Contingencia Offline SRI',
              'Resolución No. NAC-DGERCGC26-00000027',
              'Desarrollo de Software Freelance',
              'Sistemas ERP y Software Contable',
              'Vue, Nuxt y TypeScript',
              'Firma Electrónica XAdES-BES'
            ]
          },
          {
            '@type': 'ProfessionalService',
            '@id': 'https://clopezpro.com/#service',
            'name': 'Christian López — Firmas Electrónicas, Facturador ERP y Desarrollo Web',
            'legalName': 'Christian Manuel López Camacho',
            'taxID': '0931048003001',
            'identifier': '0931048003001',
            'email': 'clopezpro@outlook.com',
            'url': 'https://clopezpro.com',
            'founder': {
              '@id': 'https://clopezpro.com/#person'
            },
            'address': {
              '@type': 'PostalAddress',
              'addressCountry': 'EC'
            },
            'areaServed': {
              '@type': 'Country',
              'name': 'Ecuador'
            },
            'description': 'Proveedor autorizado de firmas electrónicas al instante en Ecuador (ARCOTEL), autor y único distribuidor oficial de Facturador ERP (licencias mensuales o anuales con app de escritorio de contingencia) y desarrollo de sistemas freelance bajo el RUC 0931048003001.',
            'hasOfferCatalog': {
              '@type': 'OfferCatalog',
              'name': 'Servicios Profesionales en Ecuador',
              'itemListElement': [
                {
                  '@type': 'Offer',
                  'url': 'https://clopezpro.com/firma-electronica-ecuador',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Firma Electrónica en Ecuador',
                    'description': 'Emisión al instante en archivo .p12 para Persona Natural o Compañía con respaldo de entidad certificadora acreditada por ARCOTEL.'
                  }
                },
                {
                  '@type': 'Offer',
                  'url': 'https://clopezpro.com/facturador',
                  'itemOffered': {
                    '@type': 'SoftwareApplication',
                    'name': 'Facturador ERP',
                    'applicationCategory': 'BusinessApplication',
                    'operatingSystem': 'Web, Windows (App de Escritorio de Contingencia)',
                    'description': 'Facturación electrónica directa al SRI (Res. NAC-DGERCGC26-00000027), inventario, POS y plan de contingencia offline con licencias mensuales o anuales de distribución oficial exclusiva.'
                  }
                },
                {
                  '@type': 'Offer',
                  'url': 'https://clopezpro.com/desarrollo-freelance',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Desarrollo de Sistemas Freelance',
                    'description': 'Sistemas web a medida, software contable/ERP, APIs e integraciones con el SRI.'
                  }
                }
              ]
            }
          },
          {
            '@type': 'SoftwareApplication',
            '@id': 'https://facturador.clopezpro.com/#software',
            'name': 'Facturador ERP',
            'applicationCategory': 'BusinessApplication',
            'operatingSystem': 'Web, Windows (App de Escritorio de Contingencia)',
            'url': 'https://facturador.clopezpro.com',
            'author': {
              '@id': 'https://clopezpro.com/#person'
            },
            'offers': {
              '@type': 'Offer',
              'priceCurrency': 'USD',
              'seller': {
                '@id': 'https://clopezpro.com/#service'
              },
              'description': 'Licencias mensuales o anuales de Facturador ERP para facturación electrónica directa ante el SRI, distribución oficial exclusiva bajo el RUC 0931048003001 y aplicación de escritorio de contingencia offline.'
            }
          },
          ...(faqEntities.value.length
            ? [{
                '@type': 'FAQPage',
                '@id': 'https://clopezpro.com/#faq',
                'mainEntity': faqEntities.value
              }]
            : [])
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
      v-if="page.quickServices"
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingServicesOverview :quickServices="page.quickServices" />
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
      <LandingAbout :page />
    </Motion>

    <Motion
      v-if="page.experience"
      :initial="{ opacity: 0, transform: 'translateY(24px)' }"
      :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      :inViewOptions="{ once: true }"
    >
      <LandingWorkExperience :page />
    </Motion>

    <div class="deferred-section">
      <Motion
        :initial="{ opacity: 0, transform: 'translateY(24px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.6, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
      >
        <LandingProjectsCarousel />
      </Motion>
    </div>

    <div class="deferred-section">
      <Motion
        :initial="{ opacity: 0, transform: 'translateY(24px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.6, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
      >
        <LandingTestimonials :page />
      </Motion>
    </div>

    <div class="deferred-section">
      <Motion
        v-if="page.faq"
        :initial="{ opacity: 0, transform: 'translateY(24px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.6, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
      >
        <LandingFAQ :page />
      </Motion>
    </div>

    <div class="deferred-section">
      <Motion
        :initial="{ opacity: 0, transform: 'translateY(24px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.6, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
      >
        <LandingBlog :page />
      </Motion>
    </div>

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
