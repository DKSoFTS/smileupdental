import { useState } from 'react'
import { FaMoon, FaSun } from 'react-icons/fa6'

// Light/dark switch. The page always opens in light mode, whatever the device setting.
// The switch lasts only for the current visit: nothing is saved, and a reload is light again.
const BAR_COLOR = { light: '#6fcbf6', dark: '#0b4f74' }

export default function ThemeToggle({ className = '' }) {
  const [dark, setDark] = useState(false)

  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? BAR_COLOR.dark : BAR_COLOR.light)
    setDark(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`flex size-10 items-center justify-center rounded-full bg-white/70 text-sky-800 shadow-sm ring-1 ring-sky-200 backdrop-blur transition
        hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300
        dark:bg-slate-900/70 dark:text-amber-300 dark:ring-sky-800 dark:hover:bg-slate-900 ${className}`}
    >
      {/* Icons switch with the class on <html>. */}
      <FaMoon className="dark:hidden" />
      <FaSun className="hidden dark:block" />
    </button>
  )
}
