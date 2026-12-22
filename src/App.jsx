import { FaArrowRight, FaStar, FaUserDoctor, FaLocationDot, FaEnvelope } from 'react-icons/fa6'
import { primaryLinks, socialLinks, location } from './links.js'
import LatestPosts from './LatestPosts.jsx'
import ShareCard from './ShareCard.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const isExternal = (url) => url.startsWith('http')
const linkProps = (url) => ({
  href: url,
  ...(isExternal(url) && { target: '_blank', rel: 'noopener noreferrer' }),
})
const delay = (ms) => ({ animationDelay: `${ms}ms` })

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

function Sparkle({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 0c.6 5.6 2.4 7.4 12 12-9.6 4.6-11.4 6.4-12 12-.6-5.6-2.4-7.4-12-12C9.6 7.4 11.4 5.6 12 0z"
        fill="currentColor"
      />
    </svg>
  )
}

// The clinic's printed logo lettering (public/image.png): pink "SMILE UP" with a toothbrush for the U,
// blue serif "DENTAL CLINIC" and a red italic tagline. The text stays real text for search engines and screen readers.
function Wordmark({ style }) {
  return (
    <div
      className="animate-rise mt-2 w-full text-center text-[clamp(34px,12vw,52px)]"
      style={style}
    >
      <h1 className="uppercase">
        <span className="block font-brand leading-[1.1] tracking-[0.02em] text-brand-pink [-webkit-text-stroke:0.025em_currentColor]">
          Smile{' '}
          <img
            src={`${import.meta.env.BASE_URL}logo-brush-u.png`}
            alt=""
            width="217"
            height="225"
            className="relative top-[0.05em] mr-[0.06em] ml-[0.08em] inline-block h-[1.15em] w-auto align-baseline dark:drop-shadow-[0_0_6px_rgba(255,255,255,0.35)]"
          />
          <span className="sr-only">U</span>p
        </span>
        <span className="sr-only"> </span>
        <span className="mt-[0.05em] block font-brand-serif text-[0.64em] leading-none tracking-[0.03em] text-brand-blue">
          Dental Clinic
        </span>
      </h1>
      <p className="mt-[0.3em] font-tagline text-[0.36em] font-extrabold text-brand-red italic">
        ... your smile, our concern
      </p>
    </div>
  )
}

function Hero() {
  // Light sky-blue backdrop, like the clinic's printed logo (public/image.png).
  return (
    <header className="relative isolate overflow-hidden bg-gradient-to-b from-[#6fcbf6] via-[#d2f0fc] via-60% to-slate-50 pb-20 text-slate-700 dark:from-[#0b4f74] dark:via-[#0b2a45] dark:to-slate-950 dark:text-slate-200">
      <div className="absolute -top-20 left-1/2 -z-10 size-80 -translate-x-1/2 rounded-full bg-white/50 blur-3xl dark:bg-sky-400/10" />

      <ThemeToggle className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 z-10" />

      <Sparkle className="animate-twinkle absolute top-16 left-[14%] size-4 text-white" />
      <Sparkle className="animate-twinkle absolute top-28 right-[16%] size-3 text-white" style={delay(700)} />
      <Sparkle className="animate-twinkle absolute top-48 left-[22%] size-2.5 text-sky-300" style={delay(1400)} />

      <div className="mx-auto flex max-w-md flex-col items-center px-6 pt-[max(1.75rem,env(safe-area-inset-top))] text-center">
        <div className="animate-rise">
          <img
            src={`${import.meta.env.BASE_URL}logo-tooth.png`}
            alt=""
            width="280"
            height="320"
            className="animate-float h-28 w-auto drop-shadow-[0_10px_14px_rgba(12,74,110,0.18)]"
          />
        </div>

        <p className="animate-rise mt-3 text-xs font-semibold tracking-[0.25em] text-sky-800/70 uppercase dark:text-sky-200/70" style={delay(80)}>
          Dentist · Kathmandu, Nepal
        </p>
        <Wordmark style={delay(120)} />
        <p className="animate-rise mt-3 flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300" style={delay(160)}>
          <FaLocationDot className="text-brand-pink" />
          Ranibarichowk, Samakhusi, Kathmandu
        </p>
        <a
          href="mailto:smileupnepal@gmail.com"
          className="animate-rise mt-1 flex items-center gap-1.5 text-sm text-slate-600 underline-offset-2 hover:text-sky-700 hover:underline dark:text-slate-300 dark:hover:text-sky-300"
          style={delay(180)}
        >
          <FaEnvelope className="text-brand-pink" />
          smileupnepal@gmail.com
        </a>

        <div className="animate-rise mt-3 flex flex-wrap justify-center gap-2" style={delay(200)}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-sky-200 dark:bg-slate-900/70 dark:text-slate-200 dark:ring-sky-800">
            <FaStar className="text-amber-400" /> Since 2017
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-sky-200 dark:bg-slate-900/70 dark:text-slate-200 dark:ring-sky-800">
            <FaUserDoctor className="text-sky-600 dark:text-sky-400" /> NMC-registered dentists
          </span>
        </div>
      </div>
    </header>
  )
}

function PrimaryButton({ link, index }) {
  const Icon = link.icon
  return (
    <a
      {...linkProps(link.url)}
      style={delay(260 + index * 80)}
      className={`animate-rise group relative flex flex-col items-start gap-3 overflow-hidden rounded-3xl p-4 text-white shadow-xl transition
        hover:-translate-y-1 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${link.className}`}
    >
      <span className="animate-shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <span className="flex size-11 items-center justify-center rounded-2xl bg-white/20 text-2xl ring-1 ring-white/30">
        <Icon />
      </span>
      <span>
        <span className="block font-brand text-lg leading-tight">{link.label}</span>
        <span className="block text-[13px] text-white/85">{link.hint}</span>
      </span>
      <FaArrowRight className="absolute top-5 right-4 text-white/70 transition group-hover:translate-x-0.5 group-hover:text-white" />
    </a>
  )
}

