<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'

const { images, title } = defineProps<{ images: string[]; title: string }>()

const track = useTemplateRef<HTMLElement>('track')
const current = ref(0)

// Met à jour l'image active quand on fait défiler (souris, doigt ou clavier)
function onScroll() {
  const el = track.value
  if (el) current.value = Math.round(el.scrollLeft / el.clientWidth)
}

function goTo(index: number) {
  const el = track.value
  if (!el) return
  const target = (index + images.length) % images.length // après la dernière, on revient à la première
  el.scrollTo({ left: target * el.clientWidth, behavior: 'smooth' })
}
</script>

<template>
  <div
    class="relative"
    role="region"
    aria-roledescription="carrousel"
    :aria-label="`Captures du projet ${title}`"
  >
    <div
      ref="track"
      tabindex="0"
      class="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
      @scroll.passive="onScroll"
    >
      <figure
        v-for="(src, index) in images"
        :key="src"
        class="w-full shrink-0 snap-center"
        role="group"
        aria-roledescription="diapositive"
        :aria-label="`${index + 1} sur ${images.length}`"
      >
        <img
          :src="src"
          :alt="`Capture d'écran de ${title}`"
          :loading="index === 0 ? 'eager' : 'lazy'"
          class="aspect-video w-full object-contain"
        />
      </figure>
    </div>

    <template v-if="images.length > 1">
      <button
        type="button"
        class="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-bg/70 px-3 py-1 text-2xl hover:text-primary"
        aria-label="Image précédente"
        @click="goTo(current - 1)"
      >
        ‹
      </button>
      <button
        type="button"
        class="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-bg/70 px-3 py-1 text-2xl hover:text-primary"
        aria-label="Image suivante"
        @click="goTo(current + 1)"
      >
        ›
      </button>

      <div class="mt-3 flex justify-center gap-2">
        <button
          v-for="n in images.length"
          :key="n"
          type="button"
          class="size-2.5 rounded-full transition-colors"
          :class="n - 1 === current ? 'bg-primary' : 'bg-secondary/30'"
          :aria-label="`Aller à l'image ${n}`"
          :aria-current="n - 1 === current"
          @click="goTo(n - 1)"
        />
      </div>
    </template>
  </div>
</template>
