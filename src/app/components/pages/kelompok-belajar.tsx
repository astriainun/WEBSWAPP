import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Users,
  Shuffle,
  UserRound,
  ArrowRight,
  Dices,
  RotateCw,
  Trophy,
} from "lucide-react";

const MEKAR_BIRU_GROUPS = [
  {
    name: "Kelompok 1",
    theme: "bg-emerald-100 border-emerald-200 text-emerald-800",
    icon: "🌱",
    members: [
      "Hisyam",
      "Rizky R",
      "Iriawan",
      "Sheina",
      "Zahra",
      "Cahaya",
      "Pandu",
    ],
  },
  {
    name: "Kelompok 2",
    theme: "bg-sky-100 border-sky-200 text-sky-800",
    icon: "💧",
    members: ["Isyaura", "Intan", "Daffa", "Kivlan", "Radit", "Keyla"],
  },
  {
    name: "Kelompok 3",
    theme: "bg-amber-100 border-amber-200 text-amber-800",
    icon: "☀️",
    members: ["Galang", "Dzaky", "Ayya", "Amey", "Ayu"],
  },
  {
    name: "Kelompok 4",
    theme: "bg-violet-100 border-violet-200 text-violet-800",
    icon: "🌸",
    members: ["Sofi", "Kinara", "Najwa", "Alif", "Rizky A"],
  },
  {
    name: "Kelompok 5",
    theme: "bg-rose-100 border-rose-200 text-rose-800",
    icon: "🍎",
    members: ["Fabian", "Siti", "Dzikri", "Ferey", "Zilan", "Cyril"],
  },
];

const SPIN_WHEEL_COLORS = [
  "#10b981", // emerald
  "#0ea5e9", // sky
  "#f59e0b", // amber
  "#8b5cf6", // violet
  "#f43f5e", // rose
];