function SocialTile({ link, index }) {
  const Icon = link.icon
  return (
    <a
      {...linkProps(link.url)}
      style={delay(560 + index * 70)}
      className="animate-rise group flex flex-col items-center gap-2.5 rounded-3xl bg-white px-2 py-4 text-center shadow-sm ring-1 ring-sky-100 transition dark:bg-slate-900 dark:ring-slate-800
        hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-900/10 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
    >
      <span
        className={`flex size-12 items-center justify-center rounded-2xl text-xl text-white shadow-md transition group-hover:scale-110 ${link.iconClass}`}
      >
        <Icon />
      </span>
      <span className="w-full min-w-0">
        <span className="block text-sm font-bold text-slate-900 dark:text-slate-100">{link.label}</span>
        <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">{link.hint}</span>
      </span>
    </a>
  )
}

function LocationCard() {
  const Icon = location.icon
  return (
    <a
      {...linkProps(location.url)}
      style={delay(440)}
      className="animate-rise group relative flex items-center gap-4 overflow-hidden rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sky-100 transition dark:bg-slate-900 dark:ring-slate-800
        hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-900/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
    >
      {/* map-grid texture */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-2/5 bg-[linear-gradient(rgba(2,132,199,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(2,132,199,0.08)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_left,black,transparent)]" />
      <span className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-md shadow-slate-900/10 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <Icon className="h-8 w-auto transition group-hover:-translate-y-0.5" />
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block text-[11px] font-semibold tracking-wider text-brand-pink uppercase">{location.label}</span>
        <span className="block font-bold text-slate-900 dark:text-slate-100">{location.address}</span>
        <span className="block text-[13px] text-slate-500 dark:text-slate-400">{location.hint}</span>
      </span>
      <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-50 text-brand-blue transition dark:bg-sky-950 group-hover:bg-brand-blue group-hover:text-white">
        <FaArrowRight className="text-sm" />
      </span>
    </a>
  )
}

function SectionLabel({ children, style, id }) {
  return (
    <h2 id={id} className="animate-rise mb-3 flex items-center gap-3 font-brand-serif text-sm tracking-[0.12em] text-brand-blue uppercase" style={style}>
      {children}
      <span className="h-px flex-1 bg-gradient-to-r from-sky-200 to-transparent dark:from-sky-900" />
    </h2>
  )
}

export default function App() {
  const primary = primaryLinks.filter((l) => l.url)
  const social = socialLinks.filter((l) => l.url)

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 font-sans text-slate-800 antialiased dark:bg-slate-950 dark:text-slate-200">
      <Hero />

      <main className="relative z-10 mx-auto -mt-14 w-full max-w-md flex-1 px-5 sm:max-w-lg">
        <section aria-label="Contact" className="grid grid-cols-2 gap-3">
          {primary.map((link, i) => (
            <PrimaryButton key={link.label} link={link} index={i} />
          ))}
        </section>

        {location.url && (
          <section aria-label="Find and review us" className="mt-8">
            <SectionLabel style={delay(400)}>Find &amp; review us</SectionLabel>
            <LocationCard />
          </section>
        )}

        {social.length > 0 && (
          <section aria-label="Follow us" className="mt-8">
            <SectionLabel style={delay(520)}>Follow us</SectionLabel>
            <div className={`grid gap-3 ${social.length >= 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {social.map((link, i) => (
                <SocialTile key={link.label} link={link} index={i} />
              ))}
            </div>
          </section>
        )}

        <section aria-label="Latest from us" className="mt-8">
          <SectionLabel style={delay(720)}>Latest from us</SectionLabel>
          <LatestPosts style={delay(760)} />
        </section>

        <section aria-labelledby="about-heading" className="mt-8">
          <SectionLabel id="about-heading">About us</SectionLabel>
          <div className="rounded-3xl bg-white p-5 text-[15px] leading-relaxed text-slate-600 shadow-sm ring-1 ring-slate-200/80 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800">
            <p>
              <strong className="font-semibold text-slate-800 dark:text-slate-100">Smile Up Dental Clinic</strong> is a dental clinic in
              Ranibarichowk, Samakhusi, Kathmandu, caring for patients since 2017. We offer exceptional dental treatment from
              highly experienced, NMC-registered dentists.
            </p>
            <p className="mt-3">
              Our aim is to help every patient achieve and keep long-term oral health, and the healthy, beautiful smile
              they deserve.
            </p>
          </div>
        </section>

        <section aria-labelledby="share-heading" className="mt-8">
          <SectionLabel id="share-heading">Share us</SectionLabel>
          <ShareCard />
        </section>
      </main>

      <footer className="mx-auto mt-12 flex w-full max-w-md flex-col items-center gap-2 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] text-center">
        <ToothMark className="size-6 text-brand-blue/40" />
        <address className="text-xs leading-relaxed text-slate-500 not-italic dark:text-slate-400">
          Smile Up Dental Clinic Pvt. Ltd.
          <br />
          Ranibarichowk, Samakhusi, Kathmandu, Nepal
          <br />
          <a href="tel:+9779846057938" className="underline-offset-2 hover:underline">
            +977 984-6057938
          </a>
          <br />
          <a href="mailto:smileupnepal@gmail.com" className="underline-offset-2 hover:underline">
            smileupnepal@gmail.com
          </a>
        </address>
        <p className="text-xs text-slate-400 dark:text-slate-500" suppressHydrationWarning>
          © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  )
}
