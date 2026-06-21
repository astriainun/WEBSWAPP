import { useState, useEffect } from "react";
import { useStore } from "../../store";
import { useNavTheme } from "../../nav-theme-context";
import { ProfilCard } from "../profil-card";
import { Misi } from "./misi-harian";
import { RaporSiswaSection } from "./rapor-siswa";
import { Star, Heart, Cloud, Sparkles, Moon, Leaf, Globe, Award, Users, UserCheck } from "lucide-react";
import { subscribeToRefleksi, fetchAllStudents, type StudentRecord } from "../../../utils/api";
import { AvatarImage, getAvatarBgClass, getAvatarBgFromValue } from "../avatar-utils";
import { AnimatePresence } from "motion/react";
import { FriendProfileModal } from "./daftar-siswa";

export function ProfilSaya() {
  const { student, classLeaderboard } = useStore();
  const { theme } = useNavTheme();
  const [hasRefleksi, setHasRefleksi] = useState(false);
  const [students, setStudents] = useState<StudentRecord[]>([]);

  useEffect(() => {
    if (student) {
      const unsub = subscribeToRefleksi((msgs) => {
        if (msgs.some(m => m.name === student.fullName || m.name === student.nickname)) {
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
  const myRecord = students.find(s => s.id === myRecordId);
  
  const myFriendsIds = myRecord?.friends || [];
  const followingList = students.filter(s => myFriendsIds.includes(s.id));
  const followersList = students.filter(s => s.friends?.includes(myRecordId as string) && s.id !== myRecordId);

  const hasPretest = classLeaderboard.some((e) => (e.name === student.fullName || e.name === student.nickname) && e.quizType === "pretest");
  const hasPosttest = classLeaderboard.some((e) => (e.name === student.fullName || e.name === student.nickname) && e.quizType === "posttest");
  const hasKuis = classLeaderboard.some((e) => (e.name === student.fullName || e.name === student.nickname) && e.quizType === "kuis");

  const allCompleted = hasPretest && hasPosttest && hasKuis && hasRefleksi;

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
              
              <h3 className="text-2xl font-black text-amber-800 mb-2" style={{ fontFamily: "'Fredoka One', cursive" }}>
                Pembelajaran Selesai!
              </h3>
              
              <p className="text-amber-700 font-semibold mb-6">
                Selamat! Kamu telah menyelesaikan semua tahapan belajar (Soal Awal, Eco Quiz, Soal Akhir, dan Refleksi).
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
        <RaporSiswaSection />
      </div>
    </div>
  );
}

function FriendsSection({ following, followers, students, onFollowToggled }: { following: StudentRecord[], followers: StudentRecord[], students: StudentRecord[], onFollowToggled: () => void }) {
  const [tab, setTab] = useState<"mengikuti" | "pengikut">("mengikuti");
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  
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
             {tab === "mengikuti" ? "Kamu belum mengikuti siapapun." : "Belum ada pengikut."}
           </div>
        ) : (
          displayList.map(s => (
            <button 
              key={s.id} 
              onClick={() => setSelectedStudent(s)}
              className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors text-left w-full"
            >
               <div className="flex items-center gap-3 w-full">
                 <div className={`w-12 h-12 rounded-[16px] border-2 border-white shadow-sm flex items-center justify-center p-1 bg-gradient-to-tr ${getAvatarBgClass(getAvatarBgFromValue(s.avatar))}`}>
                   <AvatarImage avatar={s.avatar || "🐰"} className="w-full h-full object-contain filter drop-shadow-sm" />
                 </div>
                 <div className="flex-1">
                   <h4 className="font-bold text-slate-800 text-sm">{s.nickname}</h4>
                   <p className="text-[10px] uppercase font-bold text-slate-400">Kelas {s.kelas} • Lv. {s.progress?.level || 1}</p>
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


