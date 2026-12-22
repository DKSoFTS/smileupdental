import { useEffect, useRef, useState } from 'react'
import { FaTiktok, FaFacebookF, FaLocationDot, FaHandPointer, FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { embeds, location } from './links.js'

// Nothing from TikTok, Facebook or Google loads until the visitor taps a tab.
// Panels stay mounted once opened, so switching tabs doesn't reload them.

function Spinner() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="size-8 animate-spin rounded-full border-[3px] border-sky-100 border-t-sky-600 dark:border-sky-900 dark:border-t-sky-400" />
    </div>
  )
}

function TikTokPanel({ username }) {
  const [loaded, setLoaded] = useState(false)
  // TikTok's profile ("creator") embed page. We load it directly instead of via
  // tiktok.com/embed.js, whose loader fetches a file that 404s on some networks.
  return (
    <div className="relative h-[410px]">
      {!loaded && <Spinner />}
      <iframe
        title={`@${username} on TikTok`}
        src={`https://www.tiktok.com/embed/@${username}`}
        onLoad={() => setLoaded(true)}
        className="relative size-full border-0"
        allow="encrypted-media; fullscreen"
      />
    </div>
  )
}

function FacebookPanel({ pageUrl }) {
  const ref = useRef(null)
  const [width, setWidth] = useState(null)
  const [loaded, setLoaded] = useState(false)
  const height = 560

  useEffect(() => {
    // The Page Plugin takes a fixed pixel width between 180 and 500.
    setWidth(Math.round(Math.min(500, Math.max(180, ref.current.clientWidth))))
  }, [])

  const src =
    width &&
    `https://www.facebook.com/plugins/page.php?${new URLSearchParams({
      href: pageUrl,
      tabs: 'timeline',
      width,
      height,
      small_header: 'false',
      adapt_container_width: 'true',
      hide_cover: 'false',
      show_facepile: 'false',
    })}`

  return (
    <div ref={ref} className="relative flex justify-center" style={{ minHeight: height }}>
      {!loaded && <Spinner />}
      {src && (
        <iframe
          title="Smile Up Dental on Facebook"
          src={src}
          width={width}
          height={height}
          onLoad={() => setLoaded(true)}
          className="relative border-0"
          allow="encrypted-media"
        />
      )}
    </div>
  )
}

function MapPanel({ query }) {
  const [loaded, setLoaded] = useState(false)
  const src = `https://maps.google.com/maps?${new URLSearchParams({ q: query, z: '17', output: 'embed' })}`
  return (
    <div>
      <div className="relative h-80 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
        {!loaded && <Spinner />}
        <iframe
          title="Smile Up Dental on Google Maps"
          src={src}
          onLoad={() => setLoaded(true)}
          className="relative size-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <a
        href={location.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-sky-50 py-3 text-sm font-semibold text-sky-800 transition hover:bg-sky-100 dark:bg-sky-950 dark:text-sky-200 dark:hover:bg-sky-900"
      >
        Open in Google Maps <FaArrowUpRightFromSquare className="text-xs" />
      </a>
    </div>
  )
}

const tabs = [
  embeds.tiktokUsername && {
    id: 'tiktok',
    label: 'TikTok',
    source: 'TikTok',
    icon: FaTiktok,
    active: 'bg-black text-white dark:ring-1 dark:ring-slate-600',
    render: () => <TikTokPanel username={embeds.tiktokUsername} />,
  },
  embeds.facebookPageUrl && {
    id: 'facebook',
    label: 'Facebook',
    source: 'Facebook',
    icon: FaFacebookF,
    active: 'bg-[#1877F2] text-white',
    render: () => <FacebookPanel pageUrl={embeds.facebookPageUrl} />,
  },
  embeds.mapQuery && {
    id: 'map',
    label: 'Map',
    source: 'Google Maps',
    icon: FaLocationDot,
    active: 'bg-gradient-to-br from-rose-400 to-red-600 text-white',
    render: () => <MapPanel query={embeds.mapQuery} />,
  },
].filter(Boolean)

export default function LatestPosts({ style }) {
  const [current, setCurrent] = useState(null)
  const [opened, setOpened] = useState([])

  if (tabs.length === 0) return null

  const open = (id) => {
    setCurrent(id)
    setOpened((list) => (list.includes(id) ? list : [...list, id]))
  }

  return (
    <div className="animate-rise" style={style}>
      <div role="tablist" aria-label="Latest posts" className="grid gap-2 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-sky-100 dark:bg-slate-900 dark:ring-slate-800" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map((tab) => {
          const Icon = tab.icon
          const selected = current === tab.id
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              onClick={() => open(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300
                ${selected ? `${tab.active} shadow-md` : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
            >
              <Icon /> {tab.label}
            </button>
          )
        })}
      </div>

      {current === null && (
        <button
          type="button"
          onClick={() => open(tabs[0].id)}
          className="mt-3 flex w-full flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-sky-200 bg-white/60 px-6 py-8 text-center transition hover:border-sky-400 hover:bg-white dark:border-sky-800 dark:bg-slate-900/60 dark:hover:border-sky-600 dark:hover:bg-slate-900"
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-sky-50 text-xl text-sky-600 dark:bg-sky-950 dark:text-sky-400">
            <FaHandPointer />
          </span>
          <span className="font-bold text-slate-800 dark:text-slate-100">Tap to see our latest posts</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">Loads from {tabs.map((t) => t.source).join(' and ')} when tapped.</span>
        </button>
      )}

      {tabs.map((tab) =>
        opened.includes(tab.id) ? (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            hidden={current !== tab.id}
            className="mt-3 overflow-hidden rounded-3xl bg-white p-2 shadow-sm ring-1 ring-sky-100 dark:bg-slate-900 dark:ring-slate-800"
          >
            {tab.render()}
          </div>
        ) : null,
      )}
    </div>
  )
}
