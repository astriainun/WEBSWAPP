import { useState, useEffect } from "react";
import { useStore } from "../../store";
import { useNavTheme } from "../../nav-theme-context";
import ecoBestieImg from "../../../imports/Eco Bestie.webp";
import ecoHeroImg from "../../../imports/Eco Hero.webp";
import { ProfilCard } from "../profil-card";
import { Misi } from "./misi-harian";
import { RaporSiswaSection } from "./rapor-siswa";
import {
  Star,
  Heart,
  Cloud,
  Sparkles,
  Moon,
  Leaf,
  Globe,
  Award,
  Users,
  UserCheck,
  Lock,
  Flower,
} from "lucide-react";
import {
  subscribeToRefleksi,
  fetchAllStudents,
  type StudentRecord,
} from "../../../utils/api";
import {
  AvatarImage,
  getAvatarBgClass,
  getAvatarBgFromValue,
} from "../avatar-utils";
import { AnimatePresence } from "motion/react";
import { FriendProfileModal } from "./daftar-siswa";

export function ProfilSaya() {
  const { student, classLeaderboard, completedNodes } = useStore();
  const { theme } = useNavTheme();
  const [hasRefleksi, setHasRefleksi] = useState(false);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [selectedBadge, setSelectedBadge] = useState<null | {
    id: string;
    name: string;
    image: string;
    desc: string;
    isUnlocked: boolean;
  }>(null);

  useEffect(() => {
    if (student) {
      const unsub = subscribeToRefleksi((msgs) => {
        if (
          msgs.some(
            (m) => m.name === student.fullName || m.name === student.nickname,
          )
        ) {
          setHasRefleksi(true);
        }
      });
      return () => unsub();
    }
  }, [student]);

  useEffect(() => {
    fetchAllStudents().then(setStudents);
  }, []);

  if (!student) return null;

  const myRecordId = student.supabaseId || "";
  const myRecord = students.find((s) => s.id === myRecordId);

  const myFriendsIds = myRecord?.friends || [];
  const followingList = students.filter((s) => myFriendsIds.includes(s.id));
  const followersList = students.filter(
    (s) => s.friends?.includes(myRecordId as string) && s.id !== myRecordId,
  );

  const hasPretest = classLeaderboard.some(
    (e) =>
      (e.name === student.fullName || e.name === student.nickname) &&
      e.quizType === "pretest",
  );
  const hasPosttest = classLeaderboard.some(
    (e) =>
      (e.name === student.fullName || e.name === student.nickname) &&
      e.quizType === "posttest",
  );
  const hasKuis = classLeaderboard.some(
    (e) =>
      (e.name === student.fullName || e.name === student.nickname) &&
      e.quizType === "kuis",
  );

  const allCompleted = hasPretest && hasPosttest && hasKuis && hasRefleksi;

  // Lencana Eco Bestie (Modul 1)
  const modul1Required = ["pretest-1", "read-1", "task-1", "task-2", "game-1", "quiz-1"];
  const isSahabatHijauUnlocked = modul1Required.every(id => completedNodes.includes(id));

  // Lencana Eco Hero (Modul 2)
  const modul2Required = ["read-2", "task-3", "task-4", "game-2", "quiz-2", "posttest-1", "task-5"];
  const isPenjagaBumiUnlocked = modul2Required.every(id => completedNodes.includes(id));

  const handleCetakSertifikat = () => {
    const text = `Assalamualaikum Ibu, Izin telah menyelesaikan semua pembelajaran, Izin mencetak Sertifikat Digital, Terima kasih`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/6282120313085?text=${encoded}`, "_blank");
  };

  return (
    <div className="w-full max-w-lg mx-auto py-8 relative">
      <ProfilCard />

      {allCompleted && (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-gradient-to-br from-amber-100 to-yellow-200 rounded-[32px] p-6 shadow-xl border-4 border-yellow-300 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 text-yellow-300/50">
              <Award size={120} />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-4 inline-block">
                <Award size={40} className="text-amber-500" />
              </div>

              <h3
                className="text-2xl font-black text-amber-800 mb-2"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                Pembelajaran Selesai!
              </h3>

              <p className="text-amber-700 font-semibold mb-6">
                Selamat! Kamu telah menyelesaikan semua tahapan belajar (Soal
                Awal, Eco Quiz, Soal Akhir, dan Refleksi).
              </p>

              <button
                onClick={handleCetakSertifikat}
                className="bg-gradient-to-b from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white px-8 py-4 rounded-2xl shadow-lg border-b-4 border-green-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-3 font-bold text-lg w-full"
              >
                <Award size={24} />
                Cetak Sertifikat Digital
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8">
        <LencanaSection
          isSahabatHijauUnlocked={isSahabatHijauUnlocked}
          isPenjagaBumiUnlocked={isPenjagaBumiUnlocked}
          onBadgeClick={(badge) => setSelectedBadge(badge)}
        />
      </div>
      
      <div className="mt-8">
        <Misi />
      </div>

      <div className="mt-8">
        <FriendsSection
          following={followingList}
          followers={followersList}
          students={students}
          onFollowToggled={() => fetchAllStudents().then(setStudents)}
        />
      </div>

      <div className="mt-8">
        <PengunjungSection />
      </div>

      <div className="mt-8">
        <RaporSiswaSection />
      </div>

      <AnimatePresence>
        {selectedBadge && (
          <BadgePreviewModal
            badge={selectedBadge}
            onClose={() => setSelectedBadge(null)}
          />
        )}
      </AnimatePresence>

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%) rotate(45deg); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateX(100%) rotate(45deg); opacity: 0; }
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(35px) rotate(0deg); opacity: 0.8; }
          100% { transform: rotate(360deg) translateX(35px) rotate(-360deg); opacity: 0.8; }
        }
        .animate-shine {
          animation: shine 3s infinite;
        }
        .animate-orbit {
          animation: orbit 4s linear infinite;
        }
        .glow-emerald {
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.4);
        }
        .glow-amber {
          box-shadow: 0 0 15px rgba(245, 158, 11, 0.4);
        }
      `}</style>
    </div>
  );
}

