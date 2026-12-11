<script setup>
import { ArrowUpRight } from '@lucide/vue'
import SectionTitle from '../components/SectionTitle.vue'
import SkillCard from '../components/SkillCard.vue'
import { skillGroups } from '../data/skills'
</script>

<template>
  <section id="skills" class="section section--tint">
    <div class="container">
      <div class="section-heading-row">
        <SectionTitle
          eyebrow="Tools in my toolkit"
          title="Skills & technologies"
          description="The building blocks I use to bring ideas to life — and the curiosity to keep adding to them."
        />
        <RouterLink class="text-link section-heading-link" to="/projects">
          See them in action <ArrowUpRight :size="16" />
        </RouterLink>
      </div>
      <div class="skills-grid">
        <SkillCard
          v-for="(group, index) in skillGroups"
          :key="group.category"
          :category="group.category"
          :skills="group.skills"
          :icon="group.icon"
          :number="`0${index + 1}`"
          class="reveal"
        />
      </div>
      <p class="skills-note">
        <span aria-hidden="true">✳</span>
        This toolkit is always growing — I'm currently exploring new ways to build better web experiences.
      </p>
    </div>
  </section>
</template>
