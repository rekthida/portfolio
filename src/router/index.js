import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const sectionRoutes = [
  { path: '/', name: 'home', section: null },
  { path: '/about', name: 'about', section: 'about' },
  { path: '/skills', name: 'skills', section: 'skills' },
  { path: '/projects', name: 'projects', section: 'projects' },
  { path: '/experience', name: 'experience', section: 'experience' },
  { path: '/education', name: 'education', section: 'education' },
  { path: '/contact', name: 'contact', section: 'contact' },
]

const router = createRouter({
  history: createWebHistory(),
  routes: sectionRoutes.map(({ path, name, section }) => ({
    path,
    name,
    component: HomeView,
    meta: { section },
  })),
  scrollBehavior(to) {
    if (!to.meta.section) return { top: 0, behavior: 'smooth' }
    return { el: `#${to.meta.section}`, top: 78, behavior: 'smooth' }
  },
})

export default router
