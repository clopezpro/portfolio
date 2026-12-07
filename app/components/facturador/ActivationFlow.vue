<script setup lang="ts">
import type { StepperItem } from '@nuxt/ui'

interface FlowNode {
  code: string
  title: string
  detail: string
}

interface ActivationStep {
  step: string
  shortTitle: string
  shortDescription: string
  title: string
  badge: string
  icon: string
  summary: string
  nodes: [FlowNode, FlowNode, FlowNode]
}

const { goToContact } = useContactIntent()

const activationSteps: ActivationStep[] = [
  {
    step: '1',
    shortTitle: 'Perfil del negocio',
    shortDescription: 'RUC y operación',
    title: 'Definimos el perfil del negocio',
    badge: 'Diagnóstico',
    icon: 'i-lucide-clipboard-list',
    summary: 'Analizamos cómo opera y factura tu negocio para configurar Facturador ERP a la medida de tus procesos.',
    nodes: [
      {
        code: '1.1',
        title: 'RUC y régimen',
        detail: 'Identificamos tu actividad económica y obligaciones ante el SRI.'
      },
      {
        code: '1.2',
        title: 'Operación y caja',
        detail: 'Definimos si necesitas POS rápido, inventario, bodegas o múltiples sucursales.'
      },
      {
        code: '1.3',
        title: 'Licencia oficial',
        detail: 'Elegimos plan mensual o anual directo con el autor, sin intermediarios.'
      }
    ]
  },
  {
    step: '2',
    shortTitle: 'Reunión y pruebas',
    shortDescription: 'Virtual o presencial',
    title: 'Reunión virtual o presencial y pruebas en vivo',
    badge: 'Virtual o Presencial',
    icon: 'i-lucide-video',
    summary: 'Coordinamos una sesión virtual o presencial para probar Facturador ERP en tiempo real y despejar todas tus dudas.',
    nodes: [
      {
        code: '2.1',
        title: 'Reunión directa',
        detail: 'Sesión virtual o presencial directamente con el desarrollador.'
      },
      {
        code: '2.2',
        title: 'Pruebas en vivo',
        detail: 'Probamos emisión electrónica, POS, catálogo, reportes y contingencia offline.'
      },
      {
        code: '2.3',
        title: 'Dudas despejadas',
        detail: 'Resolvemos cada consulta operativa, contable y técnica antes de activar.'
      }
    ]
  },
  {
    step: '3',
    shortTitle: 'Registro y apertura',
    shortDescription: 'Migración y firma .p12',
    title: 'Registro, migración de datos y apertura contable',
    badge: 'Puesta en marcha',
    icon: 'i-lucide-rocket',
    summary: 'Registramos tu compañía, migramos tu información histórica y dejas tu operación contable lista para trabajar.',
    nodes: [
      {
        code: '3.1',
        title: 'Compañía y migración',
        detail: 'Registramos tu empresa y migramos comprobantes electrónicos, ítems e inventario.'
      },
      {
        code: '3.2',
        title: 'Carga de firma .p12',
        detail: 'Tú mismo cargas tu firma electrónica (almacenada cifrada y sin exposición).'
      },
      {
        code: '3.3',
        title: 'Estado de Situación Inicial',
        detail: 'Realizas la apertura contable y empiezas a facturar y operar de inmediato.'
      }
    ]
  },
  {
    step: '4',
    shortTitle: 'Acompañamiento',
    shortDescription: 'Soporte inmediato',
    title: 'Acompañamiento directo y respuesta inmediata',
    badge: 'Soporte inmediato',
    icon: 'i-lucide-headset',
    summary: 'Te acompañamos en el arranque diario y despejamos tus dudas de forma inmediata mientras trabajas.',
    nodes: [
      {
        code: '4.1',
        title: 'Arranque guiado',
        detail: 'Validamos tus primeras facturas, notas de crédito, inventario y cierres de caja.'
      },
      {
        code: '4.2',
        title: 'Soporte inmediato',
        detail: 'Despejamos dudas técnicas o contables al momento, sin tickets eternos.'
      },
      {
        code: '4.3',
        title: 'Continuidad operativa',
        detail: 'Actualizaciones normativas SRI y plan de contingencia offline siempre listos.'
      }
    ]
  }
]

const stepperItems = computed<StepperItem[]>(() =>
  activationSteps.map(item => ({
    title: item.shortTitle,
    description: item.shortDescription,
    icon: item.icon
  }))
)

const activeStep = ref<string | number>(0)

