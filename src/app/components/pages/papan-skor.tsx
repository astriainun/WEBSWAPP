import { useState, useEffect } from "react";
import { Crown, Medal, Star, Trash2, Trophy, Cloud } from "lucide-react";
import { useStore, MOODS, Mood, QuizType, QuizEntry } from "../../store";
import { useNavTheme } from "../../nav-theme-context";
import { Icon3D } from "../icon3d";
import { fetchAllStudents, type StudentRecord } from "../../../utils/api";

const TYPE_TABS: { id: "all" | QuizType; label: string; icon: string }[] = [
  { id: "all", label: "Semua", icon: "trophy" },
  { id: "pretest", label: "Soal Awal (Pretest)", icon: "clipboard" },
  { id: "kuis", label: "Eco Quiz", icon: "gamepad" },
  { id: "posttest", label: "Soal Akhir (Posttest)", icon: "badge" },
];

function moodObj(m?: Mood) {
  return m ? MOODS.find((x) => x.id === m) : undefined;
}

export function PapanSkor({ compact = false }: { compact?: boolean }) {
  const { classLeaderboard, clearClassLeaderboard } = useStore();
  const { theme } = useNavTheme();
  const [filter, setFilter] = useState<"all" | QuizType>("all");
  const [heroPeriod, setHeroPeriod] = useState<"lifetime" | "weekly">(
    "lifetime",
  );
  const [students, setStudents] = useState<StudentRecord[]>([]);

  useEffect(() => {
    fetchAllStudents().then(setStudents);
  }, []);

  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const heroBaseData =
    heroPeriod === "weekly"
      ? classLeaderboard.filter((e) => new Date(e.date) >= oneWeekAgo)
      : classLeaderboard;

  // ——— HERO LINGKUNGAN: gabungan skor terbaik per anak dari semua misi
  type HeroRow = {
    name: string;
    nickname?: string;
    kelas?: string;
    perType: Partial<
      Record<QuizType, { stars: number; total: number; mood?: Mood }>
    >;
    totalStars: number;
    totalPossible: number;
    completedMissions: number;
    latestMood?: Mood;
  };
  const heroMap = new Map<string, HeroRow>();
  const sortedByDate = [...heroBaseData].sort(
    (a, b) => +new Date(a.date) - +new Date(b.date),
  );
  for (const e of sortedByDate) {
    const key = e.name.toLowerCase().trim();
    if (!heroMap.has(key)) {
      heroMap.set(key, {
        name: e.name,
        nickname: e.nickname,
        kelas: e.kelas,
        perType: {},
        totalStars: 0,
        totalPossible: 0,
        completedMissions: 0,
        latestMood: undefined,
      });
    }
    const row = heroMap.get(key)!;
    if (e.nickname) row.nickname = e.nickname;
    if (e.kelas) row.kelas = e.kelas;
    const cur = row.perType[e.quizType];
    if (!cur || e.stars > cur.stars) {
      row.perType[e.quizType] = {
        stars: e.stars,
        total: e.total,
        mood: e.mood,
      };
    }
    if (e.mood) row.latestMood = e.mood;
  }
  for (const row of heroMap.values()) {
    let s = 0,
      p = 0,
      c = 0;
    (Object.keys(row.perType) as QuizType[]).forEach((t) => {
      const v = row.perType[t];
      if (v) {
        s += v.stars;
        p += v.total;
        c += 1;
      }
    });
    row.totalStars = s;
    row.totalPossible = p;
    row.completedMissions = c;
  }
  const heroes = Array.from(heroMap.values()).sort((a, b) => {
    if (b.totalStars !== a.totalStars) return b.totalStars - a.totalStars;
    return b.completedMissions - a.completedMissions;
  });
  const topHeroes = compact ? heroes.slice(0, 3) : heroes.slice(0, 10);

  const filtered: QuizEntry[] =
    filter === "all"
      ? classLeaderboard
      : classLeaderboard.filter((e) => e.quizType === filter);

  // Lifetime: best score per name (within filter)
  const bestByName = new Map<
    string,
    {
      name: string;
      nickname?: string;
      kelas?: string;
      stars: number;
      total: number;
      attempts: number;
      latest: string;
      mood?: Mood;
      quizType: QuizType;
    }
  >();
  for (const e of filtered) {
    const key = e.name.toLowerCase().trim();
    const cur = bestByName.get(key);
    if (!cur || e.stars > cur.stars) {
      bestByName.set(key, {
        name: e.name,
        nickname: e.nickname ?? cur?.nickname,
        kelas: e.kelas ?? cur?.kelas,
        stars: e.stars,
        total: e.total,
        attempts: (cur?.attempts ?? 0) + 1,
        latest: e.date,
        mood: e.mood,
        quizType: e.quizType,
      });
    } else {
      bestByName.set(key, {
        ...cur,
        attempts: cur.attempts + 1,
        nickname: e.nickname ?? cur.nickname,
        kelas: e.kelas ?? cur.kelas,
      });
    }
  }
  const board = Array.from(bestByName.values()).sort(
    (a, b) => b.stars - a.stars,
  );
  const top = compact ? board.slice(0, 3) : board;

  // Mood summary across filtered entries (latest mood per name)
  const latestMoodByName = new Map<string, Mood>();
  for (const e of [...filtered].sort(
    (a, b) => +new Date(a.date) - +new Date(b.date),
  )) {
    const key = e.name.toLowerCase().trim();
    if (e.mood) latestMoodByName.set(key, e.mood);
  }
  const moodCounts: Record<Mood, number> = {
    senang: 0,
    sedih: 0,
    marah: 0,
    bingung: 0,
    clueless: 0,
  };
  latestMoodByName.forEach((m) => {
    moodCounts[m]++;
  });
  const totalMoods = Object.values(moodCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6 relative z-10 w-full max-w-2xl mx-auto">
      {/* Decorative background elements if cute */}
      <div className="absolute top-10 left-0 text-white/40 animate-pulse -z-10">
        <Cloud size={80} fill="currentColor" />
      </div>
      <div
        className="absolute top-1/2 right-[-20px] text-white/40 animate-pulse -z-10"
        style={{ animationDelay: "1s" }}
      >
        <Cloud size={60} fill="currentColor" />
      </div>

      {/* HERO LINGKUNGAN — gabungan semua misi */}
      <div
        className="rounded-[40px] p-6 text-white shadow-xl relative overflow-hidden text-center border-4 border-white transition-transform hover:scale-[1.01]"
        style={{
          background: theme.accentGradient,
          boxShadow: `0 12px 30px ${theme.mascotGlow.match(/rgba\([^)]+\)/)?.[0] || "rgba(0,0,0,0.2)"}`,
        }}
      >
        <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/20 blur-xl" />
        <div className="absolute bottom-3 right-4 text-7xl opacity-20 drop-shadow-md">
          ✨
        </div>
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-2xl bg-white/25 grid place-items-center backdrop-blur">
                <Crown size={22} className="text-yellow-200 fill-yellow-300" />
              </div>
              <div className="text-left">
                <div
                  style={{ fontSize: 18, fontWeight: 900 }}
                  className="flex items-center gap-1.5"
                >
                  <Icon3D name="trophy" className="w-6 h-6 drop-shadow-md" />
                  Hero Lingkungan
                </div>
                <div className="text-white/85" style={{ fontSize: 11 }}>
                  Pemenang gabungan semua misi
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span
                className="bg-white/25 rounded-full px-3 py-1 backdrop-blur"
                style={{ fontSize: 10, fontWeight: 700 }}
              >
                {heroes.length} peserta
              </span>
              <div
                className="flex bg-black/20 rounded-lg p-0.5"
                style={{ fontSize: 9, fontWeight: 700 }}
              >
                <button
                  onClick={() => setHeroPeriod("lifetime")}
                  className={`px-3 py-1 rounded-xl transition-all font-bold ${heroPeriod === "lifetime" ? "shadow-sm" : "hover:bg-white/20"}`}
                  style={
                    heroPeriod === "lifetime"
                      ? { backgroundColor: "white", color: theme.headingColor }
                      : { color: "rgba(255,255,255,0.9)" }
                  }
                >
                  Semua Waktu
                </button>
                <button
                  onClick={() => setHeroPeriod("weekly")}
                  className={`px-3 py-1 rounded-xl transition-all font-bold ${heroPeriod === "weekly" ? "shadow-sm" : "hover:bg-white/20"}`}
                  style={
                    heroPeriod === "weekly"
                      ? { backgroundColor: "white", color: theme.headingColor }
                      : { color: "rgba(255,255,255,0.9)" }
                  }
                >
                  Mingguan
                </button>
              </div>
            </div>
          </div>

          {topHeroes.length === 0 ? (
            <div
              className="text-center py-6 text-white/85"
              style={{ fontSize: 13 }}
            >
              Belum ada Hero Lingkungan. Yuk kerjakan misinya!
            </div>
          ) : (
            <div className="space-y-2">
              {topHeroes.map((h, i) => {
                const rank = i + 1;
                const m = moodObj(h.latestMood);
                const pct = h.totalPossible
                  ? (h.totalStars / h.totalPossible) * 100
                  : 0;
                const rankStyle =
                  rank === 1
                    ? "bg-yellow-300 text-amber-900"
                    : rank === 2
                      ? "bg-slate-200 text-slate-800"
                      : rank === 3
                        ? "bg-orange-300 text-orange-900"
                        : "bg-white/30 text-white";
                return (
                  <div
                    key={h.name}
                    className={`rounded-[24px] p-4 backdrop-blur-md shadow-sm transition-all hover:scale-[1.02] ${rank === 1 ? "bg-white/40 border-4 border-yellow-200" : "bg-white/20 border-2 border-white/20"}`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl grid place-items-center shadow-md ${rankStyle}`}
                        style={{ fontSize: 16, fontWeight: 900 }}
                      >
                        {rank === 1 ? <Crown size={18} /> : `#${rank}`}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <div
                            className="truncate"
                            style={{ fontSize: 15, fontWeight: 800 }}
                          >
                            {h.name}
                          </div>
                          {rank === 1 && (
                            <span
                              className="bg-yellow-300 text-amber-900 rounded-full px-2 py-0.5"
                              style={{ fontSize: 9, fontWeight: 800 }}
                            >
                              👑 HERO LINGKUNGAN
                            </span>
                          )}
                        </div>
                        {h.nickname && (
                          <div className="flex items-center gap-2">
                            <span
                              className="text-white/85 italic truncate"
                              style={{ fontSize: 11 }}
                            >
                              “{h.nickname}”
                              {h.kelas ? ` · Kelas ${h.kelas}` : ""}
                            </span>
                            {(() => {
                              const sRec = students.find(
                                (s) =>
                                  s.fullName === h.name ||
                                  s.nickname === h.nickname,
                              );
                              const badges = sRec?.progress?.badges || [];
                              if (badges.length === 0) return null;
                              return (
                                <div className="flex items-center gap-1">
                                  {badges.slice(0, 3).map((b, i) => (
                                    <span
                                      key={i}
                                      className="text-[12px] bg-white/20 rounded-full w-5 h-5 flex items-center justify-center"
                                    >
                                      {b}
                                    </span>
                                  ))}
                                  {badges.length > 3 && (
                                    <span className="text-white/70 text-[9px]">
                                      +{badges.length - 3}
                                    </span>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                        )}
                        <div className="flex items-center gap-1.5 mt-1">
                          <div className="h-1.5 flex-1 bg-white/25 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-yellow-300 rounded-full shadow-inner"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span
                            className="text-white/85"
                            style={{ fontSize: 10 }}
                          >
                            {Math.round(pct)}%
                          </span>
                        </div>
                        {!compact && (
                          <div
                            className="flex items-center gap-2 mt-1.5 text-white/85"
                            style={{ fontSize: 10 }}
                          >
                            <span>
                              📝{" "}
                              {h.perType.pretest
                                ? `${h.perType.pretest.stars}/${h.perType.pretest.total}`
                                : "—"}
                            </span>
                            <span>·</span>
                            <span>
                              ❓{" "}
                              {h.perType.kuis
                                ? `${h.perType.kuis.stars}/${h.perType.kuis.total}`
                                : "—"}
                            </span>
                            <span>·</span>
                            <span>
                              🎓{" "}
                              {h.perType.posttest
                                ? `${h.perType.posttest.stars}/${h.perType.posttest.total}`
                                : "—"}
                            </span>
                            <span>·</span>
                            <span>{h.completedMissions}/3 misi</span>
                          </div>
                        )}
                      </div>
                      {m && (
                        <div
                          className="w-9 h-9 rounded-xl bg-white/25 grid place-items-center"
                          title={`Perasaan: ${m.label}`}
                        >
                          <span className="text-xl">{m.emoji}</span>
                        </div>
                      )}
                      <div className="bg-white/25 rounded-xl px-3 py-2 text-center backdrop-blur">
                        <div
                          className="flex items-center gap-0.5 justify-center"
                          style={{ fontSize: 18, fontWeight: 800 }}
                        >
                          <Star
                            size={14}
                            className="fill-yellow-300 text-yellow-300"
                          />
                          {h.totalStars}
                        </div>
                        <div className="text-white/80" style={{ fontSize: 9 }}>
                          / {h.totalPossible || 60}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Papan Skor per misi */}
      <div
        className="rounded-[40px] p-8 border-4 border-white shadow-xl relative overflow-hidden"
        style={{
          backgroundColor: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          borderColor: theme.cardBorder,
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl shadow-md grid place-items-center"
              style={{ background: theme.accentGradient }}
            >
              <Trophy size={22} className="text-white drop-shadow-md" />
            </div>
            <div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 900,
                  color: theme.headingColor,
                }}
              >
                Papan Skor Per Misi
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: theme.mutedColor,
                }}
              >
                Leaderboard Kelas V
              </div>
            </div>
          </div>
          {!compact && classLeaderboard.length > 0 && (
            <button
              onClick={clearClassLeaderboard}
              className="flex items-center gap-1 rounded-full px-3 py-1.5 transition-all hover:bg-rose-100"
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: "#e11d48",
                backgroundColor: "#ffe4e6",
                border: "2px solid #fda4af",
              }}
            >
              <Trash2 size={14} /> Reset
            </button>
          )}
        </div>

        {!compact && (
          <div
            className="flex gap-2 mb-4 mt-4 rounded-[24px] p-2 border-2 border-white/50 bg-white/50 shadow-inner overflow-x-auto custom-scrollbar-hide shrink-0 whitespace-nowrap"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style>{`
            .custom-scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
          `}</style>
            {TYPE_TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setFilter(t.id)}
                className={`rounded-2xl px-4 py-2.5 transition-all shadow-sm shrink-0 inline-flex items-center justify-center gap-1.5 ${filter === t.id ? "bg-white scale-[1.02]" : "hover:bg-white/50 opacity-70"}`}
                style={{
                  fontSize: 13,
                  fontWeight: filter === t.id ? 800 : 700,
                  color: filter === t.id ? theme.headingColor : theme.bodyColor,
                  border:
                    filter === t.id
                      ? `2px solid ${theme.cardBorder}`
                      : "2px solid transparent",
                }}
              >
                <Icon3D name={t.icon} className="w-5 h-5 drop-shadow-sm" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        )}

        {!compact && totalMoods > 0 && (
          <div className="rounded-[24px] p-5 mb-5 border-[3px] border-white shadow-md bg-white/60">
            <div
              className="mb-3 flex items-center justify-center gap-2"
              style={{
                fontSize: 14,
                fontWeight: 900,
                color: theme.headingColor,
              }}
            >
              💭 Suasana Hati Siswa
            </div>
            <div className="grid grid-cols-5 gap-3">
              {MOODS.map((m) => {
                const c = moodCounts[m.id];
                const pct = totalMoods ? (c / totalMoods) * 100 : 0;
                return (
                  <div
                    key={m.id}
                    className={`rounded-2xl border-[3px] p-3 text-center transition-transform hover:scale-105 shadow-sm bg-white ${m.color}`}
                  >
                    <div className="text-3xl drop-shadow-sm mb-1">
                      {m.emoji}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 900 }}>{c}</div>
                    <div
                      style={{ fontSize: 10, fontWeight: 700, opacity: 0.8 }}
                    >
                      {m.label}
                    </div>
                    <div style={{ fontSize: 9, fontWeight: 800, opacity: 0.6 }}>
                      {Math.round(pct)}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {board.length === 0 ? (
          <div
            className="text-center py-12 rounded-[24px] border-[3px] border-dashed bg-white/50"
            style={{ borderColor: theme.cardBorder, color: theme.mutedColor }}
          >
            <div className="w-16 h-16 mx-auto mb-3 animate-bounce">
              <Icon3D name="clipboard" className="w-16 h-16" />
            </div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>Belum ada skor.</div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>
              Yuk kerjakan{" "}
              {filter === "all" ? "Asesmen Karakter Peduli Lingkungan" : filter}{" "}
              dulu!
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {top.map((p, i) => {
              const rank = i + 1;
              const Icon = rank === 1 ? Crown : Medal;
              const colors = [
                "from-yellow-300 to-amber-500",
                "from-slate-200 to-slate-400",
                "from-orange-300 to-orange-500",
              ];
              const pct = (p.stars / p.total) * 100;
              const m = moodObj(p.mood);
              return (
                <div
                  key={p.name}
                  className="flex items-center gap-4 rounded-[24px] p-4 border-[3px] bg-white transition-all hover:scale-[1.02] shadow-sm"
                  style={{ borderColor: theme.cardBorder }}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl grid place-items-center text-white shadow-md ${rank <= 3 ? `bg-gradient-to-br ${colors[rank - 1]}` : "bg-slate-100 text-slate-700"}`}
                  >
                    {rank <= 3 ? (
                      <Icon size={20} />
                    ) : (
                      <span style={{ fontSize: 14, fontWeight: 900 }}>
                        #{rank}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="truncate"
                      style={{
                        fontSize: 16,
                        fontWeight: 800,
                        color: theme.headingColor,
                      }}
                    >
                      {p.name}
                    </div>
                    {p.nickname && (
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="italic truncate"
                          style={{ fontSize: 12, color: theme.mutedColor }}
                        >
                          “{p.nickname}”{p.kelas ? ` · Kelas ${p.kelas}` : ""}
                        </span>
                        {(() => {
                          const sRec = students.find(
                            (s) =>
                              s.fullName === p.name ||
                              s.nickname === p.nickname,
                          );
                          const badges = sRec?.progress?.badges || [];
                          if (badges.length === 0) return null;
                          return (
                            <div className="flex items-center gap-1">
                              {badges.slice(0, 3).map((b, idx) => (
                                <span
                                  key={idx}
                                  className="text-[12px] bg-slate-100 border border-slate-200 shadow-sm rounded-full w-5 h-5 flex items-center justify-center"
                                >
                                  {b}
                                </span>
                              ))}
                              {badges.length > 3 && (
                                <span className="text-slate-400 text-[9px] font-bold">
                                  +{badges.length - 3}
                                </span>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <div className="h-2 flex-1 bg-black/5 rounded-full overflow-hidden shadow-inner">
                        <div
                          className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: theme.mutedColor,
                        }}
                      >
                        {p.attempts}× · {p.quizType}
                      </span>
                    </div>
                  </div>
                  {m ? (
                    <div
                      title={`Perasaan: ${m.label}`}
                      className={`w-12 h-12 rounded-2xl grid place-items-center border-2 border-white shadow-sm bg-white ${m.color}`}
                    >
                      <span className="text-2xl drop-shadow-sm">{m.emoji}</span>
                    </div>
                  ) : (
                    <div
                      className="w-12 h-12 rounded-2xl grid place-items-center border-2 border-slate-100 bg-slate-50 text-slate-300 shadow-inner"
                      title="Belum memilih ekspresi"
                    >
                      <span className="text-xl font-bold">—</span>
                    </div>
                  )}
                  <div className="flex flex-col items-center justify-center bg-amber-50 rounded-2xl px-3 py-2 border-2 border-amber-100 min-w-[70px]">
                    <div
                      className="flex items-center gap-1 text-amber-500"
                      style={{ fontSize: 18, fontWeight: 900 }}
                    >
                      <Star
                        size={16}
                        className="fill-amber-400 text-amber-400"
                      />
                      {p.stars}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: "rgba(217,119,6,0.6)",
                      }}
                    >
                      Maks {p.total}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!compact && filtered.length > 0 && (
          <div className="mt-8 rounded-[24px] p-5 bg-white/50 border-[3px] border-white backdrop-blur shadow-sm">
            <div
              className="mb-4"
              style={{
                fontSize: 15,
                fontWeight: 900,
                color: theme.headingColor,
              }}
            >
              📜 Riwayat Pengerjaan
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {[...filtered].reverse().map((e) => {
                const m = moodObj(e.mood);
                return (
                  <div
                    key={e.id}
                    className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-sm border border-slate-100 hover:scale-[1.01] transition-transform"
                  >
                    <span
                      className="bg-slate-100 rounded-full px-3 py-1 text-slate-700"
                      style={{ fontSize: 10, fontWeight: 800 }}
                    >
                      {e.quizType.toUpperCase()}
                    </span>
                    <span
                      className="flex-1 truncate"
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: theme.bodyColor,
                      }}
                    >
                      {e.name}
                    </span>
                    {m && (
                      <div
                        className={`w-8 h-8 rounded-full grid place-items-center bg-slate-50 border shadow-sm ${m.color}`}
                        title={m.label}
                      >
                        <span className="text-sm">{m.emoji}</span>
                      </div>
                    )}
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: theme.mutedColor,
                      }}
                    >
                      {new Date(e.date).toLocaleString("id-ID", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <div
                      className="flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-50 text-amber-600 border border-amber-100"
                      style={{ fontSize: 13, fontWeight: 800 }}
                    >
                      <Star
                        size={13}
                        className="fill-amber-400 text-amber-400"
                      />{" "}
                      {e.stars}/{e.total}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
