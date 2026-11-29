<script setup lang="ts">
import ExperienceCard from '@/components/ExperienceCard.vue'
import { experiences } from '@/data/experiences'
</script>

<template>
  <section>
    <h3 class="text-xl text-secondary font-bold uppercase mt-4 lg:mt-8">
      Expériences professionnelles
    </h3>
    <ExperienceCard
      v-for="experience in experiences"
      :key="experience.slug"
      :experience="experience"
    />
  </section>
</template>
