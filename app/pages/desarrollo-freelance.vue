<script setup lang="ts">
const { global } = useAppConfig()
const { goToContact } = useContactIntent()

const title = 'Desarrollador de Sistemas Freelance en Ecuador | Nuxt, TypeScript, ERP y SRI'
const description = 'Christian Manuel López Camacho (RUC 0931048003001). Desarrollador de sistemas fullstack freelance con más de 9 años de experiencia en producción en Ecuador: ERPs, facturación SRI, APIs y aplicaciones web.'

useSeoMeta({
  title,
  ogTitle: title,
  titleTemplate: '%s',
  description,
  ogDescription: description
})

defineOgImage('Portfolio', {
  headline: 'Desarrollo Freelance Ecuador',
  title: 'Sistemas Web, ERP e Integraciones SRI',
  description
})

const { data: featuredProjects } = await useAsyncData('freelance-featured-projects', () =>
  queryCollection('projects').order('date', 'DESC').limit(4).all()
)

const breadcrumbs = [
  { label: 'Inicio', to: '/' },
  { label: 'Desarrollo Freelance', to: '/desarrollo-freelance' }
]

const capabilities = [
  {
    title: 'Sistemas Contables y ERP',
    description: 'Módulos de ventas, inventario, compras, cuentas por cobrar, nómina y reportes gerenciales adaptados a la operación real de tu negocio.',
    icon: 'i-lucide-calculator'
  },
  {
    title: 'Integraciones SRI y Firma XAdES-BES',
    description: 'Conexión directa con los Web Services del SRI, firmado digital de comprobantes XML, lectura masiva y agentes de impresión térmica.',
    icon: 'i-lucide-file-code-2'
  },
  {
    title: 'Aplicaciones Web Fullstack y APIs',
    description: 'Desarrollo extremo a extremo con Vue/Nuxt, Node.js, TypeScript y bases de datos MongoDB o MySQL listas para producción.',
    icon: 'i-lucide-layers'
  },
  {
    title: 'Modernización de Sistemas Heredados',
    description: 'Migración de plataformas legadas (PHP/jQuery) a arquitecturas mantenibles, optimización de consultas y soporte continuo.',
    icon: 'i-lucide-wrench'
  }
]

const stack = [
  'Vue 3 / Nuxt',
  'TypeScript',
  'Node.js',
  'PHP',
  'MongoDB',
  'MySQL',
  'Linux / Docker',
  'Web Services SRI / XAdES-BES'
]

const process = [
  {
    step: '1',
    title: 'Entiendo tu problema y objetivo',
    description: 'Revisamos los requerimientos de tu negocio, usuarios y flujos críticos por formulario o correo.'
  },
  {
    step: '2',
    title: 'Alcance y cotización transparente',
    description: 'Definimos arquitectura, entregables y cronograma por proyecto o por fases sin costos ocultos.'
  },
  {
    step: '3',
    title: 'Desarrollo y puesta en producción',
    description: 'Entregas iterativas verificables, pruebas reales y acompañamiento técnico tras el lanzamiento.'
  }
]

const faqItems = [
  {
    label: '¿Cómo puedo verificar tu experiencia y calidad técnica?',
    content: 'Puedes revisar mis sistemas en producción en el catálogo de proyectos y mi código abierto del ecosistema SRI directamente en github.com/clopezpro.'
  },
  {
    label: '¿Trabajas con empresas dentro y fuera de Ecuador?',
    content: 'Sí. Desarrollo proyectos a medida para empresas y comercios en todo Ecuador (especialmente soluciones con normativa SRI) y colaboraciones remotas en tecnologías Vue/Nuxt, TypeScript y Node.js.'
  },
  {
    label: '¿Emitimos factura formal por el servicio de desarrollo?',
    content: 'Sí. Todos los servicios profesionales de desarrollo se facturan electrónicamente bajo el RUC 0931048003001 (Christian Manuel López Camacho).'
  }
]