function LencanaSection({
  isSahabatHijauUnlocked,
  isPenjagaBumiUnlocked,
  onBadgeClick,
}: {
  isSahabatHijauUnlocked: boolean;
  isPenjagaBumiUnlocked: boolean;
  onBadgeClick: (badge: {
    id: string;
    name: string;
    image: string;
    desc: string;
    isUnlocked: boolean;
  }) => void;
}) {
  return (
    <div className="bg-white/80 p-6 rounded-[32px] shadow-sm border-2 border-emerald-100 relative">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex justify-center items-center shadow-inner">
          <Award size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 font-fredoka">
            Koleksi Lencana
          </h3>
          <p className="text-xs font-semibold text-slate-500">
            Penghargaan dari petualangan belajarmu.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {/* Eco Bestie */}
        <button
          onClick={() =>
            onBadgeClick({
              id: "eco-bestie",
              name: "Eco Bestie",
              image: ecoBestieImg,
              desc: "Kamu adalah sahabat alam. Berhasil menyelesaikan Modul 1 dengan semangat!",
              isUnlocked: isSahabatHijauUnlocked,
            })
          }
          className={`p-5 rounded-[32px] border-2 flex flex-col items-center text-center transition-all ${isSahabatHijauUnlocked ? "border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 active:scale-95 shadow-sm" : "border-slate-200 bg-slate-50 grayscale opacity-70 cursor-pointer active:scale-95"}`}
        >
          <div
            className={`w-24 h-24 rounded-full flex items-center justify-center relative overflow-hidden mb-4 ${isSahabatHijauUnlocked ? "shadow-xl glow-emerald" : "shadow-inner bg-slate-200"}`}
          >
            {/* Spinning sparkle particles for unlocked */}
            {isSahabatHijauUnlocked && (
              <>
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/20 to-transparent animate-pulse" />
                <div className="absolute w-2 h-2 bg-emerald-400 rounded-full animate-orbit blur-[1px] opacity-70" />
                <div className="absolute w-1 h-1 bg-white rounded-full animate-orbit blur-[0px] opacity-100" style={{ animationDelay: "-2s" }} />
              </>
            )}

            <img
              src={ecoBestieImg}
              alt="Eco Bestie Badge"
              className="w-full h-full object-cover relative z-10"
            />

            {/* Sweep effect when unlocked */}
            {isSahabatHijauUnlocked && (
              <div className="absolute inset-x-0 h-full bg-white/40 skew-x-12 animate-shine pointer-events-none z-20" />
            )}

            {!isSahabatHijauUnlocked && (
              <div className="absolute inset-0 bg-slate-200/50 flex items-center justify-center backdrop-blur-[1px] z-30">
                <Lock
                  size={20}
                  className="text-slate-700 drop-shadow-md"
                  strokeWidth={3}
                />
              </div>
            )}
          </div>
          <h4
            className={`font-bold text-sm mb-1 ${isSahabatHijauUnlocked ? "text-emerald-800" : "text-slate-600"}`}
          >
            Eco Bestie
          </h4>
          <p className="text-[10px] font-semibold text-slate-500">
            Selesaikan Modul 1
          </p>
        </button>

        {/* Eco Hero */}
        <button
          onClick={() =>
            onBadgeClick({
              id: "eco-hero",
              name: "Eco Hero",
              image: ecoHeroImg,
              desc: "Seorang pelindung bumi yang tangguh. Berhasil menyelesaikan Modul 2 dengan gemilang!",
              isUnlocked: isPenjagaBumiUnlocked,
            })
          }
          className={`p-5 rounded-[32px] border-2 flex flex-col items-center text-center transition-all ${isPenjagaBumiUnlocked ? "border-amber-200 bg-amber-50/50 hover:bg-amber-50 active:scale-95 shadow-sm" : "border-slate-200 bg-slate-50 grayscale opacity-70 cursor-pointer active:scale-95"}`}
        >
          <div
            className={`w-24 h-24 rounded-full flex items-center justify-center relative overflow-hidden mb-4 ${isPenjagaBumiUnlocked ? "shadow-xl glow-amber" : "shadow-inner bg-slate-200"}`}
          >
            {/* Spinning sparkle particles for unlocked */}
            {isPenjagaBumiUnlocked && (
              <>
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/20 to-transparent animate-pulse" />
                <div className="absolute w-2 h-2 bg-amber-400 rounded-full animate-orbit blur-[1px] opacity-70" />
                <div className="absolute w-1 h-1 bg-white rounded-full animate-orbit blur-[0px] opacity-100" style={{ animationDelay: "-2.5s" }} />
              </>
            )}

            <img
              src={ecoHeroImg}
              alt="Eco Hero Badge"
              className="w-full h-full object-cover relative z-10"
            />

            {/* Sweep effect when unlocked */}
            {isPenjagaBumiUnlocked && (
              <div className="absolute inset-x-0 h-full bg-white/40 skew-x-12 animate-shine pointer-events-none z-20" />
            )}

            {!isPenjagaBumiUnlocked && (
              <div className="absolute inset-0 bg-slate-200/50 flex items-center justify-center backdrop-blur-[1px] z-30">
                <Lock
                  size={20}
                  className="text-slate-700 drop-shadow-md"
                  strokeWidth={3}
                />
              </div>
            )}
          </div>
          <h4
            className={`font-bold text-sm mb-1 ${isPenjagaBumiUnlocked ? "text-emerald-800" : "text-slate-600"}`}
          >
            Eco Hero
          </h4>
          <p className="text-[10px] font-semibold text-slate-500">
            Selesaikan Modul 2
          </p>
        </button>
      </div>
    </div>
  );
}