export function KelompokBelajar() {
  const [activeTab, setActiveTab] = useState<"daftar" | "spin">("daftar");
  const [studentsInput, setStudentsInput] = useState(
    "Hisyam\nRizky R\nIriawan\nSheina\nZahra\nCahaya\nPandu\nIsyaura\nIntan\nDaffa\nKivlan\nRadit\nKeyla\nGalang\nDzaky\nAyya\nAmey\nAyu\nSofi\nKinara\nNajwa\nAlif\nRizky A\nFabian\nSiti\nDzikri\nFerey\nZilan\nCyril",
  );
  const [spunGroups, setSpunGroups] = useState<string[][] | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinRotation, setSpinRotation] = useState(0);

  const handleSpin = () => {
    if (!studentsInput.trim()) return;

    setIsSpinning(true);
    // Random rotations for the wheel (at least 3 full spins)
    const newRotation = spinRotation + 1080 + Math.random() * 360;
    setSpinRotation(newRotation);

    setTimeout(() => {
      const students = studentsInput
        .split("\n")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      // Fisher-Yates shuffle
      for (let i = students.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [students[i], students[j]] = [students[j], students[i]];
      }

      // Group into 5
      const groups: string[][] = [[], [], [], [], []];
      students.forEach((student, index) => {
        groups[index % 5].push(student);
      });

      setSpunGroups(groups);
      setIsSpinning(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100 rounded-full blur-3xl opacity-50 -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-100 rounded-full blur-3xl opacity-50 -ml-16 -mb-16" />

        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-500 rounded-2xl mb-2">
            <Users size={24} className="drop-shadow-sm" />
          </div>
          <h2 className="text-2xl font-black text-slate-800">
            Kelompok Belajar
          </h2>
          <p className="text-sm font-medium text-slate-500">
            Daftar kelompok & alat acak kelompok seru!
          </p>
        </div>
      </div>

      <div className="flex bg-white rounded-2xl p-1 shadow-sm border border-slate-100">
        <button
          onClick={() => setActiveTab("daftar")}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === "daftar"
              ? "bg-indigo-500 text-white shadow-sm"
              : "text-slate-500 hover:text-indigo-600 hover:bg-slate-50"
          }`}
        >
          <UserRound size={18} />
          SDN Mekar Biru
        </button>
        <button
          onClick={() => setActiveTab("spin")}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === "spin"
              ? "bg-sky-500 text-white shadow-sm"
              : "text-slate-500 hover:text-sky-600 hover:bg-slate-50"
          }`}
        >
          <Shuffle size={18} />
          Spin Kelompok
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "daftar" ? (
          <motion.div
            key="daftar"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl" />
              <div className="relative z-10 flex items-center gap-3 mb-1">
                <Trophy className="text-amber-300" />
                <h3 className="font-extrabold text-lg">
                  Daftar Kelompok Tetap
                </h3>
              </div>
              <p className="text-indigo-100 text-sm font-medium relative z-10">
                SDN Mekar Biru - Kelas 4A
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MEKAR_BIRU_GROUPS.map((group, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  className={`${group.theme} rounded-2xl p-4 border shadow-sm relative overflow-hidden`}
                >
                  <div className="absolute -top-4 -right-4 text-6xl opacity-30">
                    {group.icon}
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="text-2xl">{group.icon}</div>
                      <h4 className="font-black text-lg">{group.name}</h4>
                    </div>
                    <ul className="space-y-2">
                      {group.members.map((member, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 text-sm font-bold bg-white/40 rounded-lg px-2 py-1.5"
                        >
                          <div className="w-5 h-5 rounded-full bg-white/60 flex items-center justify-center text-xs">
                            {i + 1}
                          </div>
                          {member}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="spin"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="bg-sky-50 rounded-2xl p-4 border border-sky-100 flex items-start gap-3">
              <div className="bg-sky-500 text-white p-2 rounded-xl shrink-0">
                <Dices size={20} />
              </div>
              <div>
                <h3 className="font-bold text-sky-900">
                  Spin Pembagian Kelompok
                </h3>
                <p className="text-sm text-sky-800/80 font-medium mt-0.5">
                  Masukkan daftar nama siswa untuk diacak menjadi 5 kelompok
                  belajar.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 space-y-4">
                <h4 className="font-bold text-slate-700 flex items-center gap-2">
                  <UserRound size={18} /> Daftar Nama Siswa
                </h4>
                <textarea
                  value={studentsInput}
                  onChange={(e) => setStudentsInput(e.target.value)}
                  placeholder="Ketik nama siswa, pisahkan dengan baris baru (Enter)..."
                  className="w-full h-48 border-2 border-slate-200 rounded-2xl p-4 focus:border-sky-500 outline-none text-sm font-medium resize-none bg-slate-50"
                />
                <button
                  onClick={handleSpin}
                  disabled={isSpinning || !studentsInput.trim()}
                  className="w-full btn-3d bg-gradient-to-b from-sky-400 to-sky-500 text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_0_#0284c7]"
                >
                  <RotateCw
                    size={18}
                    className={isSpinning ? "animate-spin" : ""}
                  />
                  {isSpinning ? "Mengacak..." : "Putar & Bagi Kelompok!"}
                </button>
              </div>

              <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col items-center justify-center overflow-hidden">
                <div className="relative w-64 h-64 mb-4">
                  {/* Wheel Pointer */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-2 z-20 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[20px] border-l-transparent border-r-transparent border-t-slate-800 drop-shadow-md" />

                  {/* The Wheel */}
                  <motion.div
                    className="w-full h-full rounded-full border-4 border-slate-800 overflow-hidden shadow-xl"
                    style={{
                      background: `conic-gradient(
                        ${SPIN_WHEEL_COLORS[0]} 0deg 72deg,
                        ${SPIN_WHEEL_COLORS[1]} 72deg 144deg,
                        ${SPIN_WHEEL_COLORS[2]} 144deg 216deg,
                        ${SPIN_WHEEL_COLORS[3]} 216deg 288deg,
                        ${SPIN_WHEEL_COLORS[4]} 288deg 360deg
                      )`,
                    }}
                    animate={{ rotate: spinRotation }}
                    transition={{ duration: 3, ease: "circOut" }}
                  >
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
                        style={{
                          transform: `rotate(${i * 72 + 36}deg)`,
                          transformOrigin: "50% 50%",
                        }}
                      >
                        <span className="text-white font-black text-xl drop-shadow-md -translate-y-16">
                          K{i + 1}
                        </span>
                      </div>
                    ))}
                    {/* Wheel Center */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full border-4 border-slate-800 shadow-inner z-10" />
                  </motion.div>
                </div>
              </div>
            </div>

            {spunGroups && !isSpinning && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 pt-4"
              >
                {spunGroups.map((group, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl border-2 shadow-sm overflow-hidden"
                    style={{ borderColor: SPIN_WHEEL_COLORS[index] }}
                  >
                    <div
                      className="p-3 text-center text-white font-black"
                      style={{ backgroundColor: SPIN_WHEEL_COLORS[index] }}
                    >
                      KELOMPOK {index + 1}
                    </div>
                    <ul className="p-3 space-y-1.5 min-h-[100px]">
                      {group.length > 0 ? (
                        group.map((member, i) => (
                          <li
                            key={i}
                            className="text-sm font-bold text-slate-700 bg-slate-50 rounded-lg px-2 py-1.5 border border-slate-100 flex items-center gap-2"
                          >
                            <div
                              className="w-1.5 h-1.5 rounded-full"
                              style={{
                                backgroundColor: SPIN_WHEEL_COLORS[index],
                              }}
                            />
                            {member}
                          </li>
                        ))
                      ) : (
                        <li className="text-xs text-slate-400 font-medium text-center py-4 italic">
                          Kosong
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