useHead({
  link: [
    {
      rel: 'canonical',
      href: 'https://clopezpro.com/desarrollo-freelance'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': breadcrumbs.map((item, idx) => ({
              '@type': 'ListItem',
              'position': idx + 1,
              'name': item.label,
              'item': `https://clopezpro.com${item.to}`
            }))
          },
          {
            '@type': 'Service',
            '@id': 'https://clopezpro.com/desarrollo-freelance#service',
            'name': 'Desarrollo de Sistemas Freelance en Ecuador',
            'serviceType': 'Desarrollo de Software Fullstack, ERP e Integraciones SRI',
            'provider': {
              '@id': 'https://clopezpro.com/#person'
            },
            'areaServed': {
              '@type': 'Country',
              'name': 'Ecuador'
            },
            'description': description
          },
          {
            '@type': 'FAQPage',
            'mainEntity': faqItems.map(item => ({
              '@type': 'Question',
              'name': item.label,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': item.content
              }
            }))
          }
        ]
      })
    }
  ]
})
</script>

<template>
  <UPage>
    <div class="pt-6 sm:pt-8">
      <AppBreadcrumbs :items="breadcrumbs" />
    </div>

    <UPageHero
      title="Desarrollador de Sistemas Freelance en Ecuador"
      description="Más de 9 años diseñando y manteniendo sistemas en producción para empresas reales. Trato directo sin agencias intermediarias, facturación electrónica formal bajo el RUC 0931048003001 y código verificable en GitHub."
      :ui="{
        container: 'pt-2 pb-10 sm:pb-14',
        title: 'text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-highlighted max-w-4xl mx-auto text-center',
        description: 'mt-4 text-base sm:text-lg text-muted max-w-2xl mx-auto text-center leading-relaxed'
      }"
    >
      <template #headline>
        <UBadge
          color="primary"
          variant="soft"
          size="lg"
          icon="i-lucide-code-2"
          :label="`+9 Años en Producción • RUC ${global.ruc}`"
        />
      </template>

      <template #links>
        <div class="flex flex-col items-center gap-4">
          <div class="flex flex-wrap items-center justify-center gap-3">
            <UButton
              to="#contacto"
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-send"
              label="Cotizar proyecto freelance"
              @click.prevent="goToContact('freelance')"
            />
            <UButton
              to="https://github.com/clopezpro"
              target="_blank"
              color="neutral"
              variant="subtle"
              size="lg"
              icon="i-simple-icons-github"
              label="Explorar GitHub"
            />
            <UButton
              to="/projects"
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-lucide-folder"
              label="Catálogo completo"
            />
          </div>

          <div class="flex flex-wrap items-center justify-center gap-2">
            <UBadge
              v-for="tech in stack"
              :key="tech"
              color="neutral"
              variant="subtle"
              size="md"
              :label="tech"
            />
          </div>
        </div>
      </template>
    </UPageHero>

    <UPageSection
      title="Áreas en las que puedo aportar a tu proyecto"
      description="Soluciones diseñadas desde cero o integradas a los flujos actuales de tu empresa."
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center',
        description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
      }"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Motion
          v-for="(item, idx) in capabilities"
          :key="item.title"
          :initial="{ opacity: 0, transform: 'translateY(16px)' }"
          :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ duration: 0.4, delay: 0.06 * idx, ease: 'easeOut' }"
          :inViewOptions="{ once: true }"
          class="flex"
        >
          <UPageCard
            as="article"
            variant="subtle"
            class="w-full"
            :ui="{
              container: 'p-4 sm:p-5',
              wrapper: 'w-full'
            }"
          >
            <template #body>
              <div class="flex items-start gap-3">
                <div class="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <UIcon
                    :name="item.icon"
                    class="size-5"
                    aria-hidden="true"
                  />
                </div>
                <div class="space-y-1">
                  <h3 class="text-sm sm:text-base font-semibold text-highlighted">
                    {{ item.title }}
                  </h3>
                  <p class="text-xs sm:text-sm text-muted leading-relaxed">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </template>
          </UPageCard>
        </Motion>
      </div>
    </UPageSection>

    <UPageSection
      v-if="featuredProjects?.length"
      title="Sistemas Reales en Producción"
      description="Algunos de los proyectos y herramientas desarrolladas que hoy operan en empresas y comunidades."
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center',
        description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
      }"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Motion
          v-for="(project, idx) in featuredProjects"
          :key="project.title"
          :initial="{ opacity: 0, transform: 'translateY(16px)' }"
          :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ duration: 0.4, delay: 0.06 * idx, ease: 'easeOut' }"
          :inViewOptions="{ once: true }"
          class="flex"
        >
          <UCard
            class="w-full ring-1 ring-default/20 overflow-hidden flex flex-col"
            :ui="{ body: 'p-0 flex flex-col h-full' }"
          >
            <div class="aspect-video overflow-hidden bg-default/10">
              <img
                :src="project.image"
                :alt="`Captura del sistema ${project.title}`"
                loading="lazy"
                class="w-full h-full object-cover object-top"
              >
            </div>
            <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <h3 class="text-base font-semibold text-highlighted">
                  {{ project.title }}
                </h3>
                <p class="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">
                  {{ project.description }}
                </p>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-default/30">
                <div class="flex flex-wrap gap-1">
                  <UBadge
                    v-for="tag in project.tags.slice(0, 3)"
                    :key="tag"
                    size="xs"
                    color="neutral"
                    variant="soft"
                    :label="tag"
                  />
                </div>
                <ULink
                  v-if="project.url && project.url !== '#'"
                  :to="project.url"
                  target="_blank"
                  :aria-label="`Ver sistema ${project.title}`"
                  class="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>Ver sistema</span>
                  <UIcon
                    name="i-lucide-external-link"
                    class="size-3.5"
                    aria-hidden="true"
                  />
                </ULink>
              </div>
            </div>
          </UCard>
        </Motion>
      </div>

      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <UButton
          to="/projects"
          color="neutral"
          variant="subtle"
          label="Ver todos los proyectos"
          trailingIcon="i-lucide-arrow-right"
        />
        <UButton
          to="/facturador"
          color="neutral"
          variant="ghost"
          label="Conocer Facturador ERP"
        />
        <UButton
          to="/firma-electronica-ecuador"
          color="neutral"
          variant="ghost"
          label="Firmas Electrónicas"
        />
      </div>
    </UPageSection>

    <UPageSection
      title="Forma de Trabajo"
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center'
      }"
    >
      <ol class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <li
          v-for="(item, idx) in process"
          :key="item.step"
          class="flex"
        >
          <Motion
            :initial="{ opacity: 0, transform: 'translateY(16px)' }"
            :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
            :transition="{ duration: 0.4, delay: 0.08 * idx, ease: 'easeOut' }"
            :inViewOptions="{ once: true }"
            class="w-full rounded-xl border border-default/60 bg-elevated/30 p-5 flex items-start gap-3"
          >
            <span class="size-7 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center shrink-0">
              {{ item.step }}
            </span>
            <div class="space-y-1">
              <h3 class="text-sm font-semibold text-highlighted">
                {{ item.title }}
              </h3>
              <p class="text-xs sm:text-sm text-muted leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </Motion>
        </li>
      </ol>
    </UPageSection>

    <UPageSection
      title="Preguntas Frecuentes sobre Desarrollo Freelance"
      :ui="{
        container: 'py-8 sm:py-12 gap-6',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center'
      }"
    >
      <UAccordion
        trailingIcon="i-lucide-plus"
        :items="faqItems"
        :unmountOnHide="false"
        :ui="{
          item: 'border-none',
          trigger: 'mb-2 border-0 group px-4 transform-gpu rounded-lg bg-elevated/60 will-change-transform hover:bg-muted/50 text-base',
          trailingIcon: 'group-data-[state=closed]:rotate-0 group-data-[state=open]:rotate-135 text-base text-muted'
        }"
      >
        <template #body="{ item }">
          <p class="px-4 pb-3 text-sm text-muted leading-relaxed">
            {{ item.content }}
          </p>
        </template>
      </UAccordion>
    </UPageSection>

    <LandingContactCTA defaultService="freelance" />
  </UPage>
</template>