const currentIndex = computed(() => {
  const parsed = typeof activeStep.value === 'number' ? activeStep.value : Number(activeStep.value)
  if (Number.isNaN(parsed) || parsed < 0 || parsed >= activationSteps.length) {
    return 0
  }
  return parsed
})

const currentStep = computed<ActivationStep>(() => activationSteps[currentIndex.value] ?? activationSteps[0]!)
const hasPrev = computed(() => currentIndex.value > 0)
const hasNext = computed(() => currentIndex.value < activationSteps.length - 1)

function goPrev() {
  activeStep.value = Math.max(0, currentIndex.value - 1)
}

function goNext() {
  activeStep.value = Math.min(activationSteps.length - 1, currentIndex.value + 1)
}
</script>

<template>
  <div class="rounded-2xl border border-default bg-elevated/40 p-5 sm:p-8 space-y-6">
    <UStepper
      v-model="activeStep"
      :items="stepperItems"
      :linear="false"
      color="primary"
      size="md"
      class="w-full"
    />

    <div class="rounded-xl border border-default bg-default/80 p-5 sm:p-6">
      <AnimatePresence
        mode="wait"
        :initial="false"
      >
        <Motion
          :key="currentStep.step"
          :initial="{ opacity: 0, transform: 'translateY(8px)' }"
          :animate="{ opacity: 1, transform: 'translateY(0)' }"
          :exit="{ opacity: 0, transform: 'translateY(-6px)' }"
          :transition="{ duration: 0.22, ease: 'easeOut' }"
          class="space-y-5"
        >
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-start gap-3">
              <div class="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <UIcon
                  :name="currentStep.icon"
                  class="size-5"
                  aria-hidden="true"
                />
              </div>
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <UBadge
                    color="neutral"
                    variant="subtle"
                    size="xs"
                    :label="`Paso ${currentIndex + 1} de ${activationSteps.length}`"
                  />
                  <UBadge
                    color="primary"
                    variant="soft"
                    size="xs"
                    :label="currentStep.badge"
                  />
                </div>
                <h3 class="text-base sm:text-lg font-semibold text-highlighted">
                  {{ currentStep.title }}
                </h3>
              </div>
            </div>
          </div>

          <p class="text-sm text-toned leading-relaxed">
            {{ currentStep.summary }}
          </p>

          <ol class="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
            <li
              v-for="(node, nodeIdx) in currentStep.nodes"
              :key="node.code"
              class="relative flex flex-col"
            >
              <div class="flex-1 rounded-xl border border-default bg-elevated/50 p-4 space-y-1.5">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded-md bg-primary/15 text-primary font-mono text-xs font-semibold">
                    {{ node.code }}
                  </span>
                  <h4 class="text-sm font-semibold text-highlighted">
                    {{ node.title }}
                  </h4>
                </div>
                <p class="text-xs sm:text-sm text-muted leading-relaxed">
                  {{ node.detail }}
                </p>
              </div>

              <div
                v-if="nodeIdx < currentStep.nodes.length - 1"
                aria-hidden="true"
                class="flex items-center justify-center text-primary/75 md:hidden pt-2"
              >
                <UIcon
                  name="i-lucide-arrow-down"
                  class="size-4"
                />
              </div>

              <div
                v-if="nodeIdx < currentStep.nodes.length - 1"
                aria-hidden="true"
                class="hidden md:flex items-center justify-center text-primary/75 absolute left-[calc(100%+0.75rem)] top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-4"
                />
              </div>
            </li>
          </ol>
        </Motion>
      </AnimatePresence>

      <div class="mt-6 pt-4 border-t border-default/60 flex flex-wrap items-center justify-between gap-3">
        <UButton
          type="button"
          color="neutral"
          variant="subtle"
          size="sm"
          leadingIcon="i-lucide-arrow-left"
          :disabled="!hasPrev"
          label="Paso anterior"
          @click="goPrev"
        />

        <span class="text-xs font-medium text-muted">
          Paso {{ currentIndex + 1 }} de {{ activationSteps.length }}
        </span>

        <UButton
          v-if="hasNext"
          type="button"
          color="primary"
          variant="soft"
          size="sm"
          trailingIcon="i-lucide-arrow-right"
          label="Siguiente paso"
          @click="goNext"
        />
        <UButton
          v-else
          to="#contacto"
          color="primary"
          variant="solid"
          size="sm"
          icon="i-lucide-send"
          label="Solicitar activación"
          @click.prevent="goToContact('facturador')"
        />
      </div>
    </div>
  </div>
</template>
