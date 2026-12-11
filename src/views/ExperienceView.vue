<script setup>
import { ArrowUpRight, BriefcaseBusiness, Check } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '../components/SectionTitle.vue'
import { experience } from '../data/experience'
</script>

<template>
  <section id="experience" class="section section--tint">
    <div class="container">
      <SectionTitle
        eyebrow="The next chapter"
        title="Experience & growth"
        description="Honest about where I am today, excited about where I can go next."
      />
      <div class="experience-layout">
        <div class="timeline">
          <article v-for="item in experience" :key="item.title" class="timeline-item reveal">
            <div class="timeline-marker"><BriefcaseBusiness :size="18" aria-hidden="true" /></div>
            <div class="timeline-content">
              <div class="timeline-meta">
                <span class="timeline-date">{{ item.date }}</span>
                <span class="timeline-status">{{ item.status }}</span>
              </div>
              <h3>{{ item.title }}</h3>
              <p class="timeline-company">{{ item.company }}</p>
              <p class="timeline-description">{{ item.description }}</p>
              <div class="project-card__tags">
                <span v-for="technology in item.technologies" :key="technology">{{ technology }}</span>
              </div>
            </div>
          </article>
        </div>
        <aside class="experience-aside reveal">
          <span class="experience-aside__icon"><Check :size="20" /></span>
          <span class="eyebrow">What I'm looking for</span>
          <h3>A place to learn by doing.</h3>
          <p>
            An internship or junior opportunity with a supportive team, meaningful work, and room
            to grow through real-world experience.
          </p>
          <RouterLink class="text-link" to="/contact">
            Let's talk <ArrowUpRight :size="16" />
          </RouterLink>
        </aside>
      </div>
    </div>
  </section>
</template>
