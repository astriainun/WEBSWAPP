import { useEffect, useMemo, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore, QuizType, MOODS, Mood } from "../../store";
import {
  Check,
  X,
  RotateCcw,
  Star,
  User,
  Trophy,
  GraduationCap,
  ClipboardCheck,
  ArrowRight,
  Sparkles,
  HelpCircle,
  HeartHandshake,
  Smile,
  SmilePlus,
} from "lucide-react";
import {
  PRETEST_POSTTEST_QUESTIONS,
  MISI_KUIS_QUESTIONS,
} from "../../data/quiz-questions";

const META: Partial<
  Record<
    QuizType,
    {
      title: string;
      subtitle: string;
      gradient: string;
      icon: any;
      saveLabel: string;
      badgeColor: string;
    }
  >
> = {
  pretest: {
    title: "Soal Awal (Pretest) · 20 Soal",
    subtitle: "Cek pengetahuan awalmu sebelum belajar. Jawab sebisamu, ya!",
    gradient: "from-sky-50 via-slate-50 to-white",
    icon: GraduationCap,
    saveLabel: "Soal Awal (Pretest)",
    badgeColor: "bg-sky-100 text-sky-850 border-sky-200",
  },
  kuis: {
    title: "Eco Quiz · 20 Soal",
    subtitle: "Selesaikan misi dan kumpulkan bintang sebanyak-banyaknya!",
    gradient: "from-emerald-50 via-slate-50 to-white",
    icon: HelpCircle,
    saveLabel: "Eco Quiz",
    badgeColor: "bg-emerald-100 text-emerald-850 border-emerald-200",
  },
  posttest: {
    title: "Soal Akhir (Posttest) · 20 Soal",
    subtitle: "Uji kembali pemahamanmu setelah belajar & main game!",
    gradient: "from-fuchsia-50 via-slate-50 to-white",
    icon: ClipboardCheck,
    saveLabel: "Soal Akhir (Posttest)",
    badgeColor: "bg-fuchsia-100 text-fuchsia-850 border-fuchsia-200",
  },
};

