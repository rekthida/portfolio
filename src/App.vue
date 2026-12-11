<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

let observer
let mutationObserver

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible')
      })
    },
    { threshold: 0.12 },
  )

  const observeElements = (root) => {
    if (root instanceof Element && root.matches('.reveal')) observer.observe(root)
    if (root.querySelectorAll) {
      root.querySelectorAll('.reveal').forEach((section) => observer.observe(section))
    }
  }

  observeElements(document.querySelector('#app'))
  mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach(observeElements)
    })
  })
  mutationObserver.observe(document.querySelector('#app'), { childList: true, subtree: true })
})

onUnmounted(() => {
  observer?.disconnect()
  mutationObserver?.disconnect()
})
</script>

<template>
  <div class="min-h-screen">
    <Navbar />
    <RouterView />
    <Footer />
  </div>
</template>
