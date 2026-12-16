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
  'https://www.figma.com/board/qanUOl4nmKp2YRQVXMPiJe/User-Persona?t=cYnc2jRw1nibfnES-6'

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
    role: 'Mewawancarai responden agen/pengelola properti (R5) pada tahap Empathize, menyusun analisis riset & ideasi kelompok, membuat 8 sketsa desain ide prioritas (I04, I06, I13, I23, I24, I25, I31, I41), serta secara individu merancang sistem desain ui-kit-makelar-v1 (7 Deadly Sins Palette) dan prototipe interaktif 7 alur kerja (43 layar, fokus skenario utama WF-06).',
  },
  {
    name: 'Royyan Azka Ramadhana',
    nim: '254311045',
    role: 'Mewawancarai responden pemilik properti pada tahap Empathize, mengolah sintesis masalah & ideasi kelompok, membuat sketsa ide prioritas I12, serta merancang sistem desain dan prototipe interaktif individu (fokus WF-05).',
  },
  {
    name: 'Muhammad Istianto Ilham',
    nim: '254311054',
    role: 'Berkontribusi dalam pengolahan temuan riset, pemetaan masalah, ideasi, dan struktur navigasi kelompok, serta berfokus mengembangkan desain pada alur Kalender & Reservasi.',
  },
  {
    name: 'Octha Fitrian Auliya Mustain',
    nim: '254311048',
    role: 'Melakukan wawancara dengan responden pemilik properti bersama Royyan serta wawancara tambahan dengan calon/mantan penyewa, lalu menyusun pemetaan temuan riset dan ideasi kelompok.',
  },
  {
    name: 'Willman Tegar Pradana',
    nim: '254311049',
    role: 'Mewawancarai responden calon penyewa serta berkontribusi dalam pengelompokan temuan Affinity Diagram, perumusan masalah, dan diskusi ideasi kelompok.',
  },
]

const RESPONDENTS = [
  {
    code: 'R1',
    role: 'Pemilik Properti',
    ratio: '13/23 terjawab',
    summary:
      'Mempromosikan properti lewat iklan dan tawaran langsung; pernah mengalami pembatalan mendadak pasca-booking dan kekosongan unit 5 bulan–1 tahun. Menuntut identitas jelas, perjanjian tertulis, dan laporan berkala saat dibantu pegawai.',
  },
  {
    code: 'R2',
    role: 'Pemilik Lahan',
    ratio: '10/23 terjawab',
    summary:
      'Menyewakan lahan pertanian dengan perjanjian dua rangkap bermeterai; sesekali dibantu kerabat saat sibuk, namun kadang kesulitan menemui penyewa secara langsung.',
  },
  {
    code: 'R3',
    role: 'Calon Penyewa Lokal',
    ratio: '14/18 terjawab',
    summary:
      'Mencari properti dengan berkeliling atau dibantu keluarga via Facebook. Sering menemukan foto berbeda dari aslinya, harga tidak tercantum, unit sudah terisi saat didatangi, dan pernah kehilangan dokumen di WhatsApp.',
  },
  {
    code: 'R4',
    role: 'Calon Penyewa Perantau',
    ratio: '8/18 terjawab',
    summary:
      'Mencari kamar lewat aplikasi kos dan media sosial. Sulit menyaring harga/fasilitas/lokasi, pemilik lambat membalas, serta membutuhkan kejelasan status kontak (pemilik vs perantara) dan kuitansi sah.',
  },
  {
    code: 'R5',
    role: 'Agen / Pengelola Properti',
    ratio: '15/19 terjawab',
    summary:
      'Menangani beberapa properti klien, melaporkan kondisi unit lewat foto/video, dan mengarsipkan berkas per properti. Kendala terbesarnya adalah jadwal pertemuan yang mendadak berubah dan saling berbenturan.',
  },
]

