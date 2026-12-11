<script setup>
import { BriefcaseBusiness, Code2, Mail } from '@lucide/vue'

const links = [
  {
    label: 'Search for Rek Thida on GitHub',
    href: 'https://github.com/search?q=Rek+Thida&type=users',
    icon: Code2,
  },
  {
    label: 'Search for Rek Thida on LinkedIn',
    href: 'https://www.linkedin.com/search/results/people/?keywords=Rek%20Thida',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Email Rek Thida',
    href: 'mailto:?subject=Hello%20Rek%20Thida',
    icon: Mail,
  },
]
</script>

<template>
  <div class="social-links" aria-label="Social links">
    <a
      v-for="link in links"
      :key="link.label"
      :href="link.href"
      :aria-label="link.label"
      :title="link.label"
      target="_blank"
      rel="noreferrer"
    >
      <component :is="link.icon" :size="18" :stroke-width="1.8" aria-hidden="true" />
    </a>
  </div>
</template>
