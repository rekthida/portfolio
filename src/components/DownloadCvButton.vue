<script setup>
import { Download } from '@lucide/vue'

const cvText = `REK THIDA
Computer Science Student & Developer

PROFILE
Computer Science student at Royal University of Phnom Penh, interested in building thoughtful web experiences and practical software.

EDUCATION
Bachelor of Computer Science
Royal University of Phnom Penh

SKILLS
Frontend: HTML, CSS, JavaScript, Vue.js, React, Tailwind CSS
Backend: PHP, Laravel, REST APIs
Database: MySQL, PostgreSQL
Tools: Git, GitHub, VS Code, Postman

SELECTED PROJECTS
JobFinder — Job search platform
PHUM PHKA — Flower e-commerce website
Plantopia — Plant management application
LigArt — Fiction reading platform
Portfolio Website — Personal portfolio

Contact details and project links can be added to personalize this CV.
`

function downloadCv() {
  const file = new Blob([cvText], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Rek-Thida-CV.txt'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>

<template>
  <button
    class="button button--outline"
    type="button"
    aria-label="Download Rek Thida CV"
    @click="downloadCv"
  >
    <Download :size="16" aria-hidden="true" />
    <span>Download CV</span>
  </button>
</template>
