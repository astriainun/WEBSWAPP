import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Users,
  RefreshCw,
  Trophy,
  Star,
  Zap,
  Clock,
  Search,
  BarChart2,
  Award,
  X,
  UserPlus,
  UserCheck,
} from "lucide-react";
import {
  fetchAllStudents,
  type StudentRecord,
  toggleFriend,
} from "../../../utils/api";
import { useStore } from "../../store";
import {
  AvatarImage,
  getAvatarBgClass,
  getAvatarBgFromValue,
} from "../avatar-utils";

const REFRESH_INTERVAL = 30_000; // 30 seconds

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "Baru saja";
  if (mins < 60) return `${mins} mnt lalu`;
  if (hours < 24) return `${hours} jam lalu`;
  return `${days} hari lalu`;
}

function XPBar({ xp, level }: { xp: number; level: number }) {
  const levelXp = (level - 1) * 350;
  const nextXp = level * 350;
  const pct = Math.min(100, ((xp - levelXp) / (nextXp - levelXp)) * 100);
  return (
    <div className="flex items-center gap-2">
      <div
        className="flex-1 h-1.5 rounded-full"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg,#22d3ee,#6366f1)",
          }}
        />
      </div>
      <span style={{ fontSize: 9, color: "#4b5563", whiteSpace: "nowrap" }}>
        {xp} XP
      </span>
    </div>
  );
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <span style={{ fontSize: 18 }}>🥇</span>;
  if (rank === 2) return <span style={{ fontSize: 18 }}>🥈</span>;
  if (rank === 3) return <span style={{ fontSize: 18 }}>🥉</span>;
  return (
    <span style={{ color: "#6b7280", fontWeight: 700, fontSize: 13 }}>
      #{rank}
    </span>
  );
}

import { RaporCard } from "./rapor-siswa";

