<script setup lang="ts">
import { reactive, ref } from 'vue'

type Status = 'idle' | 'sending' | 'success' | 'error'

const form = reactive({ name: '', email: '', message: '', botcheck: false })
const status = ref<Status>('idle')

async function submit() {
  if (form.botcheck) return // champ piège rempli = robot

  status.value = 'sending'
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: import.meta.env.VITE_WEB3FORMS_KEY,
        subject: `Portfolio : message de ${form.name}`,
        name: form.name,
        email: form.email,
        message: form.message,
      }),
    })
    const result = await response.json()
    if (!result.success) throw new Error(result.message)

    status.value = 'success'
    Object.assign(form, { name: '', email: '', message: '' })
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <section class="mt-6">
    <h4 class="text-xl font-bold mb-4 uppercase">Contactez-moi</h4>

    <form class="mx-auto mt-6 flex max-w-xl flex-col gap-4" @submit.prevent="submit">
      <label class="flex flex-col gap-1">
        Nom
        <input
          v-model.trim="form.name"
          type="text"
          name="name"
          required
          autocomplete="name"
          placeholder="Votre nom"
          class="w-full px-4 py-3 border focus:bg-secondary/25 transition duration-200 outline-none"
        />
      </label>

      <label class="flex flex-col gap-1">
        Email
        <input
          v-model.trim="form.email"
          type="email"
          name="email"
          required
          autocomplete="email"
          placeholder="votre.email@exemple.com"
          class="w-full px-4 py-3 border focus:bg-secondary/25 transition duration-200 outline-none"
        />
      </label>

      <label class="flex flex-col gap-1">
        Message
        <textarea
          v-model.trim="form.message"
          name="message"
          required
          minlength="10"
          rows="5"
          placeholder="Votre message..."
          class="w-full px-4 py-3 border focus:bg-secondary/25 transition duration-200 outline-none resize-none"
        />
      </label>

      <!-- Champ piège anti-spam : invisible pour les humains -->
      <input
        v-model="form.botcheck"
        type="checkbox"
        class="hidden"
        tabindex="-1"
        autocomplete="off"
      />

      <button
        type="submit"
        :disabled="status === 'sending'"
        class="cursor-pointer self-start border px-4 py-2 hover:bg-secondary/25 disabled:opacity-50"
      >
        {{ status === 'sending' ? 'Envoi…' : 'Envoyer' }}
      </button>

      <p aria-live="polite" class="text-sm">
        <span v-if="status === 'success'"
          >Merci, ton message est bien parti, je te réponds vite.</span
        >
        <span v-else-if="status === 'error'"
          >L'envoi a échoué. Réessaie ou écris-moi directement par email.</span
        >
      </p>
    </form>
  </section>
</template>
