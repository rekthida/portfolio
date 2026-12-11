<script setup>
import { ArrowUpRight } from '@lucide/vue'

defineProps({
  category: { type: String, required: true },
  skills: { type: Array, required: true },
  icon: { type: [Object, Function], required: true },
  number: { type: String, required: true },
})
</script>

<template>
  <article class="skill-card">
    <div class="skill-card__top">
      <span class="skill-card__icon"><component :is="icon" :size="21" aria-hidden="true" /></span>
      <span class="skill-card__number">{{ number }}</span>
    </div>
    <h3>{{ category }}</h3>
    <div class="skill-list">
      <span v-for="skill in skills" :key="skill">{{ skill }}</span>
    </div>
    <ArrowUpRight class="skill-card__arrow" :size="18" aria-hidden="true" />
  </article>
</template>
