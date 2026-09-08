<script setup lang="ts">
</script>

<template>
  <div class="lg:p-1">
    <UContainer class="border-x border-y rounded-2xl dark:border-muted border-accented border-2 dark:border border-dashed pt-10">
      <AppHeader :links="navLinks" />
      <slot />
      <AppFooter />
    </UContainer>
  </div>
</template>
