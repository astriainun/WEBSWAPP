import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Leaf,
  Recycle,
  Volume2,
  Shield,
  Heart,
  HelpCircle,
  MessageSquare,
  QrCode,
} from "lucide-react";

import sertaSowieImg from "../../../imports/SOWIE.webp";
import kuningImg from "../../../imports/kuning.webp";
import pilaImg from "../../../imports/PILA.webp";
import pikoImg from "../../../imports/PIKO.webp";
import daunBeterbanganImg from "../../../imports/Daun_Beterbangan.webp";

type Mascot = {
  id: string;
  name: string;
  image: string;
  role: string;
  slogan: string;
  fullname: string;
  narration: string;
  narrationsEscaped: string[];
  bg: string;
  badge: string;
  accent: string;
  icon: any;
  colorHex: string;
};

const MASCOTS: Mascot[] = [
  {
    id: "sowie",
    name: "SOWIE",
    image: sertaSowieImg,
    role: "SOWIE",
    slogan: "Sahabat Setia Penjaga Kebersihan",
    fullname: "Sort Waste Bestie",
    narration:
      "Halo, Teman-teman! Namaku SOWIE. Aku adalah maskot resmi WEBSWAP. Cita-citaku adalah mewujudkan lingkungan sekolah dan taman yang bersih dari tumpukan sampah. Namun, aku tidak dapat mewujudkannya sendirian. Aku membutuhkan bantuanmu bersama dua agen hebat kita untuk memilah sampah sesuai dengan jenisnya. Ayo, kita mulai petualangan seru ini bersama-sama!",
    narrationsEscaped: [
      "Halo, Teman-teman! Aku SOWIE, pemandu setiamu di WEBSWAP! 🥦",
      "Cita-citaku adalah sekolah & taman bersih bebas dari timbunan sampah.",
      "Aku butuh bantuan kalian mendisiplinkan diri dalam memilah sampah!",
      "Bersama Pila & Piko, mari kita ubah bumi menjadi tempat yang lebih asri!",
    ],
    bg: "bg-emerald-50/95",
    badge: "bg-emerald-500",
    accent: "text-emerald-700",
    icon: Sparkles,
    colorHex: "#10b981",
  },
  {
    id: "pila",
    name: "PILA",
    image: pilaImg,
    role: "Agen Pemilah Sampah Organik",
    slogan: "Pelindung Alam dan Pengolah Kompos",
    fullname: "Pemilah Item Lingkungan Alami",
    narration:
      "Hai, aku Pila! Tugasku adalah memilah barang-barang yang berasal dari alam dan dapat membusuk secara alami untuk memberi makan cacing tanah. Jika kamu menemukan sisa buah apel, kulit pisang, atau daun kering, berikan saja kepadaku. Kita akan mengolahnya bersama-sama menjadi pupuk kompos yang sangat subur bagi tanaman!",
    narrationsEscaped: [
      "Hai! Aku Pila, penjaga kesuburan tanah dan teman para tanaman! 🌿",
      "Serahkan kulit pisang, daun kering, dan sisa makananmu kepadaku.",
      "Kita akan olah semuanya menjadi pupuk organik dalam komposter!",
      "Ingat: sisa organik itu emas bagi kehidupan tanaman kita!",
    ],
    bg: "bg-lime-50/95",
    badge: "bg-lime-600",
    accent: "text-lime-700",
    icon: Leaf,
    colorHex: "#65a30d",
  },
  {
    id: "piko",
    name: "PIKO",
    image: pikoImg,
    role: "Agen Pemilah Sampah Anorganik",
    slogan: "Ahli Penyelamat Barang Daur Ulang",
    fullname: "Pemilah Item Kemasan & Olahan",
    narration:
      "Halo, aku Piko! Serahkan kepadaku semua sampah kemasan plastik, kaleng, dan kaca hasil olahan pabrik yang tidak dapat membusuk. Sampah jenis ini tidak boleh dibuang sembarangan karena dapat mencemari lingkungan. Bersamaku, kita akan memilahnya agar dapat didaur ulang menjadi barang baru yang bermanfaat!",
    narrationsEscaped: [
      "Yo! Aku Piko, pemburu sisa plastik dan botol-botol kemasan! ♻️",
      "Benda-benda buatan pabrik ini tidak bisa hancur sendiri dalam tanah.",
      "Jangan buang ke kali ya! Bawa ke aku untuk didaur ulang jadi barang baru.",
      "Satu botol yang kamu selamatkan berarti satu langkah menjauhi polusi!",
    ],
    bg: "bg-green-50/95",
    badge: "bg-green-600",
    accent: "text-green-700",
    icon: Recycle,
    colorHex: "#16a34a",
  },
];

