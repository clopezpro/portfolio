<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  provider: NonNullable<IndexCollectionItem['provider']>
}>()
</script>

<template>
  <UPageSection
    :ui="{
      container: 'py-12 sm:py-16'
    }"
  >
    <template #headline>
      <div

        class="border border-accented w-fit p-2 rounded-xl gap-1.5 flex items-center text-2xl font-medium px-3 py-1"
      >
        <UIcon
          name="i-lucide-badge-check"
          class="size-8 text-info"
        />
        {{ provider.badge || 'Acreditación Oficial SRI' }}
      </div>
    </template>

    <template #title>
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-highlighted max-w-3xl mx-auto text-center">
        {{ provider.title }}
      </h2>
    </template>

    <template #description>
      <p class="text-muted text-center max-w-2xl mx-auto mt-2 text-sm sm:text-base">
        {{ provider.description }}
      </p>
    </template>

    <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div class="lg:col-span-5 flex flex-col items-center justify-center gap-2">
        <div class="flex items-center gap-2 w-fit rounded-2xl p-2 border border-accented">
          Código de Autoría Propia
        </div>

        <div class="flex items-center gap-2 w-fit rounded-2xl p-2 border border-accented">
          Alta Disponibilidad
        </div>
        <div class="flex items-center gap-2 w-fit rounded-2xl p-2 border border-accented">
          Escalabilidad Garantizada
        </div>
        <div
          title="Como proveedor de un sistema ERP/facturación electrónica en Ecuador, mi  figura principal bajo la Ley Orgánica de Protección de Datos Personales (LOPDP) es Encargado"
          class="flex items-center gap-2 w-fit rounded-2xl p-2 border border-accented"
        >
          Encargado LOPDP
        </div>
        <div
          class="flex items-center gap-2 w-fit rounded-2xl p-2 border border-accented"
        >
          Acciones Auditables
        </div>
      </div>
      <!-- Vitrina del Sistema Facturador -->
      <div class="lg:col-span-7 flex flex-col gap-4">
        <UCard
          class="ring-1 ring-default/20 bg-default/5"
          :ui="{
            body: 'p-6 sm:p-7 space-y-5'
          }"
        >
          <!-- Imagen / Preview si existe -->
          <div
            v-if="provider.systemImage"
            class="overflow-hidden rounded-lg ring-1 ring-default/15"
          >
            <img
              :src="provider.systemImage"
              :alt="`Interfaz del sistema ${provider.systemName}`"
              class="w-full h-44 sm:h-52 object-cover object-top hover:scale-[1.02] transition-transform duration-300"
            >
          </div>
        </UCard>
      </div>
    </div>
  </UPageSection>
</template>
