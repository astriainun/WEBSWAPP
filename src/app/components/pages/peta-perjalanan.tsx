import { motion } from "motion/react";
import { Star, ShieldCheck, MapPin, Gamepad2, BookOpen } from "lucide-react";
import { useStore } from "../../store";
import { useNavTheme } from "../../nav-theme-context";

export function PetaPerjalanan({ onSelectNode }: { onSelectNode?: (nodeId: string) => void }) {
  const { completedNodes } = useStore();
  const { theme } = useNavTheme();
  // Duolingo style map: 2 parts (Topik B & Topik C), 6 nodes per part
  const sections = [
    {
      id: "bagian-1",
      title: "Bagian 1: Modul Ajar 1",
      desc: "Mari belajar mengenali dan memilah berbagai jenis sampah di sekitarmu!",
      nodes: [
        { id: "read-1", type: "read", label: "Materi: Jenis Sampah", icon: BookOpen },
        { id: "game-1", type: "game", label: "Game: Detektif Taman", icon: Gamepad2 },
        { id: "quiz-1", type: "quiz", label: "Kuis: Pilah Cepat", icon: Star },
        { id: "read-2", type: "read", label: "Pojok Pintar: Bahaya Plastik", icon: BookOpen },
        { id: "game-2", type: "game", label: "Game: Hujan Sampah", icon: Gamepad2 },
        { id: "badge-1", type: "badge", label: "Lencana: Sahabat Hijau", isBadge: true, icon: ShieldCheck },
      ]
    },
    {
      id: "bagian-2",
      title: "Bagian 2: Modul Ajar 2",
      desc: "Wujudkan aksi nyata mengolah sampah lewat karya poster kreatif!",
      nodes: [
        { id: "read-3", type: "read", label: "Materi: Olah Organik", icon: BookOpen },
        { id: "game-3", type: "game", label: "Game: Balap Pemilah", icon: Gamepad2 },
        { id: "quiz-2", type: "quiz", label: "Kuis: Kreatif Mengolah", icon: Star },
        { id: "read-4", type: "read", label: "Inspirasi: Poster Eco", icon: BookOpen },
        { id: "game-4", type: "game", label: "Tantangan: Proyek Mini", icon: Gamepad2 },
        { id: "badge-2", type: "badge", label: "Lencana: Penjaga Bumi", isBadge: true, icon: ShieldCheck },
      ]
    }
  ];

  return (
    <div className="flex flex-col gap-8 pb-20 items-center justify-center max-w-2xl mx-auto">
      {sections.map((section, sIndex) => (
        <div key={section.id} className="w-full relative flex flex-col items-center">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sIndex * 0.2 }}
            className={`w-full rounded-[32px] p-6 mb-8 text-white shadow-[0_8px_0_rgba(0,0,0,0.15)] flex justify-between items-center`}
            style={{ background: theme.accentGradient }}
          >
            <div>
              <h2 className="text-xl font-black">{section.title}</h2>
              <p className="text-white/80 font-bold" style={{ fontSize: 14 }}>{section.desc}</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <MapPin size={24} className="text-white" />
            </div>
          </motion.div>

          {/* Nodes Container */}
          <div className="relative py-8 flex flex-col items-center gap-12 w-full">
            {/* SVG Path connecting nodes */}
            <svg className="absolute top-0 bottom-0 left-0 right-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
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
              const offsetPattern = [0, 40, 0, -40]; 
              const offsetX = offsetPattern[i % 4];
              const isCompleted = completedNodes.includes(node.id);

              return (
                <motion.div
                  key={node.id}
                  className="relative z-10 flex flex-col items-center"
                  style={{ transform: `translateX(${offsetX}px)` }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Floating tooltip/label */}
                  <div className="absolute -top-10 whitespace-nowrap bg-white px-3 py-1.5 rounded-xl border-2 shadow-sm font-bold text-[13px]" style={{ color: isCompleted ? "#d97706" : theme.accentColor, borderColor: isCompleted ? "#fef3c7" : theme.cardBorder }}>
                    {node.label}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 rotate-45" style={{ borderColor: isCompleted ? "#fef3c7" : theme.cardBorder }} />
                  </div>

                  <button
                    onClick={() => {
                        if (onSelectNode) onSelectNode(node.id);
                    }}
                    className={`w-20 h-20 rounded-full flex items-center justify-center relative shadow-[0_8px_0_rgba(0,0,0,0.15)] transition-colors border-b-[8px] z-10 ${isCompleted ? "bg-amber-400 border-b-amber-600" : "border-b-black/20"}`}
                    style={!isCompleted ? { background: theme.accentGradient } : {}}
                  >
                    {/* Inner highlight for 3D effect */}
                    <div className="absolute inset-2 rounded-full border-t-4 border-white/30 pointer-events-none" />
                    
                    <node.icon className={`w-8 h-8 ${isCompleted ? "text-amber-100" : "text-white"}`} strokeWidth={3} />
                  </button>
                  
                  {node.isBadge && isCompleted && (
                    <motion.div 
                      className="absolute -inset-4 z-0 pointer-events-none opacity-50"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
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
    </div>
  );
}
