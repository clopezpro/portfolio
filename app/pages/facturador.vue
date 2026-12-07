<script setup lang="ts">
const appConfig = useAppConfig()
const globalConfig = computed(() => appConfig.global)
const { goToContact } = useContactIntent()

const title = 'Facturador ERP | Sistema Contable SRI Ecuador — Único Distribuidor Oficial'
const description = 'Christian Manuel López Camacho (RUC 0931048003001), autor y único distribuidor oficial de Facturador ERP en Ecuador (Res. SRI No. NAC-DGERCGC26-00000027). Licencias mensuales y anuales con plan de contingencia offline mediante app de escritorio.'

useSeoMeta({
  title,
  ogTitle: title,
  titleTemplate: '%s',
  description,
  ogDescription: description
})

defineOgImage('Portfolio', {
  headline: 'Facturador ERP — SRI Ecuador',
  title: 'Autor y Único Distribuidor Oficial — RUC 0931048003001',
  description
})

const breadcrumbs = [
  { label: 'Inicio', to: '/' },
  { label: 'Facturador ERP', to: '/facturador' }
]

const licensePlans = [
  {
    title: 'Licencia Mensual',
    badge: 'Pago flexible por mes',
    icon: 'i-lucide-calendar',
    description: 'Ideal para emprendedores, profesionales y comercios que buscan iniciar facturación electrónica y control de ventas sin contratos largos.',
    features: [
      'Facturación electrónica directa ante el SRI (ambiente producción)',
      'Firma electrónica XAdES-BES con certificado .p12 y clave cifrados (sin exposición)',
      'Punto de venta (POS) compatible con impresoras térmicas 58/80 mm',
      'Incluye acceso al plan de contingencia offline y soporte directo'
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
      'App de escritorio de contingencia con sincronización automática al volver internet',
      'Acompañamiento directo en configuración y operación bajo LOPDP'
    ]
  }
]

const contingencySteps = [
  {
    step: '1',
    title: 'Operación Web en Tiempo Real',
    badge: 'Internet indispensable',
    icon: 'i-lucide-cloud-check',
    description: 'Al ser un sistema web en la nube, el servicio de internet es indispensable para emitir, validar y autorizar tus comprobantes electrónicos al instante.'
  },
  {
    step: '2',
    title: 'Contingencia Offline en Escritorio',
    badge: 'Si falla el internet',
    icon: 'i-lucide-monitor-down',
    description: 'Si algún día falla tu proveedor de internet, usas la aplicación de escritorio de contingencia de Facturador ERP para seguir facturando tus productos sin detener la caja.'
  },
  {
    step: '3',
    title: 'Sincronización Automática',
    badge: 'Al volver la conexión',
    icon: 'i-lucide-refresh-cw',
    description: 'Apenas el servicio web de Facturador ERP vuelve a estar disponible por el retorno del internet, la aplicación sincroniza automáticamente todas las ventas registradas.'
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
    title: 'Certificado .p12 y Clave Cifrados',
    description: 'El archivo .p12 y la clave utilizada para firmar los comprobantes XML se almacenan cifrados, nunca están expuestos y la clave privada de cifrado rota periódicamente.',
    icon: 'i-lucide-lock-keyhole'
  },
  {
    title: 'Encargado LOPDP y auditoría',
    description: 'Código propio en Nuxt, TypeScript y MongoDB con trazabilidad de acciones y protección de datos personales en Ecuador.',
    icon: 'i-lucide-shield-check'
  }
]

