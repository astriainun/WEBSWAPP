import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import {
  ArrowLeft,
  CheckCircle,
  Leaf,
  PenTool,
  ClipboardEdit,
} from "lucide-react";
import { useNavTheme } from "../../nav-theme-context";

const ESSAY_QUESTIONS = [
  {
    id: "q1",
    type: "Menganalisis - C4",
    cerita:
      "Zaki sedang melaksanakan tugas piket kelas. Ia menyapu sisa roti, gelas plastik bekas minuman, dan menemukan sebuah baterai jam dinding bekas. Zaki berniat membuang ketiga benda tersebut secara bersamaan ke dalam satu tempat sampah di depan kelas.",
    tanya:
      "Berdasarkan pengelompokan jenis sampah (Organik, Anorganik, dan B3), jelaskan mengapa tindakan Zaki tersebut kurang tepat! Uraikan pula bahaya yang dapat terjadi pada tanah dan air di lingkungan sekolah jika baterai bekas dibuang sembarangan!",
  },
  {
    id: "q2",
    type: "Mengevaluasi - C5",
    cerita:
      'Di sekolahmu terdapat tiga jenis tempat sampah, yaitu tempat sampah Hijau (Organik), Kuning (Anorganik), dan Merah (B3). Suatu hari, seorang teman membuang kaleng bekas obat nyamuk ke tempat sampah Hijau. Ia berkata, "Tidak apa-apa dibuang ke sini, kalengnya sudah kosong, kok!"',
    tanya:
      "Menurut pendapatmu, apakah tindakan temanmu itu sudah benar? Jelaskan ke tempat sampah warna apa seharusnya kaleng tersebut dibuang, serta uraikan akibatnya jika isi tempat sampah Hijau tersebut nantinya diolah menjadi pupuk kompos untuk tanaman!",
  },
  {
    id: "q3",
    type: "Mencipta/Merancang - C6",
    cerita:
      "Melalui media WEBSWAP, kamu telah mempelajari prinsip 3R, salah satunya adalah Reuse (menggunakan kembali). Di kelasmu, sering kali terkumpul banyak sampah kertas bekas coretan matematika dan botol plastik bekas minuman milik siswa.",
    tanya:
      "Jika kamu terpilih menjadi ketua kelas, rancanglah sebuah kegiatan untuk memanfaatkan kembali kertas dan botol plastik tersebut agar tidak langsung berakhir di tempat sampah! Uraikan langkah-langkah idemu secara berurutan!",
  },
  {
    id: "q4",
    type: "Menganalisis - C4",
    cerita:
      "Siti memiliki kebiasaan selalu membawa kotak bekal dan botol air minum (tumbler) sendiri dari rumah. Di sisi lain, Dayu lebih sering membeli makanan berbungkus plastik dan air minum kemasan botol plastik sekali pakai di kantin sekolah.",
    tanya:
      "Di antara Siti dan Dayu, siapakah yang telah menerapkan prinsip Reduce (mencegah atau mengurangi timbulnya sampah)? Jelaskan mengapa upaya mencegah timbulnya sampah dinilai jauh lebih baik dan penting daripada sekadar rajin membuang sampah pada tempatnya!",
  },
  {
    id: "q5",
    type: "Mencipta - C6",
    cerita:
      "Kamu berencana mulai memilah sampah di rumah menjadi tiga kategori: Organik, Anorganik, dan B3. Namun, kamu belum memiliki tiga tempat sampah yang berbeda warna untuk memisahkan semuanya.",
    tanya:
      "Terapkan prinsip Reuse (menggunakan kembali) dengan memanfaatkan barang-barang bekas di rumahmu untuk membuat tiga tempat sampah baru. Jelaskan barang bekas apa yang akan kamu gunakan, bagaimana cara membedakannya, serta tulisan pesan apa yang akan kamu tempelkan pada masing-masing tempat sampah agar keluargamu tidak keliru saat membuangnya!",
  },
];

