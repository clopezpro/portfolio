<script setup lang="ts">
</script>

<template>
  <div class="lg:p-1">
    <a
      href="#main-content"
      class="visually-hidden skip-link"
    >
      Ir al contenido principal
    </a>

    <UContainer class="rounded-2xl dark:border-muted border-accented pt-10">
      <AppHeader :links="navLinks" />
      <slot />
      <AppFooter />
    </UContainer>
  </div>
</template>
