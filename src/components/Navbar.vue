<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, Moon, Sun, X } from '@lucide/vue'
import DownloadCvButton from './DownloadCvButton.vue'
import { useTheme } from '../composables/useTheme'

const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)
const activeSection = ref(route.meta.section || 'home')
const { isDark, toggleTheme } = useTheme()

const links = [
  { label: 'Home', to: '/', section: 'home' },
  { label: 'About', to: '/about', section: 'about' },
  { label: 'Skills', to: '/skills', section: 'skills' },
  { label: 'Projects', to: '/projects', section: 'projects' },
  { label: 'Experience', to: '/experience', section: 'experience' },
  { label: 'Education', to: '/education', section: 'education' },
  { label: 'Contact', to: '/contact', section: 'contact' },
]

const menuIcon = computed(() => (menuOpen.value ? X : Menu))
const themeIcon = computed(() => (isDark.value ? Sun : Moon))
const themeAction = computed(() => `Switch to ${isDark.value ? 'light' : 'dark'} mode`)

function updateScrollState() {
  scrolled.value = window.scrollY > 12

  const marker = window.scrollY + 150
  let current = 'home'
  links.slice(1).forEach(({ section }) => {
    const element = document.getElementById(section)
    if (element && element.offsetTop <= marker) current = section
  })
  activeSection.value = current
}

function closeMenu() {
  menuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', updateScrollState, { passive: true })
  updateScrollState()
})

onUnmounted(() => window.removeEventListener('scroll', updateScrollState))
</script>

<template>
  <header class="site-header" :class="{ 'site-header--scrolled': scrolled }">
    <nav class="nav-shell container" aria-label="Main navigation">
      <RouterLink class="brand" to="/" aria-label="Rek Thida, home" @click="closeMenu">
        <span class="brand__mark">r.</span>
        <span class="brand__name">rek thida<span class="brand__dot">.</span></span>
      </RouterLink>

      <div class="nav-links" aria-label="Portfolio sections">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          :class="{ 'nav-link--active': activeSection === link.section }"
          @click="closeMenu"
        >
          {{ link.label }}
        </RouterLink>
      </div>

      <div class="nav-actions">
        <DownloadCvButton />
        <button
          class="theme-toggle"
          type="button"
          :aria-label="themeAction"
          :title="themeAction"
          @click="toggleTheme"
        >
          <Transition name="theme-icon" mode="out-in">
            <component :is="themeIcon" :key="isDark ? 'sun' : 'moon'" :size="18" aria-hidden="true" />
          </Transition>
        </button>
        <button
          class="menu-toggle"
          type="button"
          :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          @click="menuOpen = !menuOpen"
        >
          <component :is="menuIcon" :size="23" aria-hidden="true" />
        </button>
      </div>

      <Transition name="menu">
        <div v-if="menuOpen" id="mobile-navigation" class="mobile-menu">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            :class="{ 'nav-link--active': activeSection === link.section }"
            @click="closeMenu"
          >
            {{ link.label }}
          </RouterLink>
          <DownloadCvButton @click="closeMenu" />
        </div>
      </Transition>
    </nav>
  </header>
</template>
