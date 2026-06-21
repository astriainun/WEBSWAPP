import { useState } from "react";
import { motion } from "motion/react";
import { useStore } from "../../store";
import { useNavTheme } from "../../nav-theme-context";
import { Leaf, ArrowLeft, Check, Lightbulb, Quote, Music2, BookOpen, Star, Heart, Droplet, Zap } from "lucide-react";
import sertaSowieImg from "../../../imports/SOWIE.webp";

type Category = "umum" | "kiat" | "quotes" | "pantun" | "avatar";

type Item = {
  id: string;
  title: string;
  emoji: string;
  body: string[];
};

function renderPojokIcon(id: string) {
  switch (id) {
    case "u1": // Mengapa Bumi Perlu Kita Jaga
    case "q2": // Bumi Pinjaman
      return (
        <svg className="w-16 h-16 drop-shadow-md transform hover:rotate-6 transition-transform" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="40" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2.5" />
          <path d="M30 35 C25 45 42 48 38 65 C45 68 55 58 60 72 C68 70 78 55 74 40 C68 32 50 36 46 25 C40 22 35 28 30 35 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1" />
          <path d="M52 30 C58 32 60 38 58 42 C54 44 50 40 52 30 Z" fill="#4ade80" />
          <ellipse cx="50" cy="50" rx="46" ry="12" stroke="white" strokeWidth="3" opacity="0.8" transform="rotate(-15 50 50)" />
          <circle cx="70" cy="22" r="3" fill="#fef08a" />
          <circle cx="20" cy="78" r="2" fill="#fff" />
        </svg>
      );
    case "u2": // Jenis Sampah di Sekitar Kita
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="42" fill="#e6fbf2" stroke="#10b981" strokeWidth="3.5" />
          <path d="M50 20 L65 35 L55 35 C55 45 45 55 35 55 L35 48 C42 48 48 42 48 35 L38 35 Z" fill="#10b981" />
          <path d="M50 80 L35 65 L45 65 C45 55 55 45 65 45 L65 52 C58 52 52 58 52 65 L62 65 Z" fill="#059669" />
          <circle cx="50" cy="50" r="4" fill="#fbbf24" />
        </svg>
      );
    case "u3": // Air Bersih itu Berharga
    case "p2": // Pantun Hemat Air
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <ellipse cx="50" cy="78" rx="32" ry="11" fill="#e0f2fe" opacity="0.8" />
          <path d="M50 15 C50 15 22 52 22 66 C22 80 78 80 78 66 C78 52 50 15 50 15 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
          <path d="M42 55 C38 60 38 70 48 70" stroke="white" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
          {/* Dripping faucet joint decoration */}
          <circle cx="50" cy="18" r="4.5" fill="#0284c7" />
        </svg>
      );
    case "u4": // Pohon = Pahlawan Udara
    case "p3": // Pantun Tanam Pohon
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <rect x="45" y="58" width="10" height="24" rx="3.5" fill="#78350f" stroke="#451a03" strokeWidth="1" />
          <circle cx="50" cy="40" r="25" fill="#22c55e" stroke="#15803d" strokeWidth="3" />
          <circle cx="35" cy="44" r="16" fill="#16a34a" />
          <circle cx="65" cy="42" r="16" fill="#15803d" />
          <circle cx="44" cy="28" r="12" fill="#4ade80" />
          <circle cx="56" cy="30" r="12" fill="#86efac" />
        </svg>
      );
    case "k1": // 5 Kiat Hemat Energi
      return (
        <svg className="w-16 h-16 drop-shadow-md animate-pulse" viewBox="0 0 100 100" fill="none">
          <rect x="42" y="70" width="16" height="15" fill="#64748b" rx="2" stroke="#475569" strokeWidth="1.5" />
          <path d="M50 15 C30 15 25 35 25 48 C25 60 40 68 40 75 L60 75 C60 68 75 60 75 48 C75 35 70 15 50 15 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="3.5" />
          <path d="M38 42 L62 42" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <line x1="50" y1="5" x2="50" y2="10" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="16" y1="36" x2="22" y2="39" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="84" y1="36" x2="78" y2="39" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case "k2": // 5 Kiat Kurangi Sampah Plastik
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <rect x="25" y="32" width="50" height="50" rx="6" fill="#ea580c" stroke="#c2410c" strokeWidth="3" />
          <path d="M35 32 C35 15 65 15 65 32" stroke="#c2410c" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          {/* Earth icon stitched */}
          <circle cx="50" cy="56" r="11" fill="#1ebd61" />
          <path d="M43 56 Q50 48 57 56" stroke="white" strokeWidth="2" fill="none" />
        </svg>
      );
    case "k3": // Kiat Memilah Sampah di Rumah
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <rect x="15" y="35" width="20" height="45" rx="4" fill="#ef4444" stroke="#b91c1c" strokeWidth="2.5" />
          <rect x="40" y="35" width="20" height="45" rx="4" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2.5" />
          <rect x="65" y="35" width="20" height="45" rx="4" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
          <circle cx="25" cy="45" r="4" fill="white" opacity="0.4" />
          <circle cx="50" cy="45" r="4" fill="white" opacity="0.4" />
          <circle cx="75" cy="45" r="4" fill="white" opacity="0.4" />
        </svg>
      );
    case "k4": // Kiat Jadi Sahabat Bumi di Sekolah
    case "p5": // Pantun SDN mekarbiru
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <rect x="15" y="42" width="70" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          <path d="M10 42 L50 16 L90 42 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="3.5" />
          <rect x="42" y="60" width="16" height="26" rx="2" fill="#d97706" />
          <circle cx="50" cy="32" r="7" fill="white" stroke="#64748b" strokeWidth="2.5" />
        </svg>
      );
    case "q1": // Tindakan Kecil
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <ellipse cx="50" cy="80" rx="34" ry="12" fill="#78350f" />
          <path d="M50 80 L50 36" stroke="#047857" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M50 58 C35 52 30 38 30 38 C30 38 44 42 50 52" fill="#10b981" stroke="#047857" strokeWidth="1.5" />
          <path d="M50 48 C65 42 70 28 70 28 C70 28 56 32 50 42" fill="#34d399" stroke="#059669" strokeWidth="1.5" />
          <circle cx="34" cy="24" r="3" fill="#fbbf24" className="animate-ping" />
        </svg>
      );
    case "q3": // Mulai Dari Diri
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <path d="M50 10 L54 36 L80 40 L54 44 L50 70 L46 44 L20 40 L46 36 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="3" />
          <path d="M72 60 L74 72 L86 74 L74 76 L72 88 L70 76 L58 74 L70 72 Z" fill="#f59e0b" />
          <circle cx="30" cy="65" r="4.5" fill="#06b6d4" />
        </svg>
      );
    case "q4": // Tanggung Jawab
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <path d="M50 85 C50 85 15 55 15 35 C15 20 28 12 40 22 C50 30 50 30 50 30 C50 30 50 30 60 22 C72 12 85 20 85 35 C85 55 50 85 50 85 Z" fill="#10b981" stroke="#047857" strokeWidth="4" />
          <path d="M30 30 C25 35 25 45 30 50" stroke="white" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
        </svg>
      );
    case "q5": // Tanam Hari Ini
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <rect x="30" y="60" width="40" height="25" rx="5" fill="#ea580c" stroke="#c2410c" strokeWidth="3" />
          <ellipse cx="50" cy="60" rx="20" ry="5" fill="#c2410c" />
          <path d="M50 60 C36 44 32 32 50 18 C68 32 64 44 50 60 Z" fill="#0d9488" stroke="#115e59" strokeWidth="2.5" />
          <path d="M44 48 C38 42 38 36 46 34" stroke="white" strokeWidth="2.5" fill="none" opacity="0.7" />
        </svg>
      );
    case "p1": // Pantun Pilah Sampah
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <circle cx="30" cy="72" r="11" fill="#c084fc" stroke="#7e22ce" strokeWidth="2.5" />
          <circle cx="68" cy="62" r="11" fill="#f472b6" stroke="#be185d" strokeWidth="2.5" />
          <path d="M41 72 L41 24 L79 14 L79 62" stroke="#7e22ce" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M41 36 L79 26" stroke="#be185d" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "p4": // Pantun Anti Buang Sembarangan
      return (
        <svg className="w-16 h-16 drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="38" fill="none" stroke="#ef4444" strokeWidth="8" />
          <line x1="22" y1="22" x2="78" y2="78" stroke="#ef4444" strokeWidth="8" />
          <rect x="42" y="32" width="16" height="36" rx="4" fill="#a1a1aa" opacity="0.8" />
        </svg>
      );
    default:
      return null;
  }
}

