<script setup lang="ts">
const appConfig = useAppConfig()
const globalConfig = computed(() => appConfig.global)
const { goToContact } = useContactIntent()

const title = 'Sistema Contable Facturador SRI Ecuador | Licencias Mensuales y Anuales'
const description = 'Autor y distribuidor directo del sistema contable y de facturación electrónica Facturador en Ecuador (RUC 0931048003001, Res. SRI No. NAC-DGERCGC26-00000027). Licencias mensuales y anuales con POS, inventario y firma XAdES-BES.'

useSeoMeta({
  title,
  ogTitle: title,
  titleTemplate: '%s',
  description,
  ogDescription: description
})

defineOgImage('Portfolio', {
  headline: 'Sistema Contable Facturador',
  title: 'Autor y Distribuidor SRI — RUC 0931048003001',
  description
})

const breadcrumbs = [
  { label: 'Inicio', to: '/' },
  { label: 'Sistema Contable Facturador', to: '/facturador' }
]

const licensePlans = [
  {
    title: 'Licencia Mensual',
    badge: 'Pago flexible por mes',
    icon: 'i-lucide-calendar',
    description: 'Ideal para emprendedores, profesionales y comercios que buscan iniciar facturación electrónica y control de ventas sin contratos largos.',
    features: [
      'Facturación electrónica directa ante el SRI (ambiente producción)',
      'Firma electrónica XAdES-BES en facturas, notas de crédito y retenciones',
      'Punto de venta (POS) compatible con impresoras térmicas 58/80 mm',
      'Soporte técnico directo y actualizaciones normativas incluidas'
    ]
  },
  {
    title: 'Licencia Anual',
    badge: 'Empresas y operación continua',
    icon: 'i-lucide-calendar-check',
    description: 'Pensada para negocios consolidados, farmacias, distribuidoras y empresas que operan todo el año con control contable e inventario.',
    features: [
      'Control de inventario, compras, cuentas por cobrar y reportes',
      'Soporte multiempresa y multisucursal según tu esquema comercial',
      'Lectura de comprobantes XML y conciliación ágil para contabilidad',
      'Acompañamiento directo en configuración y operación bajo LOPDP'
    ]
  }
]

const capabilities = [
  {
    title: 'Conexión nativa a Web Services SRI',
    description: 'Recepción y autorización directa en ambientes de pruebas y producción conforme a la Resolución No. NAC-DGERCGC26-00000027.',
    icon: 'i-lucide-badge-check'
  },
  {
    title: 'Punto de Venta (POS) ágil',
    description: 'Compatible con lectores de códigos de barras e impresoras térmicas de 58/80 mm para farmacias, restaurantes, ferreterías y comercios.',
    icon: 'i-lucide-store'
  },
  {
    title: 'Código propio y evolución continua',
    description: 'Desarrollado con Nuxt, TypeScript y MongoDB directamente por su autor, sin depender de terceros para resolver incidencias o mejoras.',
    icon: 'i-lucide-file-code'
  },
  {
    title: 'Encargado LOPDP y auditoría',
    description: 'Diseño orientado a la trazabilidad de acciones y protección de datos personales en Ecuador.',
    icon: 'i-lucide-shield-check'
  }
]

const steps = [
  {
    step: '1',
    title: 'Cuéntame cómo factura tu negocio',
    description: 'Indica tu RUC, si necesitas caja rápida POS, inventario o múltiples sucursales.'
  },
  {
    step: '2',
    title: 'Revisamos demo y licencia mensual o anual',
    description: 'Validamos el sistema en facturador.clopezpro.com y definimos el plan bajo cotización directa.'
  },
  {
    step: '3',
    title: 'Configuración y emisión el mismo día',
    description: 'Cargamos tu firma electrónica .p12 y dejas tus puntos de emisión listos para facturar al SRI.'
  }
]

const faqItems = [
  {
    label: '¿Quién desarrolla y distribuye el sistema Facturador?',
    content: 'Soy Christian Manuel López Camacho (RUC 0931048003001), autor y distribuidor directo del sistema contable Facturador bajo la actividad J62021002 y la Resolución SRI No. NAC-DGERCGC26-00000027.'
  },
  {
    label: '¿Las licencias son mensuales o anuales?',
    content: 'Ofrezco ambas modalidades: licencia mensual y licencia anual, bajo cotización directa según el tamaño de tu operación, sucursales o módulos requeridos.'
  },
  {
    label: '¿Puedo probar el sistema y revisar proyectos públicos en GitHub?',
    content: 'Sí. Puedes explorar la demo en facturador.clopezpro.com y revisar mis repositorios y librerías del ecosistema SRI en github.com/clopezpro.'
  },
  {
    label: '¿También puedo obtener mi firma electrónica si todavía no la tengo?',
    content: 'Sí. Como proveedor autorizado de firmas electrónicas acreditadas por ARCOTEL, podemos emitir tu firma electrónica .p12 al instante y dejarla configurada en Facturador.'
  }
]