const faqItems = [
  {
    label: '¿Quién desarrolla y distribuye oficialmente Facturador ERP?',
    content: 'Soy Christian Manuel López Camacho (RUC 0931048003001), autor y único distribuidor oficial de Facturador ERP bajo la actividad J62021002 y la Resolución SRI No. NAC-DGERCGC26-00000027. No trabajo con revendedores ni terceros: si alguien más te ofrece licencias de este sistema fuera de clopezpro.com o clopezpro@outlook.com, es una estafa.'
  },
  {
    label: '¿Qué pasa si se cae el internet en mi negocio?',
    content: 'Al ser un sistema web, internet es indispensable para operar en línea. Sin embargo, si algún día falla tu conexión, Facturador ERP incluye una aplicación de escritorio que funciona como plan de contingencia para seguir facturando tus productos. Apenas vuelve el internet y el servicio web queda disponible, la aplicación se sincroniza automáticamente.'
  },
  {
    label: '¿Cómo se protegen mi certificado .p12 y su clave en Facturador ERP?',
    content: 'Tanto el certificado .p12 como la clave utilizada para firmar los comprobantes XML se almacenan cifrados y nunca están expuestos. Además, la clave privada de cifrado del sistema rota periódicamente para reforzar la protección de tus credenciales.'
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
    content: 'Sí. Como proveedor autorizado de firmas electrónicas acreditadas por ARCOTEL, podemos emitir tu firma electrónica .p12 al instante y dejarla configurada en Facturador ERP.'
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
              'description': 'Licencias mensuales y anuales de Facturador ERP en Ecuador con distribución oficial exclusiva (RUC 0931048003001) y plan de contingencia offline con sincronización automática.'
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
      title="Facturador ERP — Sistema Contable y de Facturación Electrónica"
      description="Autor y único distribuidor oficial bajo el RUC 0931048003001 y Resolución SRI No. NAC-DGERCGC26-00000027. Licencias mensuales y anuales con firma XAdES-BES, inventario, POS y plan de contingencia offline."
      :ui="{
        container: 'pt-2 pb-10 sm:pb-12',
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
          :label="`Autor y Único Distribuidor Oficial • ${globalConfig.sriResolution}`"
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
              label="Probar Demo de Facturador ERP"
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
            <UBadge
              color="primary"
              variant="soft"
              size="md"
              icon="i-lucide-laptop"
              label="Plan de Contingencia Offline"
            />
          </div>

          <FacturadorShowcase />
        </div>
      </template>
    </UPageHero>

    <UPageSection
      :ui="{
        container: 'py-2 sm:py-4'
      }"
    >
      <UAlert
        color="warning"
        variant="subtle"
        icon="i-lucide-shield-alert"
        title="Aviso Oficial: Único Distribuidor Autorizado de Facturador ERP"
      >
        <template #description>
          <p class="text-sm leading-relaxed">
            <strong class="text-highlighted">{{ globalConfig.legalName }} (RUC {{ globalConfig.ruc }})</strong> es el autor y <strong class="text-highlighted">único distribuidor oficial</strong> de las licencias de <strong class="text-highlighted">Facturador ERP</strong>. No existen revendedores, sucursales externas ni intermediarios autorizados: <strong class="text-highlighted">si otra persona o cuenta te ofrece licencias de Facturador ERP fuera de clopezpro.com o {{ globalConfig.email }}, es una estafa</strong>.
          </p>
        </template>
      </UAlert>
    </UPageSection>

    <UPageSection
      title="Modalidades de Licenciamiento"
      description="Elige entre licencia mensual o anual contratando directamente con el autor y único distribuidor oficial."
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
      id="contingencia"
      title="Plan de Contingencia: nunca dejes de facturar si falla el internet"
      description="Al ser Facturador ERP un sistema web, el servicio de internet es indispensable para operar y autorizar comprobantes en línea. Como cualquier proveedor de internet puede presentar cortes eventuales, el sistema incorpora una aplicación de escritorio de contingencia para facturar tus productos sin interrupciones y sincronizarlos automáticamente cuando regrese la conexión."
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center max-w-3xl mx-auto',
        description: 'text-muted text-center max-w-3xl mx-auto mt-3 text-sm sm:text-base leading-relaxed'
      }"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Motion
          v-for="(item, idx) in contingencySteps"
          :key="item.step"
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
              header: 'w-full mb-2',
              wrapper: 'w-full'
            }"
          >
            <template #header>
              <div class="flex items-center justify-between gap-2 w-full">
                <div class="flex items-center gap-2.5">
                  <div class="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <UIcon
                      :name="item.icon"
                      class="size-5"
                      aria-hidden="true"
                    />
                  </div>
                  <span class="text-xs font-semibold uppercase tracking-wide text-muted">
                    Paso {{ item.step }}
                  </span>
                </div>
                <UBadge
                  color="primary"
                  variant="soft"
                  size="sm"
                  :label="item.badge"
                />
              </div>
            </template>

            <template #title>
              <h3 class="text-base font-semibold text-highlighted">
                {{ item.title }}
              </h3>
            </template>

            <template #description>
              <p class="text-sm text-muted leading-relaxed">
                {{ item.description }}
              </p>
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
      id="activacion"
      title="Activación en 4 pasos"
      description="Haz clic en cada etapa para recorrer el flujo completo: desde el perfil de tu negocio hasta el acompañamiento inmediato."
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center',
        description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
      }"
    >
      <FacturadorActivationFlow />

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
      title="Preguntas Frecuentes sobre Facturador ERP"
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