const MagnifyingText = ({
  text,
  className,
  style,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center pointer-events-auto ${className || ""}`}
      style={style}
    >
      {text.split("").map((c, i) => (
        <span
          key={i}
          className="inline-block transition-transform duration-200 ease-out hover:scale-[3.5] hover:-translate-y-3 hover:font-black hover:z-50 cursor-none origin-bottom relative"
          style={{ textShadow: "0 4px 10px rgba(0,0,0,0)" }}
          onMouseOver={(e) => {
            (e.currentTarget as HTMLElement).style.textShadow =
              "0 8px 15px rgba(20, 184, 166, 0.4)";
            if (style && (style as any).WebkitTextFillColor) {
              (
                (e.currentTarget as HTMLElement).style as any
              ).webkitTextFillColor = "unset";
              (e.currentTarget as HTMLElement).style.color = "#0f766e"; // teal-700
            }
          }}
          onMouseOut={(e) => {
            (e.currentTarget as HTMLElement).style.textShadow =
              "0 4px 10px rgba(0,0,0,0)";
            if (style && (style as any).WebkitTextFillColor) {
              (
                (e.currentTarget as HTMLElement).style as any
              ).webkitTextFillColor = (style as any).WebkitTextFillColor;
              (e.currentTarget as HTMLElement).style.color = "";
            }
          }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </span>
  );
};

export function PengenalanMaskot() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHoveringItem, setIsHoveringItem] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "img" ||
        target.tagName.toLowerCase() === "span" ||
        target.tagName.toLowerCase() === "p"
      ) {
        setIsHoveringItem(true);
      } else {
        setIsHoveringItem(false);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      setMousePos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  const [activeMascot, setActiveMascot] = useState<string | null>(null);
  const [speechIdx, setSpeechIdx] = useState<Record<string, number>>({
    sowie: 0,
    pila: 0,
    piko: 0,
  });
  const [isPlaying, setIsPlaying] = useState<Record<string, boolean>>({});
  const [isFlipped, setIsFlipped] = useState<Record<string, boolean>>({
    sowie: false,
    pila: false,
    piko: false,
  });
  const [hearts, setHearts] = useState<Record<string, number>>({
    sowie: 12,
    pila: 8,
    piko: 15,
  });
  const [sowieVar, setSowieVar] = useState(0);

  const SOWIE_VARIANTS = [
    {
      img: sertaSowieImg,
      name: "SOWIE",
      fullname: "TONG SAMPAH ORGANIK",
      textColor: "text-emerald-500",
      filter: "none",
      imgScale: 1,
      hoverScale: 1.15,
      tapScale: 1.35,
      lanyardBg: "bg-gradient-to-b from-emerald-200/90 to-green-200/90",
      cardBg:
        "linear-gradient(135deg, rgba(167, 243, 208, 0.3) 0%, rgba(187, 247, 208, 0.3) 100%)",
    },
    {
      img: kuningImg,
      name: "SOWIE",
      fullname: "TONG SAMPAH ANORGANIK",
      textColor: "text-yellow-500",
      filter: "none",
      imgScale: 0.75,
      hoverScale: 0.9,
      tapScale: 1.0,
      lanyardBg: "bg-gradient-to-b from-yellow-200/90 to-amber-200/90",
      cardBg:
        "linear-gradient(135deg, rgba(253, 230, 138, 0.3) 0%, rgba(254, 240, 138, 0.3) 100%)",
    },
    {
      img: sertaSowieImg,
      name: "SOWIE",
      fullname: "TONG SAMPAH B3",
      textColor: "text-red-500",
      filter: "hue-rotate(250deg) saturate(1.8) brightness(0.9)",
      imgScale: 1,
      hoverScale: 1.15,
      tapScale: 1.35,
      lanyardBg: "bg-gradient-to-b from-rose-200/90 to-red-200/90",
      cardBg:
        "linear-gradient(135deg, rgba(254, 202, 202, 0.3) 0%, rgba(252, 165, 165, 0.3) 100%)",
    },
  ];

  useEffect(() => {
    const intv = setInterval(() => {
      setSowieVar((prev) => (prev + 1) % 3);
    }, 2500);
    return () => clearInterval(intv);
  }, []);

  const [flyingLeaves, setFlyingLeaves] = useState<
    {
      id: string;
      x: number;
      y: number;
      mascotId: string;
      rotation: number;
      type: "leaf" | "heart";
    }[]
  >([]);

  const handleMascotTouch = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent card flip
    // generate leaves only
    const newLeaves = Array.from({ length: 25 }).map((_, i) => ({
      id: `${Date.now()}-${i}`,
      mascotId: id,
      type: "leaf" as "heart" | "leaf",
      x: (Math.random() - 0.5) * 600, // random spread much wider
      y: (Math.random() - 0.5) * 600 - 100,
      rotation: Math.random() * 360,
    }));

    setFlyingLeaves((prev) => [...prev, ...newLeaves]);

    setTimeout(() => {
      setFlyingLeaves((prev) =>
        prev.filter((l) => !newLeaves.find((nl) => nl.id === l.id)),
      );
    }, 1800);
  };

  const triggerNextSpeech = (id: string) => {
    // Play wave sound effect animation
    setIsPlaying((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setIsPlaying((prev) => ({ ...prev, [id]: false }));
    }, 1200);

    setSpeechIdx((prev) => {
      const currentIdx = prev[id];
      const limit =
        MASCOTS.find((m) => m.id === id)?.narrationsEscaped.length || 1;
      return {
        ...prev,
        [id]: (currentIdx + 1) % limit,
      };
    });
  };

  const handleLove = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHearts((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
  };

  return (
    <div className="space-y-8 select-none custom-cursor-container">
      {/* Custom Glass Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
        animate={{
          x: mousePos.x - 40,
          y: mousePos.y - 40,
          scale: isHoveringItem ? 1.6 : 1,
          opacity: mousePos.x === -100 ? 0 : 1, // Hide until mouse moves
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      >
        <div
          className="relative rounded-full"
          style={{
            width: 80,
            height: 80,
            background:
              "radial-gradient(circle, rgba(255,255,255,0.05) 0%, rgba(125,211,252,0.2) 100%)",
            border: "3px solid rgba(186, 230, 253, 0.8)",
            boxShadow:
              "0 8px 32px rgba(125, 211, 252, 0.4), inset 0 0 25px rgba(255, 255, 255, 0.9)",
            backdropFilter: "contrast(1.25) saturate(1.2) brightness(1.1)",
          }}
        >
          {/* Glass glare effect for convex look */}
          <div className="absolute top-2 left-3 w-6 h-3 bg-white/80 rounded-full rotate-45 blur-[0.5px]" />
          <div className="absolute bottom-2 right-2 w-3 h-1.5 bg-white/50 rounded-full rotate-45 blur-[0.5px]" />

          {/* Detective Glass Handle */}
          <div
            className="absolute -bottom-[14px] -right-[14px] w-6 h-3 bg-gradient-to-br from-slate-300 to-slate-500 rounded-full rotate-45 shadow-md border border-slate-200"
            style={{ transformOrigin: "center" }}
          />
          <div
            className="absolute -bottom-[26px] -right-[26px] w-[26px] h-[10px] bg-gradient-to-br from-sky-600 to-blue-800 rounded-full rotate-45 shadow-lg border border-sky-400"
            style={{ transformOrigin: "center" }}
          />
        </div>
      </motion.div>

      {/* Styles for interactive keyframes and custom cursor wrapper */}
      <style>{`
        .custom-cursor-container * {
          cursor: none !important;
        }
        @keyframes soundwave {
          0%, 100% { height: 4px; opacity: 0.6; }
          50% { height: 16px; opacity: 1; }
        }
        .animate-bar-1 { animation: soundwave 0.8s ease-in-out infinite; }
        .animate-bar-2 { animation: soundwave 0.5s ease-in-out infinite; }
        .animate-bar-3 { animation: soundwave 1.1s ease-in-out infinite; }
        .animate-bar-4 { animation: soundwave 0.7s ease-in-out infinite; }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: rotateSlow 15s linear infinite; }
      `}</style>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full text-center relative rounded-[32px] overflow-hidden p-6 mx-auto mb-4 -mt-12"
        style={{
          background:
            "linear-gradient(135deg, rgba(191, 219, 254, 0.4) 0%, rgba(167, 243, 208, 0.4) 100%)", // soft blue to soft mint green
          border: "2px solid rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(20px) saturate(120%)",
          boxShadow:
            "0 25px 50px -12px rgba(0,0,0,0.1), inset 0 4px 20px rgba(255,255,255,0.7)",
        }}
      >
        <h2
          className="font-black tracking-tight"
          style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            background: "linear-gradient(135deg, #34d399 0%, #10b981 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 2px 10px rgba(255,255,255,0.4)",
          }}
        >
          The Agent of Environment
        </h2>
      </motion.div>

      {/* Grid of 3D Lanyards with Slanted Zigzag Tilt */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
        {MASCOTS.map((m, i) => {
          const isSowie = m.id === "sowie";
          const currentVar = isSowie ? SOWIE_VARIANTS[sowieVar] : null;

          const Icon = m.icon;
          const currentText = m.narrationsEscaped[speechIdx[m.id]];

          const mascotImage = currentVar ? currentVar.img : m.image;
          const mascotName = currentVar ? currentVar.name : m.name;
          const mascotFullname = currentVar ? currentVar.fullname : m.fullname;
          const mascotFilter = currentVar ? currentVar.filter : "none";
          const mascotScale = currentVar ? currentVar.imgScale : 1;
          const mascotHoverScale = currentVar
            ? currentVar.hoverScale
            : 1.35 * mascotScale;
          const mascotTapScale = currentVar
            ? currentVar.tapScale
            : 1.8 * mascotScale;

          // Let's create an alternating tilted layout (slant / zigzag miring)
          // i=0 tilts left, i=1 tilts right, i=2 tilts light left
          const tiltClass =
            i === 0
              ? "rotate-[-3deg] hover:rotate-[1deg]"
              : i === 1
                ? "rotate-[3deg] hover:rotate-[-1deg]"
                : "rotate-[-1.5deg] hover:rotate-[2deg]";

          // Sowie -> order-1 on mobile, order-2 on md (center)
          // Pila -> order-2 on mobile, order-1 on md (left)
          // Piko -> order-3 on mobile, order-3 on md (right)
          const orderClass =
            m.id === "sowie"
              ? "order-1 md:order-2"
              : m.id === "pila"
                ? "order-2 md:order-1"
                : "order-3 md:order-3";

          return (
            <div
              key={m.id}
              className={`relative flex flex-col items-center pt-8 min-h-[480px] ${orderClass}`}
              id={`lanyard-container-${m.id}`}
            >
              {/* Cute Soft Green Clip */}
              <div className="absolute top-0 w-8 h-4 bg-gradient-to-br from-emerald-200 to-teal-300 rounded-full shadow-[0_3px_6px_rgba(16,185,129,0.4)] border-2 border-white z-30 pointer-events-none flex items-center justify-center">
                <div className="w-3 h-1 bg-white/80 rounded-full shadow-inner" />
              </div>

              {/* Interactive Pendulum Swinging Body */}
              <motion.div
                className="w-full flex flex-col items-center relative"
                style={{ transformOrigin: "top center" }}
                animate={{
                  rotate: [
                    i === 0 ? -6 : i === 1 ? 7 : -5,
                    i === 0 ? 6 : i === 1 ? -7 : 5,
                    i === 0 ? -6 : i === 1 ? 7 : -5,
                  ],
                  y: [0, -6, 0],
                }}
                whileHover={{
                  rotate: 0,
                  y: 0,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 400, damping: 10 },
                }}
                whileTap={{
                  rotate: 0,
                  y: 0,
                  scale: 0.98,
                  transition: { type: "spring", stiffness: 400, damping: 10 },
                }}
                transition={{
                  rotate: {
                    repeat: Infinity,
                    duration: 1.2 + i * 0.15,
                    ease: "easeInOut",
                  },
                  y: {
                    repeat: Infinity,
                    duration: 0.8 + i * 0.1,
                    ease: "easeInOut",
                  },
                }}
              >
                {/* Cute Lanyard Strap & Clip inside the swinging body */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none">
                  {/* Lanyard Strap with exact WEBSWAP cyan/blue gradient */}
                  <div
                    className={`w-8 h-40 rounded-t-full rounded-b-lg absolute bottom-12 -z-10 ${currentVar ? currentVar.lanyardBg : "bg-gradient-to-b from-teal-200/90 to-blue-200/90"} border border-white/60 shadow-[0_4px_10px_rgba(0,0,0,0.05),inset_0_2px_4px_rgba(255,255,255,0.9)]`}
                  />

                  {/* Metal Carabiner Clip */}
                  <div className="w-12 h-16 bg-gradient-to-b from-gray-100 to-gray-300 rounded-2xl border-2 border-white shadow-lg relative flex items-end justify-center pb-2 z-10 bottom-4">
                    <div className="w-5 h-6 rounded-full border-4 border-gray-400/40"></div>
                  </div>

                  {/* Hole Punch in the Glass Card */}
                  <div className="w-20 h-7 bg-white/40 backdrop-blur-md rounded-full shadow-inner border-[1.5px] border-white -mt-7 z-20 flex items-center justify-center">
                    <div className="w-12 h-2.5 bg-black/10 rounded-full shadow-inner"></div>
                  </div>
                </div>

                {/* LANYARD CARD FRAME (Glass Card) - Nested inside swinging container */}
                <div
                  className="w-[280px] sm:w-[300px] cursor-pointer relative mt-20 mx-auto [perspective:1200px]"
                  style={{ aspectRatio: "3.2 / 4.7" }}
                >
                  <motion.div
                    className="w-full h-full relative"
                    animate={{ rotateY: isFlipped[m.id] ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    style={{ transformStyle: "preserve-3d" }}
                    onClick={() => {
                      setIsFlipped((prev) => ({
                        ...prev,
                        [m.id]: !prev[m.id],
                      }));
                      if (!isFlipped[m.id]) {
                        setActiveMascot(activeMascot === m.id ? null : m.id);
                        triggerNextSpeech(m.id);
                      }
                    }}
                  >
                    {/* FRONT FACE */}
                    <div
                      className="absolute inset-0 w-full h-full rounded-[32px] shadow-2xl p-5 flex flex-col"
                      style={{
                        background: currentVar
                          ? currentVar.cardBg
                          : "linear-gradient(135deg, rgba(191, 219, 254, 0.25) 0%, rgba(167, 243, 208, 0.25) 100%)",
                        border: "3px solid rgba(255, 255, 255, 0.6)",
                        backdropFilter: "blur(24px) saturate(120%)",
                        boxShadow:
                          "0 25px 50px -12px rgba(0,0,0,0.1), inset 0 4px 20px rgba(255,255,255,0.7)",
                        WebkitBackfaceVisibility: "hidden",
                        backfaceVisibility: "hidden",
                      }}
                    >
                      {/* Card Title Label (Pass Style) */}
                      <div
                        className="flex items-center justify-between text-[11px] font-black text-slate-600/80 tracking-widest mt-6 px-[-2px] border-b-[2px] border-white/50 pb-2 bg-transparent/0 pointer-events-auto"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <div className="flex items-center justify-start drop-shadow-sm pointer-events-none gap-2 px-1">
                          <div className="flex items-baseline leading-none pt-1">
                            <span
                              style={{
                                color: "#16a34a",
                                fontSize: "14px",
                                fontWeight: 900,
                                fontFamily: "'DynaPuff', cursive",
                              }}
                              className="pointer-events-auto"
                            >
                              <MagnifyingText text="ECO" />
                            </span>
                          </div>
                          <div className="bg-gradient-to-b from-emerald-400 to-teal-500 px-3 py-0.5 rounded-[12px] border-[2.5px] border-emerald-100 shadow-[0_4px_0_rgba(4,120,87,0.3)] transform -rotate-[4deg] hover:rotate-[2deg] transition-transform flex items-center justify-center">
                            <span
                              style={{
                                color: "white",
                                fontSize: "18px",
                                fontWeight: 900,
                                fontFamily: "'DynaPuff', cursive",
                                letterSpacing: "0.04em",
                                textShadow: "0px 2px 0px rgba(4,120,87,0.5)",
                              }}
                              className="pointer-events-auto leading-none block pb-0.5"
                            >
                              <MagnifyingText text="AGENT" />
                            </span>
                          </div>
                        </div>
                        <MagnifyingText
                          text={`ID: ${m.id.toUpperCase()}-2026`}
                          className="pointer-events-auto text-[10px] text-teal-700/80 font-bold"
                        />
                      </div>

                      {/* Character Frame Area */}
                      <div
                        className="relative mt-2 mb-2 flex flex-col items-center bg-white/40 backdrop-blur-sm rounded-[24px] p-2 border border-white/60 shadow-inner group"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        {/* Circular glowing grid behind character */}
                        <div className="absolute inset-0 rounded-[24px] overflow-hidden">
                          <div className="absolute inset-0 bg-radial-gradient from-white/60 to-transparent -z-10 group-hover:scale-125 transition-transform duration-700" />

                          {/* VERTICAL BACKGROUND SHADOW TEXT - LEFT */}
                          <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-center items-center pointer-events-none z-0 opacity-40 mix-blend-multiply">
                            <span
                              className="whitespace-pre-line font-black text-[32px] md:text-[40px] tracking-tighter text-teal-500/40 drop-shadow-[0_2px_4px_rgba(20,184,166,0.3)] leading-[0.8] text-center"
                              style={{
                                fontFamily:
                                  "'DynaPuff', 'Fredoka One', cursive",
                              }}
                            >
                              {m.id === "sowie" ? "H\nE\nA\nD" : "E\nC\nO"}
                            </span>
                          </div>

                          {/* VERTICAL BACKGROUND SHADOW TEXT - RIGHT */}
                          <div className="absolute right-2 top-0 bottom-0 flex flex-col justify-center items-center pointer-events-none z-0 opacity-40 mix-blend-multiply">
                            <span
                              className="whitespace-pre-line font-black text-[32px] md:text-[40px] tracking-tighter text-teal-500/40 drop-shadow-[0_2px_4px_rgba(20,184,166,0.3)] leading-[0.8] text-center"
                              style={{
                                fontFamily:
                                  "'DynaPuff', 'Fredoka One', cursive",
                              }}
                            >
                              {m.id === "sowie"
                                ? "M\nA\nS\nC\nO\nT"
                                : m.id === "pila"
                                  ? "G\nI\nR\nL"
                                  : "B\nO\nY"}
                            </span>
                          </div>
                        </div>

                        {/* Absolute Badge Category */}
                        <div className="absolute top-3 left-3 z-10 bg-gradient-to-br from-teal-400 to-blue-400 text-white font-extrabold text-[9px] px-3 py-1.5 rounded-full border border-white/80 flex items-center gap-1 shadow-md">
                          <Icon size={10} className="animate-spin-slow" />{" "}
                          {m.id === "sowie"
                            ? mascotName
                            : m.id === "pila"
                              ? "ECO GIRL"
                              : "ECO BOY"}
                        </div>

                        {/* Character image bouncing happily */}
                        <motion.div
                          animate={{
                            y: [0, -10, 0],
                            scale: [1, 1.05, 1],
                            rotate: [0, i % 2 === 0 ? 3 : -3, 0],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 2.2 + i * 0.2,
                            ease: "easeInOut",
                          }}
                          className="py-1 drop-shadow-2xl select-none filter transition-all duration-300 relative cursor-pointer z-50 pointer-events-auto"
                          onClick={(e) => handleMascotTouch(m.id, e)}
                        >
                          <motion.img
                            src={mascotImage}
                            alt={mascotName}
                            style={{
                              filter: mascotFilter,
                              transform: `scale(${mascotScale})`,
                            }}
                            className="w-48 h-48 md:w-52 md:h-52 object-contain hover:contrast-125 transition-all duration-300 relative z-10 origin-bottom"
                            whileHover={{ scale: mascotHoverScale }}
                            whileTap={{
                              scale: mascotTapScale,
                              scaleX: mascotTapScale * (2.1 / 1.8),
                              scaleY: mascotTapScale * (1.6 / 1.8),
                              rotate: -10,
                              transition: {
                                type: "spring",
                                stiffness: 300,
                                damping: 10,
                              },
                            }}
                          />

                          <AnimatePresence>
                            {flyingLeaves
                              .filter((l) => l.mascotId === m.id)
                              .map((element) =>
                                element.type === "leaf" ? (
                                  <motion.img
                                    key={element.id}
                                    src={daunBeterbanganImg}
                                    initial={{
                                      opacity: 1,
                                      scale: 0.2,
                                      x: 0,
                                      y: 0,
                                      rotate: 0,
                                    }}
                                    animate={{
                                      opacity: [1, 1, 0],
                                      scale: 1.2,
                                      x: element.x,
                                      y: element.y,
                                      rotate: element.rotation,
                                    }}
                                    exit={{ opacity: 0 }}
                                    transition={{
                                      duration: 1.8,
                                      ease: "easeOut",
                                    }}
                                    className="absolute top-1/2 left-1/2 w-8 h-8 object-contain pointer-events-none -ml-4 -mt-4 z-[999]"
                                    style={{
                                      filter:
                                        "drop-shadow(0px 8px 12px rgba(0,0,0,0.25))",
                                    }}
                                  />
                                ) : (
                                  <motion.div
                                    key={element.id}
                                    initial={{
                                      opacity: 1,
                                      scale: 0.2,
                                      x: 0,
                                      y: 0,
                                      rotate: 0,
                                    }}
                                    animate={{
                                      opacity: [1, 1, 0],
                                      scale: 1.4,
                                      x: element.x,
                                      y: element.y,
                                      rotate: element.rotation,
                                    }}
                                    exit={{ opacity: 0 }}
                                    transition={{
                                      duration: 1.8,
                                      ease: "easeOut",
                                    }}
                                    className="absolute top-1/2 left-1/2 flex items-center justify-center pointer-events-none -ml-4 -mt-4 z-[999]"
                                  >
                                    <div
                                      className="w-6 h-6 flex items-center justify-center p-1.5 rounded-full shadow-[0_5px_15px_rgba(56,189,248,0.5),inset_0_-2px_6px_rgba(2,132,199,0.3),inset_0_4px_8px_white]"
                                      style={{
                                        background:
                                          "linear-gradient(135deg, #e0f2fe 0%, #38bdf8 100%)",
                                      }}
                                    >
                                      <Heart
                                        size={14}
                                        className="text-white fill-white drop-shadow-sm"
                                      />
                                    </div>
                                  </motion.div>
                                ),
                              )}
                          </AnimatePresence>
                        </motion.div>
                      </div>

                      {/* Mascot Nametag Section */}
                      <div
                        className="space-y-1.5 mt-auto relative"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <div className="w-full flex flex-col justify-center items-center gap-1.5 pb-1 relative z-10">
                          <div className="bg-white/60 px-6 py-2 rounded-[24px] border-[3px] border-white/80 shadow-md flex items-center justify-center pointer-events-auto w-[90%]">
                            <MagnifyingText
                              text={mascotName}
                              className={`font-black text-4xl tracking-wider ${currentVar ? currentVar.textColor : "text-teal-600"}`}
                              style={{
                                fontFamily:
                                  "'Fredoka One', 'DynaPuff', 'Comic Sans MS', cursive, sans-serif",
                              }}
                            />
                          </div>
                          {/* Sub Nametag Bubble (Fullname) */}
                          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-3 py-1 rounded-full border border-white/80 shadow-sm flex items-center justify-center mx-auto w-max max-w-[95%] pointer-events-auto mt-2">
                            <MagnifyingText
                              text={mascotFullname}
                              className="font-extrabold text-[9px] md:text-[10px] text-teal-800 uppercase tracking-widest whitespace-nowrap"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Mini Speech Pulse Bar */}
                      {isPlaying[m.id] && (
                        <div className="absolute bottom-1 right-5 flex items-center gap-0.5 h-4">
                          <div className="w-0.5 bg-teal-500 animate-bar-1 h-3" />
                          <div className="w-0.5 bg-teal-500 animate-bar-2 h-4" />
                          <div className="w-0.5 bg-teal-500 animate-bar-3 h-2" />
                          <div className="w-0.5 bg-teal-500 animate-bar-4 h-3" />
                        </div>
                      )}
                    </div>

                    {/* BACK FACE */}
                    <div
                      className="absolute inset-0 w-full h-full rounded-[32px] shadow-2xl flex flex-col items-center justify-center p-5 overflow-hidden"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(167, 243, 208, 0.3) 0%, rgba(191, 219, 254, 0.3) 100%)",
                        border: "3px solid rgba(255, 255, 255, 0.6)",
                        backdropFilter: "blur(24px) saturate(120%)",
                        boxShadow:
                          "0 25px 50px -12px rgba(0,0,0,0.1), inset 0 4px 20px rgba(255,255,255,0.7)",
                        transform: "rotateY(180deg)",
                        WebkitBackfaceVisibility: "hidden",
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <div className="border-4 border-white border-dashed rounded-[24px] w-full h-full flex flex-col items-center justify-center p-4 bg-white/30 relative">
                        <Icon
                          size={56}
                          className="text-teal-600 mb-4 opacity-70"
                        />
                        <div className="font-extrabold text-teal-800 text-lg mb-2 pointer-events-auto">
                          <MagnifyingText text="SCAN UNTUK DATA" />
                        </div>
                        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 mt-2 hover:scale-105 transition-transform">
                          <QrCode size={90} className="text-slate-800" />
                        </div>
                        <div className="mt-5 text-sm font-bold text-teal-700 tracking-widest bg-white/60 px-3 py-1 rounded-full border border-teal-600/20">
                          {m.id.toUpperCase()}-001-XYZ
                        </div>
                        <div className="absolute top-2 left-2 right-2 text-center text-[10px] font-bold text-teal-600/60 uppercase tracking-widest border-b border-teal-600/20 pb-1 pt-1 pointer-events-auto">
                          <MagnifyingText text="KARTU AGEN RESMI" />
                        </div>
                        <div className="text-[10px] text-teal-600 font-bold mt-4 animate-pulse">
                          Klik lagi untuk ke depan
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Soft green glass design leaf button next to the lanyard */}
                <motion.button
                  whileHover={{ scale: 1.15, rotate: 12, translateY: -2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLove(m.id, e);
                  }}
                  className="absolute top-[60px] md:top-[65px] z-40 flex items-center justify-center w-12 h-12 cursor-pointer"
                  style={{
                    left: "calc(50% + 95px)",
                    borderRadius: "60% 60% 0px 60%",
                    background:
                      "linear-gradient(135deg, rgba(167, 243, 208, 0.45) 0%, rgba(191, 219, 254, 0.45) 100%)",
                    border: "3px solid rgba(255, 255, 255, 0.75)",
                    backdropFilter: "blur(24px) saturate(120%)",
                    boxShadow:
                      "0 15px 30px rgba(16, 185, 129, 0.15), inset 0 4px 12px rgba(255, 255, 255, 0.6)",
                  }}
                  title="Dukung Agen ini!"
                >
                  <Leaf
                    size={22}
                    className="text-emerald-700 fill-emerald-600/30"
                  />
                </motion.button>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Decorative Row of Glass Trees */}
      <div className="relative w-full h-56 md:h-72 mt-12 mb-4 overflow-hidden rounded-[32px] flex items-end justify-center border-b-2 border-white/30">
        {/* Tree 1 (Leftmost) */}
        <div className="absolute bottom-0 left-[2%] opacity-85">
          <div className="w-16 h-24 md:w-24 md:h-32 bg-gradient-to-b from-teal-300/40 to-emerald-400/30 backdrop-blur-md rounded-[50%_50%_40%_40%] shadow-[inset_0_4px_15px_rgba(255,255,255,0.6)] border border-white/50 z-10 relative flex justify-center pt-3">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-white/40 rounded-full blur-md" />
          </div>
          <div className="w-4 h-6 md:w-6 md:h-10 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm -mt-2 mx-auto rounded-b-lg border-x border-white/40 z-0 relative" />
        </div>

        {/* Tree 2 (Mid-Left) */}
        <div className="absolute bottom-0 left-[20%] opacity-90">
          <div className="w-24 h-32 md:w-32 md:h-40 bg-gradient-to-b from-green-300/40 to-teal-400/30 backdrop-blur-md rounded-[50%_50%_40%_40%] shadow-[inset_0_4px_15px_rgba(255,255,255,0.6)] border border-white/50 z-10 relative flex justify-center pt-4">
            <div className="w-8 h-8 md:w-12 md:h-12 bg-white/40 rounded-full blur-md" />
          </div>
          <div className="w-6 h-8 md:w-8 md:h-12 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm -mt-4 mx-auto rounded-b-lg border-x border-white/40 z-0 relative" />
        </div>

        {/* Tree 3 (Center) */}
        <div className="absolute bottom-0 left-[50%] -translate-x-1/2 opacity-100 z-20">
          <div className="w-32 h-40 md:w-44 md:h-52 bg-gradient-to-b from-emerald-300/40 to-green-400/30 backdrop-blur-md rounded-[50%_50%_40%_40%] shadow-[inset_0_4px_15px_rgba(255,255,255,0.6)] border border-white/50 z-10 relative flex justify-center pt-6">
            <div className="w-10 h-10 md:w-16 md:h-16 bg-white/40 rounded-full blur-md" />
          </div>
          <div className="w-8 h-10 md:w-10 md:h-14 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm -mt-5 mx-auto rounded-b-lg border-x border-white/40 z-0 relative" />
        </div>

        {/* Tree 4 (Mid-Right) */}
        <div className="absolute bottom-0 right-[20%] opacity-90">
          <div className="w-20 h-28 md:w-28 md:h-36 bg-gradient-to-b from-emerald-200/40 to-teal-300/30 backdrop-blur-md rounded-[50%_50%_40%_40%] shadow-[inset_0_4px_15px_rgba(255,255,255,0.6)] border border-white/50 z-10 relative flex justify-center pt-4">
            <div className="w-6 h-6 md:w-10 md:h-10 bg-white/40 rounded-full blur-md" />
          </div>
          <div className="w-5 h-8 md:w-6 md:h-10 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm -mt-3 mx-auto rounded-b-lg border-x border-white/40 z-0 relative" />
        </div>

        {/* Tree 5 (Rightmost) */}
        <div className="absolute bottom-0 right-[2%] opacity-80">
          <div className="w-16 h-20 md:w-20 md:h-28 bg-gradient-to-b from-green-200/40 to-emerald-300/30 backdrop-blur-md rounded-[50%_50%_40%_40%] shadow-[inset_0_4px_15px_rgba(255,255,255,0.6)] border border-white/50 z-10 relative flex justify-center pt-2">
            <div className="w-5 h-5 md:w-8 md:h-8 bg-white/40 rounded-full blur-md" />
          </div>
          <div className="w-4 h-6 md:w-5 md:h-8 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm -mt-2 mx-auto rounded-b-lg border-x border-white/40 z-0 relative" />
        </div>

        {/* Floating elements */}
        <Leaf
          size={32}
          className="absolute top-[20%] left-[15%] text-teal-600/30 -rotate-12 drop-shadow-sm z-30"
        />
        <Leaf
          size={24}
          className="absolute top-[30%] right-[18%] text-emerald-600/30 rotate-12 drop-shadow-sm z-30"
        />
        <Heart
          size={20}
          className="absolute top-[10%] left-[40%] text-white/50 rotate-6 drop-shadow-sm z-30"
        />
      </div>
    </div>
  );
}
