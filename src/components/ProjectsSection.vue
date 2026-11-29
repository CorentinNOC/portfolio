<script setup lang="ts">
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectModal from '@/components/ProjectModal.vue'
import { projects } from '@/data/projects'
import type { Project } from '@/types/portfolio'
import { ref } from 'vue'

const selectedProject = ref<Project | null>(null)
</script>

<template>
  <section>
    <h3 class="text-xl text-secondary font-bold uppercase mt-4 lg:mt-8">Projets</h3>
    <ProjectCard
      v-for="project in projects"
      :key="project.slug"
      :project="project"
      @open="selectedProject = project"
    />
    <ProjectModal :project="selectedProject" @close="selectedProject = null" />
  </section>
</template>
