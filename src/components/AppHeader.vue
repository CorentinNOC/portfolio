<script setup lang="ts">
import { ref } from 'vue'
const title = ref('Corentin Nicolas')
const subtitle = ref('Développeur Web')
</script>

<template>
  <header>
    <div class="title pl-4 h-fit">
      <h1 class="text-4xl font-bold tracking-[.25em]">{{ title }}</h1>
      <h2 class="text-secondary text-lg">{{ subtitle }}</h2>
    </div>
    <p class="lg:text-lg py-6">
      Je m'appelle Corentin, j'ai 28 ans, développeur front-end. Après avoir travaillé dans une
      entreprise de grande envergure avec plusieurs sites pendant plusieurs années. Je cherche à
      mettre mes compétences à votre service : création de maquette, intégration de pages, création
      de site.
    </p>
  </header>
</template>

<style scoped>
.title {
  border-left: 20px solid var(--color-primary);
}
</style>