useHead({
  link: [
    {
      rel: 'canonical',
      href: 'https://clopezpro.com/facturador'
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
            '@type': 'SoftwareApplication',
            '@id': 'https://facturador.clopezpro.com/#software',
            'name': 'Facturador',
            'applicationCategory': 'BusinessApplication',
            'operatingSystem': 'Web',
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
              'description': 'Licencias mensuales y anuales del sistema contable y de facturación electrónica Facturador en Ecuador.'
            }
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
      title="Sistema Contable y de Facturación Electrónica Facturador"
      description="Autor y distribuidor directo bajo el RUC 0931048003001 y Resolución SRI No. NAC-DGERCGC26-00000027. Licencias mensuales y anuales con firma XAdES-BES, inventario y punto de venta (POS)."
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
          icon="i-lucide-badge-check"
          :label="`Autor y Distribuidor Directo • ${globalConfig.sriResolution}`"
        />
      </template>

      <template #links>
        <div class="flex flex-col items-center gap-4 w-full">
          <div class="flex flex-wrap items-center justify-center gap-3">
            <UButton
              to="#contacto"
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-send"
              label="Cotizar licencia mensual o anual"
              @click.prevent="goToContact('facturador')"
            />
            <UButton
              to="https://facturador.clopezpro.com"
              target="_blank"
              color="neutral"
              variant="subtle"
              size="lg"
              icon="i-lucide-external-link"
              label="Probar Demo de Facturador"
            />
            <UButton
              to="https://github.com/clopezpro"
              target="_blank"
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-simple-icons-github"
              label="Ver proyectos en GitHub"
            />
          </div>

          <div class="flex flex-wrap items-center justify-center gap-2">
            <UBadge
              color="neutral"
              variant="subtle"
              size="md"
              :label="`RUC: ${globalConfig.ruc}`"
            />
            <UBadge
              color="neutral"
              variant="subtle"
              size="md"
              label="Actividad J62021002"
            />
            <UBadge
              color="neutral"
              variant="subtle"
              size="md"
              label="Licencia Mensual o Anual"
            />
          </div>

          <FacturadorShowcase />
        </div>
      </template>
    </UPageHero>

    <UPageSection
      title="Modalidades de Licenciamiento"
      description="Elige entre licencia mensual o anual bajo cotización directa con el desarrollador, sin intermediarios."
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center',
        description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
      }"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Motion
          v-for="(plan, idx) in licensePlans"
          :key="plan.title"
          :initial="{ opacity: 0, transform: 'translateY(16px)' }"
          :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ duration: 0.4, delay: 0.08 * idx, ease: 'easeOut' }"
          :inViewOptions="{ once: true }"
          class="flex"
        >
          <UPageCard
            as="article"
            variant="subtle"
            spotlight
            spotlightColor="primary"
            class="w-full"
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
                  color="primary"
                  variant="soft"
                  size="sm"
                  :label="plan.badge"
                />
              </div>
            </template>

            <template #title>
              <h3 class="text-lg font-semibold text-highlighted">
                {{ plan.title }}
              </h3>
            </template>

            <template #description>
              <p class="text-sm text-muted leading-relaxed">
                {{ plan.description }}
              </p>
            </template>

            <template #footer>
              <ul
                role="list"
                class="space-y-2"
              >
                <li
                  v-for="feature in plan.features"
                  :key="feature"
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
        </Motion>
      </div>
    </UPageSection>

    <UPageSection
      title="Capacidades Técnicas y Operativas"
      description="Construido para operar todos los días en comercios, farmacias, restaurantes y empresas en Ecuador."
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center',
        description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
      }"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Motion
          v-for="(cap, idx) in capabilities"
          :key="cap.title"
          :initial="{ opacity: 0, transform: 'translateY(16px)' }"
          :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ duration: 0.4, delay: 0.06 * idx, ease: 'easeOut' }"
          :inViewOptions="{ once: true }"
          class="flex"
        >
          <UPageCard
            as="article"
            variant="outline"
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
                    :name="cap.icon"
                    class="size-5"
                    aria-hidden="true"
                  />
                </div>
                <div class="space-y-1">
                  <h3 class="text-sm sm:text-base font-semibold text-highlighted">
                    {{ cap.title }}
                  </h3>
                  <p class="text-xs sm:text-sm text-muted leading-relaxed">
                    {{ cap.description }}
                  </p>
                </div>
              </div>
            </template>
          </UPageCard>
        </Motion>
      </div>
    </UPageSection>

    <UPageSection
      title="Activación en 3 pasos"
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center'
      }"
    >
      <ol class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <li
          v-for="(item, idx) in steps"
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

      <Motion
        :initial="{ opacity: 0, transform: 'translateY(14px)' }"
        :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.4, ease: 'easeOut' }"
        :inViewOptions="{ once: true }"
      >
        <div class="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div class="flex items-start sm:items-center gap-3">
            <UIcon
              name="i-lucide-signature"
              class="size-5 text-primary shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
            <p class="text-sm text-toned">
              ¿Aún no tienes firma electrónica para emitir comprobantes? Emítela al instante con respaldo de entidad certificadora acreditada por <strong>ARCOTEL</strong>.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <UButton
              to="/firma-electronica-ecuador"
              label="Ver Firmas Electrónicas"
              color="primary"
              variant="soft"
              trailingIcon="i-lucide-arrow-right"
            />
            <UButton
              to="/projects"
              label="Ver más proyectos"
              color="neutral"
              variant="ghost"
            />
          </div>
        </div>
      </Motion>
    </UPageSection>

    <UPageSection
      title="Preguntas Frecuentes sobre Facturador"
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

    <LandingContactCTA defaultService="facturador" />
  </UPage>
</template>
