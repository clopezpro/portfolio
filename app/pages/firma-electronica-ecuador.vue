<script setup lang="ts">
const { global } = useAppConfig()
const { goToContact } = useContactIntent()

const title = 'Firma Electrónica en Ecuador | Proveedor Autorizado RUC 0931048003001'
const description = 'Proveedor autorizado de firmas electrónicas en Ecuador con respaldo de entidad certificadora acreditada por ARCOTEL, bajo el RUC 0931048003001. Emisión al instante en archivo .p12 para Persona Natural o Compañía, vigencias de 1 a 5 años bajo cotización.'

useSeoMeta({
  title,
  ogTitle: title,
  titleTemplate: '%s',
  description,
  ogDescription: description
})

defineOgImage('Portfolio', {
  headline: 'Firmas Electrónicas Ecuador',
  title: 'Proveedor Autorizado — RUC 0931048003001',
  description
})

const breadcrumbs = [
  { label: 'Inicio', to: '/' },
  { label: 'Firmas Electrónicas', to: '/firma-electronica-ecuador' }
]

const highlights = [
  { label: `RUC: ${global.ruc}`, icon: 'i-lucide-id-card' },
  { label: 'Acreditación ARCOTEL', icon: 'i-lucide-shield-check' },
  { label: 'Archivo .p12 al instante', icon: 'i-lucide-zap' },
  { label: 'Vigencias de 1 a 5 años', icon: 'i-lucide-calendar' }
]

const plans = [
  {
    title: 'Persona Natural',
    badge: 'Emisión Inmediata',
    icon: 'i-lucide-user-check',
    description: 'Para profesionales independientes, emprendedores y contribuyentes que emiten facturas electrónicas o firman documentos digitales.',
    features: [
      'Archivo .p12 válido para facturación electrónica del SRI',
      'Vigencias disponibles de 1 a 5 años bajo cotización',
      'Firma de contratos, documentos PDF y trámites en línea',
      'Acompañamiento directo en validación e instalación'
    ]
  },
  {
    title: 'Compañía / Representante Legal',
    badge: 'Empresas',
    icon: 'i-lucide-building-2',
    description: 'Para representantes legales y miembros de empresa que requieren respaldo corporativo para facturación y gestiones empresariales.',
    features: [
      'Emisión ágil vinculada al RUC y razón social de la empresa',
      'Compatible con Facturador ERP, otros sistemas ERP y portales públicos',
      'Vigencias de 1 a 5 años bajo cotización directa',
      'Soporte técnico en configuración en sistemas contables'
    ]
  }
]

const requirements = [
  {
    title: 'Requisitos para Persona Natural',
    icon: 'i-lucide-user',
    items: [
      'Cédula de ciudadanía ecuatoriana o pasaporte vigente (ambos lados legibles).',
      'Foto tipo selfie sosteniendo la cédula para verificación biométrica de identidad.',
      'Número de teléfono y correo electrónico personal activo.',
      'Certificado de RUC en PDF si utilizarás la firma vinculada a tu actividad económica.'
    ]
  },
  {
    title: 'Requisitos para Compañía',
    icon: 'i-lucide-building-2',
    items: [
      'Cédula o pasaporte vigente del representante legal o miembro autorizado.',
      'Certificado de RUC de la compañía actualizado.',
      'Nombramiento vigente del representante legal debidamente inscrito (o autorización correspondiente).',
      'Correo electrónico y número celular del titular de la firma.'
    ]
  }
]

const steps = [
  {
    step: '1',
    title: 'Envías tu solicitud y vigencia',
    description: 'Indica en el formulario si requieres firma para Persona Natural o Compañía y la vigencia deseada (1 a 5 años).'
  },
  {
    step: '2',
    title: 'Validación segura de identidad',
    description: 'Validamos tus documentos conforme a los requisitos de acreditación vigentes en Ecuador, sin trámites presenciales ni intermediarios.'
  },
  {
    step: '3',
    title: 'Recibes tu .p12 al instante',
    description: 'Obtienes tu certificado digital listo para emitir comprobantes en el SRI o firmar documentos PDF.'
  }
]

const faqItems = [
  {
    label: '¿Cuál es el respaldo de emisión de las firmas electrónicas?',
    content: 'Las firmas electrónicas se emiten a través de una Entidad de Certificación de Información acreditada por ARCOTEL en Ecuador. Opero como proveedor autorizado bajo el RUC 0931048003001 (Christian Manuel López Camacho).'
  },
  {
    label: '¿En qué formato se entrega la firma y cuánto tarda?',
    content: 'Se entrega en formato archivo .p12 al instante una vez completada y aprobada la validación de identidad, listo para usarse en sistemas de facturación electrónica, Adobe Acrobat, FirmaEC y plataformas gubernamentales.'
  },
  {
    label: '¿Cuál es la vigencia disponible y cómo se cotiza?',
    content: 'Puedes solicitar tu firma electrónica con vigencia de 1, 2, 3, 4 o 5 años. Todas las cotizaciones se envían de forma directa y transparente según el tipo (Persona Natural o Compañía) y vigencia elegida.'
  },
  {
    label: '¿Sirve la firma para facturar en el SRI y en Facturador ERP?',
    content: 'Sí. El certificado .p12 emitido cumple con el estándar XAdES-BES exigido por el Servicio de Rentas Internas (SRI) y se configura directamente en Facturador ERP o en cualquier sistema compatible.'
  }
]

