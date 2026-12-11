;(function () {
  const storageKey = 'rek-thida-theme'
  const root = document.documentElement
  const colorMeta = document.querySelector('meta[name="theme-color"]')

  function getSavedTheme() {
    try {
      const savedTheme = window.localStorage.getItem(storageKey)
      return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null
    } catch {
      return null
    }
  }

  function getPreferredTheme() {
    const savedTheme = getSavedTheme()
    if (savedTheme) return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  function applyTheme(theme) {
    root.classList.toggle('dark', theme === 'dark')
    root.dataset.theme = theme
    if (colorMeta) colorMeta.setAttribute('content', theme === 'dark' ? '#171116' : '#fff5f5')
    return theme
  }

  window.portfolioTheme = {
    getTheme: function () {
      return root.dataset.theme || getPreferredTheme()
    },
    setTheme: function (theme) {
      if (theme !== 'light' && theme !== 'dark') return window.portfolioTheme.getTheme()
      try {
        window.localStorage.setItem(storageKey, theme)
      } catch {
        // Theme still applies for this session when storage is unavailable.
      }
      return applyTheme(theme)
    },
  }

  applyTheme(getPreferredTheme())
})()
