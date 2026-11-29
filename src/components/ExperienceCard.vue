<script setup lang="ts">
import type { Experience } from '@/types/portfolio'
import BaseWave from './base/BaseWave.vue'

const { experience } = defineProps<{ experience: Experience }>()
</script>

<template>
  <article
    class="group relative isolate mt-4 flex flex-col overflow-hidden border border-transparent p-4 text-primary transition-colors delay-200 duration-300 hover:border-primary hover:text-bg lg:mt-8 lg:flex-row lg:p-6"
  >
    <BaseWave />

    <p class="mr-8 w-fit text-lg">{{ experience.start }} - {{ experience.end }}</p>

    <div class="flex-1">
      <h4
        class="text-lg font-bold text-secondary transition-colors delay-200 duration-300 group-hover:text-bg"
      >
        {{ experience.company }}{{ experience.role ? ` - ${experience.role}` : '' }}
      </h4>
      <p class="mt-2 text-base">
        {{ experience.description }}
      </p>
      <ul class="mt-2 flex flex-wrap gap-2 text-sm lg:text-base">
        <li
          v-for="tech in experience.stack"
          :key="tech"
          class="rounded-full bg-primary/25 px-3 py-1 transition-colors delay-200 duration-300 group-hover:bg-bg/15"
        >
          {{ tech }}
        </li>
      </ul>
    </div>
  </article>
</template>