export function EcoEssay({ onClose }: { onClose: () => void }) {
  const { theme } = useNavTheme();
  const { submitEssay } = useStore();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const isComplete = ESSAY_QUESTIONS.every(
    (q) => answers[q.id]?.trim().length > 10,
  );

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center justify-center p-8 bg-white border-2 rounded-[32px] shadow-lg max-w-2xl mx-auto"
        style={{ borderColor: theme.cardBorder }}
      >
        <CheckCircle
          size={64}
          className="text-emerald-500 mb-4 animate-bounce"
          style={{ color: theme.accentColor }}
        />
        <h2
          className="text-2xl font-black mb-2 text-center"
          style={{ color: theme.headingColor }}
        >
          Luar Biasa! Jawaban Diterima
        </h2>
        <p className="text-slate-600 font-bold mb-6 text-center">
          Jawaban Eco Esai kamu sudah masuk dan sedang menunggu tinjauan dari
          Bapak/Ibu Guru.
        </p>
        <button
          onClick={onClose}
          className="px-6 py-3 rounded-2xl font-black text-white shadow-md active:scale-95 transition-all text-sm"
          style={{ background: theme.accentGradient }}
        >
          Kembali ke Aktivitas
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-8">
      {/* HEADER */}
      <div
        className="flex items-center gap-4 bg-white p-4 rounded-2xl border shadow-sm"
        style={{ borderColor: theme.cardBorder }}
      >
        <button
          onClick={onClose}
          className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
        >
          <ArrowLeft size={18} className="text-slate-700" />
        </button>
        <div>
          <h1
            className="text-xl font-black flex items-center gap-2"
            style={{ color: theme.headingColor }}
          >
            <ClipboardEdit
              size={22}
              className="text-emerald-500"
              style={{ color: theme.accentColor }}
            />
            Eco Esai
          </h1>
          <p className="text-xs font-bold text-slate-500">
            Jawablah 5 soal essai di bawah ini dengan pendapat dan uraianmu
            sendiri (minimal 3 kalimat).
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {ESSAY_QUESTIONS.map((q, idx) => (
          <div
            key={q.id}
            className="bg-white rounded-[24px] border border-slate-200 overflow-hidden shadow-sm"
            style={{ borderColor: theme.cardBorder }}
          >
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 border-b border-slate-100 bg-slate-50/50">
              <div className="flex-shrink-0">
                <div
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50 border border-emerald-200 flex items-center justify-center font-black text-emerald-700 shadow-inner"
                  style={{ fontSize: 16 }}
                >
                  {idx + 1}
                </div>
              </div>
              <div>
                <span
                  className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border mb-2 inline-block"
                  style={{
                    color: theme.mutedColor,
                    borderColor: theme.cardBorder,
                    background: "#fff",
                  }}
                >
                  {q.type}
                </span>
                <p className="text-sm font-bold text-slate-800 leading-relaxed mb-3">
                  {q.cerita}
                </p>
                <div
                  className="text-sm font-bold text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-100/60"
                  style={{
                    color: theme.headingColor,
                    background: "rgba(236,253,245,0.5)",
                  }}
                >
                  <span className="font-extrabold mr-1">Pertanyaan:</span>
                  {q.tanya}
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <textarea
                value={answers[q.id] || ""}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                }
                placeholder="Menurut pendapatku..."
                className="w-full min-h-[140px] bg-slate-50 border-2 rounded-2xl p-4 text-sm font-medium focus:outline-none transition-all resize-y"
                style={{
                  borderColor:
                    answers[q.id]?.trim().length > 10
                      ? theme.cardBorder
                      : "#e2e8f0",
                }}
              />
              <div className="mt-2 text-right text-xs font-bold text-slate-400">
                {answers[q.id]?.trim().length > 10
                  ? "✅ Panjang jawaban cukup"
                  : "⚠️ Usahakan menguraikan lebih dari 3 kalimat"}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className="bg-white border-2 p-5 rounded-[24px] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ borderColor: theme.cardBorder }}
      >
        <p className="text-xs font-bold text-slate-500">
          Pastikan semua soal telah terjawab dengan baik sebelum mengumpulkan.
        </p>
        <button
          onClick={() => {
            submitEssay(answers);
            setSubmitted(true);
          }}
          disabled={!isComplete}
          className={`px-8 py-3.5 rounded-2xl font-black transition-all flex items-center gap-2 ${
            isComplete
              ? "text-white shadow-md active:scale-95"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
          style={isComplete ? { background: theme.accentGradient } : {}}
        >
          Kumpulkan Jawaban <PenTool size={16} />
        </button>
      </div>
    </div>
  );
}