const CONTENT: Record<Category, { label: string; icon: any; color: string; intro: string; items: Item[] }> = {
  umum: {
    label: "Pengetahuan Umum",
    icon: BookOpen,
    color: "from-emerald-200 to-emerald-50",
    intro: "Hal-hal penting tentang lingkungan yang perlu kamu tahu sebagai pahlawan hijau 🌱",
    items: [
      {
        id: "u1",
        title: "Mengapa Bumi Perlu Kita Jaga?",
        emoji: "🌍",
        body: [
          "Bumi adalah satu-satunya rumah bagi manusia, hewan, dan tumbuhan.",
          "Setiap sampah plastik bisa bertahan ratusan tahun dan mencemari tanah & laut.",
          "Tindakan kecilmu — mematikan keran, memungut sampah — membuat perbedaan besar bagi masa depan.",
        ],
      },
      {
        id: "u2",
        title: "Jenis Sampah di Sekitar Kita",
        emoji: "♻️",
        body: [
          "Organik: sisa makanan, daun, kulit buah — bisa jadi kompos.",
          "Anorganik: plastik, kaleng, botol — bisa didaur ulang.",
          "B3 (Berbahaya): baterai, lampu, obat — harus dipisah supaya tidak meracuni tanah & air.",
        ],
      },
      {
        id: "u3",
        title: "Air Bersih itu Berharga",
        emoji: "💧",
        body: [
          "Hanya sebagian kecil air di bumi yang bisa diminum.",
          "Mematikan keran saat menyikat gigi menghemat lebih dari 6 liter air per hari.",
          "Air kotor membuat ikan & tumbuhan air mati. Jagalah sungai & selokan tetap bersih!",
        ],
      },
      {
        id: "u4",
        title: "Pohon = Pahlawan Udara",
        emoji: "🌳",
        body: [
          "Satu pohon dewasa bisa memberi oksigen untuk 2 orang per hari.",
          "Menanam pohon = menabung udara bersih untuk masa depan.",
          "Jangan pernah merusak tanaman di sekolah, taman, atau jalan.",
        ],
      },
    ],
  },
  kiat: {
    label: "Kiat-Kiat Hijau",
    icon: Lightbulb,
    color: "from-amber-200 to-amber-50",
    intro: "Tips sederhana yang bisa kamu lakukan SETIAP HARI di rumah & sekolah ✨",
    items: [
      {
        id: "k1",
        title: "5 Kiat Hemat Energi",
        emoji: "💡",
        body: [
          "Matikan lampu kalau ruangan kosong.",
          "Cabut charger HP setelah selesai.",
          "Buka jendela siang hari, kurangi pakai AC/kipas.",
          "Pakai tangga, bukan lift, untuk lantai dekat.",
          "Tutup kulkas rapat-rapat.",
        ],
      },
      {
        id: "k2",
        title: "5 Kiat Kurangi Sampah Plastik",
        emoji: "🛍️",
        body: [
          "Bawa botol minum sendiri ke sekolah.",
          "Bawa tas kain saat belanja dengan ibu.",
          "Tolak sedotan plastik — minum langsung dari gelas.",
          "Bekal pakai kotak makan, bukan styrofoam.",
          "Pisahkan sampah plastik untuk didaur ulang.",
        ],
      },
      {
        id: "k3",
        title: "Kiat Memilah Sampah di Rumah",
        emoji: "🗑️",
        body: [
          "Sediakan 3 wadah: organik (hijau), anorganik (kuning), B3 (merah).",
          "Cuci botol/kaleng dulu sebelum dibuang ke wadah daur ulang.",
          "Sisa sayur & kulit buah → bisa dibuat kompos di pot.",
          "Baterai bekas kumpulkan di toples khusus, jangan campur.",
        ],
      },
      {
        id: "k4",
        title: "Kiat Jadi Sahabat Bumi di Sekolah",
        emoji: "🏫",
        body: [
          "Datang lebih awal, ikut piket dengan tulus.",
          "Pungut satu sampah setiap hari (tantangan #1Hari1Sampah).",
          "Ajak teman ikut bawa botol minum.",
          "Rawat tanaman di pot kelas — siram & ngobrol dengannya 🌿",
        ],
      },
    ],
  },
  quotes: {
    label: "Quotes Inspirasi",
    icon: Quote,
    color: "from-sky-200 to-sky-50",
    intro: "Kata-kata pendek dari para pahlawan lingkungan untuk membakar semangatmu 🔥",
    items: [
      {
        id: "q1",
        title: "Tindakan Kecil",
        emoji: "🌱",
        body: [
          "“Kita tidak perlu menjadi pahlawan hebat untuk menyelamatkan dunia. Cukup pungut satu sampah hari ini.” — Sowie",
        ],
      },
      {
        id: "q2",
        title: "Bumi Pinjaman",
        emoji: "🌍",
        body: [
          "“Bumi ini bukan warisan dari nenek moyang kita, melainkan pinjaman dari anak cucu kita.” — Pepatah Indian",
        ],
      },
      {
        id: "q3",
        title: "Mulai dari Diri",
        emoji: "✨",
        body: [
          "“Jadilah perubahan yang ingin kamu lihat di dunia.” — Mahatma Gandhi",
        ],
      },
      {
        id: "q4",
        title: "Tanggung Jawab",
        emoji: "💚",
        body: [
          "“Tidak ada planet B. Bumi adalah rumah satu-satunya.” — Pesan WEBSWAP untuk anak Indonesia",
        ],
      },
      {
        id: "q5",
        title: "Tanam Hari Ini",
        emoji: "🌳",
        body: [
          "“Waktu terbaik menanam pohon adalah 20 tahun lalu. Waktu terbaik kedua adalah hari ini.” — Pepatah Tiongkok",
        ],
      },
    ],
  },
  pantun: {
    label: "Pantun Lingkungan",
    icon: Music2,
    color: "from-rose-200 to-rose-50",
    intro: "Pantun ceria untuk diingat sambil bermain — biar peduli lingkungan jadi kebiasaan! 🎵",
    items: [
      {
        id: "p1",
        title: "Pantun Pilah Sampah",
        emoji: "🎶",
        body: [
          "Pergi ke pasar membeli ketan,",
          "Ketan dibungkus daun pisang.",
          "Ayo pilah sampah dengan teman,",
          "Bumi kita jadi terang benderang.",
        ],
      },
      {
        id: "p2",
        title: "Pantun Hemat Air",
        emoji: "💧",
        body: [
          "Burung kakak tua hinggap di jendela,",
          "Nenek sudah tua giginya tinggal dua.",
          "Matikan keran jangan tertawa,",
          "Hemat air pahala besarnya.",
        ],
      },
      {
        id: "p3",
        title: "Pantun Tanam Pohon",
        emoji: "🌳",
        body: [
          "Pagi hari pergi ke kebun,",
          "Sambil membawa cangkul dan ember.",
          "Mari bersama menanam pohon,",
          "Udara segar tidak akan ngambek.",
        ],
      },
      {
        id: "p4",
        title: "Pantun Anti Buang Sembarangan",
        emoji: "🚯",
        body: [
          "Anak ayam turun sepuluh,",
          "Mati satu tinggal sembilan.",
          "Sampah dibuang janganlah jauh,",
          "Tempat sampah sudah disediakan.",
        ],
      },
      {
        id: "p5",
        title: "Pantun Kelas V SDN MEKARBIRU",
        emoji: "🏫",
        body: [
          "Buah mangga dijual di pasar,",
          "Pasar ramai pagi dan sore.",
          "Anak Mekarbiru rajin belajar,",
          "Peduli bumi sampai tua nanti.",
        ],
      },
    ],
  },
  avatar: {
    label: "Avatar Sowie",
    icon: Star,
    color: "from-sky-200 to-sky-50",
    intro: "Sowie si burung hantu akan menemani belajarmu!",
    items: [],
  },
};

