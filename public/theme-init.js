;(function () {
  try {
    var saved = localStorage.getItem('theme')
    var theme = saved === 'dark' ? 'dark' : 'light'
    document.documentElement.classList.toggle('dark', theme === 'dark')
    var meta = document.querySelector('meta[name="color-scheme"]')
    if (meta) {
      meta.setAttribute('content', theme)
    }
  } catch (e) {
    void e
  }
})()