function BadgePreviewModal({
  badge,
  onClose,
}: {
  badge: {
    id: string;
    name: string;
    image: string;
    desc: string;
    isUnlocked: boolean;
  };
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-8">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        onClick={onClose}
      />
      <div
        className="relative bg-white rounded-[40px] w-full max-w-sm overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300"
        style={{ animationTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      >
        <div className="p-8 sm:p-10 flex flex-col items-center">
          <div className="relative mb-8">
            {/* Large Glowing Effect behind Badge */}
            {badge.isUnlocked && (
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/30 to-purple-400/30 blur-3xl scale-150 animate-pulse" />
            )}

            <div
              className="w-40 h-40 rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-700 shadow-2xl scale-110"
              style={{
                boxShadow: "0 20px 50px rgba(0,0,0,0.15), 0 0 30px rgba(16, 185, 129, 0.2)",
              }}
            >
              <img
                src={badge.image}
                alt={badge.name}
                className="w-full h-full object-contain relative z-10"
              />

              <div className="absolute inset-x-0 h-full bg-white/30 skew-x-12 animate-shine pointer-events-none z-20" />
            </div>
          </div>

          <div className="text-center">
            <h3
              className="text-3xl font-black text-slate-800 mb-3"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              {badge.name}
            </h3>

            <div
              className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-5 ${badge.isUnlocked ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}
            >
              {badge.isUnlocked ? "✓ TELAH DIBUKA" : "🔒 MASIH TERKUNCI"}
            </div>

            <p className="text-slate-600 font-medium leading-relaxed mb-8 px-4">
              {badge.isUnlocked
                ? badge.desc
                : `Selesaikan tantangan Modul ${badge.id === "eco-bestie" ? "1" : "2"} untuk mendapatkan lencana spesial ini!`}
            </p>

            <button
              onClick={onClose}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all"
            >
              Tutup Pratinjau
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        {badge.isUnlocked && (
          <>
            <div className="absolute top-4 left-4 text-emerald-400 rotate-12">
              <Sparkles size={24} />
            </div>
            <div className="absolute top-10 right-8 text-amber-400 -rotate-12">
              <Sparkles size={20} />
            </div>
            <div className="absolute bottom-12 left-8 text-blue-400 -rotate-45">
              <Sparkles size={16} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function FriendsSection({
  following,
  followers,
  students,
  onFollowToggled,
}: {
  following: StudentRecord[];
  followers: StudentRecord[];
  students: StudentRecord[];
  onFollowToggled: () => void;
}) {
  const [tab, setTab] = useState<"mengikuti" | "pengikut">("mengikuti");
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(
    null,
  );

  const displayList = tab === "mengikuti" ? following : followers;

  return (
    <div className="bg-white/80 p-6 rounded-[32px] shadow-sm border-2 border-emerald-100 mt-8 relative">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex justify-center items-center">
          <Users size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 font-fredoka">
            Teman Sekolah
          </h3>
          <p className="text-xs font-semibold text-slate-500">
            Terhubung dengan teman-teman WEBSWAP.
          </p>
        </div>
      </div>

      <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-4 relative">
        <button
          onClick={() => setTab("mengikuti")}
          className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all relative z-10 ${tab === "mengikuti" ? "text-slate-800 shadow-sm bg-white" : "text-slate-500"}`}
        >
          Mengikuti ({following.length})
        </button>
        <button
          onClick={() => setTab("pengikut")}
          className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all relative z-10 ${tab === "pengikut" ? "text-slate-800 shadow-sm bg-white" : "text-slate-500"}`}
        >
          Pengikut ({followers.length})
        </button>
      </div>

      <div className="flex flex-col gap-3 min-h-[120px]">
        {displayList.length === 0 ? (
          <div className="text-center py-6 text-slate-400 font-semibold text-sm">
            {tab === "mengikuti"
              ? "Kamu belum mengikuti siapapun."
              : "Belum ada pengikut."}
          </div>
        ) : (
          displayList.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedStudent(s)}
              className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors text-left w-full"
            >
              <div className="flex items-center gap-3 w-full">
                <div
                  className={`w-12 h-12 rounded-[16px] border-2 border-white shadow-sm flex items-center justify-center p-1 bg-gradient-to-tr ${getAvatarBgClass(getAvatarBgFromValue(s.avatar))}`}
                >
                  <AvatarImage
                    avatar={s.avatar || "🐰"}
                    className="w-full h-full object-contain filter drop-shadow-sm"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800 text-sm">
                    {s.nickname}
                  </h4>
                  <p className="text-[10px] uppercase font-bold text-slate-400">
                    Kelas {s.kelas} • Lv. {s.progress?.level || 1}
                  </p>
                </div>
              </div>
            </button>
          ))
        )}
      </div>

      <AnimatePresence>
        {selectedStudent && (
          <FriendProfileModal
            target={selectedStudent}
            onClose={() => setSelectedStudent(null)}
            students={students}
            onFollowToggled={onFollowToggled}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export function PengunjungSection() {
  const { student } = useStore();
  const [visits, setVisits] = useState<any[]>([]);

  useEffect(() => {
    if (student?.supabaseId) {
      import("../../../utils/api").then(({ fetchProfileVisits }) => {
        fetchProfileVisits(student.supabaseId!).then((data: any[]) => {
          // Unique visitors
          const unique = [];
          const seen = new Set();
          for (const v of data) {
            if (!seen.has(v.visitorId)) {
              seen.add(v.visitorId);
              unique.push(v);
            }
          }
          setVisits(unique);
        });
      });
    }
  }, [student?.supabaseId]);

  if (!visits.length) return null;

  return (
    <div className="bg-white p-6 rounded-[32px] shadow-sm border-2 border-slate-100 relative overflow-hidden">
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-2xl flex justify-center items-center">
            <Users size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 font-fredoka">
              Pengunjung Profil
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Menyelinap melihat profilmu!
            </p>
          </div>
        </div>
        <div className="bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full text-sm">
          {visits.length}
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide relative z-10">
        {visits.map((v, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5 shrink-0 w-[72px]">
            <div className="w-14 h-14 bg-gradient-to-tr from-slate-100 to-white rounded-2xl flex items-center justify-center text-3xl border-2 border-white shadow-md relative">
              <AvatarImage avatar={v.visitorAvatar || "🐰"} className="w-10 h-10 object-contain drop-shadow" />
            </div>
            <span className="text-[11px] font-extrabold text-slate-600 truncate w-full text-center tracking-tight">
              {v.visitorName.split(" ")[0]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
