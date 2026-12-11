<script setup>
import { ArrowUpRight, Award, GraduationCap } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '../components/SectionTitle.vue'
import { education } from '../data/experience'
</script>

<template>
  <section id="education" class="section section--white">
    <div class="container">
      <SectionTitle
        eyebrow="Learning is a practice"
        title="Education & learning"
        description="A foundation for the work I do, with plenty more to discover."
      />
      <div class="education-grid">
        <article v-for="item in education" :key="item.school" class="education-card reveal">
          <div class="education-card__icon"><GraduationCap :size="23" aria-hidden="true" /></div>
          <span class="education-period">{{ item.period }}</span>
          <h3>{{ item.degree }}</h3>
          <p class="education-school">{{ item.school }}</p>
          <p class="education-details">{{ item.details }}</p>
          <span class="education-card__watermark" aria-hidden="true">01</span>
        </article>
        <article class="education-card education-card--soft reveal">
          <div class="education-card__icon"><Award :size="22" aria-hidden="true" /></div>
          <span class="education-period">Always learning</span>
          <h3>Courses, workshops & certificates</h3>
          <p class="education-school">More to come</p>
          <p class="education-details">
            No additional courses or certificates have been listed yet. Verified learning details
            can be added here as they are completed.
          </p>
          <RouterLink class="text-link" to="/contact">
            Get in touch <ArrowUpRight :size="16" />
          </RouterLink>
          <span class="education-card__watermark" aria-hidden="true">02</span>
        </article>
      </div>
    </div>
  </section>
</template>
