import { useEffect, useState } from 'react'
import { FaMoon, FaSun } from 'react-icons/fa6'

// Light/dark switch. The choice is saved in localStorage ('theme': 'light' | 'dark').
// With nothing saved, the site follows the device setting. The script in index.html
// applies the saved choice before the page paints, so there's no flash.
const BAR_COLOR = { light: '#6fcbf6', dark: '#0b4f74' }
const query = '(prefers-color-scheme: dark)'

function apply(dark) {
  document.documentElement.classList.toggle('dark', dark)
}

export default function ThemeToggle({ className = '' }) {
  // null until mounted: the pre-rendered HTML can't know the visitor's theme.
  const [dark, setDark] = useState(null)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))

    // Follow the device setting while the visitor hasn't picked a theme.
    const media = matchMedia(query)
    const onChange = (e) => {
      if (localStorage.getItem('theme')) return
      apply(e.matches)
      setDark(e.matches)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark')
    apply(next)
    setDark(next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Private mode or storage blocked: the switch still works for this visit.
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.content = next ? BAR_COLOR.dark : BAR_COLOR.light
    })
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={dark ?? undefined}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`flex size-10 items-center justify-center rounded-full bg-white/70 text-sky-800 shadow-sm ring-1 ring-sky-200 backdrop-blur transition
        hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300
        dark:bg-slate-900/70 dark:text-amber-300 dark:ring-sky-800 dark:hover:bg-slate-900 ${className}`}
    >
      {/* Icons switch with the class on <html>, so they match the theme even before React loads. */}
      <FaMoon className="dark:hidden" />
      <FaSun className="hidden dark:block" />
    </button>
  )
}
