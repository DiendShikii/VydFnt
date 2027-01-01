import { useEffect, useState } from 'react'
import {
  FaHouse,
  FaUser,
  FaWrench,
  FaFolderOpen,
  FaComment,
  FaEnvelope,
  FaBars,
  FaXmark,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaWhatsapp,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaCalculator,
  FaGamepad,
  FaShapes,
} from 'react-icons/fa6'
import { SiVite, SiTailwindcss, SiGooglegemini, SiVercel, SiClaude, SiGmail } from 'react-icons/si'
import { RiOpenaiFill } from 'react-icons/ri'

const NAV = [
  ['profil', 'Profil', FaHouse],
  ['tentang', 'Tentang', FaUser],
  ['tools', 'Tools', FaWrench],
  ['project', 'Project', FaFolderOpen],
  ['testimoni', 'Testimoni', FaComment],
  ['kontak', 'Kontak', FaEnvelope],
]
const TOOLS = [
  ['HTML', FaHtml5, '#ff9b71'],
  ['CSS', FaCss3Alt, '#8fb8ff'],
  ['JavaScript', FaJs, '#ffd23f'],
  ['React', FaReact, '#8ee7f5'],
  ['Vite', SiVite, '#c9a7ff'],
  ['Tailwind CSS', SiTailwindcss, '#9df0d8'],
  ['ChatGPT', RiOpenaiFill, '#b8f24a'],
  ['Gemini', SiGooglegemini, '#b7c4ff'],
  ['GitHub', FaGithub, '#fff'],
  ['Vercel', SiVercel, '#ffb3cd'],
  ['Claude', SiClaude, '#ffc29e'],
]

const TESTI = [
  ['Roger Sumatera', 'Kalkulatornya enak dipakai.'],
  ['Hylos Kalimantan', 'Catur dan sudokunya bikin lupa waktu istirahat.'],
  ['Ditactor Mbappe', 'Sangat Bagus.'],
  ['Alex Minimum', 'Dibuka di HP pun tetap rapi.'],
  ['Pengunjung', 'Menunya jelas, langsung ketemu yang dicari.'],
]

const KONTAK = [
  ['WhatsApp', FaWhatsapp, 'bg-lime', 'https://wa.link/vq5v9v', 'David'],
  ['Instagram', FaInstagram, 'bg-pink', 'https://www.instagram.com/davidfnt.11/', 'David'],
  ['TikTok', FaTiktok, 'bg-white', 'https://www.tiktok.com/@fanata_geats', 'Vyd.'],
  ['YouTube', FaYoutube, 'bg-[#ff8a75]', 'https://www.youtube.com/@RRQEVOSONICDAVID', 'rrqevosonicdavid'],
  ['GitHub', FaGithub, 'bg-[#c9a7ff]', 'https://github.com/DiendShikii', 'DiendShikii'],
  ['Gmail', SiGmail, 'bg-sun', 'mailto:rrqeovsonicdavid@gmail.com', 'rrqeovsonicdavid@gmail.com'],
]

function Skeleton() {
  return (
    <div role="status" aria-label="Memuat VydFnt" className="flex min-h-svh items-center py-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 md:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="sk h-[clamp(3.4rem,12vw,8.5rem)] w-full max-w-lg" />
          <div className="mt-6 max-w-md space-y-3">
            <div className="sk h-5" />
            <div className="sk h-5" />
            <div className="sk h-5 w-2/3" />
          </div>
          <div className="mt-8 flex flex-wrap gap-5">
            <div className="sk h-13 w-36" />
            <div className="sk h-13 w-36" />
          </div>
        </div>
        <div className="mx-auto grid w-full max-w-xs grid-cols-2 gap-5">
          <div className="sk col-span-2 h-36 -rotate-3" />
          <div className="sk h-36 rotate-3" />
          <div className="sk h-36 -rotate-2" />
        </div>
      </div>
      <div className="sk fixed right-4 top-4 size-13 lg:hidden" />
      <div className="sk fixed bottom-5 left-1/2 hidden h-20 w-[38rem] -translate-x-1/2 !rounded-full lg:block" />
    </div>
  )
}