export function DaftarSiswa() {
  const { student, pushToast } = useStore();
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [query, setQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(
    null,
  );

  const load = useCallback(async (showSpinner = false) => {
    if (showSpinner) setRefreshing(true);
    const data = await fetchAllStudents();
    setStudents(data);
    setLastUpdated(new Date());
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(() => load(), REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [load]);

  const filtered = students.filter(
    (s) =>
      s.nickname.toLowerCase().includes(query.toLowerCase()) ||
      s.fullName.toLowerCase().includes(query.toLowerCase()),
  );

  const totalXP = students.reduce((sum, s) => sum + (s.progress?.xp || 0), 0);
  const avgLevel = students.length
    ? (
        students.reduce((sum, s) => sum + (s.progress?.level || 1), 0) /
        students.length
      ).toFixed(1)
    : "—";
  const activeToday = students.filter((s) => {
    const diff = Date.now() - new Date(s.lastActive).getTime();
    return diff < 86400000;
  }).length;

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users size={18} className="text-emerald-600" />
            <h2 style={{ color: "#0f172a", fontWeight: 800, fontSize: 20 }}>
              Daftar Siswa
            </h2>
          </div>
          <p style={{ color: "#64748b", fontSize: 13 }}>
            Data real-time · diperbarui setiap 30 detik
          </p>
        </div>
        <button
          onClick={() => load(true)}
          disabled={refreshing}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all"
          style={{
            background: "rgba(16,185,129,0.1)",
            color: "#059669",
            fontSize: 12,
            fontWeight: 600,
            border: "1px solid rgba(16,185,129,0.2)",
          }}
        >
          <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} />
          {refreshing ? "Memuat..." : "Perbarui"}
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          {
            label: "Total Siswa",
            value: students.length,
            icon: Users,
            color: "#6366f1",
            bg: "rgba(99,102,241,0.08)",
          },
          {
            label: "Aktif Hari Ini",
            value: activeToday,
            icon: Clock,
            color: "#22d3ee",
            bg: "rgba(34,211,238,0.08)",
          },
          {
            label: "Rata-rata Level",
            value: avgLevel,
            icon: BarChart2,
            color: "#f59e0b",
            bg: "rgba(245,158,11,0.08)",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl p-4"
            style={{ background: s.bg, border: `1px solid ${s.color}20` }}
          >
            <s.icon size={16} style={{ color: s.color, marginBottom: 6 }} />
            <div style={{ color: "#0f172a", fontWeight: 800, fontSize: 22 }}>
              {s.value}
            </div>
            <div style={{ color: "#64748b", fontSize: 11 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search
          size={14}
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#94a3b8",
          }}
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama siswa..."
          style={{
            width: "100%",
            background: "#f8fafc",
            border: "1.5px solid #e2e8f0",
            borderRadius: 12,
            padding: "10px 14px 10px 34px",
            fontSize: 13,
            color: "#0f172a",
            outline: "none",
            fontFamily: "inherit",
          }}
        />
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
          <p style={{ color: "#64748b", fontSize: 13 }}>Memuat data siswa...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
          <p style={{ color: "#94a3b8", fontSize: 14 }}>
            {query
              ? "Tidak ditemukan siswa dengan nama tersebut."
              : "Belum ada siswa yang terdaftar."}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <AnimatePresence>
            {filtered.map((s, i) => {
              const isMe =
                s.id === student?.supabaseId ||
                s.nickname === student?.nickname;
              const prog = s.progress;

              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.04 }}
                  className="rounded-2xl p-4"
                  style={{
                    background: isMe
                      ? "linear-gradient(135deg,rgba(52,211,153,0.08),rgba(34,211,238,0.06))"
                      : "#fff",
                    border: isMe
                      ? "1.5px solid rgba(52,211,153,0.35)"
                      : "1.5px solid #f1f5f9",
                    boxShadow: isMe
                      ? "0 4px 16px rgba(52,211,153,0.1)"
                      : "0 1px 4px rgba(0,0,0,0.04)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    {/* Rank */}
                    <div className="w-8 text-center flex-shrink-0">
                      <RankBadge rank={students.indexOf(s) + 1} />
                    </div>

                    {/* Avatar */}
                    <button
                      onClick={() => setSelectedStudent(s)}
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 p-1 relative overflow-hidden bg-gradient-to-tr transition-transform hover:scale-105 active:scale-95 ${getAvatarBgClass(getAvatarBgFromValue(s.avatar))}`}
                    >
                      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat" />
                      <AvatarImage
                        avatar={s.avatar || "🐰"}
                        className="w-full h-full object-contain relative z-10 filter drop-shadow-sm"
                      />
                    </button>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          style={{
                            color: "#0f172a",
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                        >
                          {s.nickname}
                        </span>
                        {isMe && (
                          <span
                            className="px-1.5 py-0.5 rounded-full text-white"
                            style={{
                              background:
                                "linear-gradient(90deg,#22d3ee,#6366f1)",
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            Kamu
                          </span>
                        )}
                        <span style={{ color: "#94a3b8", fontSize: 11 }}>
                          Kelas {s.kelas}
                        </span>
                      </div>
                      <div
                        style={{
                          color: "#94a3b8",
                          fontSize: 11,
                          marginBottom: 4,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {s.fullName}
                      </div>
                      <XPBar xp={prog?.xp || 0} level={prog?.level || 1} />
                    </div>

                    {/* Stats */}
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Zap size={11} className="text-amber-400" />
                          <span
                            style={{
                              color: "#f59e0b",
                              fontWeight: 700,
                              fontSize: 13,
                            }}
                          >
                            Lv.{prog?.level || 1}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star size={11} className="text-emerald-400" />
                          <span
                            style={{
                              color: "#059669",
                              fontWeight: 700,
                              fontSize: 13,
                            }}
                          >
                            {prog?.stars || 0}
                          </span>
                        </div>
                      </div>
                      <div style={{ color: "#cbd5e1", fontSize: 10 }}>
                        {timeAgo(s.lastActive)}
                      </div>
                      {prog?.badges?.length > 0 && (
                        <div className="flex gap-0.5">
                          {prog.badges
                            .slice(0, 4)
                            .map((b: string, bi: number) => (
                              <span key={bi} style={{ fontSize: 12 }}>
                                {b}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quiz/Game progress row */}
                  {(prog?.quizzesDone > 0 || prog?.gamesDone > 0) && (
                    <div
                      className="flex items-center gap-4 mt-3 pt-3"
                      style={{ borderTop: "1px solid #f1f5f9" }}
                    >
                      <div className="flex items-center gap-1.5">
                        <Trophy size={11} style={{ color: "#8b5cf6" }} />
                        <span style={{ fontSize: 11, color: "#64748b" }}>
                          {prog.quizzesDone} kuis
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Award size={11} style={{ color: "#06b6d4" }} />
                        <span style={{ fontSize: 11, color: "#64748b" }}>
                          {prog.gamesDone} game
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span style={{ fontSize: 11, color: "#64748b" }}>
                          🔥 {prog.streak} hari
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Profile Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <FriendProfileModal
            target={selectedStudent}
            onClose={() => setSelectedStudent(null)}
            students={students}
            onFollowToggled={() => load(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export function FriendProfileModal({
  target,
  onClose,
  students,
  onFollowToggled,
}: {
  target: StudentRecord;
  onClose: () => void;
  students: StudentRecord[];
  onFollowToggled: () => void;
}) {
  const { student, pushToast } = useStore();
  const [loading, setLoading] = useState(false);
  const myRecordId = student?.supabaseId || "";
  const myRecord = students.find((s) => s.id === myRecordId);
  const isMe = myRecord?.id === target.id;

  const targetFollowers = students.filter((s) =>
    s.friends?.includes(target.id),
  ).length;
  const targetFollowing = target.friends?.length || 0;

  const amIFollowing = myRecord?.friends?.includes(target.id) || false;

  useEffect(() => {
    if (student && target.id && student.supabaseId && student.supabaseId !== target.id) {
       // local dynamically import
       import("../../../utils/api").then(({ logProfileVisit }) => {
         logProfileVisit(target.id, student.supabaseId!, student.fullName, student.avatar || "");
       });
    }
  }, [target.id, student]);

  const handleToggleFollow = async () => {
    if (!myRecordId) return;
    setLoading(true);
    try {
      await toggleFriend(myRecordId, target.id);
      pushToast(
        amIFollowing
          ? `Berhenti mengikuti ${target.nickname}`
          : `Mulai mengikuti ${target.nickname}`,
        "success",
      );
      onFollowToggled();
    } catch (e) {
      pushToast("Gagal mengubah pertemanan", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      style={{
        backgroundColor: "rgba(15,23,42,0.4)",
        backdropFilter: "blur(4px)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-[32px] w-full max-w-sm overflow-hidden shadow-2xl pb-6"
      >
        <div
          className="relative h-32"
          style={{ background: "linear-gradient(135deg, #10b981, #0ea5e9)" }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white backdrop-blur-md transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 relative -mt-12 flex flex-col items-center">
          <div
            className={`w-24 h-24 rounded-[32px] border-4 border-white shadow-xl flex items-center justify-center p-2 bg-gradient-to-tr ${getAvatarBgClass(getAvatarBgFromValue(target.avatar))} mb-3`}
          >
            <AvatarImage
              avatar={target.avatar || "🐰"}
              className="w-full h-full object-contain filter drop-shadow-sm"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-800">
            {target.nickname}
          </h2>
          <p className="text-sm font-semibold text-slate-500">
            {target.fullName}
          </p>
          {target.email && (
            <p className="text-xs font-semibold text-slate-400 mt-0.5">
              {target.email}
            </p>
          )}
          <div className="flex gap-2 mt-2">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 font-bold text-xs rounded-full">
              Kelas {target.kelas}
            </span>
            <span className="px-3 py-1 bg-amber-100 text-amber-700 font-bold text-xs rounded-full">
              Lv. {target.progress?.level || 1}
            </span>
          </div>

          <div className="flex gap-6 w-full justify-center mt-6 py-4 border-y border-slate-100">
            <div className="text-center">
              <div className="text-xl font-bold text-slate-800">
                {targetFollowers}
              </div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Pengikut
              </div>
            </div>
            <div className="w-[1px] bg-slate-200"></div>
            <div className="text-center">
              <div className="text-xl font-bold text-slate-800">
                {targetFollowing}
              </div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Mengikuti
              </div>
            </div>
          </div>

          <div className="w-full mt-4">
            <h4 className="text-sm font-bold text-slate-600 mb-2 text-center">
              Lencana
            </h4>
            <div className="flex flex-wrap justify-center gap-2">
              {(target.progress?.badges || []).length > 0 ? (
                target.progress.badges.map((b) => (
                  <div
                    key={b}
                    className="text-2xl bg-slate-100 w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 shadow-sm"
                  >
                    {b}
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 italic">
                  Belum ada lencana
                </div>
              )}
            </div>
          </div>

          <div className="w-full mt-5">
            <h4 className="text-sm font-bold text-slate-600 mb-2">
              Buku Rapor
            </h4>
            <RaporCard studentRecord={target} isGuru={true} />
          </div>

          {!isMe && myRecordId && (
            <button
              onClick={handleToggleFollow}
              disabled={loading}
              className={`mt-6 w-full py-3.5 rounded-2xl font-bold flex flex-col items-center justify-center gap-1 transition-all active:scale-95 ${
                amIFollowing
                  ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  : "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-600"
              }`}
            >
              <div className="flex items-center gap-2">
                {loading ? (
                  <div className="w-5 h-5 rounded-full border-2 border-inherit border-t-transparent animate-spin" />
                ) : amIFollowing ? (
                  <UserCheck size={20} />
                ) : (
                  <UserPlus size={20} />
                )}
                {amIFollowing ? "Berteman" : "Tambah Teman"}
              </div>
            </button>
          )}

          {isMe && (
            <div className="mt-6 w-full py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 bg-slate-100 text-slate-500">
              Ini adalah profil kamu
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
