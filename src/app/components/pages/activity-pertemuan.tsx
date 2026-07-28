import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Target,
  Users,
  Gamepad2,
  ClipboardList,
  MessageCircle,
  Lightbulb,
  ChevronRight,
  Star,
  Rocket,
} from "lucide-react";
import { useStore } from "../../store";

type PertemuanId = 1 | 2;

interface Kegiatan {
  fase: string;
  durasi: string;
  deskripsi: string;
  icon: any;
  color: string;
}

interface Pertemuan {
  id: PertemuanId;
  judul: string;
  tema: string;
  emoji: string;
  tujuan: string[];
  kegiatan: Kegiatan[];
  alat: string[];
  fiturApp: { label: string; tab: string; emoji: string; desc: string }[];
  tagColor: string;
  tagBg: string;
}

const PERTEMUAN: Pertemuan[] = [
  {
    id: 1,
    judul: "Pertemuan 1",
    tema: "Mengenal Jenis & Bahaya Sampah",
    emoji: "🔍",
    tagColor: "#065f46",
    tagBg: "#d1fae5",
    tujuan: [
      "Siswa dapat menyebutkan minimal 3 jenis sampah (organik, anorganik, B3)",
      "Siswa mampu menjelaskan dampak negatif membuang sampah sembarangan",
      "Siswa termotivasi untuk menjadi agen perubahan lingkungan di sekolah",
    ],
    kegiatan: [
      {
        fase: "Pembukaan",
        durasi: "10 menit",
        icon: Star,
        color: "#f59e0b",
        deskripsi:
          'Guru menyapa siswa dan mengajak bermain kuis hangat "sampah apa ini?" menggunakan foto nyata untuk pengkondisian belajar.',
      },
      {
        fase: "Asesmen Pengetahuan",
        durasi: "10 menit",
        icon: ClipboardList,
        color: "#a855f7",
        deskripsi:
          "Siswa mengerjakan Soal Awal (Pretest) via fitur Soal untuk mengetahui pemahaman dasar mereka tentang jenis-jenis sampah.",
      },
      {
        fase: "Kegiatan Inti",
        durasi: "15 menit",
        icon: BookOpen,
        color: "#3b82f6",
        deskripsi:
          "Guru menjelaskan 3 kelompok utama sampah (organik, anorganik, B3) melalui media Karakter Peduli Lingkungan. Siswa membaca artikel bahaya sampah plastik.",
      },
      {
        fase: "Zona Bermain",
        durasi: "15 menit",
        icon: Gamepad2,
        color: "#16a34a",
        deskripsi:
          'Siswa bermain game interaktif "Detektif Taman" secara mandiri untuk berlatih mengelompokkan sampah sesuai jenisnya.',
      },
      {
        fase: "Refleksi & Penutup",
        durasi: "10 menit",
        icon: CheckCircle2,
        color: "#8b5cf6",
        deskripsi:
          "Siswa berbagi 1 hal baru yang dipelajari hari ini. Guru memberikan apresiasi dan tugas mengamati 3 benda sampah di sekitar rumah sebelum pertemuan berikutnya.",
      },
    ],
    alat: [
      "Proyektor / layar",
      "WEBSWAP di laptop/tablet",
      "Foto sampah nyata",
      "Lembar refleksi",
    ],
    fiturApp: [
      {
        label: "Soal",
        tab: "asesmen",
        emoji: "🧭",
        desc: "Soal Awal (Pretest) pengetahuan awal",
      },
      {
        label: "Karakter Peduli Lingkungan",
        tab: "pojok",
        emoji: "🌿",
        desc: "Bahan bacaan jenis sampah",
      },
      {
        label: "Zona Bermain",
        tab: "zona",
        emoji: "🎮",
        desc: "Game Detektif Taman",
      },
    ],
  },
  {
    id: 2,
    judul: "Pertemuan 2",
    tema: "Teknik Pemilahan & Aksi Nyata",
    emoji: "♻️",
    tagColor: "#1e40af",
    tagBg: "#dbeafe",
    tujuan: [
      "Siswa mampu memilah sampah ke dalam kategori yang tepat dengan akurasi ≥80%",
      "Siswa dapat membuat rencana aksi pemilahan sampah di kelas/rumah",
      "Siswa berkolaborasi dalam kelompok untuk menyelesaikan Tugas Siswa",
    ],
    kegiatan: [
      {
        fase: "Pembukaan & Apersepsi",
        durasi: "10 menit",
        icon: Star,
        color: "#f59e0b",
        deskripsi:
          "Review capaian materi sebelumnya melalui Papan Skor, serta mengulas tantangan atau foto temuan sampah yang dibawa siswa dari rumah.",
      },
      {
        fase: "Pembelajaran Teknik",
        durasi: "15 menit",
        icon: BookOpen,
        color: "#3b82f6",
        deskripsi:
          "Guru memperagakan teknik memilah sampah organik, anorganik, dan B3 dengan benar beserta sistem pengolahan lanjutannya (komposter & bank sampah).",
      },
      {
        fase: "Simulasi Bermain",
        durasi: "10 menit",
        icon: Gamepad2,
        color: "#06b6d4",
        deskripsi:
          'Siswa berlatih memilah dengan cepat melalui game "Hujan Sampah" atau "Balap Pemilah" secara tim di WEBSWAP.',
      },
      {
        fase: "Kolaborasi Proyek",
        durasi: "15 menit",
        icon: Rocket,
        color: "#16a34a",
        deskripsi:
          "Siswa berkumpul dalam kelompok (4–5 orang) untuk merancang Poster Kampanye Pemilahan Sampah pada fitur Tugas Siswa (menentukan gagasan utama & pembagian tugas).",
      },
      {
        fase: "Diskusi & Penutup",
        durasi: "10 menit",
        icon: MessageCircle,
        color: "#8b5cf6",
        deskripsi:
          'Diskusi interaktif di kelas: "Apa tantangan terbesar memilah sampah di rumah?" Siswa menulis umpan balik dan guru memberikan pengarahan tugas mandiri.',
      },
    ],
    alat: [
      "WEBSWAP di laptop/tablet",
      "Sampah contoh (3 jenis)",
      "Tong sampah berwarna",
      "Lembar kerja proyek",
    ],
    fiturApp: [
      {
        label: "Eco Quiz",
        tab: "kuis",
        emoji: "❓",
        desc: "Latihan pilah sampah interaktif",
      },
      {
        label: "Tugas Siswa",
        tab: "proyek",
        emoji: "🎨",
        desc: "Mulai poster lingkungan",
      },
      {
        label: "Diskusi",
        tab: "diskusi",
        emoji: "💬",
        desc: "Forum tanya jawab kelas",
      },
    ],
  },
];

