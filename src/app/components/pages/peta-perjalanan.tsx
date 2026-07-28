import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Star,
  ShieldCheck,
  MapPin,
  Gamepad2,
  BookOpen,
  User,
  Users,
  Check,
  ArrowRight,
  X,
  Lock,
  Flower,
  Leaf,
  Sparkles,
} from "lucide-react";
import { useStore, TabId } from "../../store";
import { useNavTheme } from "../../nav-theme-context";
import ecoBestieImg from "../../../imports/Eco Bestie.webp";
import ecoHeroImg from "../../../imports/Eco Hero.webp";

export function PetaPerjalanan({
  onSelectNode,
}: {
  onSelectNode?: (nodeId: string) => void;
}) {
  const { completedNodes, setTab } = useStore();
  const { theme } = useNavTheme();

  const [selectedNodeData, setSelectedNodeData] = useState<any>(null);
  const [selectedBadge, setSelectedBadge] = useState<null | {
    id: string;
    name: string;
    image: string;
    desc: string;
    isUnlocked: boolean;
  }>(null);

  // Duolingo style map: 2 parts (Topik B & Topik C)
  const sections = [
    {
      id: "bagian-1",
      title: "Bagian 1: Modul Ajar 1",
      desc: "Mari belajar mengenali dan memilah berbagai jenis sampah di sekitarmu!",
      nodes: [
        {
          id: "pretest-1",
          type: "quiz",
          label: "Soal: Pretest",
          icon: Star,
          tab: "asesmen",
          instruction:
            "Ayo kerjakan Soal Pretest untuk menguji sejauh mana pengetahuan awalmu tentang pengelolaan sampah!",
        },
        {
          id: "read-1",
          type: "read",
          label: "Materi: Memilah Jenis Sampah",
          icon: BookOpen,
          tab: "pojok",
          instruction:
            "Mari kita baca materi Memilah Jenis Sampah di Pojok Pintar agar lebih paham.",
        },
        {
          id: "task-1",
          type: "task",
          label: "Tugas Individu: Eco Art",
          icon: User,
          tab: "galeri",
          instruction:
            "Waktunya Eco Art! Buatlah kreasi bebas secara individu dari bahan bekas dan unggah di Galeri.",
        },
        {
          id: "task-2",
          type: "task",
          label: "Tugas Kelompok: Eco Cover Book",
          icon: Users,
          tab: "galeri",
          instruction:
            "Tugas Kelompok! Buatlah Eco Cover Book bersama kelompokmu dan kumpulkan karyanya.",
        },
        {
          id: "game-1",
          type: "game",
          label: "Game: Eco Sort",
          icon: Gamepad2,
          tab: "zona",
          instruction:
            "Ayo bermain Eco Sort di Zona Aktivitas untuk melatih ketangkasanmu memilah sampah!",
        },
        {
          id: "quiz-1",
          type: "quiz",
          label: "Quiz: Eco Quiz",
          icon: Star,
          tab: "asesmen",
          instruction:
            "Ayo uji pemahamanmu tentang materi yang telah dipelajari dengan mengerjakan Eco Quiz!",
        },
        {
          id: "badge-1",
          type: "badge",
          label: "Lencana: Eco Bestie",
          isBadge: true,
          icon: ShieldCheck,
          tab: "profil",
          instruction:
            "Selamat! Kamu berhak mendapatkan lencana Eco Bestie jika telah menyelesaikan tantangan ini. Lencana dapat dilihat di halaman Profil.",
        },
      ],
    },
    {
      id: "bagian-2",
      title: "Bagian 2: Modul Ajar 2",
      desc: "Wujudkan aksi nyata mengolah sampah lewat karya poster kreatif!",
      nodes: [
        {
          id: "read-2",
          type: "read",
          label: "Materi: Mengenal Konsep 3R",
          icon: BookOpen,
          tab: "pojok",
          instruction:
            "Pelajari materi Mengenal Konsep 3R (Reduce, Reuse, Recycle) di Pojok Pintar.",
        },
        {
          id: "task-3",
          type: "task",
          label: "Tugas Individu: Eco Poster",
          icon: User,
          tab: "galeri",
          instruction:
            "Buat Eco Poster secara individu sebagai kampanye kebersihan lingkungan dan bagikan hasilnya.",
        },
        {
          id: "task-4",
          type: "task",
          label: "Tugas Kelompok: Eco Flower & Eco Frame",
          icon: Users,
          tab: "galeri",
          instruction:
            "Tugas Kelompok: Kreasikan sampah anorganik menjadi Eco Flower & Eco Frame bersama timmu.",
        },
        {
          id: "game-2",
          type: "game",
          label: "Game: Eco Words",
          icon: Gamepad2,
          tab: "zona",
          instruction:
            "Saatnya main Eco Words di Zona Aktivitas, temukan kata-kata penting seputar pengelolaan sampah!",
        },
        {
          id: "quiz-2",
          type: "quiz",
          label: "Kuis: Eco Esai",
          icon: Star,
          tab: "asesmen",
          instruction:
            "Coba jawab Eco Esai untuk melatih pikiran kritis tentang kebersihan lingkungan.",
        },
        {
          id: "posttest-1",
          type: "quiz",
          label: "Soal: Posttest",
          icon: Star,
          tab: "asesmen",
          instruction:
            "Kerjakan Soal Posttest untuk melihat perkembangan belajarmu setelah menyelesaikan modul ini!",
        },
        {
          id: "task-5",
          type: "task",
          label: "Refleksi: Eco Notes",
          icon: BookOpen,
          tab: "diskusi",
          instruction:
            "Waktunya refleksi! Tambahkan Eco Notes atau bagikan pengalaman seru belajarmu di Forum Diskusi.",
        },
        {
          id: "badge-2",
          type: "badge",
          label: "Lencana: Eco Hero",
          isBadge: true,
          icon: ShieldCheck,
          tab: "profil",
          instruction:
            "Luar Biasa! Kamu mendapatkan lencana Eco Hero. Selalu lindungi bumi kita, cek hasilnya di Profil!",
        },
      ],
    },
  ];

  const handleGoToTab = (tabToNavigate: TabId, id: string) => {
    setSelectedNodeData(null);
    setTab(tabToNavigate);
    if (onSelectNode) onSelectNode(id);
  };

  return (
    <div className="flex flex-col gap-8 pb-20 items-center justify-center max-w-2xl mx-auto relative">
      {/* Node Instruction Modal */}
      <AnimatePresence>
        {selectedNodeData && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedNodeData(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[32px] p-6 border-[5px] shadow-2xl z-50 flex flex-col items-center text-center"
              style={{ borderColor: theme.cardBorder }}
            >
              <button
                onClick={() => setSelectedNodeData(null)}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full p-2 transition-colors cursor-pointer"
              >
                <X size={18} strokeWidth={3} />
              </button>

              <div
                className="w-16 h-16 rounded-full bg-slate-100 mb-4 flex items-center justify-center border-4"
                style={{ borderColor: theme.cardBorder }}
              >
                <selectedNodeData.icon
                  size={28}
                  className="drop-shadow-sm"
                  style={{ color: theme.accentColor }}
                  strokeWidth={2.5}
                />
              </div>

              <h3 className="text-xl font-black text-slate-800 mb-2">
                {selectedNodeData.label}
              </h3>
              <p className="text-slate-600 font-bold leading-relaxed text-sm md:text-base bg-slate-50 rounded-2xl p-4 border-2 border-slate-100 w-full mb-6 text-left">
                💡{" "}
                <span className="ml-1 opacity-90">
                  {selectedNodeData.instruction}
                </span>
              </p>

              <button
                onClick={() =>
                  handleGoToTab(
                    selectedNodeData.tab as TabId,
                    selectedNodeData.id,
                  )
                }
                className="w-full text-white font-black px-6 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-[0_6px_0_rgba(0,0,0,0.15)] hover:bg-opacity-90 active:translate-y-1 active:shadow-[0_2px_0_rgba(0,0,0,0.15)] transition-all cursor-pointer text-sm md:text-base uppercase tracking-wider"
                style={{ background: theme.accentGradient }}
              >
                Mulai Kerjakan <ArrowRight size={20} strokeWidth={3} />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {sections.map((section, sIndex) => (
        <div
          key={section.id}
          className="w-full relative flex flex-col items-center"
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sIndex * 0.2 }}
            className={`w-full rounded-[32px] p-6 mb-8 text-white shadow-[0_8px_0_rgba(0,0,0,0.15)] flex justify-between items-center z-10`}
            style={{ background: theme.accentGradient }}
          >
            <div>
              <h2 className="text-xl font-black drop-shadow-sm">
                {section.title}
              </h2>
              <p
                className="text-white/80 font-bold max-w-sm mt-1 leading-snug drop-shadow-sm"
                style={{ fontSize: 13 }}
              >
                {section.desc}
              </p>
            </div>
            <div className="bg-white/20 p-3 rounded-full shrink-0 shadow-inner">
              <MapPin size={24} className="text-white" />
            </div>
          </motion.div>

          {/* Nodes Container */}
          <div className="relative py-12 flex flex-col items-center gap-16 w-full">
            {/* SVG Path connecting nodes */}
            <svg
              className="absolute top-0 bottom-0 left-0 right-0 w-full h-full pointer-events-none"
              style={{ zIndex: 0 }}
            >
              <path
                d="M 50% 10% C 70% 30%, 30% 50%, 50% 70% C 70% 90%, 50% 100%, 50% 100%"
                stroke="#e5e7eb"
                strokeWidth="16"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            {section.nodes.map((node, i) => {
              // Creating a snake-like offset for x-axis
              const offsetPattern = [0, 60, 0, -60];
              const offsetX = offsetPattern[i % 4];
              
              // Badge completion logic: Check if all sibling challenges in the section are completed
              const isCompleted = node.isBadge 
                ? (node.id === "badge-1" 
                    ? ["pretest-1", "read-1", "task-1", "task-2", "game-1", "quiz-1"].every(id => completedNodes.includes(id))
                    : ["read-2", "task-3", "task-4", "game-2", "quiz-2", "posttest-1", "task-5"].every(id => completedNodes.includes(id))
                  )
                : completedNodes.includes(node.id);

              return (
                <motion.div
                  key={node.id}
                  className="relative z-10 flex flex-col items-center"
                  style={{ transform: `translateX(${offsetX}px)` }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Floating tooltip/label */}
                  <div
                    className="absolute -top-16 whitespace-nowrap bg-white px-4 py-2.5 rounded-2xl border-2 shadow-xl font-black text-sm z-20 flex items-center gap-3 active:scale-95 transition-all cursor-pointer"
                    style={{
                      color: isCompleted ? "#064e3b" : theme.accentColor,
                      borderColor: isCompleted ? "#10b981" : theme.cardBorder,
                      backgroundColor: isCompleted ? "#ecfdf5" : "white",
                    }}
                    onClick={(e) => {
                      if (node.isBadge) {
                        e.stopPropagation();
                        setSelectedBadge({
                          id: node.id,
                          name: node.id === "badge-1" ? "Eco Bestie" : "Eco Hero",
                          image: node.id === "badge-1" ? ecoBestieImg : ecoHeroImg,
                          desc: node.id === "badge-1" 
                            ? "Kamu adalah sahabat alam. Berhasil menyelesaikan Modul 1 dengan semangat!" 
                            : "Seorang pelindung bumi yang tangguh. Berhasil menyelesaikan Modul 2 dengan gemilang!",
                          isUnlocked: isCompleted
                        });
                      }
                    }}
                  >
                    {node.isBadge && (
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-300 ${!isCompleted ? "grayscale opacity-80 bg-slate-200 border-2 border-slate-300" : "shadow-xl glow-emerald ring-2 ring-emerald-300"}`}
                      >
                        {isCompleted && (
                          <>
                            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/20 to-transparent animate-pulse" />
                            <div className="absolute w-2 h-2 bg-emerald-400 rounded-full animate-orbit blur-[1px] opacity-70" />
                          </>
                        )}
                        <img
                          src={
                            node.id === "badge-1" ? ecoBestieImg : ecoHeroImg
                          }
                          alt="Badge Icon"
                          className="w-full h-full object-cover relative z-10"
                        />
                        {isCompleted && (
                          <div className="absolute inset-x-0 h-full bg-white/40 skew-x-12 animate-shine pointer-events-none z-20" />
                        )}
                        {!isCompleted && (
                          <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-[1px] z-30">
                            <Lock
                              size={20}
                              className="text-white drop-shadow-md"
                              strokeWidth={3}
                            />
                          </div>
                        )}
                      </div>
                    )}
                    <span className="drop-shadow-sm">{node.label}</span>
                    <div
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 rotate-45"
                      style={{
                        borderColor: isCompleted ? "#10b981" : theme.cardBorder,
                        backgroundColor: isCompleted ? "#ecfdf5" : "white",
                      }}
                    />
                  </div>

                  <button
                    onClick={() => setSelectedNodeData(node)}
                    className={`w-20 h-20 rounded-full flex items-center justify-center relative shadow-[0_8px_0_rgba(0,0,0,0.15)] transition-colors border-b-[8px] z-10 cursor-pointer ${isCompleted ? "bg-amber-400 border-b-amber-600" : "border-b-black/20"}`}
                    style={
                      !isCompleted ? { background: theme.accentGradient } : {}
                    }
                  >
                    {/* Inner highlight for 3D effect */}
                    <div className="absolute inset-2 rounded-full border-t-4 border-white/30 pointer-events-none" />

                    <node.icon
                      className={`w-8 h-8 drop-shadow-md ${isCompleted ? "text-amber-100" : "text-white"}`}
                      strokeWidth={3}
                    />

                    {/* Green checkmark mark for completed tasks */}
                    {isCompleted && (
                      <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border-[3px] border-white shadow-sm z-20 w-8 h-8 flex items-center justify-center">
                        <Check size={16} strokeWidth={4} />
                      </div>
                    )}
                  </button>

                  {node.isBadge && isCompleted && (
                    <motion.div
                      className="absolute -inset-4 z-0 pointer-events-none opacity-50"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <div className="w-full h-full border-4 border-amber-300 border-dashed rounded-full" />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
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
          0% { transform: rotate(0deg) translateX(30px) rotate(0deg); opacity: 0.8; }
          100% { transform: rotate(360deg) translateX(30px) rotate(-360deg); opacity: 0.8; }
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
      `}</style>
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
              className="text-3xl font-black text-slate-800 mb-3 font-fredoka"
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
                : `Selesaikan tantangan Modul ${badge.id === "badge-1" ? "1" : "2"} untuk mendapatkan lencana spesial ini!`}
            </p>

            <button
              onClick={onClose}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all"
            >
              Tutup Pratinjau
            </button>
          </div>
        </div>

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
