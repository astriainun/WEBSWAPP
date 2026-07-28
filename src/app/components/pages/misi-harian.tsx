import { motion } from "motion/react";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Star,
  Trophy,
  Target,
  Gift,
} from "lucide-react";
import { Icon3D } from "../icon3d";

export function Misi() {
  const dailyMissions = [
    { title: "Belajar 5 menit", progress: 5, total: 5, reward: 10, xp: "XP" },
    {
      title: "Selesaikan 1 Aktivitas",
      progress: 0,
      total: 1,
      reward: 15,
      xp: "XP",
    },
    {
      title: "Kirim 1 Pesan Diskusi",
      progress: 1,
      total: 1,
      reward: 5,
      xp: "XP",
    },
  ];

  const weeklyMissions = [
    {
      title: "Dapatkan 50 XP Minggu ini",
      progress: 25,
      total: 50,
      reward: 1,
      xp: "Lencana",
    },
    {
      title: "Selesaikan 3 Kuis Basic",
      progress: 1,
      total: 3,
      reward: 20,
      xp: "XP",
    },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-r from-amber-400 to-yellow-500 rounded-[32px] p-6 text-white shadow-[0_8px_0_#d97706] relative overflow-hidden"
      >
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black mb-1">Misi Kamu</h2>
            <p className="text-yellow-100 font-bold" style={{ fontSize: 14 }}>
              Selesaikan misi untuk mendapatkan hadiah!
            </p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Icon3D name="treasure" className="w-10 h-10 drop-shadow-md" />
          </div>
        </div>
      </motion.div>

      {/* Daily Missions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-4 px-2">
          <Target className="w-6 h-6 text-emerald-600" />
          <h3 className="text-xl font-black text-emerald-900">Misi Harian</h3>
          <span className="text-emerald-500 font-bold ml-auto text-sm">
            Reset 12 jam
          </span>
        </div>

        <div className="bg-white rounded-[24px] border-4 border-emerald-100 shadow-sm p-2 flex flex-col gap-2">
          {dailyMissions.map((mission, i) => {
            const pct = Math.min((mission.progress / mission.total) * 100, 100);
            const isCompleted = pct >= 100;
            return (
              <div
                key={i}
                className={`flex items-center p-3 rounded-2xl ${isCompleted ? "bg-emerald-50" : ""}`}
              >
                <div className="mr-4 text-amber-500">
                  {isCompleted ? (
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  ) : (
                    <div className="w-10 h-10 rounded-full border-4 border-emerald-200 flex items-center justify-center font-bold text-emerald-500">
                      {mission.reward}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h4
                    className={`font-bold ${isCompleted ? "text-emerald-700 line-through" : "text-emerald-900"}`}
                  >
                    {mission.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex-1 h-3 bg-emerald-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-emerald-600 w-8">
                      {mission.progress}/{mission.total}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* Weekly Missions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-2 mb-4 px-2">
          <Trophy className="w-6 h-6 text-sky-600" />
          <h3 className="text-xl font-black text-sky-900">Misi Mingguan</h3>
          <span className="text-sky-500 font-bold ml-auto text-sm">
            Reset 5 hari
          </span>
        </div>

        <div className="bg-white rounded-[24px] border-4 border-sky-100 shadow-sm p-2 flex flex-col gap-2">
          {weeklyMissions.map((mission, i) => {
            const pct = Math.min((mission.progress / mission.total) * 100, 100);
            const isCompleted = pct >= 100;
            return (
              <div
                key={i}
                className={`flex items-center p-3 rounded-2xl ${isCompleted ? "bg-sky-50" : ""}`}
              >
                <div className="mr-4">
                  {isCompleted ? (
                    <CheckCircle2 className="w-10 h-10 text-sky-500" />
                  ) : (
                    <Gift className="w-10 h-10 text-amber-500" />
                  )}
                </div>
                <div className="flex-1">
                  <h4
                    className={`font-bold ${isCompleted ? "text-sky-700" : "text-sky-900"}`}
                  >
                    {mission.title}
                  </h4>
                  <p className="text-xs font-bold text-sky-600 mb-1.5">
                    Hadiah: {mission.reward} {mission.xp}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-3 bg-sky-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-sky-400 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-sky-600 w-8 text-right">
                      {mission.progress}/{mission.total}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
