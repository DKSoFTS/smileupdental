import { useState } from 'react'
import { FaShareNodes, FaLink, FaCheck, FaDownload } from 'react-icons/fa6'
import { SITE_URL, clinic } from './site.js'

const base = import.meta.env.BASE_URL
const displayUrl = SITE_URL.replace(/^https:\/\//, '').replace(/\/$/, '')

const buttonClass =
  'flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300'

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
      className="animate-rise flex flex-col items-center gap-5 rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-slate-200/80 sm:flex-row sm:text-left"
      style={style}
    >
      <a
        href={`${base}qr-code.png`}
        target="_blank"
        rel="noopener"
        className="shrink-0 rounded-2xl bg-white p-2 shadow-md ring-1 ring-slate-200 transition hover:shadow-lg"
        aria-label="Open the full-size QR code"
      >
        <img
          src={`${base}qr-code-small.png`}
          alt={`QR code for ${clinic.name}'s page`}
          width="160"
          height="160"
          loading="lazy"
          decoding="async"
          className="size-40"
        />
      </a>

      <div className="w-full min-w-0">
        <p className="font-bold text-slate-900">Scan or share this page</p>
        <p className="mt-1 text-sm text-slate-500">Show the code or send the link to a friend.</p>
        <a
          href={SITE_URL}
          className="mt-2 block truncate text-sm font-semibold text-cyan-700 underline-offset-2 hover:underline"
        >
          {displayUrl}
        </a>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={share}
            className={`${buttonClass} col-span-2 bg-gradient-to-br from-cyan-500 to-teal-700 text-white shadow-md shadow-teal-700/20`}
          >
            <FaShareNodes /> Share
          </button>
          <button type="button" onClick={copy} className={`${buttonClass} bg-cyan-50 text-cyan-800 hover:bg-cyan-100`} aria-live="polite">
            {copied ? <FaCheck /> : <FaLink />} {copied ? 'Copied!' : 'Copy link'}
          </button>
          <a
            href={`${base}qr-code.png`}
            download="smile-up-dental-qr-code.png"
            className={`${buttonClass} bg-cyan-50 text-cyan-800 hover:bg-cyan-100`}
          >
            <FaDownload /> QR code
          </a>
        </div>
      </div>
    </div>
  )
}
