<script setup lang="ts">
type ShowcaseTabId = 'pos' | 'catalogo' | 'temas'

const activeTab = ref<ShowcaseTabId>('pos')
const catalogTheme = ref<'dark' | 'light'>('dark')
const colorMode = useColorMode()

onMounted(() => {
  if (colorMode.value === 'light') {
    catalogTheme.value = 'light'
  }
})

const tabItems = [
  {
    value: 'pos',
    label: 'Factura Express (POS)',
    icon: 'i-lucide-scan-barcode'
  },
  {
    value: 'catalogo',
    label: 'Catálogo y Stock',
    icon: 'i-lucide-boxes'
  },
  {
    value: 'temas',
    label: 'Temas por Sucursal',
    icon: 'i-lucide-palette'
  }
]

const catalogPreview = computed(() =>
  catalogTheme.value === 'dark'
    ? {
        src: '/facturador/catalogo-dark.webp',
        width: 1024,
        height: 504,
        alt: 'Catálogo de productos de Facturador ERP en modo oscuro con variantes por talla y existencias en tiempo real'
      }
    : {
        src: '/facturador/catalogo-light.webp',
        width: 1024,
        height: 525,
        alt: 'Catálogo de productos de Facturador ERP en modo claro con búsqueda instantánea, filtros y combos'
      }
)

const viewCaptions: Record<ShowcaseTabId, { title: string, description: string, badges: string[] }> = {
  pos: {
    title: 'Punto de Venta ágil conectado al SRI',
    description: 'Caja rápida con lector de código de barras, cálculo de IVA 15%, control de stock y último precio, más módulos completos de Ventas, Compras, Banco, CxC y CxP.',
    badges: ['Código de barras', 'IVA 15% automático', 'Print Agent 58/80 mm']
  },
  catalogo: {
    title: 'Inventario con variantes, tallas y combos',
    description: 'Búsqueda instantánea sobre miles de ítems, existencias y precios por talla/variante en tiempo real, filtros por categoría y soporte nativo para modo claro y oscuro.',
    badges: ['Variantes por talla', 'Stock en tiempo real', 'Modo Claro / Oscuro']
  },
  temas: {
    title: 'Identidad visual configurable por sucursal',
    description: 'Personalización de 17 colores primarios y neutros por cada sucursal para adaptar el sistema a la marca de cada empresa o punto de venta.',
    badges: ['17 paletas', 'Multisucursal', 'Herencia por sucursal']
  }
}

const currentCaption = computed(() => viewCaptions[activeTab.value])
</script>

<template>
  <div class="mt-4 w-full max-w-4xl mx-auto space-y-4">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        :content="false"
        size="sm"
        color="primary"
        variant="pill"
        :ui="{
          root: 'w-full sm:w-auto',
          list: 'flex-wrap sm:flex-nowrap'
        }"
      />

      <div
        v-if="activeTab === 'catalogo'"
        class="inline-flex items-center gap-1.5 self-end sm:self-auto"
        role="group"
        aria-label="Tema del catálogo"
      >
        <UButton
          type="button"
          size="xs"
          icon="i-lucide-moon"
          label="Oscuro"
          :aria-pressed="catalogTheme === 'dark'"
          :color="catalogTheme === 'dark' ? 'primary' : 'neutral'"
          :variant="catalogTheme === 'dark' ? 'solid' : 'subtle'"
          @click="catalogTheme = 'dark'"
        />
        <UButton
          type="button"
          size="xs"
          icon="i-lucide-sun"
          label="Claro"
          :aria-pressed="catalogTheme === 'light'"
          :color="catalogTheme === 'light' ? 'primary' : 'neutral'"
          :variant="catalogTheme === 'light' ? 'solid' : 'subtle'"
          @click="catalogTheme = 'light'"
        />
      </div>
    </div>

    <div class="overflow-hidden rounded-xl border border-default bg-elevated/40 shadow-lg">
      <AnimatePresence
        mode="wait"
        :initial="false"
      >
        <Motion
          v-if="activeTab === 'pos'"
          key="pos"
          :initial="{ opacity: 0, transform: 'translateY(10px) scale(0.99)' }"
          :animate="{ opacity: 1, transform: 'translateY(0) scale(1)' }"
          :exit="{ opacity: 0, transform: 'translateY(-6px) scale(0.99)' }"
          :transition="{ duration: 0.25, ease: 'easeOut' }"
        >
          <img
            src="/facturador/pos-express.webp"
            alt="Pantalla Factura Express POS del sistema contable Facturador ERP con lector de código de barras, detalle de productos y totales"
            fetchpriority="high"
            width="1024"
            height="492"
            class="w-full h-auto block"
          >
        </Motion>

        <Motion
          v-else-if="activeTab === 'catalogo'"
          :key="`catalogo-${catalogTheme}`"
          :initial="{ opacity: 0, transform: 'translateY(10px) scale(0.99)' }"
          :animate="{ opacity: 1, transform: 'translateY(0) scale(1)' }"
          :exit="{ opacity: 0, transform: 'translateY(-6px) scale(0.99)' }"
          :transition="{ duration: 0.25, ease: 'easeOut' }"
        >
          <img
            :src="catalogPreview.src"
            :alt="catalogPreview.alt"
            loading="lazy"
            :width="catalogPreview.width"
            :height="catalogPreview.height"
            class="w-full h-auto block"
          >
        </Motion>

        <Motion
          v-else
          key="temas"
          :initial="{ opacity: 0, transform: 'translateY(10px) scale(0.99)' }"
          :animate="{ opacity: 1, transform: 'translateY(0) scale(1)' }"
          :exit="{ opacity: 0, transform: 'translateY(-6px) scale(0.99)' }"
          :transition="{ duration: 0.25, ease: 'easeOut' }"
        >
          <img
            src="/facturador/temas-sucursal.webp"
            alt="Personalización visual de 17 colores primarios y neutros por sucursal en Facturador ERP"
            loading="lazy"
            width="1024"
            height="486"
            class="w-full h-auto block"
          >
        </Motion>
      </AnimatePresence>
    </div>

    <div class="rounded-xl border border-default/60 bg-elevated/30 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-left">
      <div class="space-y-1">
        <p class="text-sm font-semibold text-highlighted">
          {{ currentCaption.title }}
        </p>
        <p class="text-xs sm:text-sm text-muted leading-relaxed">
          {{ currentCaption.description }}
        </p>
      </div>
      <div class="flex flex-wrap gap-1.5 shrink-0">
        <UBadge
          v-for="badge in currentCaption.badges"
          :key="badge"
          color="neutral"
          variant="subtle"
          size="xs"
          :label="badge"
        />
      </div>
    </div>
  </div>
</template>
