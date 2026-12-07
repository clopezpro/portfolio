<script setup lang="ts">
type ShowcaseTabId = 'pos' | 'catalogo' | 'compras' | 'conciliacion' | 'balance'

interface ShowcaseSlide {
  src: string
  width: number
  height: number
  alt: string
  pathLabel: string
  title: string
  description: string
  badges: string[]
  isLcp?: boolean
}

const activeTab = ref<ShowcaseTabId>('pos')
const isZoomOpen = ref(false)

const tabOrder: ShowcaseTabId[] = ['pos', 'catalogo', 'compras', 'conciliacion', 'balance']

const tabItems = [
  {
    value: 'pos',
    label: 'Punto de Venta',
    icon: 'i-lucide-scan-barcode'
  },
  {
    value: 'catalogo',
    label: 'Catálogo y Stock',
    icon: 'i-lucide-boxes'
  },
  {
    value: 'compras',
    label: 'Compras XML',
    icon: 'i-lucide-file-code-2'
  },
  {
    value: 'conciliacion',
    label: 'Conciliación Bancaria',
    icon: 'i-lucide-landmark'
  },
  {
    value: 'balance',
    label: 'Balance General',
    icon: 'i-lucide-scale'
  }
]

const slides: Record<ShowcaseTabId, ShowcaseSlide> = {
  pos: {
    src: '/facturador/pos-express.webp',
    width: 1366,
    height: 639,
    alt: 'Pantalla de Punto de Venta de Facturador ERP con búsqueda por código de barras, selección de cliente, control de stock y cálculo automático de totales',
    pathLabel: 'facturador.clopezpro.com/admin/ventas',
    title: 'Punto de Venta ágil conectado al SRI',
    description: 'Caja rápida con lector de código de barras, selección ágil de cliente o consumidor final, control de stock, descuentos e impresión térmica 58/80 mm.',
    badges: ['Código de barras', 'Print Agent 58/80 mm', 'Atajos de teclado'],
    isLcp: true
  },
  catalogo: {
    src: '/facturador/catalogo-dark.webp',
    width: 1366,
    height: 639,
    alt: 'Catálogo de productos de Facturador ERP con búsqueda por nombre o principio activo, múltiples formatos de venta, IVA y existencias en tiempo real',
    pathLabel: 'facturador.clopezpro.com/admin/inventario',
    title: 'Catálogo, presentaciones y stock en tiempo real',
    description: 'Búsqueda instantánea sobre miles de ítems, precios por unidad o caja, control de IVA 0% / 15%, filtros por categoría, combos y existencias por bodega.',
    badges: ['Múltiples formatos', 'Stock en tiempo real', 'Combos y filtros']
  },
  compras: {
    src: '/facturador/compras-xml.webp',
    width: 1366,
    height: 639,
    alt: 'Módulo de compras de Facturador ERP para cargar facturas XML o consultar por clave de acceso del SRI con sustento ATS, retenciones y distribución contable',
    pathLabel: 'facturador.clopezpro.com/admin/compras',
    title: 'Ingreso de compras desde XML o clave de acceso SRI',
    description: 'Carga automática de comprobantes XML o consulta directa al SRI, cálculo de sustento tributario ATS, retenciones en la fuente, ingreso a inventario y asiento contable.',
    badges: ['Importación XML', 'Sustento ATS', 'Retenciones e inventario']
  },
  conciliacion: {
    src: '/facturador/conciliacion-bancaria.webp',
    width: 1366,
    height: 639,
    alt: 'Módulo de Conciliación Bancaria de Facturador ERP con saldos de libros vs banco, partidas en tránsito, ajustes, carga de extracto CSV y punteo de movimientos',
    pathLabel: 'facturador.clopezpro.com/admin/banco/conciliacion',
    title: 'Conciliación Bancaria y control de partidas en tránsito',
    description: 'Cruce entre saldo de libros mayores y extracto bancario, importación de movimientos en CSV/PDF, partidas conciliatorias, cheques en tránsito y reportes auditables.',
    badges: ['Extracto CSV', 'Partidas en tránsito', 'Cierre auditable']
  },
  balance: {
    src: '/facturador/balance-general.webp',
    width: 1366,
    height: 639,
    alt: 'Estado de Situación Financiera (Balance General) de Facturador ERP con verificación automática de cuadre entre Activo, Pasivo y Patrimonio y exportación a Excel',
    pathLabel: 'facturador.clopezpro.com/admin/contabilidad/balance',
    title: 'Balance General en tiempo real bajo NIIF',
    description: 'Estado de Situación Financiera cuadrado automáticamente entre Activo, Pasivo y Patrimonio, filtro por rango de meses, árbol de cuentas contables y exportación a Excel.',
    badges: ['Cuadre automático', 'Rango mensual', 'Exportación Excel']
  }
}