const PALETTE = [
  {
    token: 'Primary',
    name: 'Pride — Violet',
    hex: '#6F35C9',
    usage: 'Otoritas & kendali pemilik: tombol CTA utama, active state navigasi, headline, dan ikon.',
  },
  {
    token: 'Neutral',
    name: 'Sloth — Slate',
    hex: '#0F172A',
    usage: 'Ruang visual tenang & minim distraksi pada kanvas dark mode, tabel jadwal, kalender, dan formulir.',
  },
  {
    token: 'Secondary',
    name: 'Greed — Gold',
    hex: '#E5A91D',
    usage: 'Penanda nilai aset dan status transisi: Menunggu Review, Perlu Revisi, Dalam Perbaikan.',
  },
  {
    token: 'Accent',
    name: 'Wrath — Crimson',
    hex: '#D62828',
    usage: 'Sinyal urgensi tinggi: validasi error (login gagal, jadwal bentrok), laporan kerusakan, aksi hapus.',
  },
  {
    token: 'Semantic Success',
    name: 'Envy — Emerald',
    hex: '#16A34A',
    usage: 'Status positif: slot kalender Tersedia, bukti kerja Disetujui, pegawai Aktif, unit Siap Huni.',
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
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-pride-500 font-display text-sm font-bold text-white shadow-lg shadow-pride-500/25">
              SP
            </span>
            <div className="leading-tight">
              <div className="font-display text-sm font-bold text-white">Sewa Properti</div>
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
            SEWA PROPERTI — Merancang Sistem Operasional Sewa Properti, Verifikasi Bukti
            Kebersihan, dan Kesiapan Unit
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-sloth-400">
            Studi kasus UI/UX tentang bagaimana pengelola mengatur aset campuran (vila, kamar, dan
            tanah), memantau mutu pekerjaan pegawai lewat bukti terverifikasi, serta menjaga
            kesiapan unit tetap terkendali tanpa jadwal bentrok.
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
            subtitle="Gambaran produk, pengguna sasaran, masalah awal, tujuan perancangan, serta pembagian peran kelompok."
          />

          <div className="reveal space-y-4 text-base leading-relaxed text-sloth-300">
            <p>
              <strong className="text-white">Sewa Properti</strong> adalah rancangan aplikasi web
              operasional (<code className="text-pride-300">1440 × 960</code>) untuk membantu
              pengelolaan aset sewa campuran—vila, kamar/kos, dan tanah—baik dengan skema harian
              maupun bulanan. Fokus utamanya adalah menyatukan kepastian jadwal sewa dengan
              pembuktian mutu kerja lapangan agar unit yang bermasalah tidak terlanjur dipesan oleh
              penyewa baru.
            </p>
          </div>

          <div className="reveal reveal-delay-1 mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-sloth-800 bg-sloth-900/60 p-5">
              <div className="mb-2 flex items-center gap-2 text-pride-300 font-semibold text-sm">
                <ShieldCheck className="w-4 h-4" /> Pengelola / Pemilik Properti
              </div>
              <p className="text-sm leading-relaxed text-sloth-400">
                Mengelola data unit & tarif, memantau kalender ketersediaan, mencatat reservasi
                bebas bentrok, menugaskan pegawai, meninjau bukti kebersihan (setujui/revisi), serta
                memblokir unit apabila ditemukan kerusakan.
              </p>
            </div>
            <div className="rounded-2xl border border-sloth-800 bg-sloth-900/60 p-5">
              <div className="mb-2 flex items-center gap-2 text-greed-400 font-semibold text-sm">
                <Users className="w-4 h-4" /> Pegawai Lapangan (Kebersihan & Pemeriksaan)
              </div>
              <p className="text-sm leading-relaxed text-sloth-400">
                Menerima daftar tugas, mengerjakan checklist standar kebersihan, mengunggah foto
                bukti kerja sebelum–sesudah, melaporkan kerusakan di lapangan, dan menindaklanjuti
                catatan revisi dari pengelola.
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
            subtitle="Wawancara mendalam semi-terstruktur (4–7 Oktober 2026) terhadap 5 responden dengan total 101 pertanyaan (60 terjawab)."
          />

          <p className="reveal text-base leading-relaxed text-sloth-300">
            Demi menjaga privasi sesuai ketentuan etika riset, identitas seluruh responden disamarkan
            menjadi kode <code className="text-pride-300">R1</code> hingga{' '}
            <code className="text-pride-300">R5</code>. Setiap wawancara diparafrasakan dan
            diringkas ke dalam kartu <em>Observation</em> lintas 4 tema utama.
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
            text="Wawancara membuktikan bahwa kekecewaan penyewa (informasi tidak akurat, unit sudah terisi, dokumen hilang di WhatsApp) berakar dari operasional internal pengelola yang masih manual dan terpisah-pisah. Temuan ini mengarahkan kami untuk menyusun ulang alur kerja internal pengelola dan pegawai di tahap Define."
          />
        </section>

        {/* SECTION 3: DEFINE */}
        <section id="define" className="scroll-mt-24 py-14 border-b border-sloth-800/80">
          <SectionHeading
            number="03"
            badge="Define"
            title="Merumuskan Masalah"
            subtitle="Sintesis 29 temuan Affinity Diagram, pemisahan hak akses User Persona, To-Be User Journey Map, Competitive Analysis, hingga Problem Statement & HMW."
          />

          <div className="reveal">
            <h3 className="font-display text-lg font-bold text-white">Affinity Mapping</h3>
            <p className="mt-2 text-sm leading-relaxed text-sloth-300">
              Seluruh temuan wawancara dipecah menjadi <strong>29 catatan</strong> berlabel{' '}
              <code className="text-pride-300">[MASALAH]</code>,{' '}
              <code className="text-pride-300">[KEBUTUHAN]</code>,{' '}
              <code className="text-pride-300">[PRAKTIK]</code>, dan{' '}
              <code className="text-pride-300">[KONTEKS]</code> dalam 4 klaster: Informasi Properti
              (7), Keamanan & Kepercayaan (7), Komunikasi & Koordinasi (7), serta Dokumen &
              Pengelolaan (8).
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
            <p className="mt-2 text-sm leading-relaxed text-sloth-400">
              Berdasarkan sintesis wawancara, hak akses sistem dipisahkan secara tegas antara
              Pengelola (pengambil keputusan) dan Pegawai Lapangan (pelaksana kebersihan &
              pemeriksaan).
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-sloth-800 bg-sloth-900/50 p-5">
                <div className="text-xs font-semibold uppercase text-pride-400">
                  M1 · Riset Parsial (R1 & R5)
                </div>
                <div className="mt-1 font-display text-base font-bold text-white">
                  Pengelola Sewa Properti
                </div>
                <p className="mt-2 text-sm text-sloth-400">
                  Membutuhkan kalender per unit, daftar tugas pegawai, foto sebelum–sesudah, daftar
                  kerusakan, dan sinkronisasi OTA.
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
                  Membutuhkan daftar tugas, checklist, unggah foto bukti, lapor kerusakan, dan
                  alasan revisi. Tidak dapat menyetujui kesiapan unit maupun mengubah tarif/booking.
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
              <em>To-Be User Journey Map</em> memetakan 7 tahap operasional Pengelola dan Pegawai
              dengan status serah terima eksplisit (<code className="text-greed-400">Ditugaskan</code>{' '}
              → <code className="text-greed-400">Dikerjakan</code> →{' '}
              <code className="text-greed-400">Menunggu Review</code> →{' '}
              <code className="text-envy-300">Disetujui</code>). Sementara <em>Competitive Analysis</em>{' '}
              terhadap Traveloka, tiket.com, Rumah123, Guesty, dan Facebook menunjukkan celah solusi
              berupa <strong>alur operasional ringkas khusus pengelola lokal beraset campuran</strong>
              .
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
                    name: 'Sewa Properti (Solusi Kami)',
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
                    Seluruh artefak riset—mulai dari Observation, Affinity Diagram, Competitive
                    Analysis, User Persona, User Journey Map, hingga Matriks Prioritas—tergabung
                    dalam satu papan interaktif di bawah ini. Geser atau zoom untuk melihat detail
                    tiap bagian.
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
              “Pengelola properti sewa membutuhkan alur pelaporan kerusakan yang terstruktur dan
              terhubung dengan status ketersediaan unit, karena laporan kerusakan yang hanya dikirim
              lewat pesan singkat berisiko terlewat sehingga unit yang sedang bermasalah terlanjur
              dipesan oleh penyewa baru.”
            </p>
            <p className="mt-3 text-sm italic text-sloth-300">
              How Might We (HMW-04): Bagaimana kita dapat memudahkan pegawai melaporkan temuan
              kerusakan beserta foto buktinya, sehingga pengelola dapat segera menilai dampak
              sewa, mencatat tindak lanjut, dan memblokir unit sementara hingga perbaikan selesai?
            </p>
          </div>

          <PhaseBridge
            from="Define"
            to="Ideate"
            text="Penetapan PS-01 s/d PS-04 dan empat kelompok HMW mempersempit eksplorasi ide hanya pada fitur yang berdampak langsung pada kepastian jadwal, kejelasan tugas, bukti kerja visual, dan pemblokiran unit rusak."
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
              Sketsa Desain Awal Individu (I04, I06, I13, I23, I24, I25, I31, I41)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-sloth-300">
              Dari total 17 ide <em>Quick Wins</em> kelompok, saya menuangkan{' '}
              <strong>8 sketsa tangan di kertas bergaris</strong> untuk mengevaluasi kepadatan
              informasi dan tata letak aksi utama sebelum masuk ke Figma:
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
            text="Fitur P0 yang lolos matriks Impact × Effort beserta tata letak dari 8 sketsa awal diterjemahkan langsung ke dalam Information Architecture, wireflow 7 modul (WF-01–WF-07), dan sistem desain visual ui-kit-makelar-v1."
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
            caption="Sistem desain ui-kit-makelar-v1 (7 Deadly Sins Palette, tipografi Plus Jakarta Sans & Inter, ikon 24px, form fields, upload dropzone, status badges, sidebar bernotifikasi, dan calendar unit cards). Artefak ini menjaga konsistensi visual di seluruh 43 layar prototipe."
            sourceHint="Halaman Ui Kit Figma"
            onZoom={setLightbox}
          />

          <ArtifactFigure
            src="/images/kalender-reservasi.png"
            filename="kalender-reservasi.png"
            figureLabel="Gambar 2"
            caption="Layar WF-01 / 03 Kalender & Reservasi (Pengelola) yang menampilkan status unit secara real-time beserta sidebar navigasi dengan badge penghitung antrean Review Bukti dan Kerusakan."
            sourceHint="Halaman Prototype Figma → WF-01 / 03 Kalender & Reservasi"
            onZoom={setLightbox}
          />

          {/* Primary Scenario WF-07 */}
          <div className="reveal mt-12 rounded-2xl border border-pride-500/30 bg-sloth-900/50 p-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-pride-500/15 px-3 py-1 text-xs font-semibold text-pride-300">
              <Sparkles className="w-3.5 h-3.5" /> Skenario Utama (HMW-04) · WF-07 Laporan Kerusakan &
              Pemblokiran Unit
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-white">
              Pelaporan Kerusakan Lapangan hingga Evaluasi Dampak & Pemblokiran Unit
            </h3>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-sloth-300 list-decimal list-inside">
              <li>
                <strong className="text-white">Langkah 1 (Pegawai — Laporkan Kerusakan):</strong>{' '}
                Pegawai membuka menu <code>Laporkan Kerusakan</code>, memilih unit (otomatis terisi
                jika dari Detail Tugas, mis. <em>Vila Melati · Kamar utama</em>), menuliskan gejala
                kerusakan (<em>“AC kamar utama tidak menyala”</em>), mengunggah foto bukti, dan
                menentukan perkiraan tingkat keparahan (
                <span className="text-greed-400 font-medium">Sedang</span>) (lihat Gambar 3).
              </li>
              <li>
                <strong className="text-white">Langkah 2 (Pengelola — Detail Kerusakan KR-008):</strong>{' '}
                Angka badge pada sidebar <code>Kerusakan</code> memandu pengelola memeriksa foto
                bukti dan menilai apakah kerusakan <strong>Menghambat penyewaan?</strong> (
                <span className="text-wrath-400 font-medium">Ya / Tidak</span>) serta menuliskan
                rencana tindak lanjut (lihat Gambar 4).
              </li>
              <li>
                <strong className="text-white">Langkah 3 (Keputusan & Pemblokiran Unit):</strong>{' '}
                Jika menghambat penyewaan, pengelola menekan <code>Buka Detail Unit</code> untuk
                memblokir unit sementara pada kalender sehingga unit tidak terlanjur dipesan
                penyewa baru hingga perbaikan selesai; jika tidak menghambat, pengelola cukup
                menekan <code>Simpan Tindak Lanjut</code>.
              </li>
            </ol>
          </div>

          <ArtifactFigure
            src="/images/wf07-lapor-kerusakan.png"
            filename="wf07-lapor-kerusakan.png"
            figureLabel="Gambar 3"
            caption="Layar WF-07 Laporkan Kerusakan pada sisi Pegawai (Dina) untuk mendokumentasikan temuan kerusakan di Vila Melati (Kamar utama), mengunggah foto bukti, dan menentukan kategori serta perkiraan tingkat keparahan."
            sourceHint="Halaman Prototype Figma → WF-07 Laporkan Kerusakan (Pegawai)"
            onZoom={setLightbox}
          />

          <ArtifactFigure
            src="/images/wf07-detail-kerusakan.jpg"
            filename="wf07-detail-kerusakan.jpg"
            figureLabel="Gambar 4"
            caption="Layar WF-07 Detail Kerusakan (KR-008 · Vila Melati) pada sisi Pengelola untuk memeriksa foto bukti kerusakan, menentukan apakah kerusakan menghambat penyewaan, mencatat tindak lanjut, dan membuka Detail Unit untuk pemblokiran sementara."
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
            <div className="mb-3">
              <h3 className="font-display text-lg font-bold text-white">
                Coba Prototipe Interaktif Langsung
              </h3>
              <p className="mt-1 text-xs text-sloth-400">
                Klik langsung elemen di layar prototipe atau gunakan sidebar kiri untuk mencoba
                seluruh alur kerja (WF-01 s/d WF-07) langsung di portofolio ini.
              </p>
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
            text="Setelah seluruh 43 layar high-fidelity terhubung sesuai alur WF-01 s/d WF-07, prototipe dievaluasi secara internal dan disiapkan untuk pengujian langsung bersama pengguna lapangan guna memvalidasi kejelasan label status dan proto-persona Pegawai (P1)."
          />
        </section>

        {/* SECTION 6: TEST */}
        <section id="test" className="scroll-mt-24 py-14 border-b border-sloth-800/80">
          <SectionHeading
            number="06"
            badge="Test"
            title="Evaluasi, Revisi Desain, dan Rencana Pengujian"
            subtitle="Transparansi evaluasi internal Before–After serta rancangan skenario Usability Testing & target SUS."
          />

          <div className="reveal rounded-xl border border-envy-500/30 bg-envy-500/5 p-4 text-sm text-sloth-300">
            <strong className="text-envy-300">Catatan Evaluasi & Pengujian:</strong> Pengujian{' '}
            <em>Usability Testing</em> awal terhadap prototipe interaktif telah dilaksanakan
            secara langsung untuk memvalidasi kejelasan alur kerja dan menemukan titik perbaikan
            prioritas (seperti pada halaman <em>Detail Reservasi</em>). Adapun pengukuran skor
            kuantitatif <em>System Usability Scale (SUS)</em> dengan skala responden lapangan lebih
            luas direncanakan pada tahap iterasi berikutnya.
          </div>

          {/* Dokumentasi Usability Testing */}
          <div className="reveal reveal-delay-1 mt-6 grid gap-6 items-center rounded-2xl border border-sloth-800 bg-sloth-900/50 p-5 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <div
                onClick={() =>
                  setLightbox({
                    src: '/images/dokumentasi-usability.jpg',
                    caption:
                      'Gambar 5. Dokumentasi sesi Usability Testing prototipe interaktif Sewa Properti bersama pengguna untuk mengevaluasi kejelasan alur dan menggali temuan perbaikan.',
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
                Sesi Uji Coba Prototipe Interaktif Bersama Pengguna
              </h3>
              <p className="text-sm leading-relaxed text-sloth-300">
                Pengguna mencoba langsung prototipe interaktif <strong>Sewa Properti</strong>{' '}
                melalui perangkat laptop sambil diamati alur navigasi, pemahaman label status, serta
                kendala yang ditemui selama menjalankan skenario operasional.
              </p>
              <p className="text-xs leading-relaxed text-sloth-400">
                Dari sesi pengujian ini ditemukan kebutuhan penting pada halaman{' '}
                <strong className="text-sloth-200">Detail Reservasi</strong> agar menampilkan nama
                penanggung jawab unit secara langsung di bawah kolom <em>Tugas terkait</em>.
                <span className="block mt-1.5 text-pride-300">
                  Klik foto untuk memperbesar tampilan.
                </span>
              </p>
            </div>
          </div>

          <div className="reveal reveal-delay-1 mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-sloth-800 bg-sloth-900/50 p-5">
              <div className="text-xs font-bold uppercase text-sloth-400">
                Sebelum Revisi (Wireframe Awal)
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sloth-400">
                Status unit dan tugas hanya dibedakan lewat teks monokrom sehingga sulit membedakan
                unit <em>Tersedia</em>, <em>Menunggu Review</em>, atau <em>Diblokir</em> secara
                cepat; hierarki tombol Setujui vs Minta Revisi juga belum cukup kontras.
              </p>
            </div>
            <div className="rounded-xl border border-envy-500/30 bg-envy-500/5 p-5">
              <div className="text-xs font-bold uppercase text-envy-300">
                Sesudah Revisi (High-Fidelity)
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sloth-300">
                Diterapkan <em>status badge</em> semantik (Emerald, Gold, Crimson), badge penghitung
                antrean di sidebar, pemisahan tombol solid vs outline, serta layar khusus{' '}
                <em>edge case</em> (Jadwal Bentrok, Unit Diblokir, dan Dialog Minta Revisi).
              </p>
            </div>
          </div>

          {/* Perbaikan Prioritas dari Temuan Evaluasi */}
          <div className="reveal reveal-delay-2 mt-6 rounded-2xl border border-pride-500/35 bg-pride-900/15 p-5 sm:p-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-pride-500/20 px-3 py-1 text-xs font-semibold text-pride-300">
              <Sparkles className="w-3.5 h-3.5" /> Perbaikan Prioritas · Halaman Detail Reservasi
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
              Melalui lima tahapan <em>Design Thinking</em>, rancangan{' '}
              <strong className="text-white">Sewa Properti</strong> menghasilkan{' '}
              <strong className="text-white">7 modul operasional terpadu (43 layar)</strong> yang
              ditopang oleh sistem desain <code>ui-kit-makelar-v1</code>. Seluruh siklus—dari
              pencatatan reservasi anti-bentrok, penugasan pegawai, verifikasi bukti kebersihan,
              hingga pemblokiran unit rusak—kini terdokumentasi secara transparan.
            </p>

            <div className="reveal reveal-delay-1 rounded-2xl border border-sloth-800 bg-sloth-900/60 p-6">
              <h3 className="font-display text-base font-bold text-white">
                Keputusan Desain yang Berubah Setelah Riset
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sloth-300">
                Awalnya konsep aplikasi cenderung mengarah pada katalog pencarian properti untuk
                calon penyewa. Namun wawancara (R1, R3, R4, R5) membuktikan bahwa akar masalah
                justru bersumber dari <strong>operasional internal pengelola yang tidak sinkron</strong>
                . Karena itu, fokus MVP digeser total menjadi aplikasi operasional dua peran dengan
                fitur wajib verifikasi foto bukti, dialog alasan revisi (<code>WF-06</code>), dan
                pemblokiran unit rusak di kalender (<code>WF-07</code>).
              </p>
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