useHead({
  link: [
    {
      rel: 'canonical',
      href: 'https://clopezpro.com/firma-electronica-ecuador'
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
            '@id': 'https://clopezpro.com/firma-electronica-ecuador#service',
            'name': 'Emisión de Firmas Electrónicas en Ecuador',
            'serviceType': 'Firma Electrónica .p12 (Persona Natural y Compañía)',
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
      title="Firma Electrónica en Ecuador — Proveedor Autorizado"
      description="Emisión al instante en archivo .p12 para Persona Natural o Compañía, con respaldo de entidad certificadora acreditada por ARCOTEL y atención directa bajo el RUC 0931048003001."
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
          icon="i-lucide-signature"
          label="Proveedor Autorizado en Ecuador (ARCOTEL)"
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
              label="Cotizar firma electrónica"
              @click.prevent="goToContact('firma')"
            />
            <UButton
              to="/facturador"
              color="neutral"
              variant="subtle"
              size="lg"
              icon="i-lucide-receipt"
              label="Conocer Facturador ERP"
            />
          </div>

          <div class="flex flex-wrap items-center justify-center gap-2">
            <UBadge
              v-for="item in highlights"
              :key="item.label"
              color="neutral"
              variant="subtle"
              size="md"
              :icon="item.icon"
              :label="item.label"
            />
          </div>
        </div>
      </template>
    </UPageHero>

    <UPageSection
      title="Modalidades de Firma Electrónica"
      description="Elige el certificado que corresponde a tu actividad y cotiza la vigencia de 1 a 5 años."
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center',
        description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
      }"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Motion
          v-for="(plan, idx) in plans"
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
      title="Requisitos según tipo de firma"
      description="Prepara estos documentos digitales para completar tu validación sin contratiempos."
      :ui="{
        container: 'py-8 sm:py-12',
        title: 'text-2xl sm:text-3xl font-semibold text-highlighted text-center',
        description: 'text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base'
      }"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Motion
          v-for="(group, idx) in requirements"
          :key="group.title"
          :initial="{ opacity: 0, transform: 'translateY(16px)' }"
          :whileInView="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ duration: 0.4, delay: 0.08 * idx, ease: 'easeOut' }"
          :inViewOptions="{ once: true }"
          class="flex"
        >
          <UPageCard
            as="article"
            variant="outline"
            class="w-full"
            :ui="{
              container: 'p-5 sm:p-6',
              wrapper: 'w-full'
            }"
          >
            <template #body>
              <div class="space-y-4">
                <div class="flex items-center gap-2.5">
                  <div class="size-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <UIcon
                      :name="group.icon"
                      class="size-4.5"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 class="text-base font-semibold text-highlighted">
                    {{ group.title }}
                  </h3>
                </div>

                <ul
                  role="list"
                  class="space-y-2.5"
                >
                  <li
                    v-for="item in group.items"
                    :key="item"
                    class="flex items-start gap-2"
                  >
                    <UIcon
                      name="i-lucide-check"
                      class="size-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span class="text-sm text-toned leading-relaxed">{{ item }}</span>
                  </li>
                </ul>
              </div>
            </template>
          </UPageCard>
        </Motion>
      </div>
    </UPageSection>

    <UPageSection
      title="Proceso de emisión en 3 pasos"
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
              name="i-lucide-sparkles"
              class="size-5 text-primary shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
            <p class="text-sm text-toned">
              ¿Necesitas también emitir facturas ante el SRI? Combina tu firma electrónica con el sistema contable <strong>Facturador ERP</strong> (licencia mensual o anual) o explora desarrollo a medida.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <UButton
              to="/facturador"
              label="Ver Facturador ERP"
              color="primary"
              variant="soft"
              trailingIcon="i-lucide-arrow-right"
            />
            <UButton
              to="/desarrollo-freelance"
              label="Desarrollo Freelance"
              color="neutral"
              variant="ghost"
            />
          </div>
        </div>
      </Motion>
    </UPageSection>

    <UPageSection
      title="Preguntas Frecuentes sobre Firmas Electrónicas"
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

    <LandingContactCTA defaultService="firma" />
  </UPage>
</template>
