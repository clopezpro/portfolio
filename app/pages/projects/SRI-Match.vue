<script setup lang="ts">
definePageMeta({
  alias: [
    '/projects/sri-match',
    '/projects/srimatch'
  ]
})

useSeoMeta({
  title: 'SRI-MATCH | Acceso Privado',
  description: 'SRI-MATCH es una herramienta web para consulta y descarga masiva de comprobantes electrónicos ante el SRI operada en entorno privado.',
  robots: 'noindex, follow'
})
</script>

<template>
  <UPage>
    <div class="py-16 sm:py-24 flex flex-col items-center justify-center text-center">
      <Motion
        :initial="{ opacity: 0, transform: 'translateY(16px)' }"
        :animate="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ duration: 0.5, ease: 'easeOut' }"
        class="w-full max-w-xl"
      >
        <UCard
          class="ring-1 ring-default/20 bg-default/5 shadow-lg p-2"
          :ui="{
            body: 'p-6 sm:p-8 flex flex-col items-center gap-5'
          }"
        >
          <div class="p-3 rounded-full bg-primary/10 text-primary">
            <UIcon
              name="i-lucide-lock"
              class="size-8"
              aria-hidden="true"
            />
          </div>

          <div class="space-y-2">
            <UBadge
              color="primary"
              variant="subtle"
              size="sm"
              label="Acceso Privado"
            />
            <h1 class="text-xl sm:text-2xl font-bold text-highlighted">
              SRI-MATCH opera en entorno privado
            </h1>
            <p class="text-sm text-muted leading-relaxed max-w-md mx-auto">
              Esta herramienta para consulta y descarga masiva de comprobantes electrónicos ante el SRI está disponible únicamente bajo acceso privado.
            </p>
          </div>

          <div class="flex flex-col sm:flex-row items-center gap-3 w-full justify-center pt-2">
            <UButton
              to="/#contacto"
              color="primary"
              size="lg"
              label="Solicitar información"
              icon="i-lucide-send"
              class="w-full sm:w-auto"
            />
            <UButton
              to="/projects"
              variant="ghost"
              color="neutral"
              size="lg"
              label="Ver otros proyectos"
              class="w-full sm:w-auto"
            />
          </div>
        </UCard>
      </Motion>
    </div>
  </UPage>
</template>