export function QuizRunner({ quizType }: { quizType: QuizType }) {
  const meta = META[quizType] || META["pretest"]!;
  const Icon = meta.icon;
  const {
    submitQuizScore,
    updateLiveQuizScore,
    setEntryMood,
    addXP,
    addBadge,
    classLeaderboard,
    clearClassLeaderboard,
    student,
  } = useStore();

  const isPretest = quizType === "pretest";
  const isKuis = quizType === "kuis";
  const isPosttest = quizType === "posttest";

  const questions = isKuis ? MISI_KUIS_QUESTIONS : PRETEST_POSTTEST_QUESTIONS;
  const TOTAL = questions.length;

  const [stage, setStage] = useState<"name" | "playing" | "mood" | "done">(
    "name",
  );
  const [name, setName] = useState(student?.fullName ?? "");
  const [idx, setIdx] = useState(0);
  const [stars, setStars] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [entryId, setEntryId] = useState<string | null>(null);
  const [chosenMood, setChosenMood] = useState<Mood | null>(null);

  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const tRef = useRef<any>(null);
  const t2Ref = useRef<any>(null);

  const q = questions[idx];
  const progress = useMemo(
    () => ((idx + (picked !== null && showResult ? 1 : 0)) / TOTAL) * 100,
    [idx, picked, showResult, TOTAL],
  );

  // Set initial time
  useEffect(() => {
    if (stage === "playing" && picked === null) {
      if (isPretest) {
        const qLength = q.q.length + q.options.join("").length;
        const isLong = qLength > 280;
        setTimeLeft(isLong ? 15 : 10);
      } else if (isKuis) {
        setTimeLeft(7);
      } else {
        setTimeLeft(null); // No timer for posttest
      }
    }
  }, [idx, isPretest, isKuis, picked, stage, q]);

  // Handle countdown
  useEffect(() => {
    if (
      timeLeft === null ||
      timeLeft <= 0 ||
      picked !== null ||
      stage !== "playing"
    )
      return;

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t && t <= 1) {
          clearInterval(timer);
          pick(-1);
          return 0;
        }
        return (t || 0) - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, picked, stage]);

  const liveRank = useMemo(() => {
    if (!isKuis || !entryId) return null;
    const sorted = [...classLeaderboard]
      .filter((e) => e.quizType === "kuis")
      .sort((a, b) => b.stars - a.stars);
    const index = sorted.findIndex((e) => e.id === entryId);
    return index !== -1 ? index + 1 : null;
  }, [classLeaderboard, isKuis, entryId]);

  useEffect(() => {
    if (picked === null) {
      setShowResult(false);
      return;
    }
    // Suspense effect
    tRef.current = setTimeout(() => {
      setShowResult(true);
      if (picked === q.answer) {
        setStars((s) => {
          const newStars = s + 1;
          if (isKuis && entryId) updateLiveQuizScore(entryId, newStars);
          return newStars;
        });
      }

      t2Ref.current = setTimeout(() => {
        if (idx < TOTAL - 1) {
          setIdx((i) => i + 1);
          setPicked(null);
        } else {
          finish();
        }
      }, 2500); // 2.5 seconds to show result
    }, 500); // 0.5s suspense

    return () => {
      clearTimeout(tRef.current);
      clearTimeout(t2Ref.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked, isKuis, entryId, updateLiveQuizScore, TOTAL]);

  function start() {
    if (!name.trim()) return;
    setIdx(0);
    setStars(0);
    setPicked(null);
    setShowResult(false);
    setChosenMood(null);
    setStage("playing");
    if (quizType === "kuis") {
      const id = submitQuizScore({
        name,
        quizType,
        stars: 0,
        total: TOTAL,
        isLiveStart: true,
      });
      setEntryId(id);
    } else {
      setEntryId(null);
    }
  }

  function pick(i: number) {
    if (picked !== null) return;
    setPicked(i);
  }

  function finish() {
    const finalStars = picked === q.answer ? stars + 1 : stars;
    if (quizType === "kuis" && entryId) {
      updateLiveQuizScore(entryId, finalStars);
      // Submit officially without isLiveStart to trigger notifications
      submitQuizScore({
        id: entryId,
        name,
        quizType,
        stars: finalStars,
        total: TOTAL,
      });
    } else {
      const id = submitQuizScore({
        name,
        quizType,
        stars: finalStars,
        total: TOTAL,
      });
      setEntryId(id);
    }

    addXP(finalStars * 15, meta.saveLabel);
    if (finalStars === TOTAL) addBadge("🏆");
    else if (finalStars >= 15) addBadge("⭐");
    setStage("mood");
  }

  function chooseMood(m: Mood) {
    setChosenMood(m);
    if (entryId) setEntryMood(entryId, m);
    setStage("done");
  }

  function backToNameGate() {
    setName("");
    setStage("name");
  }

  // ——— NAME GATE
  if (stage === "name") {
    const sorted = [...classLeaderboard]
      .filter((e) => e.quizType === quizType)
      .sort((a, b) => b.stars - a.stars)
      .slice(0, 5);
    const totalAttempts = classLeaderboard.filter(
      (e) => e.quizType === quizType,
    ).length;
    return (
      <div
        className={`rounded-3xl bg-gradient-to-br ${meta.gradient} p-6 border border-slate-200 shadow-sm`}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 grid place-items-center text-white shadow-md">
            <Icon size={22} />
          </div>
          <div>
            <div
              className="text-slate-800"
              style={{ fontSize: 20, fontWeight: 800 }}
            >
              {meta.title}
            </div>
            <div className="text-slate-500" style={{ fontSize: 13 }}>
              {meta.subtitle}
            </div>
            {student && (
              <div
                className="text-emerald-600 mt-1 flex items-center gap-1.5"
                style={{ fontSize: 12, fontWeight: 700 }}
              >
                <Sparkles size={13} className="text-amber-500" />
                <span>
                  Halo, <b>{student.nickname}</b> dari Kelas {student.kelas}!
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 mt-4 shadow-sm">
          <label
            className="text-slate-700 flex items-center gap-2"
            style={{ fontSize: 13, fontWeight: 700 }}
          >
            <User size={15} className="text-slate-400" /> Tulis nama lengkapmu
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && start()}
            placeholder="contoh: Aira Putri"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all font-semibold"
            style={{ fontSize: 14 }}
            maxLength={30}
          />
          <div className="text-slate-400/80 mt-2.5" style={{ fontSize: 11 }}>
            Skormu otomatis tersimpan ke <b>Leaderboard Kelas V</b>. Tidak bisa
            memperbaiki jawaban — pilih dengan teliti!
          </div>

          <button
            onClick={start}
            disabled={!name.trim()}
            className="mt-4 w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-2xl py-3.5 shadow-[0_4px_0_rgba(16,185,129,0.2)] hover:shadow-[0_4px_0_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-1.5"
            style={{ fontSize: 14, fontWeight: 800 }}
          >
            <span>Mulai {meta.saveLabel}</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="mt-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
            <div
              className="text-slate-800 flex items-center gap-1.5 font-black"
              style={{ fontSize: 13 }}
            >
              <Trophy size={15} className="text-amber-500" />
              <span>Top 5 {meta.saveLabel}</span>
            </div>
            <span className="text-slate-400 font-bold" style={{ fontSize: 11 }}>
              {totalAttempts} pengerjaan
            </span>
          </div>
          {sorted.length === 0 ? (
            <div
              className="text-center py-4 text-slate-400"
              style={{ fontSize: 12 }}
            >
              Belum ada skor untuk {meta.saveLabel}.
            </div>
          ) : (
            <div className="space-y-1.5">
              {sorted.map((e, i) => {
                const moodObj = MOODS.find((m) => m.id === e.mood);
                return (
                  <div
                    key={e.id}
                    className="flex items-center gap-2 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-100 hover:border-slate-200 transition-all"
                  >
                    <span
                      className="text-amber-500 font-black width-[20px]"
                      style={{ fontSize: 13 }}
                    >
                      #{i + 1}
                    </span>
                    <span
                      className="flex-1 text-slate-700 font-bold"
                      style={{ fontSize: 12 }}
                    >
                      {e.name}
                    </span>
                    {moodObj && (
                      <span
                        title={moodObj.label}
                        className="inline-flex items-center gap-0.5 bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 px-1.5 py-0.5 rounded text-xs transition-colors"
                      >
                        <span className="text-sm">{moodObj.emoji}</span>
                        <span className="text-[10px] uppercase font-bold text-slate-500">
                          {moodObj.label}
                        </span>
                      </span>
                    )}
                    <span
                      className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200"
                      style={{ fontSize: 11, fontWeight: 800 }}
                    >
                      <Star
                        size={11}
                        className="fill-amber-400 text-amber-450"
                      />
                      <span>
                        {e.stars}/{e.total}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          <button
            onClick={clearClassLeaderboard}
            className="text-rose-500 hover:text-rose-600 font-bold mt-4 transition-all"
            style={{ fontSize: 11 }}
          >
            Reset semua leaderboard
          </button>
        </div>
      </div>
    );
  }

  // ——— MOOD PICKER
  if (stage === "mood") {
    return (
      <div className="rounded-3xl bg-white p-8 border-2 border-slate-200 shadow-sm text-center">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-100">
          <SmilePlus className="text-emerald-500" size={32} />
        </div>
        <div
          className="text-slate-800"
          style={{ fontSize: 20, fontWeight: 800 }}
        >
          Bagaimana perasaanmu, {name}?
        </div>
        <div
          className="text-slate-400 mt-2 font-medium"
          style={{ fontSize: 13, lineHeight: 1.5 }}
        >
          Pilih ekspresi yang paling pas setelah mengerjakan {meta.saveLabel}.
          Pak/Bu Guru bisa melihat ini di Papan Skor.
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
          {MOODS.map((m) => (
            <motion.button
              key={m.id}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => chooseMood(m.id)}
              className={`rounded-2xl border-2 p-4 flex flex-col items-center justify-center gap-1.5 transition-all ${m.color}`}
            >
              <span className="text-4xl filter drop-shadow-sm">{m.emoji}</span>
              <span style={{ fontSize: 11, fontWeight: 800 }}>{m.label}</span>
            </motion.button>
          ))}
        </div>

        <button
          onClick={() => chooseMood("clueless")}
          className="mt-6 text-slate-400 hover:text-slate-600 font-bold transition-colors"
          style={{ fontSize: 11 }}
        >
          Lewati →
        </button>
      </div>
    );
  }

  // ——— DONE
  if (stage === "done") {
    const moodObj = chosenMood ? MOODS.find((m) => m.id === chosenMood) : null;
    return (
      <div className="rounded-3xl bg-white p-8 border-2 border-slate-200 text-center shadow-md">
        <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-amber-200">
          <Trophy className="text-amber-500 animate-bounce" size={40} />
        </div>
        <div
          className="text-slate-800"
          style={{ fontSize: 22, fontWeight: 800 }}
        >
          {meta.saveLabel} Selesai!
        </div>
        <div
          className="text-slate-500 mt-2 font-semibold"
          style={{ fontSize: 14 }}
        >
          Selamat & Terima Kasih, <b>{name}</b>! 🌱
        </div>

        <div className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-orange-50/50 rounded-2xl px-6 py-4 border-2 border-amber-200 shadow-sm">
          <Star
            size={24}
            className="fill-amber-400 text-amber-500 animate-pulse"
          />
          <span
            className="text-amber-600"
            style={{ fontSize: 32, fontWeight: 900 }}
          >
            {stars}
          </span>
          <span className="text-slate-500 font-bold" style={{ fontSize: 14 }}>
            / {TOTAL} Bintang diperoleh!
          </span>
        </div>

        {moodObj && (
          <div className="mt-4 flex justify-center">
            <div
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 border-2 ${moodObj.color}`}
              style={{ fontSize: 13, fontWeight: 800 }}
            >
              <span className="text-xl">{moodObj.emoji}</span>
              <span>Hasil Perasaan: {moodObj.label}</span>
            </div>
          </div>
        )}

        <div
          className="text-slate-400 mt-4 font-medium"
          style={{ fontSize: 12 }}
        >
          Skor & ekspresi telah berhasil disimpan di <b>Leaderboard Kelas V</b>.
        </div>

        <button
          onClick={backToNameGate}
          className="mt-6 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl px-6 py-3 inline-flex items-center gap-2 shadow-[0_4px_0_rgba(16,185,129,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all font-bold"
          style={{ fontSize: 13 }}
        >
          <RotateCcw size={14} /> Tulis nama & ulangi
        </button>

        <div className="text-slate-400 mt-4" style={{ fontSize: 10 }}>
          Catatan: setiap percobaan akan tercatat sebagai data pengerjaan yang
          baru.
        </div>
      </div>
    );
  }

  // ——— PLAYING
  return (
    <div className="rounded-3xl bg-white p-6 border-2 border-slate-200 shadow-sm relative overflow-hidden">
      {/* Suspense Overlay */}
      <AnimatePresence>
        {picked !== null && !showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="absolute inset-0 z-50 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center rounded-3xl"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                className="text-[100px] text-sky-500 font-black drop-shadow-xl"
              >
                ❓
              </motion.div>
              <div className="absolute top-0 right-0 animate-ping">
                <Sparkles className="text-yellow-400" size={32} />
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="mt-4 font-black text-sky-700 text-xl bg-white p-3 rounded-2xl border-4 border-sky-100 shadow-lg"
            >
              Hmmm... Apakah benar?
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between mb-4">
        <div
          className="text-slate-800 flex items-center gap-2"
          style={{ fontSize: 18, fontWeight: 800 }}
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shadow-sm">
            <Icon size={16} />
          </div>
          <span>{meta.saveLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {liveRank && (
            <span
              className="flex items-center gap-1.5 bg-purple-50 text-purple-700 rounded-full px-3 py-1 border border-purple-200 font-bold"
              style={{ fontSize: 12 }}
            >
              <Trophy size={13} className="text-purple-500" />
              <span>Rank #{liveRank}</span>
            </span>
          )}
          {timeLeft !== null && (
            <span
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 border font-bold ${timeLeft <= 3 ? "bg-rose-50 text-rose-700 border-rose-200 animate-pulse" : "bg-sky-50 text-sky-700 border-sky-200"}`}
              style={{ fontSize: 12 }}
            >
              <span>⏱️ {timeLeft}s</span>
            </span>
          )}
          <span
            className="flex items-center gap-1.5 bg-amber-50 text-amber-700 rounded-full px-3 py-1 border border-amber-200 font-bold"
            style={{ fontSize: 12 }}
          >
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span>
              {stars}{" "}
              <span className="text-[10px] text-amber-600/80 font-medium">
                Bintang
              </span>
            </span>
          </span>
          <span className="text-slate-400 font-bold" style={{ fontSize: 12 }}>
            Soal {idx + 1} / {TOTAL}
          </span>
        </div>
      </div>
      <div
        className="text-slate-400 mb-3 font-semibold"
        style={{ fontSize: 11 }}
      >
        👤 Mengerjakan sebagai: {name}
      </div>

      <div className="h-2 bg-emerald-100 rounded-full overflow-hidden mb-5">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 to-lime-500 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="rounded-2xl bg-emerald-50 p-5 border border-emerald-100 mb-4">
        <div
          className="text-emerald-900"
          style={{ fontSize: 16, fontWeight: 600 }}
        >
          {q.q}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, i) => {
          const isPicked = picked === i;
          const isCorrect = showResult && picked !== null && i === q.answer;
          const isWrong = showResult && isPicked && i !== q.answer;
          return (
            <motion.button
              key={i}
              whileTap={{ scale: 0.97 }}
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={`text-left rounded-2xl p-4 border-2 transition-all flex items-center gap-3 ${
                isCorrect
                  ? "bg-emerald-100 border-emerald-400 text-emerald-800 shadow-inner"
                  : isWrong
                    ? "bg-rose-100 border-rose-400 text-rose-800 shadow-inner"
                    : picked === i
                      ? "bg-sky-50 border-sky-400 text-sky-800 scale-[0.98]"
                      : "bg-white border-slate-200 hover:border-emerald-300 text-slate-700 hover:bg-emerald-50 shadow-sm"
              }`}
              style={{ fontSize: 14 }}
            >
              <span
                className={`w-8 h-8 rounded-xl grid place-items-center bg-white shadow-sm font-black border ${isCorrect ? "text-emerald-600 border-emerald-300" : isWrong ? "text-rose-600 border-rose-300" : "text-slate-500 border-slate-200"}`}
                style={{ fontSize: 14 }}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 font-bold">{opt}</span>
              {isCorrect && (
                <Check size={20} className="text-emerald-600 drop-shadow-sm" />
              )}
              {isWrong && (
                <X size={20} className="text-rose-600 drop-shadow-sm" />
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {picked !== null && showResult && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`mt-6 rounded-2xl p-4 text-center border-4 ${picked === q.answer ? "bg-emerald-50 text-emerald-700 border-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.3)]" : "bg-rose-50 text-rose-700 border-rose-200 shadow-[0_0_20px_rgba(244,63,94,0.2)]"}`}
            style={{ fontSize: 15, fontWeight: 800 }}
          >
            {picked === -1
              ? "⏱️ Waktu Habis! Terus semangat ya! 💪"
              : picked === q.answer
                ? "🎉 HORE! Jawabanmu Benar! ⭐"
                : "Oops! Belum tepat. Terus semangat ya! 💪"}
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="mt-4 text-slate-400 font-bold text-center"
        style={{ fontSize: 11 }}
      >
        ⚠️ Pilih dengan hati-hati ya, 1 soal = 1 kesempatan!
      </div>
    </div>
  );
}
