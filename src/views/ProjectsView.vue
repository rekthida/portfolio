<script setup>
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from '@lucide/vue'
import ProjectCard from '../components/ProjectCard.vue'
import SectionTitle from '../components/SectionTitle.vue'
import { projects } from '../data/projects'
</script>

<template>
  <section id="projects" class="section section--white">
    <div class="container">
      <div class="section-heading-row">
        <SectionTitle
          eyebrow="A few things I've been making"
          title="Projects with purpose."
          description="A selection of ideas explored through design and development. More details and live links will be added as they are ready."
        />
        <RouterLink class="text-link section-heading-link" to="/contact">
          Have an idea? <ArrowUpRight :size="16" />
        </RouterLink>
      </div>
      <div class="projects-grid">
        <ProjectCard
          v-for="project in projects"
          :key="project.name"
          :project="project"
          class="reveal"
        />
      </div>
      <div class="projects-footnote">
        <span class="projects-footnote__dot"></span>
        Project repositories and live demos are not linked yet. GitHub buttons open a project search.
      </div>
    </div>
  </section>
</template>
