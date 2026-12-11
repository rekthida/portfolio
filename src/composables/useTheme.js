import { computed, ref } from 'vue'

const theme = ref(window.portfolioTheme.getTheme())
const isDark = computed(() => theme.value === 'dark')

function setTheme(nextTheme) {
  if (nextTheme !== 'light' && nextTheme !== 'dark') return
  theme.value = window.portfolioTheme.setTheme(nextTheme)
}

function toggleTheme() {
  setTheme(isDark.value ? 'light' : 'dark')
}

export function useTheme() {
  return { theme, isDark, setTheme, toggleTheme }
}
