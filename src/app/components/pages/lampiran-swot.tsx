import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  TrendingDown,
  Lightbulb,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Recycle,
  Target,
  FileText,
  LucideIcon,
} from "lucide-react";

type SwotKey = "strength" | "weakness" | "opportunity" | "threat";

interface SwotItem {
  text: string;
  detail: string;
}

interface SwotSection {
  key: SwotKey;
  label: string;
  singkatan: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  border: string;
  badgeBg: string;
  emoji: string;
  items: SwotItem[];
}

const swotData: SwotSection[] = [
  {
    key: "strength",
    label: "Kekuatan",
    singkatan: "S — Strengths",
    icon: TrendingUp,
    color: "#16a34a",
    bg: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
    border: "#bbf7d0",
    badgeBg: "#dcfce7",
    emoji: "💪",
    items: [
      {
        text: "Pendekatan Gamifikasi yang Menarik",
        detail:
          "WEBSWAP mengintegrasikan unsur permainan (poin XP, lencana, papan skor, level) ke dalam proses belajar sehingga meningkatkan motivasi intrinsik siswa kelas 5 SD.",
      },
      {
        text: "Maskot Karakter yang Beridentitas Lokal",
        detail:
          "Tiga maskot (SOWIE, PILA, PIKO) dirancang dengan konteks budaya lokal — PILA berhijab, PIKO bertopi merah — membuat siswa lebih mudah berelasi dan terlibat.",
      },
      {
        text: "Konten Beragam & Multimoda",
        detail:
          "Tersedia mini-game (Balap Pemilah, Hujan Sampah, Detektif Taman, TTS), kuis HOTS, bacaan Karakter Peduli Lingkungan, tugas siswa, dan forum diskusi dalam satu platform.",
      },
      {
        text: "Desain Responsif Desktop & Mobile",
        detail:
          "Tampilan dioptimalkan untuk layar 1440px (desktop) maupun 393px (mobile), memastikan aksesibilitas dari berbagai perangkat yang tersedia di sekolah.",
      },
      {
        text: "Didukung Penelitian Akademik (Skripsi)",
        detail:
          "Dikembangkan sebagai bagian dari penelitian PGSD UPI dengan supervisi dosen pembimbing, memberikan landasan pedagogik yang kuat pada konten dan alur belajar.",
      },
      {
        text: "Sistem Penilaian Autentik (Soal Awal (Pretest) & Soal Akhir (Posttest))",
        detail:
          "Modul Asesmen memungkinkan guru memantau perkembangan sikap peduli lingkungan siswa secara terukur sebelum dan sesudah menggunakan media.",
      },
    ],
  },
  {
    key: "weakness",
    label: "Kelemahan",
    singkatan: "W — Weaknesses",
    icon: TrendingDown,
    color: "#dc2626",
    bg: "linear-gradient(135deg,#fff1f2,#ffe4e6)",
    border: "#fecaca",
    badgeBg: "#ffe4e6",
    emoji: "⚠️",
    items: [
      {
        text: "Ketergantungan pada Koneksi Internet",
        detail:
          "Platform berbasis web memerlukan koneksi internet yang stabil. Di daerah dengan infrastruktur digital terbatas seperti sebagian wilayah Cileunyi, hal ini dapat menjadi hambatan akses.",
      },
      {
        text: "Cakupan Konten Masih Terbatas",
        detail:
          "Saat ini konten difokuskan pada topik pemilahan sampah untuk kelas 5 SD. Belum mencakup tema lingkungan hidup yang lebih luas (air, udara, keanekaragaman hayati).",
      },
      {
        text: "Tidak Ada Mode Offline",
        detail:
          "Tidak tersedia versi unduhan atau PWA offline, sehingga siswa tidak dapat mengakses materi saat perangkat tidak terhubung ke jaringan.",
      },
      {
        text: "Manajemen Kelas Masih Manual",
        detail:
          "Guru belum memiliki dashboard khusus untuk mengelola sesi kelas, menetapkan tugas, atau mengekspor laporan kemajuan secara otomatis.",
      },
      {
        text: "Belum Ada Dukungan Multi-Bahasa",
        detail:
          "Platform hanya tersedia dalam Bahasa Indonesia. Potensi adopsi di wilayah dengan bahasa daerah dominan atau sekolah internasional belum terpenuhi.",
      },
    ],
  },
  {
    key: "opportunity",
    label: "Peluang",
    singkatan: "O — Opportunities",
    icon: Lightbulb,
    color: "#d97706",
    bg: "linear-gradient(135deg,#fffbeb,#fef3c7)",
    border: "#fde68a",
    badgeBg: "#fef3c7",
    emoji: "🌟",
    items: [
      {
        text: "Meningkatnya Urgensi Pendidikan Lingkungan",
        detail:
          "Isu perubahan iklim, krisis sampah, dan target SDGs 2030 mendorong pemerintah dan sekolah untuk semakin memprioritaskan pendidikan lingkungan hidup di kurikulum Merdeka.",
      },
      {
        text: "Ekspansi ke Sekolah Lain se-Kabupaten Bandung",
        detail:
          "Model yang telah diuji di SDN Mekarbiru dapat direplikasi ke sekolah-sekolah lain dengan adaptasi konten lokal, membuka peluang kemitraan dinas pendidikan.",
      },
      {
        text: "Integrasi Kurikulum Merdeka (P5)",
        detail:
          "WEBSWAP sangat relevan dengan tema Proyek Penguatan Profil Pelajar Pancasila (P5) 'Gaya Hidup Berkelanjutan', menjadikannya alat bantu P5 yang siap pakai.",
      },
      {
        text: "Peluang Kolaborasi dengan Komunitas & NGO",
        detail:
          "Organisasi seperti Gerakan Indonesia Diet Kantong Plastik, ECOFUNOPOLIS, atau program Bank Sampah dapat menjadi mitra konten dan distribusi platform.",
      },
      {
        text: "Potensi Pengembangan Versi Native App",
        detail:
          "Konversi ke aplikasi Android/iOS dapat menjangkau lebih banyak siswa, terutama dengan dukungan program digitalisasi sekolah dari Kemendikbudristek.",
      },
      {
        text: "Penggunaan AI untuk Personalisasi Belajar",
        detail:
          "Integrasi rekomendasi berbasis AI dapat menyesuaikan tingkat kesulitan mini-game dan kuis secara adaptif sesuai kemajuan masing-masing siswa.",
      },
    ],
  },
  {
    key: "threat",
    label: "Ancaman",
    singkatan: "T — Threats",
    icon: AlertTriangle,
    color: "#7c3aed",
    bg: "linear-gradient(135deg,#faf5ff,#ede9fe)",
    border: "#ddd6fe",
    badgeBg: "#ede9fe",
    emoji: "🛡️",
    items: [
      {
        text: "Persaingan Platform Edukasi Digital",
        detail:
          "Platform seperti Quizizz, Wordwall, Kahoot!, dan Canva for Education menawarkan fitur serupa dengan ekosistem pengguna yang lebih besar dan pembaruan konten yang cepat.",
      },
      {
        text: "Kesenjangan Digital Antar Sekolah",
        detail:
          "Tidak semua sekolah mitra memiliki laboratorium komputer atau perangkat yang memadai. Disparitas infrastruktur digital menjadi hambatan adopsi yang merata.",
      },
      {
        text: "Risiko Keberlanjutan Pasca-Penelitian",
        detail:
          "Setelah penelitian skripsi selesai, keberlanjutan pemeliharaan, pembaruan konten, dan dukungan teknis platform perlu dijamin agar tidak berhenti berkembang.",
      },
      {
        text: "Perubahan Kebijakan Kurikulum",
        detail:
          "Revisi mendadak pada kurikulum nasional atau kebijakan penggunaan teknologi di sekolah dapat mempengaruhi relevansi dan legalitas penggunaan platform.",
      },
      {
        text: "Distraksi Digital pada Siswa",
        detail:
          "Penggunaan perangkat digital dalam pembelajaran berisiko dialihkan ke konten hiburan non-edukatif jika tidak diawasi guru, mengurangi efektivitas pembelajaran.",
      },
    ],
  },
];

