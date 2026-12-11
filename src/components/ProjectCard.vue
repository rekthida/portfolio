<script setup>
import { ArrowUpRight, Code2 } from '@lucide/vue'

defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article class="project-card">
    <div class="project-card__visual" :class="`project-card__visual--${project.theme}`">
      <img
        :src="project.image"
        :alt="`${project.name} project preview`"
        loading="lazy"
      />
      <span class="project-card__index">{{ project.number }}</span>
      <a
        v-if="project.demo"
        class="project-card__open"
        :href="project.demo"
        target="_blank"
        rel="noreferrer"
        :aria-label="`Open ${project.name} live demo`"
      >
        <ArrowUpRight :size="19" aria-hidden="true" />
      </a>
      <span v-else class="project-card__soon">Demo in progress</span>
    </div>
    <div class="project-card__body">
      <div class="project-card__heading">
        <div>
          <span class="project-card__type">{{ project.type }}</span>
          <h3>{{ project.name }}</h3>
        </div>
        <a
          class="project-card__github"
          :href="project.github"
          target="_blank"
          rel="noreferrer"
          :aria-label="`Search GitHub for ${project.name}`"
          title="Search GitHub for this project"
        >
          <Code2 :size="17" aria-hidden="true" />
        </a>
      </div>
      <p>{{ project.description }}</p>
      <div class="project-card__tags">
        <span v-for="technology in project.technologies" :key="technology">{{ technology }}</span>
      </div>
    </div>
  </article>
</template>
