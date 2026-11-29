<script setup lang="ts">
import ProjectGallery from '@/components/ProjectGallery.vue'
import type { Project } from '@/types/portfolio'
import { useTemplateRef, watch } from 'vue'

const { project } = defineProps<{ project: Project | null }>()
const emit = defineEmits<{ close: [] }>()

const dialogEl = useTemplateRef<HTMLDialogElement>('dialog')

// Ouvre ou ferme la modale quand le projet sélectionné change
watch(
  () => project,
  (value) => {
    if (value) dialogEl.value?.showModal()
    else dialogEl.value?.close()
  },
)
</script>

<template>
  <dialog
    ref="dialog"
    class="m-auto w-full max-w-2xl bg-bg p-0 text-secondary backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    aria-labelledby="project-modal-title"
    @close="emit('close')"
    @click.self="dialogEl?.close()"
  >
    <div v-if="project" class="p-8">
      <button
        type="button"
        class="cursor-pointer mt-[-25px] mr-[-15px] float-right text-2xl leading-none hover:text-primary"
        aria-label="Fermer"
        @click="dialogEl?.close()"
      >
        ×
      </button>

      <ProjectGallery :images="project.images" :title="project.title" class="lg:mb-6 mb-2" />
      <h4 id="project-modal-title" class="lg:text-2xl text-xl font-bold text-third">
        {{ project.title }}
      </h4>
      <p class="text-md lg:mt-4 mt-2">{{ project.summary }}</p>

      <ul class="lg:mt-4 mt-2 flex flex-wrap gap-2 text-sm">
        <li v-for="tech in project.stack" :key="tech" class="rounded-full bg-primary/25 px-3 py-1">
          {{ tech }}
        </li>
      </ul>

      <div class="lg:mt-6 mt-4 flex gap-4">
        <a
          v-if="project.links.demo"
          :href="project.links.demo"
          target="_blank"
          rel="noopener"
          class="border border-primary px-4 py-2 hover:bg-primary hover:text-bg"
          >Voir la démo</a
        >
        <a
          v-if="project.links.github"
          :href="project.links.github"
          target="_blank"
          rel="noopener"
          class="border border-primary px-4 py-2 hover:bg-primary hover:text-bg"
          >Voir le code</a
        >
      </div>
    </div>
  </dialog>
</template>