function SwotCard({ section, isOpen, onToggle, index }: {
  section: SwotSection;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const Icon = section.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-3xl overflow-hidden shadow-sm"
      style={{ border: `1.5px solid ${section.border}`, background: section.bg }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
      >
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-2xl grid place-items-center shrink-0"
            style={{ background: section.badgeBg, border: `1.5px solid ${section.border}` }}
          >
            <Icon size={22} style={{ color: section.color }} />
          </div>
          <div>
            <div style={{ color: "#94a3b8", fontSize: 11, fontWeight: 600, letterSpacing: 0.8 }}>
              {section.singkatan}
            </div>
            <div style={{ color: "#0f172a", fontWeight: 800, fontSize: 18, marginTop: 2 }}>
              {section.emoji} {section.label}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span
            className="px-2.5 py-0.5 rounded-full text-xs font-bold"
            style={{ background: section.badgeBg, color: section.color, border: `1px solid ${section.border}` }}
          >
            {section.items.length} poin
          </span>
          {isOpen ? (
            <ChevronUp size={18} style={{ color: section.color }} />
          ) : (
            <ChevronDown size={18} style={{ color: section.color }} />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-6 pb-6 flex flex-col gap-3">
              <div className="h-px w-full" style={{ background: section.border }} />
              {section.items.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex gap-4 items-start p-4 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.6)", border: `1px solid ${section.border}` }}
                >
                  <div
                    className="w-7 h-7 rounded-xl grid place-items-center shrink-0 mt-0.5"
                    style={{ background: section.badgeBg, border: `1px solid ${section.border}` }}
                  >
                    <span style={{ color: section.color, fontWeight: 700, fontSize: 11 }}>{i + 1}</span>
                  </div>
                  <div>
                    <p style={{ color: "#0f172a", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                      {item.text}
                    </p>
                    <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.7 }}>{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SwotMatrix() {
  const labels = [
    { key: "strength", label: "Strengths", color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0", emoji: "💪", count: swotData.find(s => s.key === "strength")!.items.length },
    { key: "weakness", label: "Weaknesses", color: "#dc2626", bg: "#fff1f2", border: "#fecaca", emoji: "⚠️", count: swotData.find(s => s.key === "weakness")!.items.length },
    { key: "opportunity", label: "Opportunities", color: "#d97706", bg: "#fffbeb", border: "#fde68a", emoji: "🌟", count: swotData.find(s => s.key === "opportunity")!.items.length },
    { key: "threat", label: "Threats", color: "#7c3aed", bg: "#faf5ff", border: "#ddd6fe", emoji: "🛡️", count: swotData.find(s => s.key === "threat")!.items.length },
  ];
  return (
    <div className="grid grid-cols-2 gap-4">
      {labels.map((l, i) => (
        <motion.div
          key={l.key}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          className="rounded-2xl p-5 flex flex-col gap-2"
          style={{ background: l.bg, border: `1.5px solid ${l.border}` }}
        >
          <div className="text-3xl">{l.emoji}</div>
          <div style={{ color: l.color, fontWeight: 800, fontSize: 16 }}>{l.label}</div>
          <div
            className="w-fit px-2.5 py-0.5 rounded-full text-xs font-bold"
            style={{ background: "rgba(255,255,255,0.7)", color: l.color, border: `1px solid ${l.border}` }}
          >
            {l.count} poin
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function LampiranSwot() {
  const [openSections, setOpenSections] = useState<Set<SwotKey>>(new Set(["strength"]));

  const toggle = (key: SwotKey) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl p-8 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg,#f0fdf4 0%,#ecfdf5 50%,#f0f9ff 100%)",
          border: "1.5px solid #bbf7d0",
        }}
      >
        <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle,#34d399,transparent)" }} />
        <div className="relative z-10 flex items-start justify-between gap-6 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-2xl grid place-items-center"
                style={{ background: "linear-gradient(135deg,#16a34a,#0d9488)" }}>
                <FileText size={18} className="text-white" />
              </div>
              <span style={{ color: "#16a34a", fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase" }}>
                Analisis · Strategis
              </span>
            </div>
            <h1 style={{ color: "#0f172a", fontWeight: 800, fontSize: 28, lineHeight: 1.2, marginBottom: 10 }}>
              Analisis SWOT<br />
              <span style={{ color: "#16a34a" }}>WEBSWAP</span>
            </h1>
            <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.75, maxWidth: 520 }}>
              Analisis SWOT (Strengths, Weaknesses, Opportunities, Threats) terhadap media pembelajaran
              berbasis gamifikasi <strong>WEBSWAP</strong> yang dikembangkan untuk mendukung pendidikan
              lingkungan hidup siswa kelas 5 SD di SDN Mekarbiru, Kabupaten Bandung.
            </p>
          </div>
          <div className="shrink-0">
            <SwotMatrix />
          </div>
        </div>
      </motion.div>

      {/* SWOT Sections */}
      <div className="flex flex-col gap-4">
        {swotData.map((section, i) => (
          <SwotCard
            key={section.key}
            section={section}
            isOpen={openSections.has(section.key)}
            onToggle={() => toggle(section.key)}
            index={i}
          />
        ))}
      </div>

      {/* Strategic Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="rounded-3xl p-7"
        style={{ background: "#ffffff", border: "1.5px solid #e2e8f0" }}
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl grid place-items-center"
            style={{ background: "linear-gradient(135deg,#f0fdf4,#dcfce7)", border: "1.5px solid #bbf7d0" }}>
            <Target size={16} style={{ color: "#16a34a" }} />
          </div>
          <h3 style={{ color: "#0f172a", fontWeight: 800, fontSize: 17 }}>Kesimpulan Strategis</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              label: "SO — Kekuatan × Peluang",
              color: "#16a34a",
              bg: "#f0fdf4",
              border: "#bbf7d0",
              text: "Manfaatkan gamifikasi dan maskot lokal WEBSWAP untuk menjadi media P5 'Gaya Hidup Berkelanjutan' yang dominan di Kurikulum Merdeka, dan perluas adopsi ke SD se-Kabupaten Bandung.",
            },
            {
              label: "WO — Kelemahan × Peluang",
              color: "#d97706",
              bg: "#fffbeb",
              border: "#fde68a",
              text: "Kembangkan mode offline/PWA dan dashboard guru memanfaatkan dana hibah digitalisasi sekolah dari Kemendikbudristek untuk mengatasi keterbatasan akses internet.",
            },
            {
              label: "ST — Kekuatan × Ancaman",
              color: "#0891b2",
              bg: "#f0f9ff",
              border: "#bae6fd",
              text: "Tegaskan keunggulan kompetitif WEBSWAP melalui validasi akademik dan konteks lokal yang tidak dimiliki platform asing, sekaligus bangun komunitas pengguna yang aktif.",
            },
            {
              label: "WT — Kelemahan × Ancaman",
              color: "#7c3aed",
              bg: "#faf5ff",
              border: "#ddd6fe",
              text: "Bentuk tim pemeliharaan pasca-skripsi (kolaborasi mahasiswa PGSD berikutnya) dan diversifikasi konten agar platform tetap relevan saat kurikulum berubah.",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-4"
              style={{ background: s.bg, border: `1.5px solid ${s.border}` }}
            >
              <p style={{ color: s.color, fontWeight: 700, fontSize: 12, marginBottom: 6 }}>{s.label}</p>
              <p style={{ color: "#334155", fontSize: 13, lineHeight: 1.7 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Footer credit */}
      <div className="flex items-center justify-center gap-2 py-2">
        <Recycle size={13} style={{ color: "#16a34a" }} />
        <span style={{ color: "#94a3b8", fontSize: 12 }}>
          WEBSWAP · Analisis SWOT · Astri Ainun Najib · PGSD UPI · 2026
        </span>
      </div>
    </div>
  );
}
