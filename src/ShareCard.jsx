import { useState } from 'react'
import { FaShareNodes, FaLink, FaCheck, FaDownload } from 'react-icons/fa6'
import { SITE_URL, clinic } from './site.js'

const base = import.meta.env.BASE_URL
const displayUrl = SITE_URL.replace(/^https:\/\//, '').replace(/\/$/, '')

const buttonClass =
  'flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300'

export default function ShareCard({ style }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this link:', SITE_URL)
    }
  }

  // Opens the phone's share sheet (WhatsApp, Viber, Messenger, ...) where supported.
  const share = async () => {
    if (!navigator.share) return copy()
    try {
      await navigator.share({ title: clinic.name, text: `${clinic.name}, Samakhusi, Kathmandu`, url: SITE_URL })
    } catch {
      // The visitor closed the share sheet.
    }
  }

  return (
    <div
      className="animate-rise flex flex-col items-center gap-7 rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-sky-100 sm:flex-row dark:bg-slate-900 dark:ring-slate-800 sm:text-left"
      style={style}
    >
      <a
        href={`${base}qr-code-color.png`}
        target="_blank"
        rel="noopener"
        aria-label="Open the full-size QR code"
        className="group relative shrink-0 rounded-[1.75rem] bg-gradient-to-br from-brand-pink to-brand-blue p-[3px] shadow-lg shadow-sky-900/20 transition hover:-translate-y-0.5 hover:shadow-xl"
      >
        <span className="block rounded-[1.6rem] bg-white p-3">
          <img
            src={`${base}qr-code-small.png`}
            alt={`QR code for ${clinic.name}'s page`}
            width="160"
            height="160"
            loading="lazy"
            decoding="async"
            className="size-40"
          />
        </span>
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-pink px-3 py-1 dark:bg-[#c80e62] text-[10px] font-bold tracking-[0.2em] whitespace-nowrap text-white uppercase shadow-md">
          Scan me
        </span>
      </a>

      <div className="w-full min-w-0">
        <p className="font-bold text-slate-900 dark:text-slate-100">Scan or share this page</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Show the code or send the link to a friend.</p>
        <a
          href={SITE_URL}
          className="mt-2 block truncate text-sm font-semibold text-sky-700 underline-offset-2 dark:text-sky-400 hover:underline"
        >
          {displayUrl}
        </a>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={share}
            className={`${buttonClass} col-span-2 bg-gradient-to-br from-brand-blue to-sky-700 text-white shadow-md shadow-sky-700/20`}
          >
            <FaShareNodes /> Share
          </button>
          <button type="button" onClick={copy} className={`${buttonClass} bg-sky-50 text-sky-800 hover:bg-sky-100 dark:bg-sky-950 dark:text-sky-200 dark:hover:bg-sky-900`} aria-live="polite">
            {copied ? <FaCheck /> : <FaLink />} {copied ? 'Copied!' : 'Copy link'}
          </button>
          <a
            href={`${base}qr-code-color.png`}
            download="smile-up-dental-qr-code.png"
            className={`${buttonClass} bg-sky-50 text-sky-800 hover:bg-sky-100 dark:bg-sky-950 dark:text-sky-200 dark:hover:bg-sky-900`}
          >
            <FaDownload /> QR code
          </a>
        </div>
      </div>
    </div>
  )
}