function Marquee({ children, dur }) {
  return (
    <div className="overflow-hidden py-3">
      <div className="track" style={{ '--dur': dur }}>
        {[0, 1].map((n) => (
          <div key={n} className="flex min-w-[100vw] shrink-0 justify-around" aria-hidden={n === 1}>
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}

const Wrap = ({ id, children, className = '' }) => (
  <section id={id} className={`py-20 ${className}`}>
    <div className="fade mx-auto max-w-6xl px-5">{children}</div>
  </section>
)

export default function App() {
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('profil')
  const [foto, setFoto] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(t)
  }, [])
  useEffect(() => {
    if (loading) return
    const fade = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.08 },
    )
    document.querySelectorAll('.fade').forEach((el) => fade.observe(el))
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((el) => spy.observe(el))
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => {
      fade.disconnect()
      spy.disconnect()
      removeEventListener('keydown', esc)
    }
  }, [loading])

  useEffect(() => {
    let frame
    const stop = () => cancelAnimationFrame(frame)
    const klik = (e) => {
      const a = e.target.closest('a[href^="#"]')
      const el = a && document.getElementById(a.getAttribute('href').slice(1))
      if (!el) return
      e.preventDefault()
      stop()
      history.pushState(null, '', a.getAttribute('href'))
      const awal = scrollY
      const tujuan = Math.min(
        el.getBoundingClientRect().top + scrollY,
        document.documentElement.scrollHeight - innerHeight,
      )
      let mulai
      const jalan = (waktu) => {
        mulai ??= waktu
        const t = Math.min((waktu - mulai) / 900, 1)
        const halus = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
        scrollTo(0, awal + (tujuan - awal) * halus)
        if (t < 1) frame = requestAnimationFrame(jalan)
      }
      frame = requestAnimationFrame(jalan)
    }
    addEventListener('click', klik)
    addEventListener('wheel', stop, { passive: true })
    addEventListener('touchstart', stop, { passive: true })
    return () => {
      stop()
      removeEventListener('click', klik)
      removeEventListener('wheel', stop)
      removeEventListener('touchstart', stop)
    }
  }, [])

  if (loading) return <Skeleton />

  const link = ([id, name, Icon], cls) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? 'true' : undefined}
      className={`flex items-center rounded-full font-extrabold transition hover:-translate-y-1 ${active === id ? 'bg-sun ring-2 ring-ink' : ''} ${cls}`}
    >
      <Icon aria-hidden="true" className="text-xl" />
      {name}
    </a>
  )

  return (
    <>
      {/* Navigasi HP: panel samping melayang */}
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        className="box fixed right-4 top-[calc(1rem+env(safe-area-inset-top))] z-50 cursor-pointer bg-sun p-3 text-2xl lg:hidden"
      >
        {open ? <FaXmark /> : <FaBars />}
      </button>
      {open && (
        <div onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-ink/40 lg:hidden" />
      )}
      <nav
        aria-label="Menu HP"
        className={`box fixed right-4 top-24 z-40 flex max-h-[75dvh] w-56 flex-col gap-2 overflow-y-auto bg-white p-3 transition-all duration-300 lg:hidden ${open ? 'visible translate-x-0' : 'invisible translate-x-[120%]'}`}
      >
        {NAV.map((n) => link(n, 'gap-3 px-4 py-3'))}
      </nav>
      {/* Navigasi laptop: pill melayang di bawah */}
      <nav
        aria-label="Menu utama"
        className="box fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 gap-1 !rounded-full bg-white p-2 lg:flex"
      >
        {NAV.map((n) => link(n, 'w-24 flex-col gap-1 py-2 text-sm'))}
      </nav>

      <main className="lg:pb-28">
        <section id="profil" className="flex min-h-svh items-center py-24">
          <div className="fade mx-auto grid w-full max-w-6xl items-center gap-14 px-5 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h1
                className="text-[clamp(4rem,14vw,10rem)] font-extrabold leading-[.85]"
                style={{ fontFamily: "'Rowler Wild','Bricolage Grotesque'" }}
              >
                VydFnt
              </h1>
              <p className="mt-6 max-w-md text-xl">
                Halo, saya David. Di sini saya menyimpan kalkulator, permainan, dan project lain
                buatan saya.
              </p>
              <div className="mt-8 flex flex-wrap gap-5">
                <a
                  href="#project"
                  className="box press bg-blue px-6 py-3 font-extrabold text-white"
                >
                  Lihat project
                </a>
                <a href="#kontak" className="box press bg-white px-6 py-3 font-extrabold">
                  Hubungi saya
                </a>
              </div>
            </div>
            <div className="mx-auto grid w-full max-w-xs grid-cols-2 gap-5">
              {[
                ['kalkulator.html', FaCalculator, 'Hitung', 'bg-sun -rotate-3 col-span-2'],
                ['permainan.html', FaGamepad, 'Main', 'bg-pink rotate-3'],
                ['dll.html', FaShapes, 'Coba', 'bg-lime -rotate-2'],
              ].map(([h, I, t, c]) => (
                <a
                  key={h}
                  href={h}
                  className={`box press flex flex-col items-center gap-3 p-7 text-2xl font-extrabold ${c}`}
                >
                  <I aria-hidden="true" className="text-5xl" />
                  {t}
                </a>
              ))}
            </div>
          </div>
        </section>

        <Wrap id="tentang" className="border-y-4 border-ink bg-blue">
          <div className="grid items-start gap-12 md:grid-cols-[20rem_1fr]">
            <figure className="mx-auto w-full max-w-xs -rotate-3 transition hover:rotate-0">
              <div aria-hidden="true" className="mx-auto h-16 w-6 border-x-3 border-ink bg-pink" />
              <div className="box bg-white p-4">
                <div aria-hidden="true" className="mx-auto mb-4 h-3 w-16 rounded-full bg-ink" />
                {foto ? (
                  <img
                    src="/vale.jpg"
                    alt="Foto profil David"
                    width="300"
                    height="360"
                    onError={() => setFoto(false)}
                    className="aspect-[5/6] w-full border-3 border-ink object-cover"
                  />
                ) : (
                  <div className="grid aspect-[5/6] place-items-center border-3 border-dashed border-ink">
                    vale.jpg
                  </div>
                )}
                <figcaption className="mt-3 text-3xl font-extrabold">
                  Vyd<span className="block text-base font-medium">Pelajar</span>
                </figcaption>
              </div>
            </figure>
            <div>
              <h2 className="h2 text-white">Tentang saya</h2>
              <div className="box mb-6 rotate-1 bg-white p-6 text-lg">
                Saya pelajar yang suka belajar lewat membuat sesuatu. Rumus yang dipelajari di kelas
                saya ubah jadi kalkulator dengan langkah penyelesaian.
              </div>
              <div className="box -rotate-1 bg-sun p-6 text-lg">
                Di waktu luang saya membuat permainan seperti Sudoku, Tic-Tac-Toe, dan catur.
              </div>
            </div>
          </div>
        </Wrap>

        <section id="tools" className="py-20">
          <div className="fade">
            <h2 className="h2 mx-auto max-w-6xl px-5">Tools yang saya pakai</h2>
            <Marquee dur="28s">
              {TOOLS.map(([n, I, c]) => (
                <div
                  key={n}
                  className="box mr-6 flex items-center gap-3 whitespace-nowrap px-6 py-5 text-xl font-extrabold"
                  style={{ background: c }}
                >
                  <I aria-hidden="true" className="text-4xl" />
                  {n}
                </div>
              ))}
            </Marquee>
          </div>
        </section>

        <Wrap id="project" className="border-y-4 border-ink bg-[#d92d27]">
          <h2 className="h2 text-white">Project</h2>
          <div className="grid gap-7 md:grid-cols-5 md:grid-rows-2">
            <a
              href="kalkulator.html"
              className="box press flex flex-col justify-between gap-6 bg-sun p-7 md:col-span-3 md:row-span-2"
            >
              <div
                aria-hidden="true"
                className="box mx-auto grid w-full max-w-xs grid-cols-4 gap-2 bg-white p-4 text-center text-2xl font-extrabold"
              >
                <span className="col-span-4 rounded-lg bg-ink p-3 text-right text-lime">
                  12 × 8 = 96
                </span>
                {'789÷456×123−0.=+'.split('').map((k, i) => (
                  <span key={i} className="rounded-lg border-2 border-ink py-2">
                    {k}
                  </span>
                ))}
              </div>
              <div>
                <h3 className="text-4xl font-extrabold">Kalkulator</h3>
                <p>Limit, bangun datar, bangun ruang, barisan dan deret.</p>
              </div>
            </a>
            <a
              href="permainan.html"
              className="box press flex items-center gap-5 bg-pink p-7 md:col-span-2"
            >
              <div
                aria-hidden="true"
                className="grid shrink-0 grid-cols-3 gap-1 text-xl font-extrabold"
              >
                {['X', 'O', 'X', '', 'X', 'O', 'O', '', 'X'].map((v, i) => (
                  <span
                    key={i}
                    className="grid size-9 place-items-center border-2 border-ink bg-white"
                  >
                    {v}
                  </span>
                ))}
              </div>
              <div>
                <h3 className="text-3xl font-extrabold">Permainan</h3>
                <p>Sudoku, Tic-Tac-Toe, catur.</p>
              </div>
            </a>
            <a
              href="dll.html"
              className="box press flex items-center gap-5 bg-lime p-7 md:col-span-2"
            >
              <FaShapes aria-hidden="true" className="shrink-0 text-7xl" />
              <div>
                <h3 className="text-3xl font-extrabold">Project lainnya</h3>
                <p>Eksperimen di luar hitungan dan game.</p>
              </div>
            </a>
          </div>
        </Wrap>

        <section id="testimoni" className="border-y-4 border-ink bg-pink py-20">
          <div className="fade">
            <div className="mx-auto max-w-6xl px-5">
              <h2 className="h2 !mb-2">Testimoni</h2>
              <p className="mb-6">Pendapat beberapa pengunjung yang melihat website ini.</p>
            </div>
            <Marquee dur="30s">
              {TESTI.map(([who, text], i) => (
                <blockquote
                  key={i}
                  className="box mr-7 flex w-72 flex-col justify-between gap-5 bg-white p-6"
                >
                  <p className="text-xl">“{text}”</p>
                  <footer className="font-extrabold">{who}</footer>
                </blockquote>
              ))}
            </Marquee>
          </div>
        </section>

        <Wrap id="kontak" className="pb-32">
          <div className="box bg-ink p-6 sm:p-10">
            <h2 className="h2 text-sun">Ayo ngobrol</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {KONTAK.map(([n, I, c, url, teks]) => (
                <a
                  key={n}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-4 rounded-xl border-3 border-ink p-5 transition hover:-translate-y-2 hover:rotate-1 ${c}`}
                >
                  <I aria-hidden="true" className="text-4xl" />
                  <span>
                    <b className="block text-xl">{n}</b>
                    <span className="break-all">{teks}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <p className="mt-10 text-center font-extrabold">© {new Date().getFullYear()} VydFnt</p>
        </Wrap>
      </main>
    </>
  )
}