function initWorkPlates() {
  const plates = [...document.querySelectorAll<HTMLElement>('[data-work-plate]')]
  if (!plates.length) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Pause CSS animations on offscreen plates so CPU stays quiet while scrolling.
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          el.dataset.inView = entry.isIntersecting ? 'true' : 'false'
        }
      },
      { threshold: 0.18 }
    )
    for (const plate of plates) {
      if (plate.dataset.plateObserved === 'true') continue
      plate.dataset.plateObserved = 'true'
      plate.dataset.inView = 'true'
      observer.observe(plate)
    }
  } else {
    for (const plate of plates) {
      plate.dataset.inView = 'true'
    }
  }

  for (const plate of plates) {
    if (plate.dataset.plateBound === 'true') continue
    plate.dataset.plateBound = 'true'

    const tabs = [...plate.querySelectorAll<HTMLButtonElement>('[data-plate-tab]')]
    const views = [...plate.querySelectorAll<HTMLElement>('[data-plate-view]')]
    const captionEl = plate.querySelector<HTMLElement>('[data-plate-caption]')
    if (!tabs.length || !views.length) continue

    const setMode = (mode: string) => {
      plate.dataset.activeMode = mode
      for (const tab of tabs) {
        const active = tab.dataset.plateTab === mode
        tab.setAttribute('aria-selected', active ? 'true' : 'false')
        tab.tabIndex = active ? 0 : -1
        if (active && captionEl && tab.dataset.plateNote) {
          captionEl.textContent = tab.dataset.plateNote
        }
      }
      for (const view of views) {
        const active = view.dataset.plateView === mode
        view.hidden = !active
        view.dataset.active = active ? 'true' : 'false'
      }
    }

    for (const tab of tabs) {
      tab.addEventListener('click', () => {
        const mode = tab.dataset.plateTab
        if (mode) setMode(mode)
      })
      tab.addEventListener('keydown', (event) => {
        const idx = tabs.indexOf(tab)
        if (idx === -1) return
        let nextIdx = -1
        if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length
        if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length
        if (nextIdx >= 0) {
          event.preventDefault()
          const target = tabs[nextIdx]
          target.focus()
          if (target.dataset.plateTab) setMode(target.dataset.plateTab)
        }
      })
    }

    const initial = tabs[0]?.dataset.plateTab
    if (initial) setMode(initial)
  }
}

initWorkPlates()
document.addEventListener('astro:page-load', initWorkPlates)
