import React, { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Figma,
  Layers,
  LayoutGrid,
  Menu,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import ArtifactFigure from './components/ArtifactFigure'

const FIGMA_PROTOTYPE_URL =
  'https://www.figma.com/proto/ETaCIz0KGL3DYXoekBt5JC/ui-kit-makelar-v1?node-id=5-3&p=f&t=W7oheklhlNSUCpnh-1&scaling=min-zoom&content-scaling=fixed&page-id=5%3A2&starting-point-node-id=5%3A3&show-proto-sidebar=1'

const FIGMA_PROTOTYPE_EMBED_URL = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(FIGMA_PROTOTYPE_URL)}`

const FIGMA_DESIGN_URL =
  'https://www.figma.com/design/ETaCIz0KGL3DYXoekBt5JC/ui-kit-makelar-v1?m=auto&t=Sq9NI0UIlZFEQZCe-6'

const FIGMA_DESIGN_EMBED_URL = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(FIGMA_DESIGN_URL)}`

const FIGJAM_BOARD_URL =
  'https://www.figma.com/design/sJJZNl2IMuC8x4w25Sdbtk/user-persona?t=lnYVvqHdDAKAjGnj-1'

const FIGJAM_BOARD_EMBED_URL = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(FIGJAM_BOARD_URL)}`

const NAV_ITEMS = [
  { id: 'profil', label: '1. Profil' },
  { id: 'empathize', label: '2. Empathize' },
  { id: 'define', label: '3. Define' },
  { id: 'ideate', label: '4. Ideate' },
  { id: 'prototype', label: '5. Prototype' },
  { id: 'test', label: '6. Test' },
  { id: 'refleksi', label: '7. Refleksi' },
]

const TEAM_MEMBERS = [
  {
    name: 'Mukhlis Eka Saputra',
    nim: '254311053',
    highlight: true,
    role: 'Wawancara agen/pengelola (R5), riset & ideasi kelompok, 8 sketsa prioritas, sistem desain ui-kit-makelar-v1, serta prototipe interaktif 7 alur kerja (43 layar, fokus WF-07).',
  },
  {
    name: 'Royyan Azka Ramadhana',
    nim: '254311045',
    role: 'Wawancara pemilik properti, sintesis masalah & ideasi kelompok, sketsa I12, serta prototipe individu fokus WF-05.',
  },
  {
    name: 'Muhammad Istianto Ilham',
    nim: '254311054',
    role: 'Pengolahan riset, ideasi, struktur navigasi kelompok, dan pengembangan alur Kalender & Reservasi.',
  },
  {
    name: 'Octha Fitrian Auliya Mustain',
    nim: '254311048',
    role: 'Wawancara pemilik & penyewa properti, pemetaan temuan riset, dan ideasi kelompok.',
  },
  {
    name: 'Willman Tegar Pradana',
    nim: '254311049',
    role: 'Wawancara calon penyewa, penyusunan Affinity Diagram, perumusan masalah, dan ideasi kelompok.',
  },
]

const RESPONDENTS = [
  {
    code: 'R1',
    role: 'Pemilik Properti',
    ratio: '13/23 terjawab',
    summary:
      'Sering alami pembatalan mendadak dan unit kosong lama; butuh identitas jelas, perjanjian tertulis, serta laporan kerja pegawai.',
  },
  {
    code: 'R2',
    role: 'Pemilik Lahan',
    ratio: '10/23 terjawab',
    summary:
      'Menyewakan lahan dengan perjanjian bermeterai; kadang sulit bertemu penyewa langsung saat sibuk.',
  },
  {
    code: 'R3',
    role: 'Calon Penyewa Lokal',
    ratio: '14/18 terjawab',
    summary:
      'Foto sering berbeda dari asli, harga tidak jelas, unit sudah terisi saat didatangi, dan dokumen terselip di WhatsApp.',
  },
  {
    code: 'R4',
    role: 'Calon Penyewa Perantau',
    ratio: '8/18 terjawab',
    summary:
      'Sulit menyaring harga/fasilitas, pemilik lambat membalas, dan butuh kejelasan kontak serta kuitansi sah.',
  },
  {
    code: 'R5',
    role: 'Agen / Pengelola Properti',
    ratio: '15/19 terjawab',
    summary:
      'Mengelola banyak unit klien dengan laporan foto/video; kendala utama pada jadwal pertemuan yang sering bentrok.',
  },
]

const PALETTE = [
  {
    token: 'Primary',
    name: 'Pride — Violet',
    hex: '#6F35C9',
    usage: 'CTA utama, active state navigasi, headline, dan ikon.',
  },
  {
    token: 'Neutral',
    name: 'Sloth — Slate',
    hex: '#0F172A',
    usage: 'Kanvas dark mode, tabel jadwal, kalender, dan formulir.',
  },
  {
    token: 'Secondary',
    name: 'Greed — Gold',
    hex: '#E5A91D',
    usage: 'Status transisi: Menunggu Review, Perlu Revisi, Dalam Perbaikan.',
  },
  {
    token: 'Accent',
    name: 'Wrath — Crimson',
    hex: '#D62828',
    usage: 'Urgensi tinggi: error validasi, jadwal bentrok, laporan kerusakan, hapus.',
  },
  {
    token: 'Semantic Success',
    name: 'Envy — Emerald',
    hex: '#16A34A',
    usage: 'Status positif: Tersedia, Disetujui, Aktif, dan Siap Huni.',
  },
]

const SKETCH_ITEMS = [
  { code: 'I04', title: 'Grid Status Unit (P0 · F02)', file: 'sketsa-I04.png' },
  { code: 'I41', title: 'Checklist & Bukti Tugas (F05)', file: 'sketsa-I41.png' },
  { code: 'I06', title: 'Kalender Cek Periode', file: 'sketsa-I06.jpg' },
  { code: 'I13', title: 'Alur Penugasan & Jadwal', file: 'sketsa-I13.jpg' },
  { code: 'I23', title: 'Detail Properti & Tarif', file: 'sketsa-I23.png' },
  { code: 'I24', title: 'Pencatatan Reservasi', file: 'sketsa-I24.png' },
  { code: 'I25', title: 'Review & Konfirmasi', file: 'sketsa-I25.jpg' },
  { code: 'I31', title: 'Eksplorasi Tata Letak (2 Versi)', file: 'sketsa-I31.png' },
]

function PhaseBridge({ from, to, text }) {
  return (
    <div className="reveal mt-10 rounded-2xl border border-pride-500/30 bg-pride-900/20 p-5">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-pride-300">
        <span>Jembatan Antarfase</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-pride-500/20 px-2.5 py-0.5 text-pride-100">
          {from} <ArrowRight className="w-3 h-3" /> {to}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-sloth-300">{text}</p>
    </div>
  )
}

function SectionHeading({ number, badge, title, subtitle }) {
  return (
    <div className="reveal mb-8">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-pride-500/20 border border-pride-500/40 font-display text-xs font-bold text-pride-300">
          {number}
        </span>
        <span className="text-xs font-semibold uppercase tracking-widest text-pride-400">
          {badge}
        </span>
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-2 text-base text-sloth-400">{subtitle}</p>}
    </div>
  )
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('profil')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copiedHex, setCopiedHex] = useState(null)
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id)
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(NAV_ITEMS[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    )

    revealEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const copyColor = (hex) => {
    navigator.clipboard?.writeText(hex)
    setCopiedHex(hex)
    setTimeout(() => setCopiedHex(null), 1500)
  }

  return (
    <div className="min-h-screen bg-sloth-950 text-sloth-300">
      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-sloth-900">
        <div
          className="h-full bg-gradient-to-r from-pride-500 via-pride-400 to-greed-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Sticky Navigation */}
      <header className="sticky top-1 z-40 border-b border-sloth-800/80 bg-sloth-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/images/logo-the-property.png"
              alt="Logo The Property"
              className="h-9 w-9 rounded-lg object-contain shadow-lg shadow-pride-500/20"
            />
            <div className="leading-tight">
              <div className="font-display text-sm font-bold text-white">The Property</div>
              <div className="text-[11px] text-sloth-400">UI/UX Case Study</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  activeSection === item.id
                    ? 'bg-pride-500/20 text-pride-300 border border-pride-500/30'
                    : 'text-sloth-400 hover:text-white hover:bg-sloth-900'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-lg border border-sloth-800 p-2 text-sloth-300 hover:bg-sloth-900"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-sloth-800 bg-sloth-950 px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm text-sloth-300 hover:bg-sloth-900 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        {/* HERO SECTION */}
        <section className="reveal pb-14 border-b border-sloth-800/80">
          <div className="flex flex-wrap gap-2 mb-6">
            {['UX Design', 'UI Design', 'Design Thinking', 'Case Study', 'Figma'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-sloth-800 bg-sloth-900 px-3 py-1 text-xs font-medium text-sloth-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            THE PROPERTY — Merancang Sistem Operasional Sewa Properti, Verifikasi Bukti
            Kebersihan, dan Kesiapan Unit
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-sloth-400">
            Studi kasus UI/UX aplikasi operasional untuk mengelola aset sewa campuran (vila, kamar,
            tanah), memverifikasi bukti kerja pegawai, dan mencegah jadwal bentrok.
          </p>

          {/* Academic Identity Card */}
          <div className="mt-7 rounded-2xl border border-sloth-800 bg-sloth-900/70 p-5 text-sm">
            <p className="font-semibold text-white">
              Mukhlis Eka Saputra <span className="text-sloth-500">·</span>{' '}
              <span className="text-pride-300">NIM 254311053</span>{' '}
              <span className="text-sloth-500">·</span> Kelas 3B
            </p>
            <p className="mt-1 text-sloth-400">
              Program Studi Teknologi Rekayasa Perangkat Lunak · Jurusan Teknik · Politeknik Negeri
              Madiun
            </p>
            <p className="mt-1 text-sloth-400">
              Mata Kuliah: Praktikum Proyek UAS Perancangan UI/UX · Dosen Pengampu: Rahmania
              Kumalasari, S.Kom., M.Kom.
            </p>
          </div>

          {/* CTA Buttons (In-Page Showcase Navigation) */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#live-prototype"
              className="inline-flex items-center gap-2 rounded-xl bg-pride-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-pride-500/25 transition hover:bg-pride-600"
            >
              <Play className="w-4 h-4 fill-current" />
              Coba Prototipe Interaktif
            </a>
            <a
              href="#desain-web"
              className="inline-flex items-center gap-2 rounded-xl border border-sloth-700 bg-sloth-900 px-5 py-3 text-sm font-semibold text-sloth-200 transition hover:border-pride-500/60 hover:text-white"
            >
              <LayoutGrid className="w-4 h-4 text-pride-400" />
              Lihat Desain Web & UI Kit
            </a>
            <a
              href="#user-persona"
              className="inline-flex items-center gap-2 rounded-xl border border-sloth-700 bg-sloth-900 px-5 py-3 text-sm font-semibold text-sloth-200 transition hover:border-pride-500/60 hover:text-white"
            >
              <Users className="w-4 h-4 text-pride-400" />
              Lihat User Persona
            </a>
          </div>
        </section>

        {/* SECTION 1: PROFIL PROYEK */}
        <section id="profil" className="scroll-mt-24 py-14 border-b border-sloth-800/80">
          <SectionHeading
            number="01"
            badge="Project Overview"
            title="Profil Proyek"
            subtitle="Gambaran produk, dua peran pengguna utama, dan pembagian kontribusi tim."
          />

          <div className="reveal space-y-4 text-base leading-relaxed text-sloth-300">
            <p>
              <strong className="text-white">The Property</strong> adalah aplikasi web operasional
              (<code className="text-pride-300">1440 × 960</code>) untuk mengelola aset sewa
              campuran (vila, kamar/kos, tanah) harian maupun bulanan—menyatukan kepastian jadwal
              sewa dengan bukti kesiapan unit di lapangan.
            </p>
            <div className="grid gap-3 pt-1 sm:grid-cols-2 text-sm">
              <div className="rounded-xl border border-wrath-500/25 bg-wrath-500/5 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-wrath-400">
                  Masalah Awal
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-sloth-300">
                  Pencatatan jadwal sewa, penugasan kebersihan, dan laporan kerusakan masih manual
                  di chat sehingga sering terjadi bentrok jadwal, dokumen tercecer, dan unit rusak
                  terlanjur dipesan.
                </p>
              </div>
              <div className="rounded-xl border border-envy-500/25 bg-envy-500/5 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-envy-300">
                  Tujuan Perancangan
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-sloth-300">
                  Menyediakan satu ruang operasional dua peran agar pengelola mudah memantau
                  kalender bebas bentrok, memverifikasi bukti kerja pegawai, dan memblokir unit
                  bermasalah secara cepat.
                </p>
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-1 mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-sloth-800 bg-sloth-900/60 p-5">
              <div className="mb-2 flex items-center gap-2 text-pride-300 font-semibold text-sm">
                <ShieldCheck className="w-4 h-4" /> Pengelola / Pemilik Properti
              </div>
              <p className="text-sm leading-relaxed text-sloth-400">
                Mengelola unit & tarif, memantau kalender bebas bentrok, menugaskan pegawai,
                meninjau bukti kebersihan, serta memblokir unit yang rusak.
              </p>
            </div>
            <div className="rounded-2xl border border-sloth-800 bg-sloth-900/60 p-5">
              <div className="mb-2 flex items-center gap-2 text-greed-400 font-semibold text-sm">
                <Users className="w-4 h-4" /> Pegawai Lapangan (Kebersihan & Pemeriksaan)
              </div>
              <p className="text-sm leading-relaxed text-sloth-400">
                Mengerjakan checklist tugas, mengunggah foto bukti kebersihan, melaporkan
                kerusakan, dan menindaklanjuti catatan revisi.
              </p>
            </div>
          </div>

          <h3 className="reveal mt-10 mb-4 font-display text-lg font-bold text-white">
            Tim Kelompok & Pembagian Kontribusi
          </h3>
          <div className="space-y-3">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={member.nim}
                className={`reveal rounded-xl border p-4 ${
                  idx % 2 === 1 ? 'reveal-delay-1' : ''
                } ${
                  member.highlight
                    ? 'border-pride-500/50 bg-pride-900/20'
                    : 'border-sloth-800 bg-sloth-900/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-white">{member.name}</span>
                  <span className="rounded-md bg-sloth-950 border border-sloth-800 px-2 py-0.5 text-xs text-pride-300">
                    NIM {member.nim}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-sloth-400">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: EMPATHIZE */}
        <section id="empathize" className="scroll-mt-24 py-14 border-b border-sloth-800/80">
          <SectionHeading
            number="02"
            badge="Empathize"
            title="Memahami Pengguna"
            subtitle="Wawancara mendalam terhadap 5 responden (R1–R5) dengan 60 dari 101 pertanyaan terjawab."
          />

          <p className="reveal text-base leading-relaxed text-sloth-300">
            Identitas responden disamarkan menjadi <code className="text-pride-300">R1–R5</code>{' '}
            dan dirangkum ke dalam 4 tema utama <em>Observation</em>:
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {RESPONDENTS.map((r, idx) => (
              <div
                key={r.code}
                className={`reveal rounded-xl border border-sloth-800 bg-sloth-900/50 p-4 ${
                  idx % 2 === 1 ? 'reveal-delay-1' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">
                    {r.code} — {r.role}
                  </span>
                  <span className="text-xs text-sloth-500">{r.ratio}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-sloth-400">{r.summary}</p>
              </div>
            ))}
          </div>

          {/* Ringkasan 4 Tema Observation (menggantikan placeholder Gambar 2) */}
          <div className="reveal mt-6 rounded-2xl border border-sloth-800 bg-sloth-900/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-white">
                4 Tema Utama Hasil Observation (R1–R5)
              </h3>
              <a
                href="#board-riset"
                className="text-xs font-medium text-pride-300 hover:text-pride-200 transition"
              >
                Lihat detail di Board Riset Lengkap ↓
              </a>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                {
                  title: 'Informasi Properti',
                  desc: 'Foto sering berbeda dari kondisi asli, harga tidak tercantum, dan status ketersediaan unit tidak terbarui.',
                },
                {
                  title: 'Keamanan & Kepercayaan',
                  desc: 'Pemilik menuntut identitas jelas & perjanjian tertulis; penyewa butuh kejelasan status pemilik vs perantara.',
                },
                {
                  title: 'Komunikasi & Koordinasi',
                  desc: 'Pembatalan mendadak, pemilik lambat membalas, serta jadwal pertemuan agen yang sering berbenturan.',
                },
                {
                  title: 'Dokumen & Pengelolaan',
                  desc: 'Bukti dan kuitansi terselip di chat WhatsApp; pengelola kesulitan memantau mutu kerja pegawai secara berkala.',
                },
              ].map((tema) => (
                <div
                  key={tema.title}
                  className="rounded-xl border border-sloth-800/80 bg-sloth-950/50 p-3.5"
                >
                  <div className="text-xs font-semibold text-pride-300">{tema.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-sloth-400">{tema.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <PhaseBridge
            from="Empathize"
            to="Define"
            text="Keluhan penyewa berakar dari operasional internal pengelola yang masih manual—menjadi fokus perumusan masalah di tahap Define."
          />
        </section>

        {/* SECTION 3: DEFINE */}
        <section id="define" className="scroll-mt-24 py-14 border-b border-sloth-800/80">
          <SectionHeading
            number="03"
            badge="Define"
            title="Merumuskan Masalah"
            subtitle="Sintesis 29 temuan Affinity Diagram, User Persona, Journey Map, Competitive Analysis, dan HMW-04."
          />

          <div className="reveal">
            <h3 className="font-display text-lg font-bold text-white">Affinity Mapping</h3>
            <p className="mt-2 text-sm leading-relaxed text-sloth-300">
              <strong>29 catatan temuan</strong> (<code className="text-pride-300">MASALAH</code>,{' '}
              <code className="text-pride-300">KEBUTUHAN</code>,{' '}
              <code className="text-pride-300">PRAKTIK</code>,{' '}
              <code className="text-pride-300">KONTEKS</code>) dikelompokkan ke dalam 4 klaster:
            </p>
          </div>

          <div className="reveal reveal-delay-1 mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { cluster: 'Informasi Properti', count: '7 catatan', focus: 'Akurasi foto, tarif & status unit' },
              { cluster: 'Keamanan & Kepercayaan', count: '7 catatan', focus: 'Identitas, perjanjian & kuitansi sah' },
              { cluster: 'Komunikasi & Koordinasi', count: '7 catatan', focus: 'Jadwal survei & pembatalan mendadak' },
              { cluster: 'Dokumen & Pengelolaan', count: '8 catatan', focus: 'Arsip berkas & laporan kerja pegawai' },
            ].map((item) => (
              <div
                key={item.cluster}
                className="rounded-xl border border-sloth-800 bg-sloth-900/50 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{item.cluster}</span>
                  <span className="rounded-md bg-pride-500/15 px-2 py-0.5 text-[11px] font-medium text-pride-300">
                    {item.count}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-sloth-400">{item.focus}</p>
              </div>
            ))}
          </div>

          <div id="user-persona" className="reveal mt-10 scroll-mt-24">
            <h3 className="font-display text-lg font-bold text-white">
              User Persona & Pemisahan Hak Akses
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-sloth-800 bg-sloth-900/50 p-5">
                <div className="text-xs font-semibold uppercase text-pride-400">
                  M1 · Riset Parsial (R1 & R5)
                </div>
                <div className="mt-1 font-display text-base font-bold text-white">
                  Pengelola Sewa Properti
                </div>
                <p className="mt-2 text-sm text-sloth-400">
                  Butuh kalender per unit, penugasan pegawai, review foto bukti, dan daftar
                  kerusakan.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['Kelola Unit & Tarif', 'Catat Reservasi', 'Review Bukti', 'Blokir Unit'].map(
                    (perm) => (
                      <span
                        key={perm}
                        className="rounded-md bg-pride-500/15 border border-pride-500/30 px-2 py-0.5 text-[11px] font-medium text-pride-300"
                      >
                        {perm}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-sloth-800 bg-sloth-900/50 p-5">
                <div className="text-xs font-semibold uppercase text-greed-400">
                  P1 · Proto-Persona (Validasi di Test)
                </div>
                <div className="mt-1 font-display text-base font-bold text-white">
                  Pegawai Kebersihan & Pemeriksaan
                </div>
                <p className="mt-2 text-sm text-sloth-400">
                  Fokus pada checklist tugas, unggah foto bukti, dan lapor kerusakan (tanpa akses
                  ubah tarif/booking).
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['Daftar Tugas', 'Checklist Kebersihan', 'Upload Foto Bukti', 'Lapor Kerusakan'].map(
                    (perm) => (
                      <span
                        key={perm}
                        className="rounded-md bg-greed-500/15 border border-greed-500/30 px-2 py-0.5 text-[11px] font-medium text-greed-400"
                      >
                        {perm}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="reveal">
            <h3 className="mt-10 font-display text-lg font-bold text-white">
              User Journey Map & Competitive Analysis
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-sloth-300">
              Alur serah terima 7 tahap (<code className="text-greed-400">Ditugaskan</code> →{' '}
              <code className="text-greed-400">Dikerjakan</code> →{' '}
              <code className="text-greed-400">Menunggu Review</code> →{' '}
              <code className="text-envy-300">Disetujui</code>) dan pemetaan posisi produk terhadap
              kompetitor:
            </p>
          </div>

          {/* Ringkasan Visual To-Be User Journey Map & Competitive Analysis */}
          <div className="reveal reveal-delay-1 mt-5 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-sloth-800 bg-sloth-900/50 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-pride-300">
                Alur To-Be User Journey (7 Tahap)
              </div>
              <ol className="mt-3 space-y-2 text-xs text-sloth-300">
                {[
                  ['1. Kelola Unit & Tarif', 'Pengelola input vila/kamar/tanah'],
                  ['2. Catat Reservasi', 'Cek kalender bebas bentrok'],
                  ['3. Tugaskan Pegawai', 'Status: Ditugaskan'],
                  ['4. Kerjakan Checklist', 'Status: Dikerjakan'],
                  ['5. Unggah Foto Bukti', 'Status: Menunggu Review'],
                  ['6. Review & Keputusan', 'Disetujui / Minta Revisi'],
                  ['7. Siap Huni / Blokir', 'Unit aman dipesan atau diblokir jika rusak'],
                ].map(([step, desc]) => (
                  <li key={step} className="flex items-start justify-between gap-3 border-b border-sloth-800/70 pb-1.5 last:border-0 last:pb-0">
                    <span className="font-semibold text-white">{step}</span>
                    <span className="text-right text-sloth-400">{desc}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-sloth-800 bg-sloth-900/50 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-greed-400">
                Ringkasan Competitive Analysis
              </div>
              <div className="mt-3 space-y-2.5 text-xs">
                {[
                  {
                    name: 'Traveloka / tiket.com',
                    note: 'Kuat di pencarian & booking tamu, namun tidak menyediakan kontrol verifikasi kebersihan internal pegawai.',
                  },
                  {
                    name: 'Rumah123 / Facebook',
                    note: 'Hanya katalog iklan; status unit sering tidak sinkron dan koordinasi masih manual lewat WhatsApp.',
                  },
                  {
                    name: 'Guesty (PMS Global)',
                    note: 'Fitur lengkap, tetapi terlalu kompleks dan mahal untuk pengelola properti lokal beraset campuran.',
                  },
                  {
                    name: 'The Property (Solusi Kami)',
                    note: 'Ringkas untuk aset campuran (vila, kamar, tanah) dengan kalender anti-bentrok & verifikasi bukti kerja.',
                    highlight: true,
                  },
                ].map((comp) => (
                  <div
                    key={comp.name}
                    className={`rounded-xl border p-2.5 ${
                      comp.highlight
                        ? 'border-pride-500/40 bg-pride-900/20'
                        : 'border-sloth-800/80 bg-sloth-950/50'
                    }`}
                  >
                    <div className={`font-semibold ${comp.highlight ? 'text-pride-300' : 'text-white'}`}>
                      {comp.name}
                    </div>
                    <p className="mt-0.5 leading-relaxed text-sloth-400">{comp.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 1 Pusat Embed Board Riset Lengkap (FigJam) */}
          <div id="board-riset" className="reveal mt-8 scroll-mt-24">
            <div className="rounded-2xl border border-pride-500/30 bg-sloth-900/70 p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Board Riset Lengkap (FigJam Interaktif)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-sloth-400">
                    Geser atau zoom untuk melihat seluruh artefak riset di dalam satu papan FigJam:
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  'Observation (R1–R5)',
                  'Affinity Diagram (29)',
                  'Competitive Analysis',
                  'User Persona (M1 & P1)',
                  'To-Be User Journey Map',
                  'Prioritization Matrix',
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-sloth-700 bg-sloth-950 px-2.5 py-1 text-[11px] font-medium text-sloth-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-sloth-800 bg-sloth-950 shadow-xl">
                <iframe
                  title="Board Riset Lengkap Sewa Properti"
                  className="h-[540px] w-full"
                  src={FIGJAM_BOARD_EMBED_URL}
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Problem Statement & HMW Highlight */}
          <div className="reveal mt-6 rounded-2xl border-l-4 border-pride-500 bg-sloth-900/80 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-pride-300">
              Fokus Masalah Utama (PS-04 & HMW-04)
            </p>
            <p className="mt-2 text-base font-medium text-white">
              “Pengelola butuh alur laporan kerusakan yang terhubung ke status unit, agar unit
              bermasalah tidak terlanjur dipesan penyewa baru.”
            </p>
            <p className="mt-2 text-sm italic text-sloth-300">
              HMW-04: Bagaimana memudahkan pegawai melapor kerusakan beserta foto, agar pengelola
              bisa langsung menilai dampak sewa dan memblokir unit sementara?
            </p>
          </div>

          <PhaseBridge
            from="Define"
            to="Ideate"
            text="Rumusan PS & HMW menyaring ide hanya pada fitur inti: kepastian jadwal, tugas pegawai, bukti kerja, dan pemblokiran unit rusak."
          />
        </section>

        {/* SECTION 4: IDEATE */}
        <section id="ideate" className="scroll-mt-24 py-14 border-b border-sloth-800/80">
          <SectionHeading
            number="04"
            badge="Ideate"
            title="Mengembangkan dan Memilih Ide"
            subtitle="45 ide fitur dipetakan dalam Matriks Impact × Effort (31 ide P0 MVP), dilanjutkan 8 sketsa tangan individu."
          />

          <div className="reveal grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-envy-500/30 bg-envy-500/5 p-4">
              <div className="text-xs font-bold uppercase text-envy-300">Quick Wins · 17 Ide (P0)</div>
              <p className="mt-1.5 text-sm text-sloth-300">
                Grid status unit (<code>I04</code>), cek periode kalender (<code>I06</code>), form
                kerusakan (<code>I11</code>), kelola properti & tarif, serta checklist tugas.
              </p>
            </div>
            <div className="rounded-xl border border-pride-500/30 bg-pride-500/5 p-4">
              <div className="text-xs font-bold uppercase text-pride-300">
                Major Projects · 14 Ide (P0)
              </div>
              <p className="mt-1.5 text-sm text-sloth-300">
                Unggah foto sebelum–sesudah, jadwal pegawai, hak akses peran, blokir unit rusak, dan
                sinkronisasi OTA.
              </p>
            </div>
          </div>

          <div className="reveal reveal-delay-1 mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-sloth-800 bg-sloth-900/40 p-4">
              <div className="text-xs font-bold uppercase text-greed-400">
                Fill-Ins & Ditunda · 14 Ide (P1/P2)
              </div>
              <p className="mt-1.5 text-sm text-sloth-400">
                Fitur sekunder seperti rating/review penyewa, verifikasi wajah otomatis, dan
                analitik lanjutan ditunda agar fokus MVP tetap pada keandalan operasional inti.
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-sloth-800 bg-sloth-900/40 p-4">
              <div>
                <div className="text-xs font-bold uppercase text-sloth-300">
                  Dokumentasi Lengkap Matriks
                </div>
                <p className="mt-1.5 text-sm text-sloth-400">
                  Pemetaan penuh 45 ide ke dalam 4 kuadran <em>Impact × Effort</em> tersedia pada
                  Bagian 8 di Board Riset Lengkap.
                </p>
              </div>
              <a
                href="#board-riset"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-pride-300 hover:text-pride-200 transition"
              >
                Lihat di Board Riset Lengkap ↑
              </a>
            </div>
          </div>

          <div className="reveal">
            <h3 className="mt-10 font-display text-lg font-bold text-white">
              Sketsa Desain Awal Individu (8 Sketsa)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-sloth-300">
              Eksplorasi tata letak fitur prioritas (<code>I04, I06, I13, I23, I24, I25, I31, I41</code>)
              sebelum masuk ke Figma:
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SKETCH_ITEMS.map((item) => (
              <ArtifactFigure
                key={item.code}
                src={`/images/${item.file}`}
                filename={item.file}
                figureLabel={`Sketsa ${item.code}`}
                caption={item.title}
                sourceHint={`Taruh foto sketsa ${item.code} ke folder public/images/${item.file}`}
                onZoom={setLightbox}
                aspectClass="aspect-[4/3]"
              />
            ))}
          </div>

          <PhaseBridge
            from="Ideate"
            to="Prototype"
            text="Fitur P0 dan 8 sketsa awal diterjemahkan ke wireflow 7 modul (WF-01–WF-07) dan sistem desain ui-kit-makelar-v1."
          />
        </section>

        {/* SECTION 5: PROTOTYPE */}
        <section id="prototype" className="scroll-mt-24 py-14 border-b border-sloth-800/80">
          <SectionHeading
            number="05"
            badge="Prototype"
            title="Merancang Prototipe & Sistem Desain"
            subtitle="Information Architecture, UI Kit '7 Deadly Sins Palette', 43 layar interaktif (WF-01 s/d WF-07), dan bedah skenario utama WF-07."
          />

          {/* Information Architecture Ringkas (Sesuai Menu Nyata di Prototipe) */}
          <div className="reveal mb-10 rounded-2xl border border-sloth-800 bg-sloth-900/50 p-5">
            <h3 className="font-display text-base font-bold text-white">
              Information Architecture — Pemisahan Navigasi Dua Peran
            </h3>
            <p className="mt-1 text-xs text-sloth-400">
              Struktur menu disusun berdasarkan hak akses M1 (Pengelola) dan P1 (Pegawai) agar
              setiap peran hanya melihat aksi yang relevan.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-pride-500/30 bg-sloth-950/60 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-pride-300">
                  Peran Pengelola (5 Menu Utama)
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {[
                    'Kalender & Reservasi',
                    'Unit Sewa',
                    'Pegawai & Tugas',
                    'Review Bukti',
                    'Kerusakan',
                  ].map((menu) => (
                    <span
                      key={menu}
                      className="rounded-md bg-pride-500/15 border border-pride-500/30 px-2.5 py-1 text-xs text-pride-200"
                    >
                      {menu}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-greed-500/30 bg-sloth-950/60 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-greed-400">
                  Peran Pegawai (2 Menu Fokus)
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {['Tugas Saya', 'Laporkan Kerusakan'].map((menu) => (
                    <span
                      key={menu}
                      className="rounded-md bg-greed-500/15 border border-greed-500/30 px-2.5 py-1 text-xs text-greed-300"
                    >
                      {menu}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 7 Deadly Sins Palette */}
          <div className="reveal">
            <h3 className="font-display text-lg font-bold text-white">
              UI Kit Individu — Filosofi “7 Deadly Sins Palette”
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-sloth-300">
              Menggunakan <code className="text-pride-300">Plus Jakarta Sans</code> (Bold) untuk
              heading dan <code className="text-pride-300">Inter</code> untuk teks operasional & tabel.
              Klik kartu warna di bawah untuk menyalin kode hex:
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PALETTE.map((c, idx) => (
              <button
                key={c.hex}
                onClick={() => copyColor(c.hex)}
                className={`reveal group flex flex-col rounded-2xl border border-sloth-800 bg-sloth-900/70 p-4 text-left transition hover:border-pride-500/60 ${
                  idx % 3 === 1 ? 'reveal-delay-1' : idx % 3 === 2 ? 'reveal-delay-2' : ''
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-9 w-9 rounded-xl border border-white/15 shadow-inner"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-sloth-400">
                        {c.token}
                      </div>
                      <div className="font-display text-sm font-bold text-white">{c.name}</div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-sloth-950 px-2 py-1 text-xs font-mono text-sloth-300">
                    {copiedHex === c.hex ? (
                      <>
                        <Check className="w-3 h-3 text-envy-300" /> Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-sloth-500 group-hover:text-pride-300" />{' '}
                        {c.hex}
                      </>
                    )}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-sloth-400">{c.usage}</p>
              </button>
            ))}
          </div>

          <ArtifactFigure
            src="/images/ui-kit.png"
            filename="ui-kit.png"
            figureLabel="Gambar 1"
            caption="Sistem desain ui-kit-makelar-v1 (palet warna, tipografi, komponen form, status badge, dan kartu unit)."
            sourceHint="Halaman Ui Kit Figma"
            onZoom={setLightbox}
          />

          <ArtifactFigure
            src="/images/kalender-reservasi.png"
            filename="kalender-reservasi.png"
            figureLabel="Gambar 2"
            caption="Layar Kalender & Reservasi (Pengelola) dengan status unit real-time dan badge antrean di sidebar."
            sourceHint="Halaman Prototype Figma → WF-01 / 03 Kalender & Reservasi"
            onZoom={setLightbox}
          />

          {/* Primary Scenario WF-07 */}
          <div className="reveal mt-12 rounded-2xl border border-pride-500/30 bg-sloth-900/50 p-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-pride-500/15 px-3 py-1 text-xs font-semibold text-pride-300">
              <Sparkles className="w-3.5 h-3.5" /> Skenario Utama (HMW-04) · WF-07 Laporan Kerusakan
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-white">
              Alur Pelaporan Kerusakan hingga Pemblokiran Unit
            </h3>
            <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-sloth-300 list-decimal list-inside">
              <li>
                <strong className="text-white">Pegawai Lapor Kerusakan (Gambar 3):</strong> Pilih
                unit (<em>Vila Melati</em>), tulis gejala, unggah foto bukti, dan tentukan tingkat
                kerusakan (<span className="text-greed-400 font-medium">Sedang</span>).
              </li>
              <li>
                <strong className="text-white">Pengelola Cek Detail KR-008 (Gambar 4):</strong> Cek
                foto kerusakan dari badge <code>Kerusakan</code>, lalu nilai apakah{' '}
                <strong>Menghambat penyewaan?</strong> (<span className="text-wrath-400 font-medium">Ya / Tidak</span>).
              </li>
              <li>
                <strong className="text-white">Blokir Unit / Tindak Lanjut:</strong> Klik{' '}
                <code>Buka Detail Unit</code> untuk memblokir unit sementara di kalender agar aman
                dari pemesanan baru.
              </li>
            </ol>
          </div>

          <ArtifactFigure
            src="/images/wf07-lapor-kerusakan.png"
            filename="wf07-lapor-kerusakan.png"
            figureLabel="Gambar 3"
            caption="WF-07 Laporkan Kerusakan (Pegawai) — input lokasi temuan, gejala, foto bukti, dan tingkat keparahan."
            sourceHint="Halaman Prototype Figma → WF-07 Laporkan Kerusakan (Pegawai)"
            onZoom={setLightbox}
          />

          <ArtifactFigure
            src="/images/wf07-detail-kerusakan.jpg"
            filename="wf07-detail-kerusakan.jpg"
            figureLabel="Gambar 4"
            caption="WF-07 Detail Kerusakan KR-008 (Pengelola) — evaluasi dampak sewa, rencana tindak lanjut, dan akses blokir unit."
            sourceHint="Halaman Prototype Figma → WF-07 Detail Kerusakan (Pengelola)"
            onZoom={setLightbox}
          />

          {/* Web Design & UI Kit Embedded Showcase */}
          <div id="desain-web" className="reveal mt-12 scroll-mt-24">
            <h3 className="font-display text-lg font-bold text-white">
              Desain Web & Sistem UI Kit (Tampilan Langsung)
            </h3>
            <p className="mt-1 text-xs text-sloth-400">
              Eksplorasi seluruh layar desain web (43 layar, WF-01 s/d WF-07) dan komponen UI Kit
              langsung di bawah ini tanpa perlu keluar ke halaman Figma.
            </p>
            <div className="mt-3 overflow-hidden rounded-2xl border border-sloth-800 bg-sloth-900 shadow-xl">
              <iframe
                title="Desain Web & UI Kit Sewa Properti"
                className="h-[560px] w-full"
                src={FIGMA_DESIGN_EMBED_URL}
                allowFullScreen
              />
            </div>
          </div>

          {/* Live Interactive Prototype Embed */}
          <div id="live-prototype" className="reveal mt-12 scroll-mt-24">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Coba Prototipe Interaktif Langsung
                </h3>
                <p className="mt-1 text-xs text-sloth-400">
                  Klik langsung elemen di layar prototipe atau gunakan sidebar kiri untuk mencoba
                  seluruh alur kerja (WF-01 s/d WF-07) langsung di portofolio ini.
                </p>
              </div>
              <a
                href={FIGMA_PROTOTYPE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-pride-500/40 bg-pride-500/15 px-3.5 py-2 text-xs font-semibold text-pride-300 transition hover:bg-pride-500 hover:text-white"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Tautan Prototipe Figma
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-sloth-800 bg-sloth-900 shadow-xl">
              <iframe
                title="Prototipe Interaktif Sewa Properti"
                className="h-[620px] w-full"
                src={FIGMA_PROTOTYPE_EMBED_URL}
                allowFullScreen
              />
            </div>
          </div>

          <PhaseBridge
            from="Prototype"
            to="Test"
            text="Prototipe 43 layar dievaluasi dan diuji coba langsung bersama pengguna untuk menemukan prioritas perbaikan."
          />
        </section>

        {/* SECTION 6: TEST */}
        <section id="test" className="scroll-mt-24 py-14 border-b border-sloth-800/80">
          <SectionHeading
            number="06"
            badge="Test"
            title="Evaluasi, Revisi Desain, dan Usability Testing"
            subtitle="Dokumentasi pengujian awal, perbaikan prioritas Detail Reservasi, serta evaluasi Before–After."
          />

          <div className="reveal rounded-xl border border-envy-500/30 bg-envy-500/5 p-4 text-sm text-sloth-300">
            <strong className="text-envy-300">Ringkasan Pengujian:</strong> Uji coba prototipe
            interaktif dilakukan dengan metode <em>observasi langsung</em> kepada{' '}
            <strong>3 peserta mahasiswa (simulasi peran pengelola & pegawai)</strong>—2 peserta pada
            alur <em>Laporan Kerusakan · WF-07</em> dan 1 peserta pada alur{' '}
            <em>Penugasan · WF-05</em>. Ketiga peserta menilai alur sudah sesuai dan menyetujuinya,
            disertai satu usulan perbaikan prioritas pada halaman <em>Detail Reservasi</em>.
          </div>

          {/* Tabel Hasil Pengujian Alur (3 Peserta) */}
          <div className="reveal reveal-delay-1 mt-6 overflow-hidden rounded-2xl border border-sloth-800 bg-sloth-900/50">
            <div className="border-b border-sloth-800 bg-sloth-950/60 px-5 py-3">
              <h3 className="font-display text-sm font-bold text-white">
                Hasil Uji Coba Alur Prototipe (3 Peserta)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-sloth-800 bg-sloth-950/40 text-sloth-400">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Alur yang Diuji</th>
                    <th className="px-5 py-3 font-semibold">Peserta</th>
                    <th className="px-5 py-3 font-semibold">Hasil</th>
                    <th className="px-5 py-3 font-semibold">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sloth-800/80 text-sloth-300">
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-white">
                      Laporan Kerusakan & Evaluasi Dampak (<code>WF-07</code>)
                    </td>
                    <td className="px-5 py-3.5">2 orang</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center rounded-full bg-envy-500/15 border border-envy-500/30 px-2.5 py-0.5 text-xs font-semibold text-envy-300">
                        Sesuai & Disetujui
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sloth-400">
                      Kedua peserta memahami alur pelaporan hingga tindak lanjut tanpa kendala.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-white">
                      Penugasan Pegawai (<code>WF-05</code>)
                    </td>
                    <td className="px-5 py-3.5">1 orang</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center rounded-full bg-envy-500/15 border border-envy-500/30 px-2.5 py-0.5 text-xs font-semibold text-envy-300">
                        Sesuai & Disetujui
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sloth-400">
                      Peserta menyetujui alur pembagian dan pemantauan tugas tanpa kendala.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Dokumentasi Usability Testing */}
          <div className="reveal reveal-delay-1 mt-6 grid gap-6 items-center rounded-2xl border border-sloth-800 bg-sloth-900/50 p-5 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <div
                onClick={() =>
                  setLightbox({
                    src: '/images/dokumentasi-usability.jpg',
                    caption:
                      'Gambar 5. Dokumentasi sesi Usability Testing prototipe interaktif Sewa Properti.',
                  })
                }
                className="group relative overflow-hidden rounded-xl border border-sloth-700 bg-sloth-950 shadow-lg cursor-zoom-in transition hover:border-pride-500/60"
              >
                <img
                  src="/images/dokumentasi-usability.jpg"
                  alt="Dokumentasi Usability Testing Sewa Properti"
                  className="w-full max-h-[380px] object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="sm:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-pride-500/15 border border-pride-500/30 px-3 py-1 text-xs font-semibold text-pride-300">
                Gambar 5 · Dokumentasi Usability Testing
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                Sesi Uji Coba Prototipe Interaktif
              </h3>
              <p className="text-sm leading-relaxed text-sloth-300">
                Pengguna mencoba langsung alur prototipe di laptop untuk menguji kejelasan navigasi,
                label status, dan kemudahan koordinasi operasional.
              </p>
              <p className="text-xs text-pride-300">Klik foto untuk memperbesar.</p>
            </div>
          </div>

          <div className="reveal reveal-delay-1 mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-sloth-800 bg-sloth-900/50 p-5">
              <div className="text-xs font-bold uppercase text-sloth-400">
                Sebelum Revisi (Wireframe)
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sloth-400">
                Status unit hanya berupa teks monokrom dan hierarki tombol aksi belum cukup kontras.
              </p>
            </div>
            <div className="rounded-xl border border-envy-500/30 bg-envy-500/5 p-5">
              <div className="text-xs font-bold uppercase text-envy-300">
                Sesudah Revisi (High-Fidelity)
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sloth-300">
                Ditambahkan <em>status badge</em> semantik, badge antrean sidebar, serta layar{' '}
                <em>edge case</em> (Jadwal Bentrok, Unit Diblokir, Dialog Revisi).
              </p>
            </div>
          </div>

          {/* Perbaikan Prioritas dari Temuan Evaluasi */}
          <div className="reveal reveal-delay-2 mt-6 rounded-2xl border border-pride-500/35 bg-pride-900/15 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-pride-500/20 px-3 py-1 text-xs font-semibold text-pride-300">
                <Sparkles className="w-3.5 h-3.5" /> Perbaikan Prioritas · Halaman Detail Reservasi
              </span>
              <span className="inline-flex items-center rounded-full border border-greed-500/40 bg-greed-500/15 px-2.5 py-1 text-[11px] font-semibold text-greed-400">
                Status: Usulan Perbaikan
              </span>
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-white">
              Penambahan Informasi Penanggung Jawab Unit pada Kolom Tugas Terkait
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
              <div className="rounded-xl border border-sloth-800/80 bg-sloth-950/60 p-3.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-wrath-400">
                  Temuan / Masalah
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-sloth-300">
                  Pada halaman <strong>Detail Reservasi</strong>, belum ada informasi mengenai siapa
                  penanggung jawab untuk unit yang sedang dipesan.
                </p>
              </div>
              <div className="rounded-xl border border-sloth-800/80 bg-sloth-950/60 p-3.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-pride-300">
                  Bagian yang Diperbaiki
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-sloth-300">
                  Menambahkan informasi <strong>nama penanggung jawab properti</strong> di bagian
                  bawah kolom <strong>Tugas terkait</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-sloth-800/80 bg-sloth-950/60 p-3.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-envy-300">
                  Manfaat bagi Pengguna
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-sloth-300">
                  Memudahkan koordinasi operasional bagi pengelola sehingga saat persiapan{' '}
                  <em>check-in</em> atau muncul kendala pada unit, pengguna langsung tahu siapa yang
                  harus dihubungi.
                </p>
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-3 mt-6 rounded-xl border border-sloth-800 bg-sloth-900/40 p-5">
            <h3 className="font-display text-base font-bold text-white">
              Rencana Usability Testing & Iterasi Lanjutan
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-sloth-300">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-pride-400 mt-0.5" />
                <span>
                  <strong>Target Peserta & Metrik:</strong> 5–6 peserta (3 Pengelola, 2–3 Pegawai),
                  metode <em>think-aloud</em>, target <em>time on task</em> ≤ 90 detik, dan skor{' '}
                  <code>SUS ≥ 68</code>.
                </span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-pride-400 mt-0.5" />
                <span>
                  <strong>Usulan Iterasi Berikutnya:</strong> Adaptasi tampilan{' '}
                  <em>mobile-first</em> khusus peran Pegawai (<code>390 × 844</code>) serta detail
                  layar resolusi konflik sinkronisasi OTA (Traveloka/tiket.com).
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* SECTION 7: REFLEKSI */}
        <section id="refleksi" className="scroll-mt-24 pt-14">
          <SectionHeading
            number="07"
            badge="Reflection & Outcome"
            title="Refleksi dan Hasil Akhir"
            subtitle="Ringkasan hasil rancangan, keputusan desain yang berubah akibat riset, dan arah pengembangan selanjutnya."
          />

          <div className="reveal space-y-5 text-base leading-relaxed text-sloth-300">
            <p>
              Melalui <em>Design Thinking</em>, <strong className="text-white">The Property</strong>{' '}
              menghasilkan <strong className="text-white">7 modul (43 layar)</strong> dengan sistem
              desain <code>ui-kit-makelar-v1</code>—menyatukan reservasi anti-bentrok, bukti kerja
              pegawai, dan pemblokiran unit rusak.
            </p>

            <div className="reveal reveal-delay-1 rounded-2xl border border-sloth-800 bg-sloth-900/60 p-6">
              <h3 className="font-display text-base font-bold text-white">
                Keputusan Desain yang Berubah Setelah Riset
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sloth-300">
                Konsep awal berupa katalog pencari sewa digeser menjadi{' '}
                <strong>aplikasi operasional internal dua peran</strong> setelah wawancara
                membuktikan akar masalah ada pada koordinasi pengelola–pegawai, sehingga fitur
                verifikasi bukti (<code>WF-06</code>) dan pemblokiran unit rusak (<code>WF-07</code>)
                menjadi inti MVP.
              </p>
            </div>

            <div className="reveal reveal-delay-2 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-sloth-800 bg-sloth-900/50 p-5">
                <h3 className="font-display text-sm font-bold text-pride-300">
                  Pelajaran yang Diperoleh
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-sloth-300">
                  Riset pengguna nyata mencegah tim membangun fitur yang salah sasaran, sementara
                  pemisahan hak akses sejak tahap persona membuat tampilan tiap peran jauh lebih
                  fokus dan minim kesalahan operasional.
                </p>
              </div>
              <div className="rounded-2xl border border-sloth-800 bg-sloth-900/50 p-5">
                <h3 className="font-display text-sm font-bold text-greed-400">
                  Aspek yang Dapat Dikembangkan
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-sloth-300">
                  Penerapan usulan nama penanggung jawab pada <em>Detail Reservasi</em>, adaptasi
                  versi <em>mobile-first</em> khusus pegawai lapangan, integrasi sinkronisasi OTA,
                  serta pengukuran skor SUS bersama pengelola properti nyata.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-sloth-800/80 bg-sloth-950 py-8 text-center text-xs text-sloth-500">
        <p>
          © 2026 Mukhlis Eka Saputra (NIM 254311053 · Kelas 3B) — Praktikum Proyek UAS Perancangan
          UI/UX · TRPL Politeknik Negeri Madiun
        </p>
      </footer>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-2xl border border-sloth-700 bg-sloth-950 p-3 shadow-2xl"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-3 -right-3 flex h-9 w-9 items-center justify-center rounded-full bg-sloth-900 border border-sloth-700 text-white hover:bg-pride-500"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightbox.src}
              alt="Preview"
              className="max-h-[80vh] w-full rounded-xl bg-white object-contain"
            />
            <p className="mt-3 px-2 text-xs text-sloth-300">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </div>
  )
}
