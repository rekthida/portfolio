<script setup>
import { ArrowUpRight, Compass, GraduationCap, Heart, Lightbulb } from '@lucide/vue'
import SectionTitle from '../components/SectionTitle.vue'
</script>

<template>
  <section id="about" class="section section--white">
    <div class="container">
      <SectionTitle
        eyebrow="A little about me"
        title="Curious mind, thoughtful builder."
        description="A quick introduction to the person behind the pixels."
      />
      <div class="about-grid">
        <div class="about-story reveal">
          <span class="about-mark" aria-hidden="true">“</span>
          <p class="about-lead">
            I'm a computer science student who loves the moment a good idea becomes something
            people can actually use.
          </p>
          <p>
            At the Royal University of Phnom Penh, I'm building a strong technical foundation and
            putting it into practice through web projects. I enjoy the whole process: understanding
            a problem, shaping a clear interface, and making the details work.
          </p>
          <p>
            Right now, I'm especially interested in frontend development, accessible design, and
            working with a team where I can keep learning while contributing with care.
          </p>
          <RouterLink class="text-link" to="/contact">
            A little more about working together <ArrowUpRight :size="16" />
          </RouterLink>
        </div>
        <div class="about-highlights reveal">
          <div class="highlight-item">
            <span class="highlight-icon"><GraduationCap :size="20" /></span>
            <div>
              <span class="highlight-label">Currently</span>
              <h3>Computer Science student</h3>
              <p>Royal University of Phnom Penh</p>
            </div>
          </div>
          <div class="highlight-item">
            <span class="highlight-icon"><Compass :size="20" /></span>
            <div>
              <span class="highlight-label">Exploring</span>
              <h3>Frontend & product thinking</h3>
              <p>Making digital tools feel intuitive and useful</p>
            </div>
          </div>
          <div class="highlight-item">
            <span class="highlight-icon"><Lightbulb :size="20" /></span>
            <div>
              <span class="highlight-label">My approach</span>
              <h3>Learn by making</h3>
              <p>Small iterations, clear communication, thoughtful details</p>
            </div>
          </div>
          <div class="highlight-item">
            <span class="highlight-icon"><Heart :size="20" /></span>
            <div>
              <span class="highlight-label">Personal goal</span>
              <h3>Build with purpose</h3>
              <p>Grow into a developer who makes technology more approachable</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
