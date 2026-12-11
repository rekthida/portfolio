<script setup>
import { ArrowUpRight, ArrowUp } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import SocialLinks from './SocialLinks.vue'

const links = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

function backToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-main">
      <div class="footer-intro">
        <RouterLink class="brand" to="/" aria-label="Rek Thida, home">
          <span class="brand__mark">r.</span>
          <span class="brand__name">rek thida<span class="brand__dot">.</span></span>
        </RouterLink>
        <p>Curious by nature. Building for the web.</p>
        <SocialLinks />
      </div>
      <div class="footer-links">
        <span class="footer-label">Explore</span>
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">
          {{ link.label }} <ArrowUpRight :size="13" aria-hidden="true" />
        </RouterLink>
      </div>
      <div class="footer-note">
        <span class="footer-label">Have a good one?</span>
        <p>Thanks for stopping by. I'm always happy to talk about ideas, code, and good design.</p>
        <RouterLink class="text-link" to="/contact">Let's connect <ArrowUpRight :size="15" /></RouterLink>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© {{ new Date().getFullYear() }} Rek Thida. Made with care.</span>
      <button type="button" class="back-to-top" @click="backToTop">
        Back to top <ArrowUp :size="15" aria-hidden="true" />
      </button>
    </div>
  </footer>
</template>