const CATEGORIES: Category[] = ["umum", "kiat", "quotes", "pantun", "avatar"];

export function PojokPintar() {
  const { addXP } = useStore();
  const [cat, setCat] = useState<Category>("umum");
  const [open, setOpen] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<string[]>([]);

  const data = CONTENT[cat];
  const CatIcon = data.icon;

  function markRead(id: string) {
    if (readIds.includes(id)) return;
    setReadIds((r) => [...r, id]);
    addXP(10, "Selesai membaca");
  }

  const { theme } = useNavTheme();

  if (open) {
    const item = data.items.find((x) => x.id === open);
    if (!item) {
      setOpen(null);
      return null;
    }
    const isRead = readIds.includes(item.id);
    return (
      <div className="rounded-[36px] bg-white border-4 p-6 md:p-8 shadow-xl max-w-xl mx-auto relative overflow-hidden" style={{ borderColor: theme.cardBorder }}>
        {/* Dynamic back decoration lines */}
        <div className="absolute inset-x-0 top-0 h-2" style={{ background: theme.accentGradient }} />
        
        <button onClick={() => setOpen(null)} className="flex items-center gap-1.5 font-black mb-4 group transition-colors hover:opacity-80" style={{ fontSize: 13, color: theme.headingColor }}>
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Kembali ke {data.label}
        </button>
        <div className="rounded-3xl p-6 mb-5 flex items-center gap-4 border-2 shadow-[0_8px_0_rgba(0,0,0,0.04)]" style={{ background: theme.accentGradient, borderColor: theme.cardBorder }}>
          <div className="shrink-0 bg-white p-2.5 rounded-2xl shadow-sm">
            {renderPojokIcon(item.id)}
          </div>
          <div>
            <div className="font-black text-white" style={{ fontSize: 20, lineHeight: 1.2 }}>{item.title}</div>
            <div className="font-bold text-xs mt-1 uppercase tracking-wider text-white/80">{data.label}</div>
          </div>
        </div>
        <div className="space-y-4 bg-slate-50 p-5 rounded-3xl border shadow-inner" style={{ borderColor: theme.cardBorder }}>
          {item.body.map((p, i) => (
            <p key={i} className="leading-relaxed font-bold text-sm flex items-start gap-2.5" style={{ color: theme.headingColor }}>
              <span className="text-lg mt-0.5" style={{ color: theme.accentColor }}>•</span>
              <span>{p}</span>
            </p>
          ))}
        </div>
        <button
          onClick={() => markRead(item.id)}
          disabled={isRead}
          className={`mt-6 w-full rounded-2xl py-4 flex items-center justify-center gap-2 active:translate-y-1 active:shadow-none transition-all ${
            isRead ? "bg-slate-100 text-slate-500 border-2 border-slate-200" : "text-white"
          }`}
          style={{ 
            fontSize: 14, fontWeight: 900,
            background: isRead ? undefined : theme.accentGradient,
            boxShadow: isRead ? 'none' : `0 6px 0 ${theme.mascotGlow.match(/rgba\([^)]+\)/)?.[0] || 'rgba(0,0,0,0.2)'}`
          }}
        >
          {isRead ? <><Check size={18} strokeWidth={3} /> Sudah Selesai Dibaca</> : "Tandai Selesai Membaca (+10 XP)"}
        </button>
      </div>
    );
  }

  const totalItems = CATEGORIES.reduce((n, c) => n + CONTENT[c].items.length, 0);

  return (
    <div className="rounded-[40px] bg-white p-6 md:p-8 border-4 shadow-xl" style={{ borderColor: theme.cardBorder }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-3 border-b-2 border-dashed pb-3" style={{ borderColor: theme.cardBorder }}>
        <div className="flex items-center gap-2.5 font-black text-2xl" style={{ color: theme.headingColor }}>
          <Leaf size={24} className="animate-bounce" style={{ color: theme.accentColor }} /> Pojok Karakter Peduli Lingkungan
        </div>
        <span className="bg-slate-100 text-slate-800 border-2 rounded-2xl px-3.5 py-1.5 font-black text-xs shrink-0 self-start sm:self-center shadow-sm" style={{ borderColor: theme.cardBorder }}>
          📚 {readIds.length}/{totalItems} Dibaca
        </span>
      </div>
      <div className="font-semibold text-sm leading-relaxed mb-4" style={{ color: theme.headingColor }}>
        Mari kembangkan kebiasaan baik dengan mempelajari fakta, kiat-kiat hijau ceria, kutipan inspiratif, dan pantun pahlawan lingkungan! 🌱
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {CATEGORIES.map((c) => {
          const Icon = CONTENT[c].icon;
          const active = cat === c;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-xl px-4 py-2 border-2 flex items-center gap-1.5 transition-all text-xs font-black ${
                active ? "text-white shadow-md transform -translate-y-0.5" : "bg-white text-slate-800 border-slate-100 hover:bg-slate-50"
              }`}
              style={active ? { background: theme.accentGradient, borderColor: theme.cardBorder } : {}}
            >
              <Icon size={14} className={active ? "animate-spin" : ""} style={{ animationDuration: "3s" }} /> {CONTENT[c].label}
            </button>
          );
        })}
      </div>

      <div className={`rounded-3xl p-4.5 mt-4 flex items-center gap-3.5 border-2 shadow-sm`} style={{ background: theme.accentGradient, borderColor: theme.cardBorder, color: 'white' }}>
        <div className="bg-white p-2 rounded-xl shadow-sm shrink-0">
          <CatIcon size={18} style={{ color: theme.accentColor }} />
        </div>
        <div className="font-extrabold text-xs">{data.intro}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
        {cat === "avatar" ? (
          <div className="col-span-1 sm:col-span-2 flex flex-col items-center justify-center bg-white rounded-[32px] p-8 border-4 min-h-[300px]" style={{ borderColor: theme.cardBorder }}>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-40 h-40 md:w-56 md:h-56 relative"
            >
              <div className="absolute -bottom-2 w-full h-4 bg-black/10 blur-md rounded-full" />
              <img src={sertaSowieImg} alt="Avatar Sowie" className="w-full h-full object-contain filter drop-shadow-xl" />
            </motion.div>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 bg-white border-2 shadow-sm p-4 rounded-2xl relative max-w-sm w-full"
              style={{ borderColor: theme.cardBorder }}
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t-2 border-l-2 transform rotate-45" style={{ borderColor: theme.cardBorder }} />
              <p className="font-bold text-center text-sm md:text-base leading-relaxed relative z-10" style={{ color: theme.headingColor }}>
                “Halo Eco Hero! Terus semangat belajar dan mengumpulkan XP untuk selamatkan bumi kita ya!”
              </p>
            </motion.div>
          </div>
        ) : (
          data.items.map((a) => (
            <motion.button
              key={a.id}
              whileHover={{ y: -6, rotateZ: 1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setOpen(a.id)}
              className="text-left rounded-[28px] p-5 md:p-6 border-2 transition-all duration-300"
              style={{ background: 'white', borderColor: theme.cardBorder, boxShadow: `0 8px 0 ${theme.mascotGlow.match(/rgba\([^)]+\)/)?.[0] || 'rgba(0,0,0,0.1)'}` }}
            >
              {readIds.includes(a.id) && (
                <span className="absolute top-4 right-4 text-white rounded-full w-7 h-7 grid place-items-center shadow-md animate-pulse border-2 border-white" style={{ background: theme.accentGradient }}>
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
              <div className="mb-3.5 bg-white p-2.5 rounded-2xl inline-block shadow-sm border border-slate-100">
                {renderPojokIcon(a.id)}
              </div>
              <div className="font-black" style={{ fontSize: 16, lineHeight: "tight", color: theme.headingColor }}>{a.title}</div>
              <div className="font-bold mt-1.5 line-clamp-2 leading-relaxed" style={{ fontSize: 12, color: theme.headingColor, opacity: 0.8 }}>{a.body[0]}</div>
            </motion.button>
          ))
        )}
      </div>
    </div>
  );
}
