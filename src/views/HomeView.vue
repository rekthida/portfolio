<script setup>
import { ArrowDown, ArrowRight, ArrowUpRight } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import rekThida from '../assets/images/profile.jpg'
import DownloadCvButton from '../components/DownloadCvButton.vue'
import SocialLinks from '../components/SocialLinks.vue'
import AboutView from './AboutView.vue'
import SkillsView from './SkillsView.vue'
import ProjectsView from './ProjectsView.vue'
import ExperienceView from './ExperienceView.vue'
import EducationView from './EducationView.vue'
import ContactView from './ContactView.vue'
</script>

<template>
  <main>
    <section id="home" class="hero-section">
      <div class="container hero-grid">
        <div class="hero-copy reveal">
          <div class="availability"><span></span> Open to new opportunities</div>
          <p class="hero-greeting">Hello, I'm</p>
          <h1>Rek <span>Thida</span><i>.</i></h1>
          <p class="hero-role">Computer Science Student <span>&</span> Developer</p>
          <p class="hero-description">
            I turn curiosity into thoughtful digital experiences — blending clean code with
            purposeful design to make the web a little more useful.
          </p>
          <div class="hero-actions">
            <RouterLink class="button button--primary" to="/projects">
              View my projects <ArrowRight :size="17" aria-hidden="true" />
            </RouterLink>
            <DownloadCvButton />
          </div>
          <div class="hero-social">
            <span>Find me around</span>
            <SocialLinks />
          </div>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <img :src="rekThida" alt="" fetchpriority="high" />
      </div>
      <RouterLink class="scroll-cue" to="/about" aria-label="Scroll to about me">
        <span>Scroll to explore</span><ArrowDown :size="15" aria-hidden="true" />
      </RouterLink>
    </section>

    <AboutView />
    <SkillsView />
    <ProjectsView />
    <ExperienceView />
    <EducationView />
    <ContactView />
  </main>
</template>