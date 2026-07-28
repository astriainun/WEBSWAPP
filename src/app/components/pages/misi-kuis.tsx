import { useState } from "react";
import { motion } from "motion/react";
import {
  Compass,
  GraduationCap,
  ClipboardCheck,
  ArrowLeft,
  Info,
  Star,
  ChevronRight,
  Sparkles,
  Cloud,
  Sun,
  Flower2,
  ClipboardList,
  Globe,
  Trophy,
  Gamepad2,
} from "lucide-react";
import { QuizRunner } from "./quiz-runner";
import { useNavTheme } from "../../nav-theme-context";

export function MisiKuis() {
  return <QuizRunner quizType="kuis" />;
}

type Mode = "pretest" | "posttest" | null;

export function Asesmen() {
  const [mode, setMode] = useState<Mode>(null);
  const { theme } = useNavTheme();

  if (mode === "pretest") {
    return (
      <div className="animate-in fade-in zoom-in-95 duration-300">
        <button
          onClick={() => setMode(null)}
          className="flex items-center gap-2 bg-white text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-4 py-2 rounded-full font-bold mb-6 shadow-sm border border-emerald-100 transition-all cursor-pointer"
        >
          <ArrowLeft size={18} /> Kembali ke Pilihan Seru
        </button>
        <QuizRunner quizType="pretest" />
      </div>
    );
  }
  if (mode === "posttest") {
    return (
      <div className="animate-in fade-in zoom-in-95 duration-300">
        <button
          onClick={() => setMode(null)}
          className="flex items-center gap-2 bg-white text-fuchsia-600 hover:text-fuchsia-700 hover:bg-fuchsia-50 px-4 py-2 rounded-full font-bold mb-6 shadow-sm border border-fuchsia-100 transition-all cursor-pointer"
        >
          <ArrowLeft size={18} /> Kembali ke Pilihan Seru
        </button>
        <QuizRunner quizType="posttest" />
      </div>
    );
  }

  const cards: {
    id: Exclude<Mode, null>;
    title: string;
    desc: string;
    label: string;
    bg: string;
    icon: any;
    glowColor: string;
  }[] = [
    {
      id: "pretest",
      title: "Mulai Petualangan! (Pretest)",
      desc: "Kerjakan sebelum belajar materi ya. Ayo kita lihat seberapa tahu kamu tentang lingkungan kita yang indah ini!",
      label: "Langkah Pertama",
      bg: "from-sky-300 via-blue-200 to-indigo-300 border-white text-sky-950",
      icon: Sun,
      glowColor: "shadow-[0_0_40px_rgba(56,189,248,0.5)]",
    },
    {
      id: "posttest",
      title: "Tantangan Akhir! (Posttest)",
      desc: "Uji kekuatan wawasan alammu setelah selesai belajar. Bisakah kamu mengalahkan skormu sebelumnya? Buktikan yuk!",
      label: "Tantangan Spesial",
      bg: "from-fuchsia-300 via-pink-200 to-rose-300 border-white text-fuchsia-950",
      icon: Sparkles,
      glowColor: "shadow-[0_0_40px_rgba(232,121,249,0.5)]",
    },
  ];

  return (
    <div
      className="relative overflow-hidden card-3d p-8 shadow-xl rounded-[40px] border-4"
      style={{
        background: theme.accentGradient,
        borderColor: theme.cardBorder,
      }}
    >
      {/* Decorative cute elements */}
      <div
        className="absolute top-4 left-4 text-white opacity-60 animate-bounce"
        style={{ animationDuration: "3s" }}
      >
        <Cloud size={60} fill="currentColor" />
      </div>
      <div
        className="absolute top-10 right-10 text-white opacity-70 animate-bounce"
        style={{ animationDuration: "4s" }}
      >
        <Cloud size={80} fill="currentColor" />
      </div>
      <div className="absolute bottom-6 right-6 text-white opacity-30 animate-pulse">
        <Flower2 size={50} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className="flex items-center justify-center gap-3 drop-shadow-md bg-white px-6 py-2 rounded-full border border-slate-100 mb-4 shadow-sm"
          style={{ color: theme.headingColor }}
        >
          <Compass
            className="animate-spin-slow"
            size={28}
            style={{ color: theme.accentColor }}
          />
          <h1
            className="text-2xl sm:text-3xl font-black bg-clip-text text-transparent"
            style={{ backgroundImage: theme.accentGradient }}
          >
            Asesmen Karakter Peduli Lingkungan
          </h1>
        </div>
        <p
          className="font-bold max-w-xl mx-auto px-4 bg-white/60 py-2 rounded-2xl drop-shadow-sm border border-white"
          style={{ fontSize: 14, color: theme.headingColor }}
        >
          Pilih Eco Quiz yang ingin kamu mainkan.{" "}
          <strong className="text-sky-600">Pretest</strong> sebelum berpetualang
          dan <strong className="text-fuchsia-600">Posttest</strong> setelah
          jadi Pahlawan Bumi!
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <motion.button
              key={c.id}
              whileHover={{ y: -8, scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMode(c.id)}
              className={`text-left rounded-[32px] bg-white p-6 border-4 hover:border-yellow-200 transition-all flex flex-col justify-between shadow-lg cursor-pointer relative overflow-hidden group`}
              style={{ borderColor: theme.cardBorder }}
            >
              <div
                className="absolute -right-6 -bottom-6 opacity-10 transform group-hover:rotate-12 transition-transform duration-500"
                style={{ color: theme.accentColor }}
              >
                <Icon size={140} fill="currentColor" />
              </div>
              <div className="relative z-10">
                <span
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-50 border-2 text-xs font-black uppercase shadow-sm"
                  style={{
                    color: theme.headingColor,
                    borderColor: theme.cardBorder,
                  }}
                >
                  <Icon size={16} style={{ color: theme.accentColor }} />
                  {c.label}
                </span>
                <div
                  className="mt-5 mb-3 leading-tight font-black"
                  style={{ fontSize: 22, color: theme.headingColor }}
                >
                  {c.title}
                </div>
                <div
                  className="font-bold leading-relaxed opacity-90 backdrop-blur-sm bg-slate-50 p-3 rounded-2xl border"
                  style={{
                    fontSize: 13,
                    color: theme.headingColor,
                    borderColor: theme.cardBorder,
                  }}
                >
                  {c.desc}
                </div>
              </div>

              <div
                className="relative z-10 mt-6 w-full hover:bg-yellow-100 rounded-2xl py-3 px-5 border flex items-center justify-between font-black transition-colors"
                style={{
                  fontSize: 14,
                  background: theme.accentGradient,
                  color: "white",
                  borderColor: theme.cardBorder,
                }}
              >
                <span className="flex items-center gap-1.5">
                  Ayo Main! <Gamepad2 className="w-5 h-5" />
                </span>
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-yellow-300 group-hover:text-amber-800 transition-colors border border-white/30 text-white">
                  <ChevronRight size={18} />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div
        className="relative z-10 bg-white rounded-[32px] p-6 mt-8 border-4 shadow-lg backdrop-blur-sm mx-auto max-w-3xl transform hover:scale-[1.01] transition-transform"
        style={{ borderColor: theme.cardBorder }}
      >
        <div
          className="flex items-center justify-center gap-2 font-black mb-4"
          style={{ fontSize: 16, color: theme.headingColor }}
        >
          <span>Cara Main yang Seru!</span>
        </div>
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-stretch text-slate-700 font-bold"
          style={{ fontSize: 13 }}
        >
          <div className="flex-1 bg-amber-50 rounded-2xl p-4 border-2 border-amber-100 flex flex-col items-center text-center gap-2 shadow-sm">
            <ClipboardList className="w-8 h-8 text-amber-500 mb-1" />
            <span>20 soal misteri menunggu untuk kamu pecahkan!</span>
          </div>
          <div className="flex-1 bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-100 flex flex-col items-center text-center gap-2 shadow-sm">
            <Globe className="w-8 h-8 text-emerald-500 mb-1" />
            <span>Uji wawasanmu tentang menjaga bumi kita!</span>
          </div>
          <div className="flex-1 bg-sky-50 rounded-2xl p-4 border-2 border-sky-100 flex flex-col items-center text-center gap-2 shadow-sm">
            <Trophy className="w-8 h-8 text-sky-500 mb-1" />
            <span>Raih bintang dan masuk Top Leaderboard!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
