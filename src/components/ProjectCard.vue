<script setup lang="ts">
import BaseWave from '@/components/base/BaseWave.vue'
import type { Project } from '@/types/portfolio'

const { project } = defineProps<{ project: Project }>()
const emit = defineEmits<{ open: [] }>()
</script>

<template>
  <button
    type="button"
    class="group relative isolate mt-4 flex w-full cursor-pointer flex-col gap-4 overflow-hidden border border-transparent p-4 text-left text-primary transition-colors delay-200 duration-300 outline-none hover:border-primary hover:text-bg focus-visible:border-primary focus-visible:text-bg lg:mt-8 lg:flex-row lg:p-6"
    @click="emit('open')"
  >
    <BaseWave />

    <img
      class="max-w-[200px]"
      :src="project.images[0]"
      :alt="`Capture d'écran ${project.title}`"
      loading="lazy"
    />
    <div class="w-full">
      <h4
        class="text-lg font-bold text-secondary transition-colors delay-200 duration-300 group-hover:text-bg group-focus-visible:text-bg"
      >
        {{ project.title }}
      </h4>
      <p class="mt-2 line-clamp-3 text-base">{{ project.summary }}</p>
      <ul class="mt-2 flex flex-wrap gap-2 text-sm lg:text-base">
        <li
          v-for="tech in project.stack"
          :key="tech"
          class="rounded-full bg-primary/25 px-3 py-1 transition-colors delay-200 duration-300 group-hover:bg-bg/15 group-focus-visible:bg-bg/15"
        >
          {{ tech }}
        </li>
      </ul>
    </div>
  </button>
</template>
