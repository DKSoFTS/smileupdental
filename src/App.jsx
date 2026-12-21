import { FaChevronRight } from 'react-icons/fa6'
import { links } from './links.js'

function ToothMark({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M20 10c-6 0-10 5-10 12 0 6 2.5 10 3.5 16 1.2 7 2.5 16 7 16 4.5 0 4.5-11 8-14.5 2-2 5-2 7 0 3.5 3.5 3.5 14.5 8 14.5 4.5 0 5.8-9 7-16 1-6 3.5-10 3.5-16 0-7-4-12-10-12-4.5 0-7 2.5-12 2.5S24.5 10 20 10z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 26c5 3 11 3 16 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function LinkButton({ link, index }) {
  const Icon = link.icon
  const external = link.url.startsWith('http')

  return (
    <a
      href={link.url}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      style={{ animationDelay: `${150 + index * 70}ms` }}
      className={`animate-rise group flex w-full items-center gap-4 rounded-2xl p-3 pr-4 text-left shadow-sm ring-1 transition
        hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.99]
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300
        ${link.primary ? 'bg-white ring-cyan-200' : 'bg-white/80 ring-slate-200/70 backdrop-blur'}`}
    >
      <span
        className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-xl ${link.iconClass}`}
      >
        <Icon />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-slate-900">{link.label}</span>
        <span className="block truncate text-sm text-slate-500">{link.hint}</span>
      </span>
      <FaChevronRight className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-cyan-600" />
    </a>
  )
}

export default function App() {
  const visible = links.filter((l) => l.url)

  return (
    <div className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-cyan-50 via-white to-sky-50 font-sans text-slate-800">
      {/* soft background blobs */}
      <div className="pointer-events-none absolute -top-32 -left-24 size-80 rounded-full bg-cyan-200/50 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-32 size-96 rounded-full bg-sky-200/40 blur-3xl" />

      <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] sm:max-w-lg">
        <header className="animate-rise flex flex-col items-center text-center">
          <div className="flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-cyan-600 to-sky-700 p-5 text-white shadow-lg shadow-cyan-700/25 ring-4 ring-white">
            <ToothMark className="size-full" />
          </div>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Smile Up Dental Clinic
          </h1>
          <p className="mt-1 text-sm font-medium text-cyan-700">
            Ranibari, Samakhusi, Kathmandu
          </p>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-slate-600">
            Caring for healthy, beautiful smiles since 2017 — with experienced, NMC-registered
            dentists.
          </p>
        </header>

        <nav aria-label="Contact and social links" className="mt-8 flex flex-col gap-3">
          {visible.map((link, i) => (
            <LinkButton key={link.label} link={link} index={i} />
          ))}
        </nav>

        <footer className="mt-auto pt-10 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Smile Up Dental Clinic Pvt. Ltd.
        </footer>
      </main>
    </div>
  )
}