export function ActivitySection() {
  const [active, setActive] = useState<PertemuanId>(1);
  const { setTab } = useStore();
  const pertemuan = PERTEMUAN.find((p) => p.id === active)!;

  return (
    <div className="rounded-3xl bg-white border border-emerald-100 shadow-md overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-5 pb-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1.1,
                  color: "#16a34a",
                  textTransform: "uppercase",
                }}
              >
                Activity
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span style={{ fontSize: 11, color: "#6ee7b7", fontWeight: 600 }}>
                Panduan Guru
              </span>
            </div>
            <div style={{ fontWeight: 800, fontSize: 18, color: "#1f5132" }}>
              Modul Ajar
            </div>
          </div>
          <motion.div
            className="text-4xl"
            animate={{ rotate: [0, 8, -8, 0], y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            {pertemuan.emoji}
          </motion.div>
        </div>

        {/* Pertemuan tabs */}
        <div className="flex gap-2">
          {PERTEMUAN.map((p) => (
            <motion.button
              key={p.id}
              onClick={() => setActive(p.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="relative px-5 py-2.5 rounded-t-2xl flex items-center gap-2 transition-all"
              style={{
                fontSize: 13,
                fontWeight: 700,
                background: active === p.id ? "#f0fdf4" : "transparent",
                color: active === p.id ? "#065f46" : "#9ca3af",
                borderTop:
                  active === p.id
                    ? "2px solid #34d399"
                    : "2px solid transparent",
                borderLeft:
                  active === p.id
                    ? "1px solid #d1fae5"
                    : "1px solid transparent",
                borderRight:
                  active === p.id
                    ? "1px solid #d1fae5"
                    : "1px solid transparent",
              }}
            >
              <span>{p.emoji}</span>
              <span>{p.judul}</span>
              {active === p.id && (
                <motion.span
                  layoutId="tab-dot"
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="p-6 space-y-5"
          style={{ background: "#f0fdf4" }}
        >
          {/* Tema badge + judul */}
          <div className="flex items-start gap-3">
            <span
              className="px-3 py-1 rounded-full"
              style={{
                fontSize: 11,
                fontWeight: 700,
                background: pertemuan.tagBg,
                color: pertemuan.tagColor,
              }}
            >
              {pertemuan.judul}
            </span>
            <div
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: "#1f5132",
                lineHeight: 1.3,
              }}
            >
              {pertemuan.tema}
            </div>
          </div>

          {/* Tujuan Pembelajaran */}
          <div className="rounded-2xl bg-white border border-emerald-100 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Target size={15} className="text-emerald-600" />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#065f46" }}>
                Tujuan Pembelajaran
              </span>
            </div>
            <ul className="space-y-2">
              {pertemuan.tujuan.map((t, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-2.5"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <span
                    className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 grid place-items-center flex-shrink-0"
                    style={{ fontSize: 11, fontWeight: 800, color: "#059669" }}
                  >
                    {i + 1}
                  </span>
                  <span
                    style={{ fontSize: 13, color: "#374151", lineHeight: 1.5 }}
                  >
                    {t}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Kegiatan Pembelajaran */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock size={14} className="text-emerald-600" />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#065f46" }}>
                Alur Kegiatan
              </span>
              <span
                className="ml-auto"
                style={{ fontSize: 11, color: "#9ca3af" }}
              >
                Total 60 menit
              </span>
            </div>
            <div className="space-y-3">
              {pertemuan.kegiatan.map((k, i) => {
                const Icon = k.icon;
                return (
                  <motion.div
                    key={k.fase}
                    className="rounded-2xl bg-white border border-emerald-100 p-4 flex gap-4"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: i * 0.1,
                      type: "spring",
                      stiffness: 280,
                    }}
                    whileHover={{
                      scale: 1.01,
                      boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-2xl grid place-items-center flex-shrink-0 shadow-sm"
                      style={{ background: `${k.color}18` }}
                    >
                      <Icon size={18} style={{ color: k.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: "#1f5132",
                          }}
                        >
                          {k.fase}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5"
                          style={{
                            fontSize: 10,
                            fontWeight: 600,
                            background: `${k.color}15`,
                            color: k.color,
                          }}
                        >
                          {k.durasi}
                        </span>
                      </div>
                      <p
                        style={{
                          fontSize: 12,
                          color: "#4b5563",
                          lineHeight: 1.6,
                        }}
                      >
                        {k.deskripsi}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Two-column bottom */}
          <div className="grid grid-cols-2 gap-4">
            {/* Alat & Bahan */}
            <div className="rounded-2xl bg-white border border-emerald-100 p-4">
              <div className="flex items-center gap-2 mb-3">
                <span style={{ fontSize: 12 }}>🧰</span>
                <span
                  style={{ fontSize: 12, fontWeight: 700, color: "#065f46" }}
                >
                  Alat & Bahan
                </span>
              </div>
              <ul className="space-y-1.5">
                {pertemuan.alat.map((a, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span style={{ fontSize: 12, color: "#374151" }}>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fitur App */}
            <div className="rounded-2xl bg-white border border-emerald-100 p-4">
              <div className="flex items-center gap-2 mb-3">
                <span style={{ fontSize: 12 }}>📱</span>
                <span
                  style={{ fontSize: 12, fontWeight: 700, color: "#065f46" }}
                >
                  Fitur WEBSWAP
                </span>
              </div>
              <div className="space-y-2">
                {pertemuan.fiturApp.map((f) => (
                  <motion.button
                    key={f.label}
                    onClick={() => setTab(f.tab as any)}
                    className="w-full text-left rounded-xl bg-emerald-50 border border-emerald-100 px-3 py-2 flex items-center gap-2.5"
                    whileHover={{ scale: 1.03, x: 3 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span style={{ fontSize: 16 }}>{f.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#1f5132",
                        }}
                      >
                        {f.label}
                      </div>
                      <div style={{ fontSize: 10, color: "#6b7280" }}>
                        {f.desc}
                      </div>
                    </div>
                    <ChevronRight
                      size={12}
                      className="text-emerald-400 flex-shrink-0"
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* CTA: next pertemuan */}
          {active < 2 && (
            <motion.button
              onClick={() => setActive((active + 1) as PertemuanId)}
              className="w-full rounded-2xl py-3 flex items-center justify-center gap-2 text-white"
              style={{
                background: "linear-gradient(135deg,#34d399,#059669)",
                fontSize: 13,
                fontWeight: 700,
                boxShadow: "0 4px 0 rgba(5,150,105,0.3)",
              }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98, y: 0 }}
            >
              Lanjut ke Pertemuan {active + 1} <ChevronRight size={16} />
            </motion.button>
          )}
          {active === 2 && (
            <div className="text-center rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-50 border border-amber-200 py-4 px-5">
              <div className="text-2xl mb-1">🎉</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#92400e" }}>
                Rangkaian pembelajaran selesai!
              </div>
              <div style={{ fontSize: 11, color: "#b45309" }}>
                Siswa sudah melewati 2 pertemuan penuh bersama WEBSWAP.
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