const currentSlide = computed(() => slides[activeTab.value])
const currentIndex = computed(() => tabOrder.indexOf(activeTab.value))

function cycleSlide(delta: -1 | 1) {
  const nextIndex = (currentIndex.value + delta + tabOrder.length) % tabOrder.length
  const nextTab = tabOrder[nextIndex]
  if (nextTab) {
    activeTab.value = nextTab
  }
}
</script>

<template>
  <div class="mt-4 w-full max-w-5xl mx-auto space-y-4">
    <div class="flex justify-center">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        :content="false"
        size="sm"
        color="primary"
        variant="pill"
        :ui="{
          root: 'w-full sm:w-auto',
          list: 'flex-wrap justify-center'
        }"
      />
    </div>

    <div class="overflow-hidden rounded-xl border border-default bg-elevated/40 shadow-lg">
      <div class="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-default bg-elevated/70">
        <div
          class="flex items-center gap-1.5 shrink-0"
          aria-hidden="true"
        >
          <span class="size-2.5 rounded-full bg-accented" />
          <span class="size-2.5 rounded-full bg-accented" />
          <span class="size-2.5 rounded-full bg-accented" />
        </div>

        <p class="text-[11px] sm:text-xs font-mono text-muted truncate text-center">
          {{ currentSlide.pathLabel }}
        </p>

        <UButton
          type="button"
          size="xs"
          color="neutral"
          variant="subtle"
          icon="i-lucide-maximize-2"
          label="Ampliar"
          class="shrink-0"
          @click="isZoomOpen = true"
        />
      </div>

      <div class="relative aspect-1366/639 bg-default">
        <AnimatePresence
          mode="wait"
          :initial="false"
        >
          <Motion
            :key="activeTab"
            :initial="{ opacity: 0, transform: 'translateY(8px) scale(0.995)' }"
            :animate="{ opacity: 1, transform: 'translateY(0) scale(1)' }"
            :exit="{ opacity: 0, transform: 'translateY(-6px) scale(0.995)' }"
            :transition="{ duration: 0.22, ease: 'easeOut' }"
          >
            <button
              type="button"
              class="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              :aria-label="`Ampliar vista: ${currentSlide.title}`"
              @click="isZoomOpen = true"
            >
              <img
                :src="currentSlide.src"
                :alt="currentSlide.alt"
                :width="currentSlide.width"
                :height="currentSlide.height"
                :loading="currentSlide.isLcp ? undefined : 'lazy'"
                :fetchpriority="currentSlide.isLcp ? 'high' : 'low'"
                class="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.005]"
              >
            </button>
          </Motion>
        </AnimatePresence>
      </div>
    </div>

    <div class="rounded-xl border border-default/60 bg-elevated/30 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-left">
      <div class="space-y-1">
        <p class="text-sm font-semibold text-highlighted">
          {{ currentSlide.title }}
        </p>
        <p class="text-xs sm:text-sm text-muted leading-relaxed">
          {{ currentSlide.description }}
        </p>
      </div>
      <div class="flex flex-wrap gap-1.5 shrink-0">
        <UBadge
          v-for="badge in currentSlide.badges"
          :key="badge"
          color="neutral"
          variant="subtle"
          size="xs"
          :label="badge"
        />
      </div>
    </div>

    <UModal
      v-model:open="isZoomOpen"
      :title="currentSlide.title"
      :description="currentSlide.description"
      :ui="{
        content: 'w-[calc(100vw-2rem)] max-w-7xl',
        body: 'p-2 sm:p-4 bg-elevated/30',
        footer: 'justify-between gap-2 flex-wrap'
      }"
    >
      <template #body>
        <img
          :src="currentSlide.src"
          :alt="currentSlide.alt"
          :width="currentSlide.width"
          :height="currentSlide.height"
          fetchpriority="low"
          class="w-full h-auto rounded-lg border border-default block"
        >
      </template>

      <template #footer="{ close }">
        <div class="flex items-center gap-2">
          <UButton
            type="button"
            size="sm"
            color="neutral"
            variant="outline"
            icon="i-lucide-chevron-left"
            label="Anterior"
            @click="cycleSlide(-1)"
          />
          <span class="text-xs font-mono text-muted px-1">
            {{ currentIndex + 1 }} / {{ tabOrder.length }}
          </span>
          <UButton
            type="button"
            size="sm"
            color="neutral"
            variant="outline"
            trailingIcon="i-lucide-chevron-right"
            label="Siguiente"
            @click="cycleSlide(1)"
          />
        </div>

        <UButton
          type="button"
          size="sm"
          color="primary"
          variant="soft"
          label="Cerrar"
          @click="close"
        />
      </template>
    </UModal>
  </div>
</template>
