<script setup>
defineProps({
  eyebrow: { type: String, default: 'A little about me' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  align: { type: String, default: 'left' },
})
</script>

<template>
  <div class="section-title" :class="{ 'section-title--center': align === 'center' }">
    <span class="eyebrow">{{ eyebrow }}</span>
    <h2>{{ title }}</h2>
    <p v-if="description">{{ description }}</p>
  </div>
</template>
