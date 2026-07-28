import { useState, useEffect, useRef, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  ArrowRight,
  Recycle,
  Leaf,
  Gamepad2,
  Trophy,
  BookOpen,
  Star,
  Sparkles,
  ChevronDown,
  User,
  Shuffle,
  Check,
  X,
  MapPin,
  Mail,
  Linkedin,
  Send,
  School,
  GraduationCap,
  ExternalLink,
  MessageSquare,
  Info,
  FileText,
  Lock,
  ArrowLeft,
  Heart,
  Palette,
  Globe,
  Snowflake,
  Music,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Disc3,
  MessageCircle,
  Moon,
  Sun,
  TreePine,
  Cloud,
  Wind,
  Zap,
  Radio,
  Droplets,
  Coffee,
  Flame,
  Home,
  ClipboardList,
  Camera,
} from "lucide-react";
import { LampiranSwot } from "./pages/lampiran-swot";
import { Dokumentasi } from "./pages/dokumentasi";
import { PengenalanMaskot } from "./pages/pengenalan-maskot";
import { ModulAjarGuru } from "./pages/modul-ajar-guru";
import { playSFX } from "../utils/sfx";
import { MUSIC_TRACKS } from "../data/music-tracks";
import mascotSmile1 from "../../imports/MASKOT GAYA 1.webp";
import mascotSmile2 from "../../imports/MASKOT GAYA 2.webp";
import mascotSmile3 from "../../imports/MASKOT GAYA 3.webp";
import sertaSowieImg from "../../imports/SOWIE.webp"; // Let's keep existing aliases or standard imports
import sowieImg from "../../imports/SOWIE.webp";
import pilaImg from "../../imports/PILA.webp";
import pikoImg from "../../imports/PIKO.webp";
import webswapLogo from "../../imports/Logo WEBSWAP.png";
import webswap3DLogo from "../../imports/WEBSWAP.webp";
import daunWebswapImg from "../../imports/Daun_Webswap.webp";
import daunBeterbanganImg from "../../imports/Daun_Beterbangan.webp";
import astriPhoto from "../../imports/Astri Ainun.webp";
import bapakDedePhoto from "../../imports/Bapak Dede Margo.webp";
import ibuMegaPhoto from "../../imports/Ibu Mega laeni.webp";
import {
  registerStudent as registerStudentApi,
  loginStudent,
  fetchAllStudents,
  updatePassword,
} from "../../utils/api";
import { useLang, type Lang } from "../lang-context";
import { useNavTheme, NAV_THEMES, type NavThemeId } from "../nav-theme-context";
import { useStore } from "../store";
import { WelcomeTransition } from "./ui/welcome-transition";
import { SettingsModal } from "./pages/settings-modal";
import { Settings, Menu } from "lucide-react";
import { Icon3D } from "./icon3d";
import { localStorage } from "../utils/storage";

const STUDENT_KEY = "Profil Siswa WEBSWAP";

function getStoredStudent() {
  try {
    const raw = localStorage.getItem(STUDENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ─── LEAF SHAPES & COLORS ───────────────────────────────────────────────────

const leafShapes = [
  "M0,-22 C8,-22 18,-14 18,0 C18,14 8,22 0,22 C-8,22 -18,14 -18,0 C-18,-14 -8,-22 0,-22Z",
  "M-4,-20 C6,-20 20,-10 20,2 C20,14 10,22 -2,22 C-14,22 -20,12 -20,0 C-20,-12 -14,-20 -4,-20Z",
  "M0,20 C-4,14 -20,8 -20,-4 C-20,-14 -12,-22 0,-16 C12,-22 20,-14 20,-4 C20,8 4,14 0,20Z",
  "M0,-26 C10,-18 14,-6 14,4 C14,14 8,22 0,26 C-8,22 -14,14 -14,4 C-14,-6 -10,-18 0,-26Z",
  "M0,-16 C6,-16 14,-8 14,0 C14,8 6,16 0,16 C-6,16 -14,8 -14,0 C-14,-8 -6,-16 0,-16Z",
];
const leafColors = [
  { fill: "#4ade80", shadow: "#16a34a" },
  { fill: "#86efac", shadow: "#22c55e" },
  { fill: "#6ee7b7", shadow: "#10b981" },
  { fill: "#a7f3d0", shadow: "#34d399" },
  { fill: "#34d399", shadow: "#059669" },
  { fill: "#bef264", shadow: "#84cc16" },
  { fill: "#67e8f9", shadow: "#06b6d4" },
  { fill: "#5eead4", shadow: "#14b8a6" },
];

// ─── NICKNAME SUGGESTIONS ───────────────────────────────────────────────────

const nicknameSuggestions = [
  { label: "Piko Hijau", emoji: "" },
  { label: "Si Daun Ceria", emoji: "" },
  { label: "Eco Ranger", emoji: "" },
  { label: "Pemilah Handal", emoji: "" },
  { label: "Bumi Bersih", emoji: "" },
  { label: "Tunas Muda", emoji: "" },
  { label: "Green Champion", emoji: "" },
  { label: "Penjaga Alam", emoji: "" },
  { label: "Daun Ajaib", emoji: "" },
  { label: "Eco Hero", emoji: "" },
  { label: "Sahabat Bumi", emoji: "" },
  { label: "Ranger Recycle", emoji: "" },
];

// ─── CURSOR GLOW ────────────────────────────────────────────────────────────

function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const springX = useSpring(x, { stiffness: 120, damping: 22 });
  const springY = useSpring(y, { stiffness: 120, damping: 22 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setActive(true);
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) {
        x.set(t.clientX);
        y.set(t.clientY);
        setActive(true);
      }
    };
    const onLeave = () => setActive(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <motion.div
      style={{
        position: "fixed",
        left: springX,
        top: springY,
        translateX: "-50%",
        translateY: "-50%",
        pointerEvents: "none",
        zIndex: 9990,
      }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Outer soft halo */}
      <div
        style={{
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(52,211,153,0.055) 0%, rgba(34,211,238,0.03) 35%, transparent 70%)",
          transform: "translate(-50%,-50%)",
          position: "absolute",
        }}
      />
      {/* Middle glow */}
      <div
        style={{
          width: 200,
          height: 200,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(52,211,153,0.13) 0%, rgba(34,211,238,0.07) 45%, transparent 70%)",
          transform: "translate(-50%,-50%)",
          position: "absolute",
        }}
      />
      {/* Inner bright core */}
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(167,243,208,0.22) 0%, rgba(52,211,153,0.1) 50%, transparent 70%)",
          transform: "translate(-50%,-50%)",
          position: "absolute",
        }}
      />
    </motion.div>
  );
}

// ─── CLICK / TOUCH RIPPLE ───────────────────────────────────────────────────

interface Ripple {
  id: number;
  x: number;
  y: number;
}

function CursorRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    const add = (cx: number, cy: number) => {
      const id = idRef.current++;
      setRipples((r) => [...r.slice(-6), { id, x: cx, y: cy }]);
    };
    const onClick = (e: MouseEvent) => add(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) add(t.clientX, t.clientY);
    };
    window.addEventListener("click", onClick);
    window.addEventListener("touchstart", onTouch, { passive: true });
    return () => {
      window.removeEventListener("click", onClick);
      window.removeEventListener("touchstart", onTouch);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9991,
      }}
    >
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.div
            key={r.id}
            style={{
              position: "absolute",
              left: r.x,
              top: r.y,
              translateX: "-50%",
              translateY: "-50%",
              borderRadius: "50%",
              border: "1.5px solid rgba(52,211,153,0.65)",
            }}
            initial={{ width: 0, height: 0, opacity: 0.9 }}
            animate={{ width: 260, height: 260, opacity: 0 }}
            exit={{}}
            transition={{ duration: 0.9, ease: "easeOut" }}
            onAnimationComplete={() =>
              setRipples((prev) => prev.filter((rp) => rp.id !== r.id))
            }
          />
        ))}
        {ripples.map((r) => (
          <motion.div
            key={`i${r.id}`}
            style={{
              position: "absolute",
              left: r.x,
              top: r.y,
              translateX: "-50%",
              translateY: "-50%",
              borderRadius: "50%",
              border: "1px solid rgba(167,243,208,0.4)",
            }}
            initial={{ width: 0, height: 0, opacity: 0.7 }}
            animate={{ width: 130, height: 130, opacity: 0 }}
            exit={{}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

// ─── WIND TRACKING ─────────────────────────────────────────────────────────

interface Wind {
  vx: number;
  vy: number;
  mx: number;
  my: number;
}

function useWind(): Wind {
  const [wind, setWind] = useState<Wind>({ vx: 0, vy: 0, mx: 50, my: 50 });
  const velRef = useRef({ vx: 0, vy: 0, mx: 50, my: 50 });
  const lastPos = useRef({ x: -1, y: -1, t: 0 });

  useEffect(() => {
    const update = (cx: number, cy: number) => {
      const now = Date.now();
      const dt = Math.max(1, now - lastPos.current.t);
      if (lastPos.current.x >= 0) {
        const vx = ((cx - lastPos.current.x) / dt) * 18;
        const vy = ((cy - lastPos.current.y) / dt) * 18;
        velRef.current = {
          vx: Math.max(-20, Math.min(20, vx)),
          vy: Math.max(-10, Math.min(10, vy)),
          mx: (cx / window.innerWidth) * 100,
          my: (cy / window.innerHeight) * 100,
        };
      }
      lastPos.current = { x: cx, y: cy, t: now };
    };
    const onMouse = (e: MouseEvent) => update(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) update(t.clientX, t.clientY);
    };
    const tick = setInterval(() => {
      velRef.current.vx *= 0.82;
      velRef.current.vy *= 0.82;
      setWind({ ...velRef.current });
    }, 50);
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch);
      clearInterval(tick);
    };
  }, []);
  return wind;
}

// ─── WIND STREAKS ───────────────────────────────────────────────────────────

interface Streak {
  id: number;
  x: number;
  y: number;
  angle: number;
  len: number;
  op: number;
}

function WindStreaks({ wind }: { wind: Wind }) {
  const [streaks, setStreaks] = useState<Streak[]>([]);
  const idRef = useRef(0);
  const speed = Math.sqrt(wind.vx ** 2 + wind.vy ** 2);
  const angle = Math.atan2(wind.vy, wind.vx) * (180 / Math.PI);

  useEffect(() => {
    if (speed < 2) return;
    const t = setInterval(() => {
      setStreaks((s) => [
        ...s.slice(-12),
        {
          id: idRef.current++,
          x: Math.random() * 100,
          y: Math.random() * 100,
          angle,
          len: 24 + speed * 4,
          op: Math.min(0.35, speed * 0.018),
        },
      ]);
    }, 70);
    return () => clearInterval(t);
  }, [speed, angle]);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 3 }}
    >
      <AnimatePresence>
        {streaks.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: s.op, scaleX: 1 }}
            exit={{ opacity: 0, x: wind.vx * 10, y: wind.vy * 10 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.len,
              height: 1.5,
              borderRadius: 2,
              background:
                "linear-gradient(90deg,transparent,rgba(134,239,172,0.8),transparent)",
              transform: `rotate(${s.angle}deg)`,
              transformOrigin: "left center",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

// ─── FLOATING LEAF (with cursor scatter) ────────────────────────────────────

interface CursorPos {
  x: number;
  y: number;
}

function FloatingLeaf({
  id,
  cursorRef,
}: {
  id: number;
  cursorRef: React.RefObject<CursorPos>;
}) {
  const { themeId } = useNavTheme();
  const seed = id * 137.508;
  const color = leafColors[id % leafColors.length];
  const shape = leafShapes[id % leafShapes.length];
  const size = 18 + (id % 5) * 8;
  const startX = (seed * 73) % 100;
  const duration = 9 + (id % 8);
  const delay = (id % 13) * 0.85;
  const drift = (id % 2 === 0 ? 1 : -1) * (20 + (id % 55));
  const rotations = (id % 2 === 0 ? 1 : -1) * (200 + (id % 320));

  // Per-leaf spring for cursor repel — runs without re-renders
  const repelX = useMotionValue(0);
  const repelY = useMotionValue(0);
  const springX = useSpring(repelX, {
    stiffness: 55 + (id % 5) * 10,
    damping: 9 + (id % 4),
  });
  const springY = useSpring(repelY, {
    stiffness: 35 + (id % 5) * 8,
    damping: 7 + (id % 4),
  });

  useEffect(() => {
    const RADIUS = 24; // repel radius in % units
    const STRENGTH = 100 + (id % 6) * 22; // scatter distance in px

    const tick = setInterval(() => {
      const cur = cursorRef.current;
      const dx = startX - cur.x;
      // use fixed 50% for Y — the scatter still looks great
      const dy = 50 - cur.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < RADIUS && dist > 0.5) {
        const force = Math.pow(1 - dist / RADIUS, 1.6);
        repelX.set((dx / dist) * force * STRENGTH);
        repelY.set((dy / dist) * force * STRENGTH * 0.45);
      } else {
        repelX.set(0);
        repelY.set(0);
      }
    }, 38);
    return () => clearInterval(tick);
  }, []);

  const isY2K = themeId === "y2k";
  const isAutumn = themeId === "sunsetblossom";
  const isCutePink = themeId === "cutepink";
  const isSoftLilac = themeId === "softlilac";
  const isFrozenIce = themeId === "frozenice";

  return (
    // Outer: scatter offset (spring)
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${startX}%`,
        top: "-8%",
        zIndex: 5,
        x: springX,
        y: springY,
      }}
    >
      {/* Inner: base fall animation */}
      <motion.div
        animate={{
          translateY: ["0vh", "118vh"],
          translateX: [0, drift * 0.3, drift * 0.7, drift, drift * 0.6],
          rotate: [0, rotations],
          scale: [0.6, 1, 0.85, 1, 0.75],
        }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          ease: "linear",
          translateX: { duration, delay, repeat: Infinity, ease: "easeInOut" },
          scale: {
            duration: duration * 0.5,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
            repeatType: "mirror",
          },
        }}
      >
        {isY2K || isCutePink || isSoftLilac || isFrozenIce ? (
          <motion.div
            style={{
              fontSize: size * 1.5,
              lineHeight: 1,
              filter: isY2K
                ? "drop-shadow(0 0 8px rgba(255,255,255,0.8))"
                : "drop-shadow(2px 4px 6px rgba(0,0,0,0.25))",
            }}
            animate={{
              filter: isY2K
                ? [
                    "drop-shadow(0 0 8px rgba(255,255,255,0.6)) drop-shadow(0 0 15px rgba(255,0,204,0.4))",
                    "drop-shadow(0 0 12px rgba(255,255,255,1.0)) drop-shadow(0 0 25px rgba(0,255,255,0.6))",
                    "drop-shadow(0 0 8px rgba(255,255,255,0.6)) drop-shadow(0 0 15px rgba(255,0,204,0.4))",
                  ]
                : [
                    "drop-shadow(2px 4px 6px rgba(0,0,0,0.25)) drop-shadow(0 0 10px rgba(255,105,180,0.3))",
                    "drop-shadow(3px 5px 8px rgba(0,0,0,0.3)) drop-shadow(0 0 20px rgba(255,105,180,0.6))",
                    "drop-shadow(2px 4px 6px rgba(0,0,0,0.25)) drop-shadow(0 0 10px rgba(255,105,180,0.3))",
                  ],
            }}
            transition={{
              duration: 3 + (id % 3),
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {isFrozenIce ? (
              <svg
                width={size * 2}
                height={size * 2}
                viewBox="0 0 100 100"
                fill="none"
                style={{
                  filter: "drop-shadow(0px 10px 15px rgba(186,230,253,0.5))",
                }}
              >
                <defs>
                  <radialGradient id={`snow--${id}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="60%" stopColor="#e0f2fe" />
                    <stop offset="100%" stopColor="#bae6fd" />
                  </radialGradient>
                </defs>
                <g filter="drop-shadow(0px 2px 4px rgba(56,189,248,0.4))">
                  <path
                    d="M50 10 L55 35 L80 40 L55 45 L50 70 L45 45 L20 40 L45 35 Z"
                    fill={`url(#snow--${id})`}
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M30 20 L45 40 L65 25 L55 45 L75 65 L55 55 L35 75 L45 55 Z"
                    fill="#ffffff"
                    stroke="#7dd3fc"
                    strokeWidth="1"
                    strokeLinejoin="round"
                    opacity="0.8"
                  />
                  <circle cx="50" cy="45" r="5" fill="#ffffff" />
                </g>
              </svg>
            ) : isSoftLilac ? (
              ["🪻", "✨", "💜", "🫧", "🌸"][id % 5]
            ) : isCutePink ? (
              <svg
                width={size * 2}
                height={size * 2}
                viewBox="0 0 100 100"
                fill="none"
                style={{
                  filter: "drop-shadow(0px 10px 15px rgba(255,182,193,0.5))",
                }}
              >
                <defs>
                  <radialGradient
                    id={`sakura-grad-main-${id}`}
                    cx="50%"
                    cy="50%"
                    r="50%"
                  >
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="70%" stopColor="#ffb6c1" />
                    <stop offset="100%" stopColor="#ff69b4" />
                  </radialGradient>
                  <radialGradient
                    id={`sakura-grad-center-${id}`}
                    cx="50%"
                    cy="50%"
                    r="50%"
                  >
                    <stop offset="0%" stopColor="#ff1493" />
                    <stop offset="100%" stopColor="#ff69b4" />
                  </radialGradient>
                  <filter
                    id={`sakura-shadow-${id}`}
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="2"
                      dy="4"
                      stdDeviation="3"
                      floodColor="#ff69b4"
                      floodOpacity="0.4"
                    />
                  </filter>
                </defs>
                <g filter={`url(#sakura-shadow-${id})`}>
                  <path
                    d="M50 20 C60 0, 80 15, 65 40 C75 30, 100 40, 85 55 C90 70, 70 85, 55 70 C55 90, 30 90, 40 70 C20 80, 0 65, 20 50 C5 35, 25 15, 40 30 C35 10, 50 20, 50 20 Z"
                    fill={`url(#sakura-grad-main-${id})`}
                    stroke="#ffb6c1"
                    strokeWidth="1"
                  />
                  <circle
                    cx="50"
                    cy="48"
                    r="8"
                    fill={`url(#sakura-grad-center-${id})`}
                  />
                  <circle cx="50" cy="48" r="4" fill="#ffffff" opacity="0.8" />
                  <path
                    d="M50 40 L50 30 M45 43 L35 35 M55 43 L65 35 M42 53 L32 60 M58 53 L68 60"
                    stroke="#ff1493"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </g>
              </svg>
            ) : (
              <svg
                width={size * 1.5}
                height={size * 1.5}
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 0C12 0 12 10 24 12C12 14 12 24 12 24C12 24 12 14 0 12C12 10 12 0 12 0Z"
                  fill={`url(#y2k-grad-${id})`}
                />
                <defs>
                  <linearGradient
                    id={`y2k-grad-${id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor={
                        ["#ff00cc", "#00ffff", "#ffea00", "#a855f7", "#14b8a6"][
                          id % 5
                        ]
                      }
                    />
                    <stop
                      offset="100%"
                      stopColor={
                        ["#00ffff", "#ffea00", "#a855f7", "#14b8a6", "#ff00cc"][
                          id % 5
                        ]
                      }
                    />
                  </linearGradient>
                </defs>
              </svg>
            )}
          </motion.div>
        ) : (
          <motion.img
            src={daunBeterbanganImg}
            alt=""
            aria-hidden="true"
            style={{
              width: size * 1.5,
              height: size * 1.5,
              objectFit: "contain",
            }}
            animate={{
              filter: isFrozenIce
                ? [
                    "hue-rotate(-20deg) saturate(0.5) brightness(1.5) drop-shadow(0 0 8px rgba(186,230,253,0.8)) drop-shadow(0 0 15px rgba(224,242,254,0.4))",
                    "hue-rotate(-20deg) saturate(0.5) brightness(1.7) drop-shadow(0 0 16px rgba(186,230,253,1.0)) drop-shadow(0 0 30px rgba(224,242,254,0.7))",
                    "hue-rotate(-20deg) saturate(0.5) brightness(1.5) drop-shadow(0 0 8px rgba(186,230,253,0.8)) drop-shadow(0 0 15px rgba(224,242,254,0.4))",
                  ]
                : isSoftLilac
                  ? [
                      "hue-rotate(60deg) saturate(1.5) brightness(1.2) drop-shadow(0 0 8px rgba(168,85,247,0.8)) drop-shadow(0 0 15px rgba(216,180,254,0.4))",
                      "hue-rotate(60deg) saturate(1.5) brightness(1.4) drop-shadow(0 0 16px rgba(168,85,247,1.0)) drop-shadow(0 0 30px rgba(216,180,254,0.7))",
                      "hue-rotate(60deg) saturate(1.5) brightness(1.2) drop-shadow(0 0 8px rgba(168,85,247,0.8)) drop-shadow(0 0 15px rgba(216,180,254,0.4))",
                    ]
                  : isAutumn
                    ? [
                        "hue-rotate(-85deg) saturate(2) brightness(1.2) drop-shadow(0 0 8px rgba(249,115,22,0.8)) drop-shadow(0 0 15px rgba(253,186,116,0.4))",
                        "hue-rotate(-85deg) saturate(2) brightness(1.4) drop-shadow(0 0 16px rgba(249,115,22,1.0)) drop-shadow(0 0 30px rgba(253,186,116,0.7))",
                        "hue-rotate(-85deg) saturate(2) brightness(1.2) drop-shadow(0 0 8px rgba(249,115,22,0.8)) drop-shadow(0 0 15px rgba(253,186,116,0.4))",
                      ]
                    : [
                        "drop-shadow(0 0 8px rgba(34,197,94,0.8)) drop-shadow(0 0 15px rgba(134,239,172,0.4)) brightness(1.2)",
                        "drop-shadow(0 0 16px rgba(34,197,94,1.0)) drop-shadow(0 0 30px rgba(134,239,172,0.7)) brightness(1.45)",
                        "drop-shadow(0 0 8px rgba(34,197,94,0.8)) drop-shadow(0 0 15px rgba(134,239,172,0.4)) brightness(1.2)",
                      ],
            }}
            transition={{
              duration: 3 + (id % 3),
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── FLOATING LEAVES CONTAINER ──────────────────────────────────────────────

function FloatingLeaves({ wind }: { wind: Wind }) {
  const { themeId } = useNavTheme();
  const isFrozenIce = themeId === "frozenice";
  // Cursor tracked in a ref — zero re-renders
  const cursorRef = useRef<CursorPos>({ x: 50, y: 50 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorRef.current = {
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      };
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t)
        cursorRef.current = {
          x: (t.clientX / window.innerWidth) * 100,
          y: (t.clientY / window.innerHeight) * 100,
        };
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 4 }}
    >
      <WindStreaks wind={wind} />
      {/* Wind tilts the whole container */}
      <motion.div
        className="absolute inset-0"
        animate={{
          x: wind.vx * 4,
          skewX: wind.vx * 0.4,
          skewY: wind.vy * 0.15,
        }}
        transition={{ type: "spring", stiffness: 40, damping: 14 }}
      >
        {Array.from({ length: 22 }, (_, i) => (
          <FloatingLeaf key={i} id={i} cursorRef={cursorRef} />
        ))}
      </motion.div>
    </div>
  );
}

// ─── USER SETUP MODAL ───────────────────────────────────────────────────────

interface UserSetupModalProps {
  onComplete: () => void;
  onBack: () => void;
  wind: Wind;
}

function UserSetupModal({
  onComplete,
  onBack,
  wind,
  initialMode = "role",
  initialRole = null,
}: UserSetupModalProps & {
  initialMode?: "role" | "select" | "register" | "login" | "forgot";
  initialRole?: "student" | "teacher" | null;
}) {
  const { loginLocalStudent } = useStore();
  const [mode, setMode] = useState<
    "role" | "select" | "register" | "login" | "forgot"
  >(initialMode);
  const [role, setRole] = useState<"student" | "teacher" | null>(initialRole);
  const [step, setStep] = useState(0);

  const [fullName, setFullName] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  const [resetCode, setResetCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [showSimulatedEmail, setShowSimulatedEmail] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("WEBSWAP_SAVED_CREDS");
    if (saved) {
      try {
        const creds = JSON.parse(saved);
        if (creds.email && creds.password) {
          setEmail(creds.email);
          setPassword(creds.password);
          setRememberMe(true);
        }
      } catch (e) {}
    }
  }, []);

  const nextStep = () => {
    setErrors({});
    if (mode === "register") {
      if (step === 0 && (!fullName.trim() || fullName.trim().length < 2)) {
        setErrors({ fullName: "Mohon isi nama dengan benar." });
        return;
      }
      if (
        role === "student" &&
        step === 1 &&
        (!birthYear.trim() ||
          birthYear.length !== 4 ||
          isNaN(Number(birthYear)))
      ) {
        setErrors({
          birthYear: "Mohon masukkan tahun yang valid, contoh: 2014",
        });
        return;
      }
      if (
        (role === "student" && step === 2) ||
        (role === "teacher" && step === 1)
      ) {
        if (!email.trim() || !email.includes("@")) {
          setErrors({ email: "Mohon lengkapi email Anda." });
          return;
        }
      }
      const maxStep = role === "student" ? 3 : 2;
      if (
        step === maxStep &&
        (!password.trim() || password.trim().length < 4)
      ) {
        setErrors({ password: "Kata sandi minimal 4 karakter." });
        return;
      }
      if (step < maxStep) setStep((s) => s + 1);
      else handleRegister();
    } else if (mode === "login") {
      if (step === 0 && (!email.trim() || !email.includes("@"))) {
        setErrors({ email: "Email tidak valid." });
        return;
      }
      if (step === 1 && !password.trim()) {
        setErrors({ password: "Mohon masukkan kata sandi Anda." });
        return;
      }
      if (step < 1) setStep((s) => s + 1);
      else handleLogin();
    }
  };

  const prevStep = () => {
    setErrors({});
    if (step > 0) setStep((s) => s - 1);
    else setMode("select");
  };

  const handleRegister = async () => {
    setLoading(true);
    const supabaseId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    let finalNickname = fullName.trim().split(" ")[0];
    if (role === "teacher") finalNickname = "Bpk/Ibu " + finalNickname;

    const profile = {
      fullName: fullName.trim(),
      kelas: role === "teacher" ? "Guru" : "V",
      nickname: finalNickname,
      registeredAt: new Date().toISOString(),
      supabaseId,
      email: email.trim(),
      birthYear: role === "teacher" ? "" : birthYear.trim(),
    };

    try {
      await registerStudentApi({
        id: supabaseId,
        fullName: profile.fullName,
        nickname: profile.nickname,
        kelas: profile.kelas,
        password: password.trim(),
        email: profile.email,
        birthYear: profile.birthYear,
        avatar: "",
      });
      localStorage.setItem(STUDENT_KEY, JSON.stringify(profile));
      loginLocalStudent(profile); // Ensure local store is updated synchronously

      // Log activity
      const { logActivity } = await import("../../utils/api");
      logActivity(
        supabaseId,
        profile.fullName,
        "",
        "Mendaftar akun baru",
        "Bergabung ke WEBSWAP",
      );

      setLoading(false);
      setSubmitted(true);
      setTimeout(onComplete, 2000);
    } catch (err: any) {
      setLoading(false);
      setErrors({
        email: err.message || "Gagal mendaftar. Email mungkin sudah digunakan.",
      });
      setStep((s) => (role === "student" ? 2 : 1)); // Reset to email step
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    const record = await loginStudent(email.trim(), password.trim());
    if (record) {
      if (rememberMe) {
        localStorage.setItem(
          "WEBSWAP_SAVED_CREDS",
          JSON.stringify({ email: email.trim(), password: password.trim() }),
        );
      } else {
        localStorage.removeItem("WEBSWAP_SAVED_CREDS");
      }
      const profile = {
        fullName: record.fullName,
        kelas: record.kelas,
        nickname: record.nickname,
        registeredAt: record.registeredAt,
        supabaseId: record.id,
        progress: record.progress,
        email: record.email,
        birthYear: record.birthYear,
      };
      localStorage.setItem(STUDENT_KEY, JSON.stringify(profile));
      loginLocalStudent(record);

      // Log activity
      const { logActivity } = await import("../../utils/api");
      logActivity(
        record.id,
        record.fullName,
        record.avatar || "",
        "Memasuki WEBSWAP",
        "Masuk sesi belajar",
      );

      setLoading(false);
      setSubmitted(true);
      setTimeout(onComplete, 1000);
    } else {
      setLoading(false);
      setErrors({ login: "Email atau kata sandi tidak sesuai." });
    }
  };

  const handleForgot = async () => {
    if (step === 0) {
      if (!email.trim() || !email.includes("@")) {
        setErrors({
          email: "Mohon isi email Anda untuk pengaturan ulang kata sandi.",
        });
        return;
      }
      setLoading(true);
      const students = await fetchAllStudents();
      const match = students.find((s) => s.email === email.trim());
      setLoading(false);
      if (match) {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setResetCode(code);
        setStep(1);
        setErrors({});
        setShowSimulatedEmail(true);
      } else {
        setErrors({
          email: "Email tidak ditemukan. Coba lagi atau buat akun baru.",
        });
      }
    } else if (step === 1) {
      if (inputCode.trim() !== resetCode) {
        setErrors({ inputCode: "Kode verifikasi salah." });
        return;
      }
      setStep(2);
      setErrors({});
    } else if (step === 2) {
      if (!password.trim() || password.trim().length < 4) {
        setErrors({ password: "Kata sandi baru minimal 4 karakter." });
        return;
      }
      setLoading(true);
      const success = await updatePassword(email.trim(), password.trim());
      setLoading(false);
      if (success) {
        setForgotSent(true);
        if (rememberMe) {
          localStorage.setItem(
            "WEBSWAP_SAVED_CREDS",
            JSON.stringify({ email: email.trim(), password: password.trim() }),
          );
        }
      } else {
        setErrors({ password: "Gagal mengatur ulang sandi. Coba lagi." });
      }
    }
  };

  const inputBase: React.CSSProperties = {
    width: "100%",
    background: "#ffffff",
    borderRadius: 16,
    padding: "16px 16px 16px 48px",
    color: "#1f5132",
    fontSize: 18,
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    fontWeight: 700,
    border: "3px solid #a7f3d0",
    boxShadow: "0 4px 12px rgba(16,185,129,0.1)",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9990] flex items-center justify-center px-4"
      style={{
        backdropFilter: "blur(12px)",
        background: "rgba(209,250,229,0.85)",
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          top: "10%",
          left: "8%",
          width: 220,
          height: 220,
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(52,211,153,0.3),transparent 70%)",
          pointerEvents: "none",
        }}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        style={{
          position: "absolute",
          bottom: "8%",
          right: "6%",
          width: 280,
          height: 280,
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(163,230,53,0.25),transparent 70%)",
          pointerEvents: "none",
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
      />

      <AnimatePresence mode="wait">
        {mode === "role" ? (
          <motion.div
            key="role"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-sm bg-white p-8 rounded-[32px] shadow-2xl border-4 border-emerald-100 flex flex-col items-center text-center"
          >
            <motion.div
              className="w-20 h-20 bg-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-200"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Recycle size={40} className="text-white" />
            </motion.div>
            <h2 className="text-2xl font-black text-emerald-900 mb-2">
              Pilih Peran Anda
            </h2>
            <p className="text-emerald-600 font-bold mb-8">
              Apakah Anda masuk sebagai Siswa atau Guru?
            </p>

            <div className="grid grid-cols-2 gap-4 w-full">
              <button
                onClick={() => {
                  setRole("student");
                  setMode("select");
                }}
                className="rounded-2xl border-4 border-emerald-200 bg-white p-6 hover:border-emerald-400 hover:shadow-lg transition-all text-center flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                  <GraduationCap className="text-emerald-600" size={32} />
                </div>
                <span className="font-black text-emerald-800 text-lg">
                  Siswa
                </span>
              </button>

              <button
                onClick={() => {
                  setRole("teacher");
                  setMode("select");
                }}
                className="rounded-2xl border-4 border-teal-200 bg-white p-6 hover:border-teal-400 hover:shadow-lg transition-all text-center flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center">
                  <User className="text-teal-600" size={32} />
                </div>
                <span className="font-black text-teal-800 text-lg">Guru</span>
              </button>
            </div>
            <button
              onClick={onBack}
              className="text-emerald-500 font-bold mt-6"
            >
              Kembali
            </button>
          </motion.div>
        ) : mode === "select" ? (
          <motion.div
            key="select"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-sm bg-white p-8 rounded-[32px] shadow-2xl border-4 border-emerald-100 flex flex-col items-center text-center"
          >
            <button
              onClick={() => setMode("role")}
              className="absolute top-4 left-4 text-emerald-500 hover:text-emerald-700"
            >
              <ArrowLeft size={24} />
            </button>
            <motion.div
              className="w-20 h-20 bg-emerald-400 rounded-full flex items-center justify-center mb-6 mt-4 shadow-lg shadow-emerald-200"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {role === "student" ? (
                <GraduationCap size={40} className="text-white" />
              ) : (
                <User size={40} className="text-white" />
              )}
            </motion.div>
            <h2 className="text-2xl font-black text-emerald-900 mb-2">
              Halo {role === "student" ? "Sobat Lingkungan" : "Bapak/Ibu"}!
            </h2>
            <p className="text-emerald-600 font-bold mb-8">
              Silakan pilih metode masuk untuk memulai misi Anda.
            </p>

            <button
              onClick={() => {
                setMode("register");
                setStep(0);
                setErrors({});
                setFullName("");
                setBirthYear("");
                setEmail("");
                setPassword("");
              }}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-lg font-black py-4 rounded-2xl mb-4 transition-transform hover:scale-[1.02] active:scale-95 shadow-[0_6px_0_#059669]"
            >
              Buat Akun Baru
            </button>
            <button
              onClick={() => {
                setMode("login");
                setStep(0);
                setErrors({});
                const saved = localStorage.getItem("WEBSWAP_SAVED_CREDS");
                if (saved) {
                  try {
                    const creds = JSON.parse(saved);
                    setEmail(creds.email || "");
                    setPassword(creds.password || "");
                    setRememberMe(true);
                  } catch (e) {}
                } else {
                  setEmail("");
                  setPassword("");
                }
              }}
              className="w-full bg-white border-4 border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-lg font-black py-4 rounded-2xl mb-4 transition-transform hover:scale-[1.02] active:scale-95"
            >
              Sudah Punya Akun? Masuk
            </button>
          </motion.div>
        ) : !submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="relative w-full max-w-sm bg-white p-6 rounded-[32px] shadow-2xl border-4 border-emerald-100 flex flex-col"
          >
            <button
              onClick={prevStep}
              className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-emerald-600 hover:bg-emerald-50 transition-colors border-2 border-emerald-100 z-10"
            >
              <ArrowLeft size={24} />
            </button>

            {/* Progress Bar for Register */}
            {mode === "register" && (
              <div className="flex gap-2 mb-6 mt-2">
                {Array.from({ length: role === "student" ? 4 : 3 }).map(
                  (_, i) => (
                    <div
                      key={i}
                      className={`h-3 flex-1 rounded-full ${i <= step ? "bg-emerald-500" : "bg-emerald-100"}`}
                      style={{ transition: "background-color 0.3s" }}
                    />
                  ),
                )}
              </div>
            )}

            {mode === "login" && (
              <div className="flex gap-2 mb-6 mt-2">
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    className={`h-3 flex-1 rounded-full ${i <= step ? "bg-emerald-500" : "bg-emerald-100"}`}
                    style={{ transition: "background-color 0.3s" }}
                  />
                ))}
              </div>
            )}

            {mode === "forgot" && !forgotSent && (
              <div className="flex gap-2 mb-6 mt-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`h-3 flex-1 rounded-full ${i <= step ? "bg-emerald-500" : "bg-emerald-100"}`}
                    style={{ transition: "background-color 0.3s" }}
                  />
                ))}
              </div>
            )}

            {errors.login && (
              <div className="bg-red-50 text-red-600 border-2 border-red-200 text-sm font-bold p-4 rounded-2xl mb-6 text-center">
                {errors.login}
              </div>
            )}

            <h2 className="text-2xl font-black text-emerald-900 mb-6 text-center">
              {mode === "register"
                ? role === "student"
                  ? step === 0
                    ? "Siapa Nama Anda, Sobat Lingkungan?"
                    : step === 1
                      ? "Tahun Kelahiran Anda"
                      : step === 2
                        ? "Masukkan Email Anda"
                        : "Pilih Kata Sandi"
                  : step === 0
                    ? "Siapa Nama Bapak/Ibu?"
                    : step === 1
                      ? "Masukkan Email Bapak/Ibu"
                      : "Pilih Kata Sandi"
                : mode === "forgot"
                  ? step === 0
                    ? "Lupa Kata Sandi?"
                    : step === 1
                      ? "Masukkan Kode Verifikasi"
                      : "Buat Kata Sandi Baru"
                  : step === 0
                    ? "Masukkan Email Anda"
                    : "Masukkan Kata Sandi"}
            </h2>

            <div className="flex flex-col gap-6 mb-6">
              {mode === "register" && step === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative"
                >
                  <User
                    size={20}
                    style={{
                      position: "absolute",
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#34d399",
                      zIndex: 10,
                    }}
                  />
                  <input
                    type="text"
                    placeholder={
                      role === "student" ? "Ainun" : "Nadiem Makarim"
                    }
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setErrors({});
                    }}
                    style={{
                      ...inputBase,
                      borderColor: errors.fullName ? "#fca5a5" : "#a7f3d0",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#34d399")}
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.fullName
                        ? "#fca5a5"
                        : "#a7f3d0")
                    }
                    autoFocus
                    onKeyDown={(e) => e.key === "Enter" && nextStep()}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm font-bold mt-2 ml-2">
                      {errors.fullName}
                    </p>
                  )}
                </motion.div>
              )}

              {mode === "register" && role === "student" && step === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative"
                >
                  <Sparkles
                    size={20}
                    style={{
                      position: "absolute",
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#34d399",
                      zIndex: 10,
                    }}
                  />
                  <input
                    type="number"
                    placeholder="2014"
                    value={birthYear}
                    onChange={(e) => {
                      setBirthYear(e.target.value);
                      setErrors({});
                    }}
                    style={{
                      ...inputBase,
                      borderColor: errors.birthYear ? "#fca5a5" : "#a7f3d0",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#34d399")}
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.birthYear
                        ? "#fca5a5"
                        : "#a7f3d0")
                    }
                    autoFocus
                    onKeyDown={(e) => e.key === "Enter" && nextStep()}
                  />
                  {errors.birthYear && (
                    <p className="text-red-500 text-sm font-bold mt-2 ml-2">
                      {errors.birthYear}
                    </p>
                  )}
                </motion.div>
              )}

              {((mode === "register" &&
                ((role === "student" && step === 2) ||
                  (role === "teacher" && step === 1))) ||
                (mode === "login" && step === 0) ||
                (mode === "forgot" && step === 0)) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative"
                >
                  <Mail
                    size={20}
                    style={{
                      position: "absolute",
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#34d399",
                      zIndex: 10,
                    }}
                  />
                  <input
                    type="email"
                    placeholder="contoh@gmail.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors({});
                    }}
                    style={{
                      ...inputBase,
                      borderColor: errors.email ? "#fca5a5" : "#a7f3d0",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#34d399")}
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.email
                        ? "#fca5a5"
                        : "#a7f3d0")
                    }
                    autoFocus
                    onKeyDown={(e) =>
                      e.key === "Enter" &&
                      (mode !== "forgot" ? nextStep() : handleForgot())
                    }
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm font-bold mt-2 ml-2">
                      {errors.email}
                    </p>
                  )}
                </motion.div>
              )}

              {mode === "forgot" && step === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative"
                >
                  <Check
                    size={20}
                    style={{
                      position: "absolute",
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#34d399",
                      zIndex: 10,
                    }}
                  />
                  <input
                    type="text"
                    placeholder="123456"
                    value={inputCode}
                    maxLength={6}
                    onChange={(e) => {
                      setInputCode(e.target.value);
                      setErrors({});
                    }}
                    style={{
                      ...inputBase,
                      letterSpacing: "0.2em",
                      textAlign: "center",
                      paddingLeft: 16,
                      borderColor: errors.inputCode ? "#fca5a5" : "#a7f3d0",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#34d399")}
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.inputCode
                        ? "#fca5a5"
                        : "#a7f3d0")
                    }
                    autoFocus
                    onKeyDown={(e) => e.key === "Enter" && handleForgot()}
                  />
                  {errors.inputCode && (
                    <p className="text-red-500 text-sm font-bold mt-2 ml-2 text-center">
                      {errors.inputCode}
                    </p>
                  )}
                </motion.div>
              )}

              {((mode === "register" &&
                ((role === "student" && step === 3) ||
                  (role === "teacher" && step === 2))) ||
                (mode === "login" && step === 1) ||
                (mode === "forgot" && step === 2)) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative"
                >
                  <Lock
                    size={20}
                    style={{
                      position: "absolute",
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#34d399",
                      zIndex: 10,
                    }}
                  />
                  <input
                    type="password"
                    placeholder={
                      mode === "forgot" ? "Kata sandi baru" : "Kata sandi"
                    }
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors({});
                    }}
                    style={{
                      ...inputBase,
                      borderColor: errors.password ? "#fca5a5" : "#a7f3d0",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#34d399")}
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.password
                        ? "#fca5a5"
                        : "#a7f3d0")
                    }
                    autoFocus
                    onKeyDown={(e) =>
                      e.key === "Enter" &&
                      (mode !== "forgot" ? nextStep() : handleForgot())
                    }
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm font-bold mt-2 ml-2">
                      {errors.password}
                    </p>
                  )}
                </motion.div>
              )}

              {mode === "login" && step === 1 && (
                <div className="flex items-center gap-2 px-2 mt-[-10px] mb-2">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-5 h-5 accent-emerald-500 cursor-pointer"
                  />
                  <label
                    htmlFor="rememberMe"
                    className="text-emerald-800 text-sm font-semibold cursor-pointer select-none leading-none"
                  >
                    Simpan sandi agar tidak lupa
                  </label>
                </div>
              )}
            </div>

            {mode === "login" && step === 1 && (
              <button
                onClick={() => {
                  setMode("forgot");
                  setStep(0);
                  setErrors({});
                  setForgotSent(false);
                }}
                className="text-emerald-600 font-bold mb-6 hover:text-emerald-700 transition-colors"
              >
                Lupa Kata Sandi?
              </button>
            )}

            {mode === "forgot" && showSimulatedEmail && (
              <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
                <div className="bg-sky-50 p-6 rounded-[32px] border-4 border-sky-200 shadow-2xl w-full max-w-[300px]">
                  <Mail size={48} className="text-sky-500 mx-auto mb-4" />
                  <h3 className="font-bold text-sky-900 mb-2 text-xl">
                    Email Terkirim!
                  </h3>
                  <p className="text-sm text-sky-700 mb-6 font-semibold">
                    Cek inbox dari <b>{email}</b>. Kami telah mengirimkan kode
                    verifikasi 6 angka.
                  </p>
                  <div className="bg-white p-4 rounded-2xl border-2 border-sky-100 font-mono text-3xl font-black tracking-widest text-sky-600 mb-6">
                    {resetCode}
                  </div>
                  <button
                    onClick={() => setShowSimulatedEmail(false)}
                    className="bg-sky-500 text-white font-bold py-3 w-full rounded-2xl hover:bg-sky-600 shadow-[0_4px_0_#0284c7] active:shadow-none active:translate-y-1 transition-all"
                  >
                    Tutup & Lanjutkan
                  </button>
                </div>
              </div>
            )}

            {mode === "forgot" ? (
              forgotSent ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-emerald-50 text-emerald-700 p-4 rounded-2xl text-center font-bold border-2 border-emerald-200"
                >
                  Kata sandi berhasil diatur ulang! Silakan masuk dengan sandi
                  baru Anda.
                  <button
                    onClick={() => {
                      setMode("login");
                      setStep(0);
                      setEmail("");
                      setPassword("");
                    }}
                    className="block w-full mt-4 text-emerald-600 underline"
                  >
                    Masuk Sekarang
                  </button>
                </motion.div>
              ) : (
                <button
                  onClick={handleForgot}
                  disabled={loading}
                  className="w-full py-4 rounded-2xl text-white font-black text-xl transition-all shadow-[0_6px_0_#059669] hover:bg-emerald-500 hover:translate-y-1 hover:shadow-[0_4px_0_#059669] active:translate-y-2 active:shadow-none mb-2"
                  style={{ background: "#34d399", opacity: loading ? 0.7 : 1 }}
                >
                  {loading
                    ? "Memproses..."
                    : step === 0
                      ? "Kirim Kode ke Email"
                      : step === 1
                        ? "Verifikasi Kode"
                        : "Simpan Sandi Baru"}
                </button>
              )
            ) : (
              <button
                onClick={nextStep}
                disabled={loading}
                className="w-full py-4 rounded-2xl text-white font-black text-xl transition-all shadow-[0_6px_0_#059669] hover:bg-emerald-500 hover:translate-y-1 hover:shadow-[0_4px_0_#059669] active:translate-y-2 active:shadow-none flex items-center justify-center gap-2"
                style={{ background: "#34d399", opacity: loading ? 0.7 : 1 }}
              >
                {loading
                  ? "Memproses..."
                  : (mode === "register" &&
                        step === (role === "student" ? 3 : 2)) ||
                      (mode === "login" && step === 1)
                    ? role === "student"
                      ? "Mulai Main!"
                      : "Masuk Kelas!"
                    : "Lanjut"}
                {!loading && <ArrowRight size={20} />}
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-[32px] shadow-2xl flex flex-col items-center justify-center border-4 border-emerald-100 text-center max-w-sm w-full relative overflow-hidden"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="mb-6 z-10 w-24 h-24 bg-emerald-400 rounded-full flex items-center justify-center text-white shadow-xl shadow-emerald-200"
            >
              <Check size={48} strokeWidth={4} />
            </motion.div>
            <h2 className="text-2xl font-black text-emerald-900 mb-2 z-10">
              Bagus Sekali!
            </h2>
            {mode === "register" && (
              <p className="text-emerald-700 font-bold z-10 mb-2">
                {role === "student"
                  ? "Silakan periksa email Anda untuk konfirmasi akun!"
                  : "Silakan periksa email Bapak/Ibu untuk konfirmasi akun!"}
              </p>
            )}
            <p className="text-emerald-600 font-bold z-10">
              {role === "student"
                ? "Mari bersama memulai misi penyelamatan bumi kita!"
                : "Mari bersama memandu para Sobat Lingkungan!"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── ABOUT US MODAL ─────────────────────────────────────────────────────────

function SectionHeading({
  label,
  title,
  theme,
}: {
  label: string;
  title: string;
  theme: any;
}) {
  return (
    <div className="mb-6">
      <span
        style={{
          color: theme.accentColor,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1.2,
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
      <h3
        style={{
          color: theme.headingColor,
          fontWeight: 800,
          fontSize: 22,
          marginTop: 4,
          lineHeight: 1.25,
        }}
      >
        {title}
      </h3>
    </div>
  );
}

function PanduanSection({ onClose }: { onClose: () => void }) {
  const { theme } = useNavTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-4xl mx-auto z-10 px-4 sm:px-6 pt-4 pb-[50vh]"
    >
      <div
        className="rounded-[40px] overflow-hidden shadow-2xl relative"
        style={{
          background: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
      >
        {/* Sticky header */}
        <div
          className="sticky top-0 z-[100] px-5 sm:px-8 py-5 flex items-center justify-between"
          style={{
            background: theme.scrolledBg,
            borderBottom: `1px solid ${theme.scrolledBorder}`,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl grid place-items-center shadow-lg"
              style={{ background: theme.accentGradient }}
            >
              <BookOpen size={18} className="text-white" />
            </div>
            <div>
              <span
                style={{
                  fontWeight: 900,
                  fontSize: 18,
                  display: "inline-flex",
                }}
              >
                <span style={{ color: theme.headingColor }}>WEB</span>
                <span
                  style={{
                    background: theme.accentGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  SWAP
                </span>
              </span>
              <span
                style={{
                  color: theme.mutedColor,
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                {" "}
                · Panduan
              </span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            transition={{ duration: 0.2 }}
            className="w-10 h-10 rounded-xl grid place-items-center transition-colors shadow-sm"
            style={{
              background: theme.cardBg,
              border: `1.5px solid ${theme.cardBorder}`,
              color: theme.mutedColor,
            }}
          >
            <X size={18} />
          </motion.button>
        </div>

        <div className="px-4 sm:px-10 py-12 flex flex-col gap-10 relative z-10">
          {/* Introduction */}
          <section>
            <SectionHeading
              theme={theme}
              label="Panduan Lengkap"
              title="Cara Menggunakan WEBSWAP"
            />
            <div
              className="rounded-[32px] p-6 sm:p-8 flex flex-col gap-4 shadow-sm"
              style={{
                background: "rgba(255,255,255,0.4)",
                border: `1.5px solid ${theme.cardBorder}`,
              }}
            >
              <p
                style={{
                  color: theme.bodyColor,
                  fontSize: 16,
                  lineHeight: 1.7,
                  fontWeight: 500,
                }}
              >
                Halo, selamat datang di WEBSWAP! Website ini dibuat khusus
                supaya belajar lingkungan jadi lebih gampang, asyik, dan seru.
                Di sini kalian bakal belajar bareng maskot lucu:{" "}
                <strong>PILA, PIKO, dan SOWIE</strong>. Ikuti panduan di bawah
                ini untuk memulai petualangan peduli lingkunganmu!
              </p>
            </div>
          </section>

          {/* Steps */}
          <section>
            <SectionHeading
              theme={theme}
              label="Langkah Pertama"
              title="Mulai Perjalananmu!"
            />
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: Home,
                  title: "1. Masuk & Buat Profil",
                  desc: "Pertama-tama, tekan tombol 'Mulai Petualangan', pilih peran 'Siswa', dan cari namamu. Nanti kamu bisa pilih avatar lucu untuk profilmu!",
                },
                {
                  icon: BookOpen,
                  title: "2. Jelajahi Pojok Pintar",
                  desc: "Di Beranda (Peta Perjalanan), kunjungi menu 'Pojok Pintar'. Di sini ada banyak materi seru tentang jenis sampah dan membedakannya.",
                },
                {
                  icon: Gamepad2,
                  title: "3. Main Game di Zona Aktivitas",
                  desc: "Bosan membaca? Yuk main game memilah sampah di Zona Aktivitas! Ada game Eco Sort dan Eco Words yang menantang.",
                },
                {
                  icon: ClipboardList,
                  title: "4. Kumpulkan & Kerjakan Tugas",
                  desc: "Dapatkan misi dan tugas (Eco Art, Poster) lalu unggah karya kerenmu ke 'Galeri Karya' bersama teman-teman.",
                },
                {
                  icon: Trophy,
                  title: "5. Raih Lencana",
                  desc: "Kerjakan soal dan selesaikan seluruh misi di Peta Perjalanan! Tunjukkan lencanamu dan capai peringkat skor tertinggi!",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="rounded-[24px] p-6 flex items-start gap-4 shadow-sm"
                  style={{
                    background: theme.cardBg,
                    border: `1.5px solid ${theme.cardBorder}`,
                  }}
                >
                  <div
                    className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center shadow-inner"
                    style={{ background: theme.accentGradient, color: "white" }}
                  >
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4
                      style={{
                        color: theme.headingColor,
                        fontSize: 16,
                        fontWeight: 800,
                        marginBottom: 6,
                      }}
                    >
                      {item.title}
                    </h4>
                    <p
                      style={{
                        color: theme.mutedColor,
                        fontSize: 14,
                        lineHeight: 1.6,
                        fontWeight: 500,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Tips */}
          <section>
            <div
              className="rounded-[32px] p-6 sm:p-8 flex items-center justify-center text-center shadow-inner mt-4"
              style={{ background: theme.accentGradient, color: "white" }}
            >
              <div>
                <h3 className="font-black text-xl mb-2 drop-shadow-sm">
                  Tips Seru! 💡
                </h3>
                <p className="font-medium text-white/90 leading-relaxed text-sm">
                  Kalau bingung harus ngapain, buka tab <strong>Beranda</strong>{" "}
                  dan klik bagian Peta Perjalanan. WEBSWAP akan ngasih tau tugas
                  mana yang harus dikerjakan selanjutnya!
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

function GlosariumSection({ onClose }: { onClose: () => void }) {
  const { theme } = useNavTheme();

  const glosariumTerms = [
    {
      term: "Organik",
      desc: "Sampah yang berasal dari alam dan bisa membusuk. Contohnya: sisa makanan, daun kering, dan kulit buah.",
    },
    {
      term: "Anorganik",
      desc: "Sampah buatan manusia yang tidak bisa membusuk dengan cepat. Contohnya: plastik, kaca, dan kaleng.",
    },
    {
      term: "B3 (Bahan Berbahaya dan Beracun)",
      desc: "Sampah yang mengandung racun dan berbahaya bagi manusia dan lingkungan. Contohnya: baterai bekas, obat nyamuk, dan pembersih lantai.",
    },
    {
      term: "Reduce (Mengurangi)",
      desc: "Mengurangi penggunaan barang yang bisa menjadi sampah, seperti membawa tas belanja sendiri atau memakai botol minum yang bisa diisi ulang.",
    },
    {
      term: "Reuse (Menggunakan Kembali)",
      desc: "Menggunakan kembali barang atau sampah yang masih bisa dipakai, contohnya: botol bekas jadi pot tanaman.",
    },
    {
      term: "Recycle (Mendaur Ulang)",
      desc: "Mendaur ulang sampah menjadi barang baru yang berguna, seperti bungkus plastik kopi dijadikan tas cantik.",
    },
    {
      term: "Gamifikasi",
      desc: "Belajar dengan cara seperti bermain game supaya lebih seru, menyenangkan, dan tidak membosankan.",
    },
    {
      term: "Eco Bestie",
      desc: "Teman baik lingkungan, yaitu orang (kamu!) yang selalu siap peduli dan menjaga kebersihan bumi agar tetap asri.",
    },
    {
      term: "Eco Art",
      desc: "Seni atau karya kreatif yang dibuat dari bahan-bahan bekas atau sampah yang ada di sekitar kita.",
    },
    {
      term: "Lencana (Badge)",
      desc: "Tanda penghargaan atau medali keren yang kamu dapatkan setelah berhasil menyelesaikan suatu tugas atau misi di Peta Perjalanan.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-4xl mx-auto z-10 px-4 sm:px-6 pt-4 pb-[50vh]"
    >
      <div
        className="rounded-[40px] overflow-hidden shadow-2xl relative"
        style={{
          background: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
      >
        {/* Sticky header */}
        <div
          className="sticky top-0 z-[100] px-5 sm:px-8 py-5 flex items-center justify-between"
          style={{
            background: theme.scrolledBg,
            borderBottom: `1px solid ${theme.scrolledBorder}`,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl grid place-items-center shadow-lg"
              style={{ background: theme.accentGradient }}
            >
              <ClipboardList size={18} className="text-white" />
            </div>
            <div>
              <span
                style={{
                  fontWeight: 900,
                  fontSize: 18,
                  display: "inline-flex",
                }}
              >
                <span style={{ color: theme.headingColor }}>WEB</span>
                <span
                  style={{
                    background: theme.accentGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  SWAP
                </span>
              </span>
              <span
                style={{
                  color: theme.mutedColor,
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                {" "}
                · Glosarium
              </span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            transition={{ duration: 0.2 }}
            className="w-10 h-10 rounded-xl grid place-items-center transition-colors shadow-sm"
            style={{
              background: theme.cardBg,
              border: `1.5px solid ${theme.cardBorder}`,
              color: theme.mutedColor,
            }}
          >
            <X size={18} />
          </motion.button>
        </div>

        <div className="px-4 sm:px-10 py-12 flex flex-col gap-8 relative z-10">
          <section>
            <SectionHeading
              theme={theme}
              label="Kamus Kecil WEBSWAP"
              title="Istilah-Istilah Baru"
            />

            <div className="grid gap-4 mt-8">
              {glosariumTerms.map((item, i) => (
                <div
                  key={i}
                  className="rounded-[24px] p-6 shadow-sm flex flex-col gap-2"
                  style={{
                    background: "rgba(255,255,255,0.6)",
                    border: `1.5px solid ${theme.cardBorder}`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center font-black text-sm shadow-sm"
                      style={{
                        background: theme.accentGradient,
                        color: "white",
                      }}
                    >
                      {i + 1}
                    </div>
                    <h4
                      style={{
                        color: theme.headingColor,
                        fontSize: 18,
                        fontWeight: 800,
                      }}
                    >
                      {item.term}
                    </h4>
                  </div>
                  <p
                    style={{
                      color: theme.bodyColor,
                      fontSize: 15,
                      lineHeight: 1.6,
                      fontWeight: 500,
                      paddingLeft: 40,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

function AboutSection({ onClose }: { onClose: () => void }) {
  const { theme } = useNavTheme();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!message.trim()) return;
    const sub = encodeURIComponent("Pesan untuk WEBSWAP");
    const body = encodeURIComponent(
      `Dari: ${name.trim() || "Anonim"}\n\n${message.trim()}`,
    );
    window.open(`mailto:astriainun93@gmail.com?subject=${sub}&body=${body}`);
    setSent(true);
    setName("");
    setMessage("");
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: theme.cardBg,
    borderRadius: 12,
    padding: "13px 16px",
    color: theme.bodyColor,
    fontSize: 14,
    border: `1.5px solid ${theme.cardBorder}`,
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-4xl mx-auto z-10 px-4 sm:px-6 pt-4 pb-[50vh]"
    >
      <div
        className="rounded-[40px] overflow-hidden shadow-2xl relative"
        style={{
          background: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
      >
        {/* Sticky header */}
        <div
          className="sticky top-0 z-[100] px-5 sm:px-8 py-5 flex items-center justify-between"
          style={{
            background: theme.scrolledBg,
            borderBottom: `1px solid ${theme.scrolledBorder}`,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl grid place-items-center shadow-lg"
              style={{ background: theme.accentGradient }}
            >
              <Recycle size={18} className="text-white" />
            </div>
            <div>
              <span
                style={{
                  fontWeight: 900,
                  fontSize: 18,
                  display: "inline-flex",
                }}
              >
                <span style={{ color: theme.headingColor }}>WEB</span>
                <span
                  style={{
                    background: theme.accentGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  SWAP
                </span>
              </span>
              <span
                style={{
                  color: theme.mutedColor,
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                {" "}
                · Tentang
              </span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            transition={{ duration: 0.2 }}
            className="w-10 h-10 rounded-xl grid place-items-center transition-colors"
            style={{
              background: theme.cardBg,
              border: `1.5px solid ${theme.cardBorder}`,
              color: theme.mutedColor,
            }}
          >
            <X size={18} />
          </motion.button>
        </div>

        <div className="px-4 sm:px-10 py-12 flex flex-col gap-16 relative z-10">
          {/* ── PROFIL SEKOLAH ── */}
          <section>
            <SectionHeading
              theme={theme}
              label="Sekolah Mitra Penelitian & Pengujian"
              title="Dua Lokasi Pelaksanaan"
            />
            <div className="flex flex-col gap-6">
              {/* SDN Mekarbiru */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="rounded-[32px] overflow-hidden shadow-md"
                style={{
                  background: theme.cardBg,
                  border: `1.5px solid ${theme.cardBorder}`,
                }}
              >
                <div className="grid md:grid-cols-2">
                  {/* Info */}
                  <div className="p-6 sm:p-8">
                    <h3
                      style={{
                        color: theme.headingColor,
                        fontSize: 20,
                        fontWeight: 800,
                        marginBottom: 8,
                      }}
                    >
                      SDN Mekarbiru
                    </h3>
                    <div
                      className="inline-block px-3 py-1 rounded-full mb-6"
                      style={{
                        background: "#f0fdf4",
                        color: "#16a34a",
                        fontSize: 12,
                        fontWeight: 600,
                        border: "1px solid #bbf7d0",
                      }}
                    >
                      Sekolah Mitra Penelitian
                    </div>
                    <p
                      style={{
                        color: theme.mutedColor,
                        fontSize: 14,
                        lineHeight: 1.75,
                        marginBottom: 24,
                      }}
                    >
                      WEBSWAP lahir dari penelitian skripsi yang dilakukan
                      bersama siswa kelas 5 di sekolah ini. Antusias
                      murid-muridnya jadi salah satu alasan terbesar kenapa
                      aplikasi ini terus berkembang.
                    </p>
                    <div className="flex flex-col gap-5">
                      <div className="flex gap-4 items-start">
                        <div
                          className="w-9 h-9 rounded-xl grid place-items-center shrink-0"
                          style={{
                            background: "#f0fdf4",
                            border: "1.5px solid #bbf7d0",
                          }}
                        >
                          <MapPin size={15} style={{ color: "#16a34a" }} />
                        </div>
                        <div>
                          <p
                            style={{
                              color: theme.mutedColor,
                              fontSize: 11,
                              fontWeight: 600,
                              marginBottom: 3,
                              letterSpacing: 0.5,
                            }}
                          >
                            ALAMAT
                          </p>
                          <p
                            style={{
                              color: theme.bodyColor,
                              fontSize: 13,
                              lineHeight: 1.7,
                            }}
                          >
                            Kp. Cibiru Hilir Kav. Mekar Biru
                            <br />
                            Kec. Cileunyi, Kab. Bandung
                            <br />
                            Prov. Jawa Barat
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-center">
                        <div
                          className="w-9 h-9 rounded-xl grid place-items-center shrink-0"
                          style={{
                            background: "#f0fdf4",
                            border: "1.5px solid #bbf7d0",
                          }}
                        >
                          <Mail size={15} style={{ color: "#16a34a" }} />
                        </div>
                        <div>
                          <p
                            style={{
                              color: theme.mutedColor,
                              fontSize: 11,
                              fontWeight: 600,
                              marginBottom: 3,
                              letterSpacing: 0.5,
                            }}
                          >
                            EMAIL
                          </p>
                          <a
                            href="mailto:sdnmekarbiru@yahoo.com"
                            style={{
                              color: "#0891b2",
                              fontSize: 13,
                              textDecoration: "none",
                            }}
                            className="hover:underline"
                          >
                            sdnmekarbiru@yahoo.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Map */}
                  <div
                    className="flex flex-col gap-3 p-6 sm:p-8 md:border-l"
                    style={{ borderColor: theme.cardBorder }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative rounded-2xl overflow-hidden flex-1 min-h-[160px]"
                      style={{
                        background: theme.cardBg,
                        border: `1.5px solid ${theme.cardBorder}`,
                      }}
                    >
                      {/* Subtle grid */}
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            "linear-gradient(#d1fae5 1px,transparent 1px),linear-gradient(90deg,#d1fae5 1px,transparent 1px)",
                          backgroundSize: "28px 28px",
                          opacity: 0.6,
                        }}
                      />
                      {/* Fake roads */}
                      <div
                        className="absolute left-0 right-0"
                        style={{ top: "40%", height: 3, background: "#bbf7d0" }}
                      />
                      <div
                        className="absolute top-0 bottom-0"
                        style={{ left: "35%", width: 2, background: "#bbf7d0" }}
                      />
                      <div
                        className="absolute top-0 bottom-0"
                        style={{ left: "70%", width: 2, background: "#d1fae5" }}
                      />
                      {/* Location pin */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          className="flex flex-col items-center gap-1"
                          animate={{ y: [0, -6, 0] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <div
                            className="w-10 h-10 rounded-full grid place-items-center shadow-md"
                            style={{
                              background:
                                "linear-gradient(135deg,#16a34a,#0d9488)",
                              boxShadow: "0 4px 18px rgba(22,163,74,0.35)",
                            }}
                          >
                            <MapPin size={18} className="text-white" />
                          </div>
                          <div
                            className="w-2 h-2 rounded-full opacity-40"
                            style={{ background: "#16a34a" }}
                          />
                        </motion.div>
                      </div>
                      <div className="absolute bottom-3 left-0 right-0 text-center">
                        <span
                          style={{
                            color: "#16a34a",
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: 0.5,
                          }}
                        >
                          SDN MEKARBIRU · CILEUNYI
                        </span>
                      </div>
                    </motion.div>
                    <a
                      href="https://google.com/maps/dir//''/data=!4m7!4m6!1m1!4e2!1m2!1m1!1s0x2e68c321f699535d:0xe7ee216ad0d10f22!3e0"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold cursor-pointer"
                        style={{
                          background: "#16a34a",
                          color: "#ffffff",
                          fontSize: 13,
                        }}
                      >
                        <MapPin size={14} /> Lihat di Google Maps{" "}
                        <ExternalLink size={12} />
                      </motion.div>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* SDN Cibiru 10 */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="rounded-[32px] overflow-hidden shadow-md"
                style={{
                  background: theme.cardBg,
                  border: `1.5px solid ${theme.cardBorder}`,
                }}
              >
                <div className="grid md:grid-cols-2">
                  {/* Info */}
                  <div className="p-6 sm:p-8">
                    <h3
                      style={{
                        color: theme.headingColor,
                        fontSize: 20,
                        fontWeight: 800,
                        marginBottom: 8,
                      }}
                    >
                      SDN Cibiru 10
                    </h3>
                    <div
                      className="inline-block px-3 py-1 rounded-full mb-6"
                      style={{
                        background: "#f0f9ff",
                        color: "#0284c7",
                        fontSize: 12,
                        fontWeight: 600,
                        border: "1px solid #bae6fd",
                      }}
                    >
                      Sekolah Mitra Pengujian
                    </div>
                    <p
                      style={{
                        color: theme.mutedColor,
                        fontSize: 14,
                        lineHeight: 1.75,
                        marginBottom: 24,
                      }}
                    >
                      Menjadi tempat uji coba soal Pre-Test di kelas 6 untuk
                      mengukur efektivitas dan instrumen penelitian sebelum
                      implementasi modul utama dilakukan.
                    </p>
                    <div className="flex flex-col gap-5">
                      <div className="flex gap-4 items-start">
                        <div
                          className="w-9 h-9 rounded-xl grid place-items-center shrink-0"
                          style={{
                            background: "#f0f9ff",
                            border: "1.5px solid #bae6fd",
                          }}
                        >
                          <MapPin size={15} style={{ color: "#0284c7" }} />
                        </div>
                        <div>
                          <p
                            style={{
                              color: theme.mutedColor,
                              fontSize: 11,
                              fontWeight: 600,
                              marginBottom: 3,
                              letterSpacing: 0.5,
                            }}
                          >
                            ALAMAT
                          </p>
                          <p
                            style={{
                              color: theme.bodyColor,
                              fontSize: 13,
                              lineHeight: 1.7,
                            }}
                          >
                            Jl. Cibiru Hilir No.36, Cibiru Wetan
                            <br />
                            Kec. Cileunyi, Kab. Bandung
                            <br />
                            Prov. Jawa Barat 40625
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-center">
                        <div
                          className="w-9 h-9 rounded-xl grid place-items-center shrink-0"
                          style={{
                            background: "#f0f9ff",
                            border: "1.5px solid #bae6fd",
                          }}
                        >
                          <Mail size={15} style={{ color: "#0284c7" }} />
                        </div>
                        <div>
                          <p
                            style={{
                              color: theme.mutedColor,
                              fontSize: 11,
                              fontWeight: 600,
                              marginBottom: 3,
                              letterSpacing: 0.5,
                            }}
                          >
                            EMAIL
                          </p>
                          <a
                            href="mailto:cibiruxsd@gmail.com"
                            style={{
                              color: "#0891b2",
                              fontSize: 13,
                              textDecoration: "none",
                              display: "block",
                            }}
                            className="hover:underline"
                          >
                            cibiruxsd@gmail.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Map Alternative for Cibiru 10 */}
                  <div
                    className="flex flex-col gap-3 p-6 sm:p-8 md:border-l"
                    style={{ borderColor: theme.cardBorder }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative rounded-2xl overflow-hidden flex-1 min-h-[160px]"
                      style={{
                        background: theme.cardBg,
                        border: `1.5px solid ${theme.cardBorder}`,
                      }}
                    >
                      {/* Subtle grid */}
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            "linear-gradient(#e0f2fe 1px,transparent 1px),linear-gradient(90deg,#e0f2fe 1px,transparent 1px)",
                          backgroundSize: "28px 28px",
                          opacity: 0.6,
                        }}
                      />
                      {/* Fake roads */}
                      <div
                        className="absolute left-0 right-0"
                        style={{ top: "35%", height: 3, background: "#bae6fd" }}
                      />
                      <div
                        className="absolute top-0 bottom-0"
                        style={{ left: "45%", width: 2, background: "#e0f2fe" }}
                      />
                      <div
                        className="absolute top-0 bottom-0"
                        style={{ left: "20%", width: 2, background: "#bae6fd" }}
                      />
                      {/* Location pin */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          className="flex flex-col items-center gap-1"
                          animate={{ y: [0, -6, 0] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.5,
                          }}
                        >
                          <div
                            className="w-10 h-10 rounded-full grid place-items-center shadow-md"
                            style={{
                              background:
                                "linear-gradient(135deg,#0ea5e9,#0284c7)",
                              boxShadow: "0 4px 18px rgba(14,165,233,0.35)",
                            }}
                          >
                            <MapPin size={18} className="text-white" />
                          </div>
                          <div
                            className="w-2 h-2 rounded-full opacity-40"
                            style={{ background: "#0ea5e9" }}
                          />
                        </motion.div>
                      </div>
                      <div className="absolute bottom-3 left-0 right-0 text-center">
                        <span
                          style={{
                            color: "#0284c7",
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: 0.5,
                          }}
                        >
                          SDN CIBIRU 10 · CILEUNYI
                        </span>
                      </div>
                    </motion.div>
                    <a
                      href="https://share.google/9vqBMLGIxSyLCou9q"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold cursor-pointer"
                        style={{
                          background: "#0ea5e9",
                          color: "#ffffff",
                          fontSize: 13,
                        }}
                      >
                        <MapPin size={14} /> Lihat Lokasi{" "}
                        <ExternalLink size={12} />
                      </motion.div>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ── TIM PENELITI (MADING 3D) ── */}
          <section>
            <SectionHeading
              theme={theme}
              label="Tim Peneliti"
              title="Orang-Orang di Balik WEBSWAP"
            />
            <div
              className="relative rounded-[40px] p-6 sm:p-10 mb-8 overflow-hidden shadow-inner mt-4"
              style={{
                background: theme.cardBg,
                border: `1.5px solid ${theme.cardBorder}`,
                boxShadow: "inset 0 10px 40px rgba(0,0,0,0.03)",
              }}
            >
              {/* Fake String Lines (SVG Background) */}
              <svg
                className="absolute inset-0 w-full h-[150%] pointer-events-none z-0"
                style={{ opacity: 0.8 }}
                preserveAspectRatio="none"
              >
                {/* Main vine connecting the pins */}
                <path
                  d="M 25% 15% Q 50% 30% 75% 15%"
                  fill="none"
                  stroke="#65a30d"
                  strokeWidth="2"
                  strokeDasharray="3 4"
                />
                <path
                  d="M 50% 28% Q 40% 60% 50% 55%"
                  fill="none"
                  stroke="#65a30d"
                  strokeWidth="2"
                  strokeDasharray="3 4"
                />

                {/* Vine leaves drawn as mini SVG paths */}
                <path
                  d="M 40% 20% Q 42% 18% 44% 20% Q 42% 22% 40% 20%"
                  fill="#84cc16"
                  opacity="0.8"
                />
                <path
                  d="M 60% 20% Q 58% 18% 56% 20% Q 58% 22% 60% 20%"
                  fill="#84cc16"
                  opacity="0.8"
                />
                <path
                  d="M 45% 45% Q 43% 43% 45% 42% Q 47% 43% 45% 45%"
                  fill="#84cc16"
                  opacity="0.8"
                />
                <path
                  d="M 48% 50% Q 50% 52% 51% 50% Q 50% 48% 48% 50%"
                  fill="#84cc16"
                  opacity="0.8"
                />

                {/* Background decorative vines */}
                <path
                  d="M -10 50 Q 30% 120% 50% 12%"
                  fill="none"
                  stroke="#86efac"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  opacity="0.5"
                />
                <path
                  d="M 50% 12% Q 80% 60% 110% 20%"
                  fill="none"
                  stroke="#6ee7b7"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  opacity="0.5"
                />
                <path
                  d="M 10% 70% Q 25% 65% 50% 48%"
                  fill="none"
                  stroke="#a7f3d0"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  opacity="0.5"
                />
                <path
                  d="M 50% 48% Q 75% 85% 90% 60%"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  opacity="0.5"
                />
              </svg>

              <div className="relative z-10 flex flex-col gap-12">
                {/* ── DOSEN PEMBIMBING ── */}
                <div>
                  <h4
                    style={{
                      color: theme.headingColor,
                      fontSize: 15,
                      fontWeight: 700,
                      marginBottom: 16,
                      textAlign: "center",
                      textTransform: "uppercase",
                      letterSpacing: 1.5,
                      opacity: 0.7,
                    }}
                  >
                    Dosen Pembimbing Skripsi
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-8 sm:gap-12">
                    {[
                      {
                        photo: bapakDedePhoto,
                        name: "Dr. H. Dede Margo Irianto, M.Pd.",
                        role: "Pembimbing I",
                        note: "Dosen Program Studi Pendidikan Guru Sekolah Dasar, Universitas Pendidikan Indonesia.",
                        accent: "#0891b2",
                        ring: "#bae6fd",
                        tag: "#eff6ff",
                        pinColor: "#ef4444", // red pin
                      },
                      {
                        photo: ibuMegaPhoto,
                        name: "Mega Laeni, S.Pd., M.Si.",
                        role: "Pembimbing II",
                        note: "Dosen Program Studi Pendidikan Guru Sekolah Dasar, Universitas Pendidikan Indonesia.",
                        accent: "#16a34a",
                        ring: "#bbf7d0",
                        tag: "#f0fdf4",
                        pinColor: "#eab308", // yellow pin
                      },
                    ].map((p, i) => (
                      <div key={p.name} className="relative">
                        {/* Push Pin */}
                        <div
                          className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.3)] z-30"
                          style={{
                            background: `radial-gradient(circle at 30% 30%, #fff, ${p.pinColor})`,
                            border: `1px solid ${p.pinColor}`,
                          }}
                        >
                          <div className="absolute top-1 left-1.5 w-1 h-1.5 bg-white/80 rounded-full rotate-45" />
                        </div>

                        <motion.div
                          initial={{
                            opacity: 0,
                            y: 30,
                            rotate: i % 2 === 0 ? -3 : 3,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            rotate: i % 2 === 0 ? -2 : 2,
                          }}
                          transition={{
                            duration: 0.6,
                            delay: i * 0.1,
                            type: "spring",
                            stiffness: 200,
                          }}
                          whileHover={{ scale: 1.03, rotate: 0, zIndex: 40 }}
                          className="rounded-2xl p-4 sm:p-5 shadow-xl flex gap-4 items-start relative bg-white group"
                          style={{
                            border: `1px solid #cbd5e1`,
                            transformOrigin: "top center",
                          }}
                        >
                          <div className="shrink-0 relative">
                            <div className="p-1.5 bg-white rounded-xl shadow-sm border border-slate-200 -rotate-2 group-hover:rotate-0 transition-transform">
                              <div className="absolute inset-0 shadow-inner rounded-xl pointer-events-none" />
                              <img
                                src={p.photo}
                                alt={p.name}
                                className="rounded-lg object-cover"
                                style={{
                                  width: 80,
                                  height: 100,
                                  objectFit: "cover",
                                  objectPosition: "top",
                                }}
                              />
                            </div>
                          </div>
                          <div className="flex flex-col gap-1.5 pt-1 min-w-0">
                            <span
                              className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold w-fit uppercase tracking-wide"
                              style={{ background: p.tag, color: p.accent }}
                            >
                              {p.role}
                            </span>
                            <p
                              style={{
                                color: "#0f172a",
                                fontWeight: 800,
                                fontSize: 13,
                                lineHeight: 1.3,
                              }}
                            >
                              {p.name}
                            </p>
                            <p
                              style={{
                                color: "#475569",
                                fontSize: 11,
                                lineHeight: 1.5,
                              }}
                            >
                              {p.note}
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── DEVELOPER ── */}
                <div>
                  <h4
                    style={{
                      color: theme.headingColor,
                      fontSize: 15,
                      fontWeight: 700,
                      marginBottom: 16,
                      textAlign: "center",
                      textTransform: "uppercase",
                      letterSpacing: 1.5,
                      opacity: 0.7,
                    }}
                  >
                    Peneliti & Pengembang
                  </h4>
                  <div className="relative">
                    {/* Push Pin */}
                    <div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.3)] z-30"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, #fff, #3b82f6)`,
                        border: "1px solid #3b82f6",
                      }}
                    >
                      <div className="absolute top-1 left-1.5 w-1 h-1.5 bg-white/80 rounded-full rotate-45" />
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 30, rotate: 1 }}
                      animate={{ opacity: 1, y: 0, rotate: -1 }}
                      transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                      whileHover={{ scale: 1.01, rotate: 0, zIndex: 40 }}
                      className="rounded-3xl overflow-hidden shadow-xl bg-white relative group"
                      style={{
                        border: `1px solid #cbd5e1`,
                        transformOrigin: "top center",
                      }}
                    >
                      <div className="grid md:grid-cols-5">
                        {/* Photo */}
                        <div
                          className="md:col-span-2 p-6 sm:p-8 flex flex-col items-center gap-5"
                          style={{
                            background: "#f8fafc",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          <div className="relative">
                            {/* Polaroid frame around photo */}
                            <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 rotate-2 group-hover:rotate-0 transition-transform">
                              <img
                                src={astriPhoto}
                                alt="Astri Ainun Najib"
                                className="rounded-lg object-cover"
                                style={{
                                  width: 140,
                                  height: 170,
                                  objectFit: "cover",
                                  objectPosition: "top",
                                }}
                              />
                            </div>
                          </div>
                          <div className="text-center mt-2">
                            <p
                              style={{
                                color: "#0f172a",
                                fontWeight: 800,
                                fontSize: 17,
                              }}
                            >
                              Astri Ainun Najib
                            </p>
                            <p
                              style={{
                                color: "#64748b",
                                fontSize: 12,
                                marginTop: 4,
                              }}
                            >
                              Mahasiswi PGSD · UPI
                            </p>
                          </div>
                          <div className="flex gap-2.5 flex-wrap justify-center mt-1">
                            <motion.a
                              href="mailto:astriainun93@gmail.com"
                              whileHover={{ scale: 1.05, y: -1 }}
                              whileTap={{ scale: 0.96 }}
                              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white font-semibold"
                              style={{ background: "#0891b2", fontSize: 12 }}
                            >
                              <Mail size={12} /> Email
                            </motion.a>
                            <motion.a
                              href="https://www.linkedin.com/in/astriainun/"
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.05, y: -1 }}
                              whileTap={{ scale: 0.96 }}
                              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white font-semibold"
                              style={{ background: "#0077b5", fontSize: 12 }}
                            >
                              <Linkedin size={12} /> LinkedIn
                            </motion.a>
                          </div>
                        </div>

                        {/* Info */}
                        <div className="md:col-span-3 p-6 sm:p-8 flex flex-col gap-6 bg-white">
                          <p
                            style={{
                              color: "#334155",
                              fontSize: 13,
                              lineHeight: 1.85,
                              textAlign: "justify",
                            }}
                          >
                            Astri adalah mahasiswa peneliti yang bertindak
                            sebagai <strong>Solo AI Driven Developer</strong>{" "}
                            (Pengembang Tunggal) dengan menggunakan teknik
                            komputasi modern, yaitu{" "}
                            <strong>Agentic Software Engineering</strong>.
                            Pengembangan sistem berbasis web ini menggunakan
                            ekosistem <strong>TypeScript</strong>. Sisi
                            antarmuka (Front-end) dikembangkan dengan{" "}
                            <strong>React + Tailwind CSS</strong>, sementara
                            Back-end dan Deployment memanfaatkan infrastruktur{" "}
                            <strong>Cloud Serverless</strong>.
                            <br />
                            <br />
                            Pembuatan aset desain karakter maskot utama, grafis
                            UI/UX, dan animasi dirancang serta dibuat murni
                            secara mandiri (custom aset). Tools pendukung
                            pengembangan yang digunakan meliputi{" "}
                            <strong>
                              Figma, Google AI Studio, dan Google Cloud Run
                            </strong>
                            .
                          </p>
                          <div className="flex flex-col gap-4">
                            {[
                              {
                                label: "Program Studi",
                                value: "Pendidikan Guru Sekolah Dasar",
                                icon: GraduationCap,
                              },
                              {
                                label: "Universitas",
                                value: "Universitas Pendidikan Indonesia",
                                icon: School,
                              },
                            ].map((item) => (
                              <div
                                key={item.label}
                                className="flex gap-3 items-center"
                              >
                                <div
                                  className="w-8 h-8 rounded-xl grid place-items-center shrink-0"
                                  style={{
                                    background: "#f8fafc",
                                    border: `1px solid #e2e8f0`,
                                  }}
                                >
                                  <item.icon
                                    size={14}
                                    style={{ color: "#475569" }}
                                  />
                                </div>
                                <div>
                                  <p
                                    style={{
                                      color: "#64748b",
                                      fontSize: 11,
                                      fontWeight: 600,
                                      marginBottom: 1,
                                    }}
                                  >
                                    {item.label}
                                  </p>
                                  <p
                                    style={{
                                      color: "#0f172a",
                                      fontSize: 13,
                                      fontWeight: 500,
                                    }}
                                  >
                                    {item.value}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── PESAN ── */}
          <section>
            <SectionHeading
              theme={theme}
              label="Saran & Masukan"
              title="Tulis Pesan untuk Kami"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.01 }}
              className="rounded-[32px] p-7 sm:p-8 shadow-md"
              style={{
                background: theme.cardBg,
                border: `1.5px solid ${theme.cardBorder}`,
              }}
            >
              <p
                style={{
                  color: theme.mutedColor,
                  fontSize: 14,
                  marginBottom: 20,
                  lineHeight: 1.7,
                }}
              >
                Ada yang ingin disampaikan? Kritik, saran, atau sekadar sapaan —
                semuanya disambut baik. Pesan kamu akan dikirim langsung ke
                email Astri atau langsung hubungi via WhatsApp ke nomor{" "}
                <a
                  href="https://wa.me/6282120313085"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#16a34a",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                  className="hover:underline"
                >
                  0821-2031-3085
                </a>
                .
              </p>
              <div className="flex flex-col gap-4">
                <div>
                  <label
                    style={{
                      color: theme.mutedColor,
                      fontSize: 12,
                      fontWeight: 600,
                      display: "block",
                      marginBottom: 7,
                    }}
                  >
                    Nama (opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Nama kamu"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "#16a34a")}
                    onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                  />
                </div>
                <div>
                  <label
                    style={{
                      color: theme.mutedColor,
                      fontSize: 12,
                      fontWeight: 600,
                      display: "block",
                      marginBottom: 7,
                    }}
                  >
                    Pesan
                  </label>
                  <textarea
                    placeholder="Tulis pesanmu di sini..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => (e.target.style.borderColor = "#16a34a")}
                    onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                  />
                </div>

                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-3 justify-center py-3.5 rounded-xl"
                      style={{
                        background: "#f0fdf4",
                        border: "1.5px solid #bbf7d0",
                      }}
                    >
                      <Check size={16} style={{ color: "#16a34a" }} />
                      <span
                        style={{
                          color: "#15803d",
                          fontSize: 14,
                          fontWeight: 600,
                        }}
                      >
                        Terima kasih, pesan sudah dikirim!
                      </span>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <motion.button
                        key="send"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleSend}
                        disabled={!message.trim()}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all"
                        style={{
                          background: message.trim() ? "#16a34a" : "#d1fae5",
                          color: message.trim() ? "#ffffff" : "#86efac",
                          fontSize: 14,
                          border: "none",
                          cursor: message.trim() ? "pointer" : "default",
                        }}
                      >
                        <Send size={15} /> Kirim via Email
                      </motion.button>

                      <a
                        href="https://wa.me/6282120313085"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all"
                          style={{
                            background: "#25D366", // WhatsApp Green
                            color: "#ffffff",
                            fontSize: 14,
                            border: "none",
                            cursor: "pointer",
                          }}
                        >
                          <MessageCircle size={15} /> Kirim via WhatsApp
                        </motion.button>
                      </a>
                    </div>
                  )}
                </AnimatePresence>

                <p
                  style={{
                    color: "#a1a1aa",
                    fontSize: 11,
                    textAlign: "center",
                    marginTop: 12,
                  }}
                >
                  Pesan bisa dikirim melalui surat elektronik (Email) atau
                  WhatsApp langsung.
                </p>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

type SowieMode = "organik" | "anorganik" | "b3";

const floatingOrbs = [
  {
    x: "10%",
    y: "15%",
    size: 280,
    delay: 0,
    color: "from-cyan-500/10 to-teal-600/5",
  },
  {
    x: "75%",
    y: "10%",
    size: 200,
    delay: 0.5,
    color: "from-indigo-500/10 to-blue-600/5",
  },
  {
    x: "85%",
    y: "55%",
    size: 320,
    delay: 1,
    color: "from-violet-500/8 to-purple-600/5",
  },
  {
    x: "5%",
    y: "65%",
    size: 240,
    delay: 1.5,
    color: "from-sky-500/10 to-teal-500/5",
  },
  {
    x: "45%",
    y: "80%",
    size: 180,
    delay: 2,
    color: "from-blue-400/8 to-indigo-500/5",
  },
];

function SowieCard() {
  const { t } = useLang();
  const { theme } = useNavTheme();
  const [mode, setMode] = useState<SowieMode>("organik");

  const sowieModes = [
    {
      id: "organik" as SowieMode,
      label: t("organikLabel"),
      emoji: "",
      color: "#22c55e",
      glow: "rgba(34,197,94,0.35)",
      border: "rgba(34,197,94,0.4)",
      badge:
        "linear-gradient(135deg,rgba(34,197,94,0.2),rgba(16,185,129,0.15))",
      filter: "hue-rotate(0deg) saturate(1.3) brightness(1.05)",
      desc: t("organikDesc"),
    },
    {
      id: "anorganik" as SowieMode,
      label: t("anorganikLabel"),
      emoji: "",
      color: "#3b82f6",
      glow: "rgba(59,130,246,0.35)",
      border: "rgba(59,130,246,0.4)",
      badge:
        "linear-gradient(135deg,rgba(59,130,246,0.2),rgba(99,102,241,0.15))",
      filter: "hue-rotate(160deg) saturate(1.4) brightness(1.05)",
      desc: t("anorganikDesc"),
    },
    {
      id: "b3" as SowieMode,
      label: t("b3Label"),
      emoji: "",
      color: "#ef4444",
      glow: "rgba(239,68,68,0.35)",
      border: "rgba(239,68,68,0.4)",
      badge: "linear-gradient(135deg,rgba(239,68,68,0.2),rgba(220,38,38,0.15))",
      filter: "hue-rotate(240deg) saturate(1.5) brightness(1.05)",
      desc: t("b3Desc"),
    },
  ];

  const current = sowieModes.find((m) => m.id === mode)!;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="flex flex-col items-center text-center rounded-3xl p-8 border"
      style={{
        borderColor: current.border,
        background: theme.cardBg,
        backdropFilter: "blur(16px)",
        transition: "border-color 0.5s ease,box-shadow 0.5s ease",
        boxShadow: `0 0 40px ${current.glow}`,
      }}
    >
      <div
        className="px-4 py-1 rounded-full mb-4"
        style={{
          background: current.badge,
          border: `1px solid ${current.border}`,
          transition: "all 0.4s ease",
        }}
      >
        <span
          style={{
            color: current.color,
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: 1,
            transition: "color 0.4s ease",
          }}
        >
          SOWIE
        </span>
      </div>
      <div className="relative mb-5">
        <motion.div
          className="absolute inset-0 rounded-full blur-2xl"
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{
            background: `radial-gradient(circle,${current.glow} 0%,transparent 70%)`,
            transform: "scale(1.4)",
          }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, y: [0, -8, 0] }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{
              scale: { duration: 0.35 },
              opacity: { duration: 0.35 },
              y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{ filter: current.filter, transition: "filter 0.5s ease" }}
            className="relative z-10"
          >
            <div
              className="rounded-2xl overflow-hidden border-2 border-slate-700/20 bg-transparent flex items-center justify-center p-2"
              style={{ width: 140, height: 165, position: "relative" }}
            >
              <img
                src={sowieImg}
                alt="SOWIE"
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-2 mb-4">
        {sowieModes.map((m) => (
          <motion.button
            key={m.id}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setMode(m.id)}
            className="px-3 py-1.5 rounded-full border flex items-center gap-1.5"
            style={{
              borderColor: mode === m.id ? m.border : "rgba(148,213,255,0.1)",
              background: mode === m.id ? m.badge : "transparent",
              color: mode === m.id ? m.color : "#475569",
              fontSize: 11,
              fontWeight: 600,
              transition: "all 0.3s ease",
              boxShadow: mode === m.id ? `0 0 12px ${m.glow}` : "none",
            }}
          >
            <span>{m.emoji}</span>
            <span className="hidden sm:inline">{m.label}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col gap-1"
        >
          <span style={{ color: current.color, fontWeight: 700, fontSize: 13 }}>
            {current.emoji} {current.label}
          </span>
          <p
            style={{
              color: theme.cardDescColor,
              fontSize: 12,
              lineHeight: 1.6,
              maxWidth: 240,
            }}
          >
            {current.desc}
          </p>
        </motion.div>
      </AnimatePresence>
      <p className="mt-3" style={{ color: theme.mutedColor, fontSize: 11 }}>
        {t("sowieClickHint")}
      </p>
    </motion.div>
  );
}

// ─── MASCOT CARD ─────────────────────────────────────────────────────────────

interface MascotCardProps {
  img: string;
  name: string;
  role: string;
  desc: string;
  delay: number;
  accentColor: string;
  glow: string;
  badge: string;
  border: string;
  floatDuration: number;
}

function MascotCard({
  img,
  name,
  role,
  desc,
  delay,
  accentColor,
  glow,
  badge,
  border,
  floatDuration,
}: MascotCardProps) {
  const { theme } = useNavTheme();
  const isPila = name.toLowerCase().includes("pila");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
      whileHover={{ y: -8 }}
      className="flex flex-col items-center text-center rounded-3xl p-8 border"
      style={{
        borderColor: border,
        background: theme.cardBg,
        backdropFilter: "blur(16px)",
      }}
    >
      <div
        className="px-4 py-1 rounded-full mb-4"
        style={{ background: badge, border: `1px solid ${border}` }}
      >
        <span
          style={{
            color: accentColor,
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: 1,
          }}
        >
          {name}
        </span>
      </div>
      <div className="relative mb-4">
        <div
          className="absolute inset-0 rounded-full blur-2xl"
          style={{
            background: `radial-gradient(circle,${glow},transparent 70%)`,
            transform: "scale(1.3)",
          }}
        />
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: floatDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative z-10 rounded-2xl overflow-hidden border-2 border-slate-700/20 bg-transparent flex items-center justify-center p-2"
          style={{ width: 140, height: 165 }}
        >
          <img
            src={img}
            alt={name}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
            }}
          />
        </motion.div>
      </div>
      <span
        style={{
          color: theme.cardDescColor,
          fontSize: 11,
          fontWeight: 500,
          marginBottom: 6,
        }}
      >
        {role}
      </span>
      <p style={{ color: theme.cardDescColor, fontSize: 13, lineHeight: 1.6 }}>
        {desc}
      </p>
    </motion.div>
  );
}

// ─── LANGUAGE SELECTOR ──────────────────────────────────────────────────────

const LANGS: { code: Lang; country: string; name: string }[] = [
  { code: "id", country: "id", name: "Indonesia" },
  { code: "en", country: "gb", name: "English" },
  { code: "ar", country: "sa", name: "العربية" },
  { code: "fr", country: "fr", name: "Français" },
  { code: "es", country: "es", name: "Español" },
  { code: "ja", country: "jp", name: "日本語" },
  { code: "zh", country: "cn", name: "中文" },
  { code: "ko", country: "kr", name: "한국어" },
  { code: "de", country: "de", name: "Deutsch" },
  { code: "pt", country: "br", name: "Português" },
  { code: "hi", country: "in", name: "हिन्दी" },
  { code: "ru", country: "ru", name: "Русский" },
  { code: "it", country: "it", name: "Italiano" },
  { code: "nl", country: "nl", name: "Nederlands" },
  { code: "tr", country: "tr", name: "Türkçe" },
  { code: "pl", country: "pl", name: "Polski" },
  { code: "vi", country: "vn", name: "Tiếng Việt" },
  { code: "th", country: "th", name: "ไทย" },
  { code: "el", country: "gr", name: "Ελληνικά" },
  { code: "sv", country: "se", name: "Svenska" },
  { code: "da", country: "dk", name: "Dansk" },
  { code: "fi", country: "fi", name: "Suomi" },
  { code: "cs", country: "cz", name: "Čeština" },
  { code: "hu", country: "hu", name: "Magyar" },
  { code: "ro", country: "ro", name: "Română" },
  { code: "bg", country: "bg", name: "Български" },
  { code: "uk", country: "ua", name: "Українська" },
  { code: "ms", country: "my", name: "Melayu" },
  { code: "tl", country: "ph", name: "Tagalog" },
  { code: "my", country: "mm", name: "မြန်မာ" },
  { code: "km", country: "kh", name: "ខ្មែរ" },
  { code: "lo", country: "la", name: "ລາວ" },
];

function FlashlightThemePicker({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { themeId, setThemeId } = useNavTheme();
  const sortedThemes = useMemo(
    () => [...NAV_THEMES].sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const idx = sortedThemes.findIndex((t) => t.id === themeId);
      if (idx !== -1) setActiveIndex(idx);
    }
  }, [isOpen, themeId, sortedThemes]);

  const currentTheme = sortedThemes[activeIndex] || sortedThemes[0];

  // Mouse position for flashlight
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  useEffect(() => {
    if (!isOpen) return;
    const move = (e: MouseEvent) => {
      setCursor({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [isOpen]);

  const handleNext = () => setActiveIndex((i) => (i + 1) % sortedThemes.length);
  const handlePrev = () =>
    setActiveIndex((i) => (i - 1 + sortedThemes.length) % sortedThemes.length);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background: currentTheme.pageBgGradient,
            transition: "background 0.5s ease",
          }}
        >
          {/* Base Overlay to make it softer and mint-tinted */}
          <div className="absolute inset-0 bg-teal-50/70 backdrop-blur-xl pointer-events-none" />

          {/* Senter Cahaya (Flashlight Spotlight) */}
          <div
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background: `radial-gradient(circle 400px at ${cursor.x}% ${cursor.y}%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 40%, transparent 80%)`,
              mixBlendMode: "screen",
            }}
          />

          <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center justify-center h-full">
            <div className="absolute top-8 w-full flex justify-between items-center px-6 sm:px-12 shrink-0">
              <motion.h2
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-teal-800 text-3xl sm:text-4xl font-black flex items-center gap-3 drop-shadow-sm"
              >
                <Icon3D
                  name="seedling"
                  className="w-10 h-10 animate-bounce-slow"
                />
                Switch Your Theme
                <Icon3D
                  name="seedling"
                  className="w-10 h-10 animate-bounce-slow"
                />
              </motion.h2>

              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-50 text-teal-800 border-2 border-teal-200 shadow-md backdrop-blur-md"
              >
                <X size={24} />
              </motion.button>
            </div>

            {/* CAROUSEL CONTAINER */}
            <div className="relative w-full h-[500px] flex items-center justify-center perspective-[1200px] mt-10">
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-10 z-50 p-4 rounded-full bg-white/70 border-2 border-teal-200 text-teal-700 shadow-lg hover:bg-white hover:scale-110 transition-all active:scale-95"
              >
                <ArrowLeft size={28} />
              </button>

              {sortedThemes.map((t, i) => {
                // Calculate shortest distance in a circular array
                const total = sortedThemes.length;
                let offset = i - activeIndex;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                // Render only if nearby
                if (Math.abs(offset) > 3) return null;

                const isActive = offset === 0;
                const x = offset * 220; // Horizontal spacing
                const z = -Math.abs(offset) * 150; // Depth
                const rotateY = -offset * 25; // Rotation
                const scale = isActive ? 1.1 : 0.8;
                const opacity =
                  Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.2;

                return (
                  <motion.div
                    key={t.id}
                    className="absolute flex"
                    animate={{
                      x,
                      z,
                      rotateY,
                      scale,
                      opacity,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 25 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <motion.div
                      onClick={() => {
                        if (isActive) {
                          setThemeId(t.id as NavThemeId);
                        } else {
                          setActiveIndex(i);
                        }
                      }}
                      whileHover={isActive ? { scale: 1.05 } : {}}
                      whileTap={{ scale: 0.95 }}
                      className={`relative w-[280px] h-[380px] flex flex-col items-center justify-center p-6 rounded-[40px] border-[3px] shadow-[0_20px_50px_rgba(20,184,166,0.3)] overflow-hidden cursor-pointer transition-all duration-300 ${isActive ? "border-teal-400 bg-white/95" : "border-teal-200 bg-white/70"}`}
                      style={{ backdropFilter: "blur(12px)" }}
                    >
                      {/* Inner gradient based on the theme */}
                      <div
                        className="absolute inset-0 opacity-20 pointer-events-none"
                        style={{ background: t.pageBgGradient }}
                      />
                      {isActive && (
                        <motion.div
                          layoutId="active-ring"
                          className="absolute inset-0 border-4 border-teal-300 rounded-[40px] pointer-events-none shadow-[inset_0_0_20px_rgba(45,212,191,0.4)]"
                        />
                      )}

                      <div className="flex-1 flex items-center justify-center -mt-4">
                        <div
                          className="flex items-center justify-center w-36 h-36 rounded-full bg-white/80 border-[6px] border-white shadow-xl text-7xl transform group-hover:scale-110 transition-transform duration-300 backdrop-blur-sm"
                          style={{
                            boxShadow: `0 10px 30px ${t.headingColor}33`,
                          }}
                        >
                          {(() => {
                            const iconProps = {
                              size: 64,
                              className: "drop-shadow-lg",
                              style: {
                                filter: `drop-shadow(0px 10px 15px ${t.headingColor}66)`,
                              },
                              strokeWidth: 1.5,
                              color: t.headingColor,
                            };
                            switch (t.id) {
                              case "default":
                                return <Moon {...iconProps} />;
                              case "app":
                                return <Leaf {...iconProps} />;
                              case "light":
                                return <Sun {...iconProps} />;
                              case "softlilac":
                                return <Sparkles {...iconProps} />;
                              case "y2k":
                                return <Star {...iconProps} />;
                              case "ecogreen":
                                return <TreePine {...iconProps} />;
                              case "cyanblue":
                                return <Cloud {...iconProps} />;
                              case "frutiger":
                                return <Globe {...iconProps} />;
                              case "cutepink":
                                return <Heart {...iconProps} />;
                              case "neocity":
                                return <Zap {...iconProps} />;
                              case "genxclub":
                                return <Radio {...iconProps} />;
                              case "oceanbreeze":
                                return <Droplets {...iconProps} />;
                              case "matchalatte":
                                return <Coffee {...iconProps} />;
                              case "sunsetblossom":
                                return <Flame {...iconProps} />;
                              case "frozenice":
                                return <Snowflake {...iconProps} />;
                              default:
                                return <Palette {...iconProps} />;
                            }
                          })()}
                        </div>
                      </div>

                      <div className="mt-auto flex flex-col items-center justify-end w-full pb-2">
                        <h3
                          className="text-2xl text-center leading-tight mb-4 tracking-wide"
                          style={
                            t.id === "neocity"
                              ? {
                                  fontFamily:
                                    "'Fredoka', 'Quicksand', 'Nunito', 'Comic Sans MS', sans-serif",
                                  fontWeight: 800,
                                  background:
                                    "linear-gradient(90deg, #ff2d78 0%, #00e5ff 100%)",
                                  WebkitBackgroundClip: "text",
                                  WebkitTextFillColor: "transparent",
                                  WebkitTextStroke: "1px rgba(0,0,0,0.1)",
                                  filter:
                                    "drop-shadow(0px 2px 2px rgba(255,255,255,0.4))",
                                }
                              : {
                                  fontFamily:
                                    "'Fredoka', 'Quicksand', 'Nunito', 'Comic Sans MS', sans-serif",
                                  fontWeight: 800,
                                  color: t.headingColor,
                                  textShadow:
                                    "0px 2px 4px rgba(255,255,255,0.8)",
                                }
                          }
                        >
                          {t.name}
                        </h3>

                        {isActive ? (
                          <button
                            className="px-6 py-3 rounded-full text-white font-bold shadow-md hover:shadow-lg transition-all w-full text-sm tracking-wide active:scale-95"
                            style={{
                              background: t.ctaGradient || t.btnBg,
                              boxShadow: t.ctaShadow,
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setThemeId(t.id as NavThemeId);
                              onClose();
                            }}
                          >
                            Apply Theme
                          </button>
                        ) : (
                          <span
                            className="px-6 py-2 rounded-full font-bold text-sm shadow-sm opacity-80"
                            style={{
                              background: "white",
                              color: t.headingColor,
                            }}
                          >
                            Select
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}

              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-10 z-50 p-4 rounded-full bg-white/70 border-2 border-teal-200 text-teal-700 shadow-lg hover:bg-white hover:scale-110 transition-all active:scale-95"
              >
                <ArrowRight size={28} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FokusMusicModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const {
    musicEnabled,
    setMusicEnabled,
    musicTrack,
    setMusicTrack,
    musicVolume,
    setMusicVolume,
  } = useStore();
  const { theme } = useNavTheme();
  const { lang } = useLang();

  const [playerType, setPlayerType] = useState<"vinyl" | "cassette">("vinyl");

  const isCustom = !MUSIC_TRACKS.some((t) => t.url === musicTrack);
  const currentTrack =
    MUSIC_TRACKS.find((t) => t.url === musicTrack) ||
    (isCustom
      ? {
          id: "custom",
          nameId: "Musik Custom (Lokal)",
          nameEn: "Custom Local Audio",
          url: musicTrack,
          emoji: "🎵",
        }
      : MUSIC_TRACKS[0]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMusicTrack(url);
      setMusicEnabled(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-[40px] p-8 shadow-[0_20px_50px_rgba(56,189,248,0.3)] relative overflow-hidden flex flex-col items-center border-[3px] border-sky-200"
            style={{
              background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
            }}
          >
            <button
              onClick={() =>
                setPlayerType((prev) =>
                  prev === "vinyl" ? "cassette" : "vinyl",
                )
              }
              className="absolute top-4 left-4 bg-blue-50/50 hover:bg-blue-100/80 p-2 rounded-full border border-sky-200 shadow-sm transition flex gap-2 items-center text-xs font-bold text-sky-800 z-50 focus:outline-[3px] focus:outline-sky-400"
            >
              <Icon3D name="settings" className="w-4 h-4" />{" "}
              {playerType === "vinyl"
                ? "Switch to Cassette"
                : "Switch to Vinyl"}
            </button>

            {playerType === "cassette" ? (
              <div className="relative w-64 h-48 mb-6 mt-10 flex items-center justify-center perspective-[1000px]">
                {/* 3D Vintage Cassette/Music Box Player */}
                {/* Ambient Floor Glow */}
                <motion.div
                  animate={{
                    scale: musicEnabled ? [1, 1.05, 1] : 1,
                    opacity: musicEnabled ? [0.6, 0.8, 0.6] : 0.4,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 rounded-full bg-emerald-300/30 blur-2xl translate-y-8"
                />
                <div className="absolute inset-0 rounded-[100%] bg-emerald-400/20 translate-y-12 blur-lg rotate-x-45 scale-y-50" />

                {/* Main Player Body (Cassette Deck / Radio) */}
                <motion.div
                  animate={
                    musicEnabled
                      ? {
                          y: [-2, 2, -2],
                          rotateX: [12, 14, 12],
                          rotateZ: [-1, 1, -1],
                        }
                      : { y: 0, rotateX: 15, rotateZ: 0 }
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-full h-full relative"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Back Shell (Depth) */}
                  <div className="absolute inset-0 rounded-2xl bg-teal-800 translate-y-[12px] shadow-[0_15px_25px_rgba(4,120,87,0.4)]" />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-teal-700 to-teal-600 translate-y-[8px]" />

                  {/* Front Shell */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#d1fae5] via-[#a7f3d0] to-[#6ee7b7] border-[3px] border-blue-200 shadow-[inset_0_4px_10px_rgba(191,219,254,0.8),inset_0_-4px_10px_rgba(4,120,87,0.2)] overflow-hidden flex flex-col pt-4 px-4">
                    {/* Top Speaker Grille Area */}
                    <div className="flex justify-between items-center mb-3">
                      <div className="w-16 h-8 bg-pink-900/5 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] flex items-center justify-evenly px-2">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div
                            key={i}
                            className="w-1 h-3 bg-pink-900/10 rounded-full"
                          />
                        ))}
                      </div>
                      {/* Power/Status Light */}
                      <div className="w-4 h-4 rounded-full bg-pink-100 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] flex items-center justify-center">
                        <motion.div
                          animate={{
                            opacity: musicEnabled ? [0.4, 1, 0.4] : 0.2,
                          }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className={`w-2 h-2 rounded-full ${musicEnabled ? "bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.8)]" : "bg-red-900"}`}
                        />
                      </div>
                    </div>

                    {/* Cassette Window (The clear plastic part) */}
                    <div className="relative w-full flex-1 mb-4 rounded-xl bg-gradient-to-b from-pink-300 to-pink-400 border-[3px] border-pink-200 shadow-[inset_0_4px_12px_rgba(0,0,0,0.1)] flex justify-center items-center overflow-hidden">
                      {/* Cassette Tape Inside */}
                      <div className="w-[85%] h-[70%] rounded-md bg-gradient-to-br from-teal-100 to-teal-200 border-2 border-teal-300 flex items-center justify-center relative shadow-[0_2px_6px_rgba(0,0,0,0.2)]">
                        {/* Center Label */}
                        <div className="absolute inset-x-2 top-2 bottom-4 bg-gradient-to-b from-orange-100 to-orange-200 rounded-sm border border-orange-300 flex justify-between px-3 items-center">
                          {/* Left Reel */}
                          <div className="relative w-12 h-12 rounded-full bg-pink-400 border-2 border-pink-500 flex items-center justify-center overflow-hidden shadow-[inset_0_2px_6px_rgba(0,0,0,0.2)]">
                            <motion.div
                              animate={{ rotate: musicEnabled ? 360 : 0 }}
                              transition={{
                                repeat: Infinity,
                                duration: 2,
                                ease: "linear",
                              }}
                              className="w-full h-full"
                            >
                              <div className="absolute inset-1 rounded-full border-[4px] border-emerald-500/80 border-dashed" />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-3 h-3 bg-blue-100 rounded-full flex gap-[1px] items-center justify-center">
                                  <div className="w-1 h-1 bg-pink-500 rounded-full" />
                                  <div className="w-1 h-1 bg-pink-500 rounded-full" />
                                </div>
                              </div>
                            </motion.div>
                          </div>

                          {/* Center Window showing tape surface */}
                          <div className="w-10 h-6 bg-pink-500 rounded-sm shadow-[inset_0_1px_3px_rgba(0,0,0,0.2)] flex flex-col justify-center gap-[2px] p-1">
                            <div className="w-full h-[1px] bg-pink-600/50" />
                            <div className="w-full h-[1px] bg-pink-600/50" />
                            <div className="w-full h-[1px] bg-pink-600/50" />
                          </div>

                          {/* Right Reel */}
                          <div className="relative w-12 h-12 rounded-full bg-pink-400 border-2 border-pink-500 flex items-center justify-center overflow-hidden shadow-[inset_0_2px_6px_rgba(0,0,0,0.2)]">
                            <motion.div
                              animate={{ rotate: musicEnabled ? 360 : 0 }}
                              transition={{
                                repeat: Infinity,
                                duration: 2,
                                ease: "linear",
                              }}
                              className="w-full h-full"
                            >
                              <div className="absolute inset-2 pos rounded-full border-[6px] border-emerald-500/40 border-dashed" />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-3 h-3 bg-blue-100 rounded-full flex gap-[1px] items-center justify-center">
                                  <div className="w-1 h-1 bg-pink-500 rounded-full" />
                                  <div className="w-1 h-1 bg-pink-500 rounded-full" />
                                </div>
                              </div>
                            </motion.div>
                          </div>
                        </div>
                      </div>

                      {/* Glass Sheen */}
                      <div className="absolute inset-0 bg-[linear-gradient(105deg,transparent_20%,rgba(191,219,254,0.5)_40%,transparent_60%)] pointer-events-none mix-blend-overlay" />
                    </div>

                    {/* Buttons Area */}
                    <div className="flex justify-center gap-2 mb-3">
                      {["rw", "play", "ff", "stop"].map((btn, i) => (
                        <div
                          key={btn}
                          className={`w-10 h-4 rounded-sm border border-pink-200 shadow-[0_2px_0_rgba(251,207,232,1)] flex items-center justify-center ${btn === "play" && musicEnabled ? "bg-emerald-300 translate-y-[2px] shadow-none" : "bg-pink-50"}`}
                        >
                          {btn === "play" && (
                            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-pink-400 border-b-[4px] border-b-transparent" />
                          )}
                          {btn === "stop" && (
                            <div className="w-2 h-2 bg-pink-400" />
                          )}
                          {btn === "rw" && (
                            <div className="flex">
                              <div className="w-0 h-0 border-t-[3px] border-t-transparent border-r-[4px] border-r-pink-400 border-b-[3px] border-b-transparent" />
                              <div className="w-0 h-0 border-t-[3px] border-t-transparent border-r-[4px] border-r-pink-400 border-b-[3px] border-b-transparent" />
                            </div>
                          )}
                          {btn === "ff" && (
                            <div className="flex">
                              <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[4px] border-l-pink-400 border-b-[3px] border-b-transparent" />
                              <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[4px] border-l-pink-400 border-b-[3px] border-b-transparent" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Shimmering sweeping highlight for player body */}
                    <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_10%,rgba(191,219,254,0.7)_25%,transparent_40%,transparent_60%,rgba(209,250,229,0.8)_75%,transparent_90%)] mix-blend-screen pointer-events-none" />
                  </div>
                </motion.div>

                {/* Floating Music Notes Animation */}
                <AnimatePresence>
                  {musicEnabled && (
                    <>
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                          x: 0,
                          scale: 0.5,
                          rotateZ: -15,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: -80,
                          x: -40,
                          scale: 1.2,
                          rotateZ: 10,
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                        className="absolute top-10 left-0 pointer-events-none drop-shadow-[0_8px_12px_rgba(249,168,212,0.8)] z-30"
                      >
                        <Icon3D
                          name="music"
                          className="w-12 h-12 drop-shadow-md pb-2"
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                          x: 0,
                          scale: 0.5,
                          rotateZ: 10,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: -90,
                          x: 50,
                          scale: 1.5,
                          rotateZ: -20,
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          delay: 0.8,
                        }}
                        className="absolute top-14 right-4 pointer-events-none drop-shadow-[0_8px_12px_rgba(191,219,254,0.8)] z-30"
                      >
                        <Icon3D
                          name="musics"
                          className="w-14 h-14 drop-shadow-md pb-2"
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                          x: 0,
                          scale: 0.5,
                          rotateZ: 0,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: -60,
                          x: -30,
                          scale: 1,
                          rotateZ: -10,
                        }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          delay: 1.5,
                        }}
                        className="absolute bottom-10 left-4 pointer-events-none drop-shadow-[0_8px_12px_rgba(249,168,212,0.8)] z-30"
                      >
                        <Icon3D
                          name="musics"
                          className="w-10 h-10 drop-shadow-md pb-2"
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 0,
                          x: 20,
                          scale: 0.5,
                          rotateZ: 45,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: -70,
                          x: 80,
                          scale: 1.1,
                          rotateZ: 15,
                        }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          delay: 1.2,
                        }}
                        className="absolute bottom-16 right-0 pointer-events-none drop-shadow-[0_8px_12px_rgba(233,213,255,0.8)] z-30"
                      >
                        <Icon3D
                          name="music"
                          className="w-12 h-12 drop-shadow-md pb-2"
                        />
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="relative w-56 h-56 mb-8 mt-10">
                {/* 3D Glassmorphic Pastel Blue, Green & Pink Vinyl Record Stage */}

                {/* Ambient Floor Glow */}
                <motion.div
                  animate={{
                    scale: musicEnabled ? [1, 1.1, 1] : 1,
                    opacity: musicEnabled ? [0.6, 0.9, 0.6] : 0.4,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 rounded-full bg-emerald-300/30 blur-2xl translate-y-4"
                />
                <div className="absolute inset-0 rounded-[100%] bg-blue-400/20 translate-y-6 blur-lg rotate-x-45 scale-y-50" />

                {/* Main Floating Container */}
                <motion.div
                  animate={
                    musicEnabled
                      ? {
                          y: [-4, 4, -4],
                          rotateX: [12, 16, 12],
                          rotateZ: [-2, 2, -2],
                        }
                      : { y: 0, rotateX: 15, rotateZ: 0 }
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-full h-full relative z-10"
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: "800px",
                  }}
                >
                  {/* The Record Platter (Bottom thickness) */}
                  <div className="absolute inset-0 rounded-full bg-emerald-300 translate-y-[6px] shadow-[0_12px_24px_rgba(4,120,87,0.3)]" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-300 via-emerald-200 to-pink-300 translate-y-[4px]" />
                  <div className="absolute inset-0 rounded-full bg-emerald-200 translate-y-[2px]" />

                  {/* The Record (Spinning Top) */}
                  <motion.div
                    animate={{ rotate: musicEnabled ? 360 : 0 }}
                    transition={{
                      repeat: Infinity,
                      duration: 4,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full flex items-center justify-center overflow-hidden"
                    style={{
                      background:
                        "conic-gradient(from 0deg, #bfdbfe, #a7f3d0, #fbcfe8, #a7f3d0, #bfdbfe)",
                      boxShadow:
                        "inset 0 4px 6px rgba(255,255,255,0.6), inset 0 -4px 6px rgba(0,0,0,0.1), 0 -2px 4px rgba(255,255,255,0.8)",
                      border: "2px solid rgba(255, 255, 255, 0.6)", // Soft white rim
                    }}
                  >
                    {/* Dynamic CD/Vinyl Grooves */}
                    <div className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle_at_center,transparent_0,transparent_3px,rgba(255,255,255,0.4)_3px,rgba(255,255,255,0.4)_4px)]" />
                    <div className="absolute inset-5 rounded-full border-[1.5px] border-white/50 drop-shadow-sm" />
                    <div className="absolute inset-10 rounded-full border border-white/80 drop-shadow-sm" />
                    <div className="absolute inset-[60px] rounded-full border-[1.5px] border-white/40" />

                    {/* 3D Cool Tone Specular Highlights (Anime glass sheen) */}
                    <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_10%,rgba(255,255,255,0.6)_25%,transparent_40%,transparent_60%,rgba(209,250,229,0.6)_75%,transparent_90%)] mix-blend-screen" />

                    {/* Shimmering sweeping highlight */}
                    {musicEnabled && (
                      <motion.div
                        className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-30deg] mix-blend-overlay"
                        animate={{ x: ["-100%", "50%"] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    )}

                    {/* Center Label (Holographic / Pink/Blue/Green tone) */}
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.8),inset_0_2px_4px_white] z-10 text-emerald-900 relative overflow-hidden ring-4 ring-emerald-200 pointer-events-none"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #eff6ff, #ecfdf5, #fdf2f8, #ecfdf5, #eff6ff)",
                      }}
                    >
                      {/* Inner label sheen */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/90 to-transparent w-[150%] h-[150%] -translate-x-1/4 -translate-y-1/4 rotate-45" />

                      {/* Spindle hole (Silver/Metal depth) */}
                      <div className="absolute w-4 h-4 bg-gradient-to-br from-slate-200 to-slate-400 rounded-full shadow-[inset_0_1px_3px_rgba(0,0,0,0.2),0_1px_1px_rgba(255,255,255,1)] z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Tonearm (Jarum jam) - Cool Metallic */}
                <motion.div
                  animate={
                    musicEnabled
                      ? { rotate: 25, z: [10, 12, 10] }
                      : { rotate: 0, z: 10 }
                  }
                  transition={
                    musicEnabled
                      ? {
                          rotate: {
                            type: "spring",
                            stiffness: 60,
                            damping: 15,
                          },
                          z: {
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                          },
                        }
                      : { type: "spring", stiffness: 100 }
                  }
                  className="absolute -top-6 -right-2 transform-gpu origin-[20px_20px] drop-shadow-2xl z-20 pointer-events-none"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Arm Body */}
                  <div
                    className="absolute top-[20px] left-[16px] w-[6px] h-28 bg-gradient-to-r from-pink-100 via-white to-blue-200 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] origin-top border border-pink-300"
                    style={{ transform: "rotate(-15deg)" }}
                  >
                    {/* Head shell */}
                    <div className="absolute -bottom-4 -left-3 w-7 h-9 bg-gradient-to-br from-pink-300 to-blue-400 rounded-[4px] border-t-2 border-pink-200 flex justify-center items-end pb-1 shadow-[0_4px_6px_rgba(236,72,153,0.2)]">
                      <div className="w-1.5 h-3 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.9)]" />{" "}
                      {/* Neon White/Green Stylus Glow */}
                    </div>
                  </div>

                  {/* Pivot Base */}
                  <div className="relative w-10 h-10 rounded-full bg-gradient-to-b from-pink-200 to-blue-300 border-[3px] border-white shadow-[0_6px_10px_rgba(236,72,153,0.2),inset_0_2px_4px_rgba(255,255,255,0.8)] flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-pink-50 to-white shadow-inner" />
                  </div>
                </motion.div>

                {/* Floating Music Notes Animation */}
                <AnimatePresence>
                  {musicEnabled && (
                    <>
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                          x: 0,
                          scale: 0.5,
                          rotateZ: -15,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: -80,
                          x: -40,
                          scale: 1.2,
                          rotateZ: 10,
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                        className="absolute top-10 left-0 pointer-events-none drop-shadow-[0_8px_12px_rgba(249,168,212,0.8)] z-30"
                      >
                        <Icon3D
                          name="music"
                          className="w-12 h-12 drop-shadow-md pb-2"
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                          x: 0,
                          scale: 0.5,
                          rotateZ: 10,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: -90,
                          x: 50,
                          scale: 1.5,
                          rotateZ: -20,
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          delay: 0.8,
                        }}
                        className="absolute top-14 right-4 pointer-events-none drop-shadow-[0_8px_12px_rgba(191,219,254,0.8)] z-30"
                      >
                        <Icon3D
                          name="musics"
                          className="w-14 h-14 drop-shadow-md pb-2"
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                          x: 0,
                          scale: 0.5,
                          rotateZ: 0,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: -60,
                          x: -30,
                          scale: 1,
                          rotateZ: -10,
                        }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          delay: 1.5,
                        }}
                        className="absolute bottom-10 left-4 pointer-events-none drop-shadow-[0_8px_12px_rgba(233,213,255,0.8)] z-30"
                      >
                        <Icon3D
                          name="musics"
                          className="w-10 h-10 drop-shadow-md pb-2"
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 0,
                          x: 20,
                          scale: 0.5,
                          rotateZ: 45,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          y: -70,
                          x: 80,
                          scale: 1.1,
                          rotateZ: 15,
                        }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          delay: 1.2,
                        }}
                        className="absolute bottom-16 right-0 pointer-events-none drop-shadow-[0_8px_12px_rgba(249,168,212,0.8)] z-30"
                      >
                        <Icon3D
                          name="music"
                          className="w-12 h-12 drop-shadow-md pb-2"
                        />
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="text-center mb-6 pointer-events-none">
              <h3
                className="text-2xl font-black mb-1 drop-shadow-sm text-emerald-900"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {lang === "en" ? currentTrack.nameEn : currentTrack.nameId}
              </h3>
              <p className="text-sm font-semibold opacity-80 flex items-center justify-center gap-2 text-emerald-700">
                {musicEnabled && (
                  <Icon3D name="music" className="w-4 h-4 animate-bounce" />
                )}
                {musicEnabled
                  ? lang === "en"
                    ? "Now Playing..."
                    : "Sedang Diputar..."
                  : lang === "en"
                    ? "Paused"
                    : "Jeda"}
              </p>
            </div>

            {/* Main Controls */}
            <div className="flex items-center gap-6 mb-8 mt-2">
              <button
                onClick={() => {
                  const idx = MUSIC_TRACKS.findIndex(
                    (t) => t.url === musicTrack,
                  );
                  const nextIdx =
                    (idx - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
                  setMusicTrack(MUSIC_TRACKS[nextIdx].url);
                  setMusicEnabled(true);
                }}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 text-emerald-700 border border-emerald-200 hover:scale-110 active:scale-95 transition-all shadow-sm"
              >
                <motion.div whileTap={{ x: -2 }}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="none"
                  >
                    <polygon points="19 20 9 12 19 4 19 20"></polygon>
                    <rect x="5" y="4" width="3" height="16" rx="1"></rect>
                  </svg>
                </motion.div>
              </button>

              <button
                onClick={() => setMusicEnabled(!musicEnabled)}
                className="w-20 h-20 rounded-[28px] flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all shadow-xl"
                style={{
                  background:
                    "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                }}
              >
                {musicEnabled ? (
                  <Pause size={32} fill="currentColor" />
                ) : (
                  <Play size={32} fill="currentColor" className="ml-2" />
                )}
              </button>

              <button
                onClick={() => {
                  const idx = MUSIC_TRACKS.findIndex(
                    (t) => t.url === musicTrack,
                  );
                  const nextIdx = (idx + 1) % MUSIC_TRACKS.length;
                  setMusicTrack(MUSIC_TRACKS[nextIdx].url);
                  setMusicEnabled(true);
                }}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 text-emerald-700 border border-emerald-200 hover:scale-110 active:scale-95 transition-all shadow-sm"
              >
                <motion.div whileTap={{ x: 2 }}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="none"
                  >
                    <polygon points="5 4 15 12 5 20 5 4"></polygon>
                    <rect x="16" y="4" width="3" height="16" rx="1"></rect>
                  </svg>
                </motion.div>
              </button>
            </div>

            <div className="w-full flex flex-col gap-3">
              <div className="w-full flex items-center gap-3 px-2 bg-white/40 p-4 rounded-2xl border border-emerald-100 shadow-sm">
                <VolumeX size={20} className="text-emerald-500" />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={musicVolume}
                  onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: "rgba(16,185,129,0.2)",
                    accentColor: "#10b981",
                  }}
                />
                <Volume2
                  size={20}
                  className="text-emerald-600"
                  style={{
                    filter: "drop-shadow(0 2px 4px rgba(16,185,129,0.3))",
                  }}
                />
              </div>

              <div className="w-full">
                <input
                  type="file"
                  accept="audio/mpeg, audio/mp3, audio/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-3 flex items-center justify-center gap-2 bg-white/60 hover:bg-white text-emerald-800 font-semibold rounded-2xl border border-emerald-200 shadow-sm transition-all active:scale-95 text-sm"
                >
                  <Music size={16} />
                  {lang === "en" ? "Upload Music (MP3)" : "Upload Musik (MP3)"}
                </button>
              </div>
            </div>
          </motion.div>

          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 border border-white/30 text-white backdrop-blur-md hover:bg-white/40 active:scale-95 transition-all shadow-lg hover:rotate-90"
          >
            <X size={24} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LanguagePicker({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { lang, setLang } = useLang();
  const { theme } = useNavTheme();
  const sortedLangs = useMemo(
    () => [...LANGS].sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const idx = sortedLangs.findIndex((l) => l.code === lang);
      if (idx !== -1) setActiveIndex(idx);
    }
  }, [isOpen, lang, sortedLangs]);

  const handleNext = () => setActiveIndex((i) => (i + 1) % sortedLangs.length);
  const handlePrev = () =>
    setActiveIndex((i) => (i - 1 + sortedLangs.length) % sortedLangs.length);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background: theme.pageBgGradient,
            transition: "background 0.5s ease",
          }}
        >
          <div className="absolute inset-0 bg-white/20 backdrop-blur-md pointer-events-none" />

          {/* Senter Cahaya (Flashlight Spotlight) minimal */}
          <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-white/30 to-transparent" />

          <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center justify-center h-full">
            <div className="text-center mb-10 w-full relative">
              <motion.h2
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-3xl sm:text-4xl font-black flex justify-center items-center gap-3 drop-shadow-sm"
                style={{ color: theme.headingColor }}
              >
                <Globe className="animate-pulse" size={28} />
                Pilih Bahasa
                <Globe className="animate-pulse" size={28} />
              </motion.h2>

              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="absolute left-0 top-0 px-4 py-2 flex items-center gap-2 rounded-full bg-white/30 text-white backdrop-blur-md shadow-lg border border-white/40 font-bold"
              >
                <ArrowLeft size={20} />
                <span className="hidden sm:inline">Kembali</span>
              </motion.button>

              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-0 top-0 p-3 rounded-full bg-white/30 text-white backdrop-blur-md shadow-lg border border-white/40"
              >
                <X size={24} />
              </motion.button>
            </div>

            <div className="relative w-full h-[460px] flex items-center justify-center perspective-[1200px]">
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-10 z-50 p-4 rounded-full bg-white/70 border-2 border-white/50 shadow-lg hover:bg-white hover:scale-110 transition-all active:scale-95"
                style={{ color: theme.headingColor }}
              >
                <ArrowLeft size={28} />
              </button>

              {sortedLangs.map((l, i) => {
                let offset = i - activeIndex;
                if (offset < -Math.floor(sortedLangs.length / 2))
                  offset += sortedLangs.length;
                if (offset > Math.floor(sortedLangs.length / 2))
                  offset -= sortedLangs.length;

                const isActive = offset === 0;
                const x = offset * 220;
                const z = -Math.abs(offset) * 150;
                const rotateY = offset * -25;
                const scale = isActive ? 1.1 : 0.85;
                const opacity =
                  Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.3;

                if (Math.abs(offset) > 3) return null;

                return (
                  <motion.div
                    key={l.code}
                    className="absolute flex"
                    animate={{
                      x,
                      z,
                      rotateY,
                      scale,
                      opacity,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 25 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <motion.div
                      onClick={() => {
                        if (isActive) {
                          setLang(l.code);
                          onClose();
                        } else {
                          setActiveIndex(i);
                        }
                      }}
                      whileHover={isActive ? { scale: 1.05 } : {}}
                      whileTap={{ scale: 0.95 }}
                      className={`relative w-[260px] h-[340px] flex flex-col items-center justify-center p-6 rounded-[40px] border-[3px] shadow-2xl overflow-hidden cursor-pointer transition-all duration-300 ${isActive ? "border-indigo-400 bg-white/95" : "border-white/50 bg-white/70"}`}
                      style={{ backdropFilter: "blur(12px)" }}
                    >
                      <motion.div
                        className="relative flex items-center justify-center w-36 h-28 rounded-2xl mb-6 shadow-[0_10px_20px_-5px_rgba(0,0,0,0.3),0_4px_6px_-2px_rgba(0,0,0,0.2),0_0_0_4px_white]"
                        animate={
                          isActive
                            ? { y: [-4, 4, -4], rotateZ: [-2, 2, -2] }
                            : {}
                        }
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <motion.div
                          className="w-full h-full relative rounded-2xl overflow-hidden"
                          animate={
                            isActive
                              ? {
                                  rotateY: [-15, 15, -15],
                                  rotateX: [-5, 5, -5],
                                }
                              : {}
                          }
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          style={{
                            transformStyle: "preserve-3d",
                            perspective: "400px",
                          }}
                        >
                          <img
                            src={`https://flagcdn.com/w160/${l.country}.png`}
                            alt={l.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(0,0,0,0.3)_0%,transparent_30%,rgba(255,255,255,0.5)_50%,transparent_70%,rgba(0,0,0,0.2)_100%)] mix-blend-overlay pointer-events-none" />
                          {isActive && (
                            <motion.div
                              className="absolute inset-0 w-[150%] bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg] mix-blend-overlay"
                              animate={{ x: ["-100%", "100%"] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                repeatType: "loop",
                              }}
                            />
                          )}
                          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-white/40 via-white/90 to-white/40 mix-blend-overlay" />
                        </motion.div>
                      </motion.div>

                      <h3 className="font-extrabold text-2xl text-center text-slate-800 leading-tight drop-shadow-sm mb-2 font-quicksand">
                        {l.name}
                      </h3>

                      <div className="flex-1" />

                      {isActive ? (
                        <button
                          className="px-6 py-3 rounded-full text-white font-bold shadow-md hover:shadow-lg transition-all w-full text-sm tracking-wide active:scale-95"
                          style={{
                            background: theme.ctaGradient || theme.btnBg,
                            boxShadow: theme.ctaShadow,
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setLang(l.code);
                            onClose();
                          }}
                        >
                          Pilih Bahasa
                        </button>
                      ) : (
                        <span className="px-6 py-2 rounded-full font-bold text-sm shadow-sm opacity-80 bg-slate-100 text-slate-600">
                          Pilih
                        </span>
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}

              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-10 z-50 p-4 rounded-full bg-white/70 border-2 border-white/50 shadow-lg hover:bg-white hover:scale-110 transition-all active:scale-95"
                style={{ color: theme.headingColor }}
              >
                <ArrowRight size={28} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function WebswapMenu({
  onShowLampiran,
  onShowAbout,
  onShowPanduan,
  onShowGlosarium,
  onShowModulAjar,
  onShowDokumentasi,
  t,
}: {
  onShowLampiran: () => void;
  onShowAbout: () => void;
  onShowPanduan: () => void;
  onShowGlosarium: () => void;
  onShowModulAjar: () => void;
  onShowDokumentasi: () => void;
  t: any;
}) {
  const { lang, setLang } = useLang();
  const { theme, themeId, setThemeId } = useNavTheme();
  const {
    petEnabled,
    setPetEnabled,
    musicWidgetVisible,
    setMusicWidgetVisible,
  } = useStore();
  const [open, setOpen] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [showMusic, setShowMusic] = useState(false);
  const [showLangPicker, setShowLangPicker] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <motion.button
        whileHover={{ scale: 1.05, translateY: -1 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-center p-2 rounded-full border shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-all bg-opacity-80 backdrop-blur-md"
        style={{
          borderColor: theme.btnBorder,
          background: theme.btnBg,
          color: theme.btnColor,
        }}
        title="Menu Utama"
      >
        <div
          className="relative w-9 h-9 flex items-center justify-center rounded-xl shadow-[inset_0_1px_4px_rgba(255,255,255,0.4),0_4px_10px_rgba(0,0,0,0.25)] border border-white/20"
          style={{
            background: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)",
          }}
        >
          <motion.div
            animate={{ rotate: open ? 90 : 0 }}
            whileHover={{ rotate: 180 }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Menu
              size={18}
              strokeWidth={2.5}
              className="text-white drop-shadow-md"
            />
          </motion.div>
        </div>
      </motion.button>

      <FlashlightThemePicker
        isOpen={showThemePicker}
        onClose={() => {
          setShowThemePicker(false);
          setOpen(true);
        }}
      />
      <LanguagePicker
        isOpen={showLangPicker}
        onClose={() => {
          setShowLangPicker(false);
          setOpen(true);
        }}
      />
      <FokusMusicModal
        isOpen={showMusic}
        onClose={() => {
          setShowMusic(false);
          setOpen(true);
        }}
      />
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "calc(100% + 10px)",
              right: 0,
              background: theme.dropdownBg,
              border: "1px solid " + theme.dropdownBorder,
              borderRadius: 22,
              backdropFilter: "blur(24px)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.45)",
              width: 290,
              zIndex: 200,
              padding: 14,
            }}
          >
            {/* SECTION NAVIGASI UTAMA */}
            <div className="mb-2 flex flex-col gap-1.5">
              <button
                onClick={() => {
                  setOpen(false);
                  setShowMusic(true);
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #10b981 0%, #34d399 100%)",
                    color: "white",
                  }}
                >
                  <Music size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>Musik</div>
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  setShowThemePicker(true);
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                    color: "white",
                  }}
                >
                  <Palette size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>{t("themeTab")}</div>
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  setShowLangPicker(true);
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #ec4899 0%, #be185d 100%)",
                    color: "white",
                  }}
                >
                  <Globe size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>{t("languageTab")}</div>
              </button>

              <div
                className="h-px w-full my-2 opacity-20"
                style={{ backgroundColor: theme.btnBorder }}
              ></div>

              {/* SOWIE & MUSIC WIDGET CONTROLS */}
              <button
                onClick={() => {
                  setPetEnabled(!petEnabled);
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background: petEnabled
                      ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                      : "rgba(255,255,255,0.1)",
                    color: "white",
                  }}
                >
                  <MessageCircle size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {lang === "en" ? "Sowie Avatar" : "Avatar Sowie"}
                </div>
                <div className="text-xs opacity-90 font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {petEnabled
                    ? lang === "en"
                      ? "Active"
                      : "Aktif"
                    : lang === "en"
                      ? "Off"
                      : "Mati"}
                </div>
              </button>

              <button
                onClick={() => {
                  setMusicWidgetVisible(!musicWidgetVisible);
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background: musicWidgetVisible
                      ? "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
                      : "rgba(255,255,255,0.1)",
                    color: "white",
                  }}
                >
                  <Disc3 size={15} />
                </div>
                <div
                  className="flex-1 truncate font-bold"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {lang === "en" ? "3D Music Widget" : "Widget Musik 3D"}
                </div>
                <div className="text-xs opacity-90 font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {musicWidgetVisible
                    ? lang === "en"
                      ? "Active"
                      : "Aktif"
                    : lang === "en"
                      ? "Off"
                      : "Mati"}
                </div>
              </button>

              <div
                className="h-px w-full my-2 opacity-20"
                style={{ backgroundColor: theme.btnBorder }}
              ></div>

              <button
                onClick={() => {
                  setOpen(false);
                  onShowLampiran();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    color: "white",
                  }}
                >
                  <FileText size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>{t("lampiran")}</div>
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onShowPanduan();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
                    color: "white",
                  }}
                >
                  <BookOpen size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {lang === "en" ? "Webswap Guide" : "Panduan"}
                </div>
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onShowModulAjar();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
                    color: "white",
                  }}
                >
                  <BookOpen size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {lang === "en" ? "Teaching Module" : "Modul Ajar"}
                </div>
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onShowDokumentasi();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                    color: "white",
                  }}
                >
                  <Camera size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {lang === "en" ? "Documentation" : "Dokumentasi"}
                </div>
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onShowGlosarium();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)",
                    color: "white",
                  }}
                >
                  <ClipboardList size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {lang === "en" ? "Glossary" : "Glosarium"}
                </div>
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onShowAbout();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: "transparent",
                  color: theme.dropdownItemColor,
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div
                  className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                    color: "white",
                  }}
                >
                  <Info size={15} />
                </div>
                <div className="flex-1 truncate font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>{t("tentang")}</div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const GlassBackgroundElements = () => {
  const { themeId } = useNavTheme();
  const isCutePink = themeId === "cutepink";
  const isY2K = themeId === "y2k";
  const isAutumn = themeId === "sunsetblossom";
  const isSoftLilac = themeId === "softlilac";
  const isFrozenIce = themeId === "frozenice";

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {(themeId === "y2k" || themeId === "cutepink") && (
        <motion.div
          className="absolute bottom-[10%] left-[-20%] w-[140vw] h-[140vw] pointer-events-none"
          style={{
            borderRadius: "50%",
            background:
              "radial-gradient(circle at center, transparent 45%, rgba(255,99,71,0.5) 48%, rgba(255,215,0,0.5) 51%, rgba(144,238,144,0.5) 54%, rgba(135,206,250,0.5) 57%, rgba(221,160,221,0.5) 60%, transparent 62%)",
            filter: "blur(50px)",
            zIndex: -1,
          }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0.9, 1.1, 0.9],
            rotate: [-5, 10, -5],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {/* Tree 1 (Left) */}
      <motion.div
        className="absolute bottom-[2%] -left-[2%] opacity-90"
        animate={{ y: [0, -15, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[300px] h-[400px] flex flex-col items-center">
          {/* Tree top/leaves (Solid 3D) */}
          <div
            className={`w-full h-[300px] rounded-[100px_100px_40px_40px] border-[2px] flex justify-center items-center relative overflow-hidden ${isFrozenIce ? "bg-gradient-to-br from-[#ffffff] to-[#bae6fd] border-[#ffffff] shadow-[inset_0_15px_40px_rgba(255,255,255,0.9),inset_0_-15px_30px_rgba(186,230,253,0.4),0_15px_30px_rgba(186,230,253,0.4)]" : isSoftLilac ? "bg-gradient-to-br from-[#e9d5ff] to-[#a855f7] border-[#faf5ff] shadow-[inset_0_15px_30px_rgba(255,255,255,0.6),inset_0_-15px_30px_rgba(126,34,206,0.3),0_15px_30px_rgba(126,34,206,0.3)]" : isCutePink ? "bg-gradient-to-br from-[#fbcfe8] to-[#f472b6] border-[#fdf2f8] shadow-[inset_0_15px_30px_rgba(255,255,255,0.6),inset_0_-15px_30px_rgba(190,24,93,0.3),0_15px_30px_rgba(190,24,93,0.2)]" : isY2K ? "border-[#ff00cc] shadow-[inset_0_15px_30px_rgba(255,255,255,0.4),inset_0_-15px_30px_rgba(255,0,204,0.3),0_15px_30px_rgba(255,0,204,0.3)]" : isAutumn ? "bg-gradient-to-br from-[#fdba74] to-[#ea580c] border-[#ffedd5] shadow-[inset_0_15px_30px_rgba(255,255,255,0.4),inset_0_-15px_30px_rgba(194,65,12,0.3),0_15px_30px_rgba(194,65,12,0.3)]" : "bg-gradient-to-br from-[#86efac] to-[#059669] border-[#d1fae5] shadow-[inset_0_15px_30px_rgba(255,255,255,0.4),inset_0_-15px_30px_rgba(4,120,87,0.3),0_15px_30px_rgba(4,120,87,0.3)]"}`}
            style={{
              borderRadius: "50% 50% 40% 40%",
              background: isY2K
                ? "linear-gradient(135deg, #ff00cc 0%, #00ffff 50%, #ffea00 100%)"
                : "",
            }}
          >
            <div className="w-24 h-24 bg-white/40 rounded-full blur-2xl absolute top-6 left-6" />
            {isFrozenIce ? (
              <Snowflake size={48} className="text-sky-800/20" />
            ) : isY2K ? (
              <Sparkles size={48} className="text-white/40" />
            ) : (
              <Heart
                size={48}
                className={
                  isSoftLilac
                    ? "text-purple-900/40"
                    : isCutePink
                      ? "text-pink-900/40"
                      : isAutumn
                        ? "text-orange-900/40"
                        : "text-emerald-800/40"
                }
              />
            )}
          </div>
          {/* Trunk */}
          <div
            className={`w-16 h-[100px] shadow-[inset_0_5px_15px_rgba(0,0,0,0.3)] border -mt-8 rounded-b-2xl relative z-[-1] ${isFrozenIce ? "bg-gradient-to-r from-[#e0f2fe] to-[#bae6fd] border-sky-300/30" : isSoftLilac ? "bg-gradient-to-r from-purple-300 to-purple-500 border-purple-600/30" : isCutePink ? "bg-gradient-to-r from-pink-300 to-pink-500 border-pink-600/30" : isY2K ? "border-[#ff00cc]/30" : "bg-gradient-to-r from-amber-600 to-amber-800 border-amber-900/30"}`}
            style={{
              background: isY2K
                ? "linear-gradient(90deg, #ff00cc 0%, #b300ff 100%)"
                : "",
            }}
          />
        </div>
      </motion.div>

      {/* Tree 2 (Right) */}
      <motion.div
        className="absolute top-[10%] -right-[2%] opacity-90"
        animate={{ y: [0, 20, 0], rotate: [2, -2, 2] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <div className="w-[200px] h-[300px] flex flex-col items-center">
          {/* Tree top/leaves (Solid 3D) */}
          <div
            className={`w-full h-[220px] border-[2px] flex justify-center items-center relative overflow-hidden ${isFrozenIce ? "bg-gradient-to-br from-[#ffffff] to-[#7dd3fc] border-[#ffffff] shadow-[inset_0_10px_30px_rgba(255,255,255,0.9),inset_0_-10px_25px_rgba(186,230,253,0.4),0_15px_25px_rgba(186,230,253,0.3)]" : isSoftLilac ? "bg-gradient-to-br from-[#e9d5ff] to-[#c084fc] border-[#faf5ff] shadow-[inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_25px_rgba(126,34,206,0.3),0_15px_25px_rgba(126,34,206,0.2)]" : isCutePink ? "bg-gradient-to-br from-[#f9a8d4] to-[#f472b6] border-[#fce7f3] shadow-[inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_25px_rgba(157,23,77,0.3),0_15px_25px_rgba(157,23,77,0.2)]" : isY2K ? "border-[#00ffff] shadow-[inset_0_10px_20px_rgba(255,255,255,0.4),inset_0_-10px_25px_rgba(0,255,255,0.3),0_15px_25px_rgba(0,255,255,0.3)]" : isAutumn ? "bg-gradient-to-br from-[#fdba74] to-[#c2410c] border-[#ffedd5] shadow-[inset_0_10px_20px_rgba(255,255,255,0.4),inset_0_-10px_25px_rgba(154,52,18,0.3),0_15px_25px_rgba(154,52,18,0.3)]" : "bg-gradient-to-br from-[#5eead4] to-[#0f766e] border-[#ccfbf1] shadow-[inset_0_10px_20px_rgba(255,255,255,0.4),inset_0_-10px_25px_rgba(13,116,104,0.3),0_15px_25px_rgba(13,116,104,0.3)]"}`}
            style={{
              borderRadius: "50% 40% 50% 30% / 60% 40% 60% 40%",
              background: isY2K
                ? "linear-gradient(135deg, #00ffff 0%, #ffea00 50%, #ff00cc 100%)"
                : "",
            }}
          >
            <div className="w-20 h-20 bg-white/40 rounded-full blur-xl absolute top-4 left-4" />
            {isFrozenIce ? (
              <Snowflake size={36} className="text-sky-800/15" />
            ) : isY2K ? (
              <Sparkles size={36} className="text-white/40" />
            ) : (
              <Leaf
                size={36}
                className={
                  isSoftLilac
                    ? "text-purple-900/30"
                    : isCutePink
                      ? "text-pink-900/30"
                      : isAutumn
                        ? "text-orange-900/30"
                        : "text-teal-900/30"
                }
              />
            )}
          </div>
          {/* Trunk */}
          <div
            className={`w-12 h-[80px] shadow-[inset_0_4px_12px_rgba(0,0,0,0.3)] border -mt-6 rounded-b-xl relative z-[-1] ${isSoftLilac ? "bg-gradient-to-r from-purple-300 to-purple-500 border-purple-600/30" : isCutePink ? "bg-gradient-to-r from-pink-300 to-pink-500 border-pink-600/30" : isY2K ? "border-[#00ffff]/30" : "bg-gradient-to-r from-amber-600 to-amber-800 border-amber-900/30"}`}
            style={{
              background: isY2K
                ? "linear-gradient(90deg, #00ffff 0%, #0088ff 100%)"
                : "",
            }}
          />
        </div>
      </motion.div>

      {/* Floating Leaves & Hearts */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute ${isFrozenIce ? (i % 2 === 0 ? "text-sky-300" : "text-blue-300") : isSoftLilac ? (i % 2 === 0 ? "text-purple-400" : "text-fuchsia-400") : isCutePink ? (i % 2 === 0 ? "text-pink-400" : "text-rose-400") : isAutumn ? (i % 2 === 0 ? "text-orange-500" : "text-amber-500") : i % 2 === 0 ? "text-emerald-500" : "text-teal-500"}`}
          style={{
            left: `${10 + i * 12}%`,
            top: `${15 + (i % 4) * 20}%`,
            filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.15))",
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-15, 15, -15],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15 + i * 2,
            repeat: Infinity,
            ease: "linear",
            delay: i * 1.5,
          }}
        >
          {i % 3 === 0 ? (
            <div
              className={`bg-gradient-to-br ${isFrozenIce ? "from-white to-sky-50 border-sky-100 p-4 rounded-full" : isSoftLilac ? "from-white to-purple-100 border-purple-100 p-4 rounded-full" : isCutePink ? "from-white to-pink-100 border-pink-100 p-4 rounded-full" : isAutumn ? "from-white to-orange-100 border-orange-100 p-4 rounded-full" : "from-white to-sky-100 border-sky-100 p-4 rounded-full"} border shadow-[inset_0_4px_10px_white,0_8px_16px_rgba(0,0,0,0.08)]`}
            >
              {isFrozenIce ? (
                <svg
                  width={20 + i * 4}
                  height={20 + i * 4}
                  viewBox="0 0 100 100"
                  fill="none"
                  className="drop-shadow-sm"
                >
                  <defs>
                    <radialGradient
                      id={`snow-sm-${i}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="60%" stopColor="#e0f2fe" />
                      <stop offset="100%" stopColor="#bae6fd" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M50 10 L55 35 L80 40 L55 45 L50 70 L45 45 L20 40 L45 35 Z"
                    fill={`url(#snow-sm-${i})`}
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M30 20 L45 40 L65 25 L55 45 L75 65 L55 55 L35 75 L45 55 Z"
                    fill="#ffffff"
                    stroke="#7dd3fc"
                    strokeWidth="1"
                    strokeLinejoin="round"
                    opacity="0.8"
                  />
                </svg>
              ) : isCutePink ? (
                <svg
                  width={20 + i * 4}
                  height={20 + i * 4}
                  viewBox="0 0 100 100"
                  fill="none"
                  className="drop-shadow-sm"
                >
                  <defs>
                    <radialGradient
                      id={`sakura-grad-bgmain-${i}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="70%" stopColor="#ffb6c1" />
                      <stop offset="100%" stopColor="#ff69b4" />
                    </radialGradient>
                    <radialGradient
                      id={`sakura-grad-bgcenter-${i}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="#ff1493" />
                      <stop offset="100%" stopColor="#ff69b4" />
                    </radialGradient>
                    <filter
                      id={`sakura-bgshadow-${i}`}
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feDropShadow
                        dx="2"
                        dy="4"
                        stdDeviation="3"
                        floodColor="#ff69b4"
                        floodOpacity="0.4"
                      />
                    </filter>
                  </defs>
                  <g filter={`url(#sakura-bgshadow-${i})`}>
                    <path
                      d="M50 20 C60 0, 80 15, 65 40 C75 30, 100 40, 85 55 C90 70, 70 85, 55 70 C55 90, 30 90, 40 70 C20 80, 0 65, 20 50 C5 35, 25 15, 40 30 C35 10, 50 20, 50 20 Z"
                      fill={`url(#sakura-grad-bgmain-${i})`}
                      stroke="#ffb6c1"
                      strokeWidth="1"
                    />
                    <circle
                      cx="50"
                      cy="48"
                      r="8"
                      fill={`url(#sakura-grad-bgcenter-${i})`}
                    />
                    <circle
                      cx="50"
                      cy="48"
                      r="4"
                      fill="#ffffff"
                      opacity="0.8"
                    />
                    <path
                      d="M50 40 L50 30 M45 43 L35 35 M55 43 L65 35 M42 53 L32 60 M58 53 L68 60"
                      stroke="#ff1493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      opacity="0.6"
                    />
                  </g>
                </svg>
              ) : (
                <Heart
                  size={20 + i * 4}
                  className={`drop-shadow-sm ${isFrozenIce ? "text-sky-300" : isSoftLilac ? "text-purple-400" : isAutumn ? "text-orange-400" : "text-sky-400"}`}
                />
              )}
            </div>
          ) : (
            <div
              className={`bg-gradient-to-br ${isFrozenIce ? "from-white to-blue-50 border-blue-100 p-3 rounded-full" : isSoftLilac ? "from-white to-fuchsia-100 border-fuchsia-100 p-3 rounded-full" : isCutePink ? "from-white to-rose-100 border-rose-100 p-3 rounded-full" : isAutumn ? "from-white to-amber-100 border-amber-100 p-3 rounded-[50%_0_50%_50%] border-t border-l" : "from-white to-emerald-100 border-emerald-100 p-3 rounded-[50%_0_50%_50%] border-t border-l"} border shadow-[inset_2px_4px_10px_white,0_6px_12px_rgba(0,0,0,0.08)]`}
            >
              {isFrozenIce ? (
                <svg
                  width={20 + i * 4}
                  height={20 + i * 4}
                  viewBox="0 0 100 100"
                  fill="none"
                  className="drop-shadow-sm"
                >
                  <defs>
                    <radialGradient
                      id={`snow-sm-${i}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="60%" stopColor="#e0f2fe" />
                      <stop offset="100%" stopColor="#bae6fd" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M50 10 L55 35 L80 40 L55 45 L50 70 L45 45 L20 40 L45 35 Z"
                    fill={`url(#snow-sm-${i})`}
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M30 20 L45 40 L65 25 L55 45 L75 65 L55 55 L35 75 L45 55 Z"
                    fill="#ffffff"
                    stroke="#7dd3fc"
                    strokeWidth="1"
                    strokeLinejoin="round"
                    opacity="0.8"
                  />
                </svg>
              ) : isSoftLilac ? (
                <Sparkles
                  size={20 + i * 4}
                  className="text-purple-400 drop-shadow-sm"
                />
              ) : isCutePink ? (
                <svg
                  width={20 + i * 4}
                  height={20 + i * 4}
                  viewBox="0 0 100 100"
                  fill="none"
                  className="drop-shadow-sm"
                >
                  <defs>
                    <radialGradient
                      id={`sakura-grad-bgmain-${i}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="70%" stopColor="#ffb6c1" />
                      <stop offset="100%" stopColor="#ff69b4" />
                    </radialGradient>
                    <radialGradient
                      id={`sakura-grad-bgcenter-${i}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="#ff1493" />
                      <stop offset="100%" stopColor="#ff69b4" />
                    </radialGradient>
                    <filter
                      id={`sakura-bgshadow-${i}`}
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feDropShadow
                        dx="2"
                        dy="4"
                        stdDeviation="3"
                        floodColor="#ff69b4"
                        floodOpacity="0.4"
                      />
                    </filter>
                  </defs>
                  <g filter={`url(#sakura-bgshadow-${i})`}>
                    <path
                      d="M50 20 C60 0, 80 15, 65 40 C75 30, 100 40, 85 55 C90 70, 70 85, 55 70 C55 90, 30 90, 40 70 C20 80, 0 65, 20 50 C5 35, 25 15, 40 30 C35 10, 50 20, 50 20 Z"
                      fill={`url(#sakura-grad-bgmain-${i})`}
                      stroke="#ffb6c1"
                      strokeWidth="1"
                    />
                    <circle
                      cx="50"
                      cy="48"
                      r="8"
                      fill={`url(#sakura-grad-bgcenter-${i})`}
                    />
                    <circle
                      cx="50"
                      cy="48"
                      r="4"
                      fill="#ffffff"
                      opacity="0.8"
                    />
                    <path
                      d="M50 40 L50 30 M45 43 L35 35 M55 43 L65 35 M42 53 L32 60 M58 53 L68 60"
                      stroke="#ff1493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      opacity="0.6"
                    />
                  </g>
                </svg>
              ) : isAutumn ? (
                <Leaf
                  size={20 + i * 4}
                  className="text-orange-500 drop-shadow-sm"
                />
              ) : (
                <Leaf
                  size={20 + i * 4}
                  className="text-emerald-500 drop-shadow-sm"
                />
              )}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};

const TypewriterText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    setDisplayedText("");
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [text]);

  // Adding a blinking cursor or just return text
  return <>{displayedText}</>;
};

// ─── MAIN LANDING PAGE ──────────────────────────────────────────────────────

interface LandingPageProps {
  onEnter: (tab?: string) => void;
}

export function LandingPage({ onEnter }: LandingPageProps) {
  const { t, lang } = useLang();
  const { theme, themeId } = useNavTheme();
  const isFrozenIce = themeId === "frozenice";
  const [scrolled, setScrolled] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [authConfig, setAuthConfig] = useState<{
    mode: "role" | "select";
    role: "student" | null;
  }>({ mode: "role", role: null });
  const [showAbout, setShowAbout] = useState(false);
  const [showLampiran, setShowLampiran] = useState(false);
  const [showPanduan, setShowPanduan] = useState(false);
  const [showGlosarium, setShowGlosarium] = useState(false);
  const [showModulAjar, setShowModulAjar] = useState(false);
  const [showDokumentasi, setShowDokumentasi] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showTransition, setShowTransition] = useState(false);

  const [smileIdx, setSmileIdx] = useState(0);
  const [flyingLeaves, setFlyingLeaves] = useState<
    { id: string; x: number; y: number; rotation: number }[]
  >([]);
  const [flyingElements, setFlyingElements] = useState<
    {
      id: string;
      x: number;
      y: number;
      type: "leaf" | "heart" | "sparkle";
      rotation: number;
      scale: number;
    }[]
  >([]);

  useEffect(() => {
    // Preload all mascot images to avoid flicker/delay
    const urls = [
      mascotSmile1,
      mascotSmile2,
      mascotSmile3,
      sowieImg,
      pilaImg,
      pikoImg,
    ];
    urls.forEach((src) => {
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });

    if (localStorage.getItem("SHOW_AUTH_MODAL")) {
      setShowForm(true);
      setAuthConfig({ mode: "select", role: "student" });
      localStorage.removeItem("SHOW_AUTH_MODAL");
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSmileIdx((prev) => (prev + 1) % 3);
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  // States for interactive 3D Nintendo Skyland environment
  const [isSkylandNight, setIsSkylandNight] = useState(false);
  const [turbineSpeed, setTurbineSpeed] = useState(10); // animation duration in seconds
  const [treeClicks, setTreeClicks] = useState(0);
  const [flowerClicks, setFlowerClicks] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [bubbleText, setBubbleText] = useState(
    "Halo! Selamat datang di dunia 3D WEBSWAP!",
  );

  const handleMouseMoveSkyland = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 15, y: -y * 15 });
  };

  const handleMouseLeaveSkyland = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleTurbineClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTurbineSpeed(0.5);
    setBubbleText(
      "Wuuuzzz! Kincir angin berputar memproduksi listrik ramah lingkungan!",
    );
    setTimeout(() => {
      setTurbineSpeed(10);
    }, 2500);
  };

  const dayBubbles = [
    "Rawat pohon dan tumbuh-tumbuhan hijau kita agar dunia menjadi sejuk!",
    "Ayo jaga bumi kita agar senantiasa berkilau dan lestari!",
    "Belajar memilah sampah organik, anorganik, dan B3 dengan benar!",
    "Tekan kincir angin ramah lingkungan untuk melihat energinya mengalir!",
    "Temukan Pila, Sowie, dan Piko bersenang-senang di website ini!",
  ];

  const nightBubbles = [
    "Sshh... Malam hari adalah waktu bagi tumbuh-tumbuhan untuk melepaskan oksigen segar.",
    "Sowie si burung pemantau memastikan seluruh sampah B3 aman di lab.",
    "Bintang kelap-kelip pertanda lingkungan kita bersih dari kabut polusi!",
    "Matikan lampu yang tidak terpakai agar kita hemat energi bersama-sama!",
    "Yuk rapikan buku pelajaran sekolahmu sebelum tidur nyenyak!",
  ];

  const handleSkylandClick = () => {
    const list = isSkylandNight ? nightBubbles : dayBubbles;
    const rand = list[Math.floor(Math.random() * list.length)];
    setBubbleText(rand);
  };

  const features = [
    {
      icon: BookOpen,
      title: t("feat1Title"),
      desc: t("feat1Desc"),
      border: "border-cyan-400/20",
      iconColor: "text-cyan-300",
      iconBg: "rgba(34,211,238,0.08)",
      tab: "pojok",
    },
    {
      icon: Gamepad2,
      title: t("feat2Title"),
      desc: t("feat2Desc"),
      border: "border-indigo-400/20",
      iconColor: "text-indigo-300",
      iconBg: "rgba(99,102,241,0.08)",
      tab: "zona",
    },
    {
      icon: Star,
      title: t("feat3Title"),
      desc: t("feat3Desc"),
      border: "border-violet-400/20",
      iconColor: "text-violet-300",
      iconBg: "rgba(139,92,246,0.08)",
      tab: "kuis",
    },
    {
      icon: Trophy,
      title: t("feat4Title"),
      desc: t("feat4Desc"),
      border: "border-sky-400/20",
      iconColor: "text-sky-300",
      iconBg: "rgba(56,189,248,0.08)",
      tab: "skor",
    },
  ];
  const wind = useWind();
  const existingStudent = getStoredStudent();

  const handleCTA = () => {
    playSFX("click");
    if (existingStudent) {
      setShowTransition(true);
    } else {
      setShowForm(true);
    }
  };

  const handleTransitionComplete = () => {
    setShowTransition(false);
    onEnter();
  };

  const onEnterPressed = (tab?: string) => {
    playSFX("sparkle");
    onEnter(tab);
  };

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden"
      style={{ fontFamily: "system-ui, sans-serif", background: theme.pageBg }}
    >
      {/* ── LAYER 0: semua elemen dekorasi background dalam satu fixed wrapper ── */}
      {/* key={themeId} → React unmount+remount seluruh layer saat tema ganti,
     memastikan warna baru langsung teraplikasi tanpa cache Motion */}
      <div
        key={themeId}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: theme.pageBgGradient,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: theme.pageTopGlow,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: theme.pageBottomGlow,
          }}
        />
        {floatingOrbs.map((orb, i) => (
          /* Wrapper plain div memegang background (React-managed, update instan).
       Inner motion.div hanya menangani animasi scale/opacity. */
          <div
            key={i}
            style={{
              position: "absolute",
              left: orb.x,
              top: orb.y,
              width: orb.size,
              height: orb.size,
              borderRadius: "50%",
              background: theme.orbColors[i],
              filter: "blur(64px)",
            }}
          >
            <motion.div
              style={{ width: "100%", height: "100%", borderRadius: "50%" }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
              transition={{
                duration: 6 + i,
                repeat: Infinity,
                delay: orb.delay,
                ease: "easeInOut",
              }}
            />
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.025,
            backgroundImage: `linear-gradient(${theme.gridLineColor} 1px,transparent 1px),linear-gradient(90deg,${theme.gridLineColor} 1px,transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <GlassBackgroundElements />
      </div>

      {/* ── LAYER 1: konten halaman — selalu di atas background layer ── */}
      {/* position: relative + zIndex: 1 membuat stacking context baru di root,
     dijamin selalu di atas background layer zIndex: 0 di semua browser */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Global cursor glow + ripple — always on top */}
        <CursorGlow />
        <CursorRipple />

        {/* Modals */}
        <AnimatePresence>
          {showForm && (
            <UserSetupModal
              wind={wind}
              onComplete={() => onEnterPressed()}
              onBack={() => setShowForm(false)}
              initialMode={authConfig.mode}
              initialRole={authConfig.role}
            />
          )}
        </AnimatePresence>

        <WelcomeTransition
          show={showTransition}
          name={
            existingStudent
              ? (existingStudent.nickname || existingStudent.fullName).replace(
                  /^\w/,
                  (c: string) => c.toUpperCase(),
                )
              : ""
          }
          onComplete={handleTransitionComplete}
        />
        <AnimatePresence>
          {showSettings && (
            <SettingsModal onClose={() => setShowSettings(false)} />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showLampiran && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ background: theme.pageBgGradient || theme.pageBg }}
              className="fixed inset-0 z-[9995] overflow-y-auto"
            >
              <div
                className="sticky top-0 z-10 px-5 sm:px-8 py-4 flex items-center justify-between"
                style={{
                  background: theme.cardBg + "f2",
                  backdropFilter: "blur(16px)",
                  borderBottom: `1px solid ${theme.cardBorder}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-2xl grid place-items-center"
                    style={{
                      background: theme.accentColor,
                    }}
                  >
                    <FileText size={16} className="text-white" />
                  </div>
                  <div>
                    <span
                      style={{
                        fontWeight: 800,
                        fontSize: 16,
                        display: "inline-flex",
                        color: theme.headingColor,
                      }}
                    >
                      Lampiran
                    </span>
                    <span
                      style={{
                        color: theme.accentColor,
                        fontWeight: 700,
                        fontSize: 16,
                      }}
                    >
                      {" "}
                      · Analisis & Validasi
                    </span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => setShowLampiran(false)}
                  transition={{ duration: 0.2 }}
                  className="w-9 h-9 rounded-xl grid place-items-center"
                  style={{
                    background: "#ffffff",
                    border: "1.5px solid #d1fae5",
                    color: "#64748b",
                  }}
                >
                  <X size={16} />
                </motion.button>
              </div>
              <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
                <LampiranSwot />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navbar */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="sticky top-0 z-50 transition-all duration-300"
          style={
            scrolled
              ? {
                  background: theme.scrolledBg,
                  borderBottom: `1px solid ${theme.scrolledBorder}`,
                  backdropFilter: "blur(20px)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
                }
              : { background: "transparent" }
          }
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
                }}
              >
                <img
                  src={daunWebswapImg}
                  alt="WEBSWAP Logo"
                  className="w-14 h-14 object-contain"
                />
              </div>
              <span
                style={{
                  fontWeight: 800,
                  fontSize: 26,
                  letterSpacing: 1,
                  transition: "color 0.3s",
                  display: "inline-flex",
                }}
              >
                <span style={{ color: theme.headingColor }}>WEB</span>
                <span
                  style={{
                    background: theme.accentGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  SWAP
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              {/* Theme selector — leftmost */}
              <WebswapMenu
                onShowLampiran={() => setShowLampiran(true)}
                onShowPanduan={() => setShowPanduan(true)}
                onShowModulAjar={() => setShowModulAjar(true)}
                onShowDokumentasi={() => setShowDokumentasi(true)}
                onShowGlosarium={() => setShowGlosarium(true)}
                onShowAbout={() => setShowAbout(true)}
                t={t}
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCTA}
                className="px-3 py-1.5 sm:px-5 sm:py-2 rounded-full text-white flex items-center justify-center gap-1.5 sm:gap-2 max-w-[120px] sm:max-w-none"
                style={{
                  background: theme.ctaGradient,
                  fontSize: 12,
                  fontWeight: 600,
                  boxShadow: theme.ctaShadow,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <span className="truncate">
                  {existingStudent
                    ? `${t("continuePrefix")}${(existingStudent.nickname || existingStudent.fullName).replace(/^\w/, (c: string) => c.toUpperCase())}!`
                    : t("enterBtn")}
                </span>
                <ArrowRight size={14} className="flex-shrink-0" />
              </motion.button>
            </div>
          </div>
        </motion.nav>

        {/* ── HERO OR ABOUT OR PANDUAN ── */}
        {showGlosarium ? (
          <>
            <GlosariumSection onClose={() => setShowGlosarium(false)} />
          </>
        ) : showDokumentasi ? (
          <>
            <div className="relative pt-0 pb-0 min-h-screen z-20">
              <Dokumentasi onClose={() => setShowDokumentasi(false)} />
            </div>
          </>
        ) : showModulAjar ? (
          <>
            <div className="relative pt-24 pb-20 px-4 min-h-screen z-20">
              <button
                onClick={() => setShowModulAjar(false)}
                className="absolute top-24 right-4 sm:right-8 z-30 bg-white shadow-md p-2 rounded-full hover:bg-slate-50 transition-all"
              >
                <X size={24} className="text-slate-600" />
              </button>
              <ModulAjarGuru />
            </div>
          </>
        ) : showPanduan ? (
          <>
            <PanduanSection onClose={() => setShowPanduan(false)} />
          </>
        ) : showAbout ? (
          <>
            <AboutSection onClose={() => setShowAbout(false)} />
            {/* ── MASKOT ── */}
            <section className="relative pb-24 px-6 z-20">
              <div className="max-w-7xl mx-auto">
                <PengenalanMaskot />
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="relative min-h-[100dvh] lg:min-h-screen lg:flex lg:items-center lg:justify-center px-4 sm:px-6 pt-32 pb-20 lg:pt-20 lg:pb-32 overflow-hidden perspective-[1000px]">
              <FloatingLeaves wind={wind} />

              <div
                className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center text-center lg:text-left"
                style={{ position: "relative", zIndex: 10 }}
              >
                <div className="flex flex-col gap-6 lg:gap-8 items-center lg:items-start mt-8 lg:mt-0">
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.7,
                      type: "spring",
                      stiffness: 100,
                    }}
                    whileHover={{
                      scale: 1.05,
                      rotate: -2,
                      boxShadow: "0 10px 25px rgba(20,184,166,0.2)",
                    }}
                    className="flex items-center gap-2 w-fit px-4 py-2 rounded-full border cursor-pointer backdrop-blur-md"
                    style={{
                      borderColor: theme.chipBorder,
                      background: theme.chipBg,
                    }}
                  >
                    <Sparkles size={13} style={{ color: theme.chipColor }} />
                    <span
                      style={{
                        color: theme.chipColor,
                        fontSize: 14,
                        fontWeight: 700,
                        fontFamily: "'Poppins', sans-serif",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {t("heroBadge")}
                    </span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.1,
                      type: "spring",
                      stiffness: 80,
                    }}
                  >
                    <motion.h1
                      drag
                      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                      dragElastic={0.7}
                      dragTransition={{
                        bounceStiffness: 400,
                        bounceDamping: 10,
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.95, cursor: "grabbing" }}
                      className="relative"
                      style={{
                        lineHeight: 1.25,
                        color: theme.headingColor,
                        fontWeight: 800,
                        fontSize: "clamp(28px,4vw,48px)",
                        cursor: "grab",
                        textShadow: "0 15px 30px rgba(0,0,0,0.05)",
                      }}
                    >
                      {/* Interactive glowing backdrop for text */}
                      <div className="absolute inset-0 bg-gradient-to-r from-teal-300/20 to-blue-300/20 blur-3xl rounded-full scale-110 -z-10" />
                      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1">
                        <span style={{ color: theme.headingColor }}>
                          {lang === "id" ? "Jadilah" : "Become"}{" "}
                        </span>
                        <div
                          className="relative inline-block h-[1.2em]"
                          style={{
                            background: theme.accentGradient,
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          <TypewriterText
                            text={
                              smileIdx === 0
                                ? "Eco Hero"
                                : smileIdx === 1
                                  ? "Eco Bestie"
                                  : "Eco Kids"
                            }
                          />
                        </div>
                      </div>
                      <div className="flex flex-col items-center justify-center lg:items-start mt-4 sm:mt-2">
                        <span
                          style={{
                            color: theme.accentColor,
                            marginBottom: "0.25rem",
                          }}
                          className="text-sm sm:text-base font-semibold"
                        >
                          {lang === "id" ? "Bersama" : "With"}{" "}
                        </span>
                        <style>
                          {`@import url('https://fonts.googleapis.com/css2?family=DynaPuff:wght@700&display=swap');`}
                        </style>
                        <motion.div
                          className="flex flex-row items-center justify-center lg:justify-start select-none cursor-grab active:cursor-grabbing whitespace-nowrap"
                          style={{
                            fontWeight: 900,
                            fontSize: "clamp(26px, 10vw, 90px)",
                            letterSpacing: "-0.01em",
                            lineHeight: 0.9,
                            fontFamily: "'DynaPuff', cursive",
                          }}
                          drag
                          dragConstraints={{
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                          }}
                          dragElastic={0.7}
                          whileDrag={{ scale: 1.15, rotate: 2 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 8,
                            mass: 1.2,
                          }}
                          whileHover={{ scale: 1.04, rotate: -1 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <span
                            style={{
                              color: theme.headingColor,
                              pointerEvents: "none",
                            }}
                          >
                            WEB
                          </span>
                          <span
                            style={{
                              pointerEvents: "none",
                              background: theme.accentGradient,
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                              marginLeft: "0.1em",
                            }}
                          >
                            <TypewriterText key={smileIdx} text="SWAP" />
                          </span>
                        </motion.div>
                      </div>
                    </motion.h1>
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    style={{
                      color: theme.bodyColor,
                      fontSize: 17,
                      lineHeight: 1.7,
                      maxWidth: 500,
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 500,
                    }}
                    className="text-center lg:text-left text-sm sm:text-base mx-auto lg:mx-0"
                  >
                    {t("heroDesc")}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start w-full"
                  >
                    <motion.button
                      whileHover={{
                        scale: 1.04,
                        boxShadow: "0 0 40px rgba(34,211,238,0.5)",
                      }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleCTA}
                      className="flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-8 py-3 sm:py-4 rounded-2xl text-white w-full sm:w-auto"
                      style={{
                        background:
                          "linear-gradient(135deg,#22d3ee 0%,#6366f1 100%)",
                        fontSize: "clamp(14px, 4vw, 16px)",
                        fontWeight: 700,
                        boxShadow: "0 0 24px rgba(34,211,238,0.35)",
                        fontFamily: "'Poppins', sans-serif",
                        letterSpacing: "0.03em",
                      }}
                    >
                      <span className="truncate max-w-[200px] sm:max-w-none">
                        {existingStudent
                          ? `${t("continuePrefix")}${(existingStudent.nickname || existingStudent.fullName).replace(/^\w/, (c: string) => c.toUpperCase())}!`
                          : t("startAdventure")}
                      </span>
                      <ArrowRight size={18} className="flex-shrink-0" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() =>
                        document
                          .getElementById("maskot")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                      className="flex items-center justify-center gap-2 px-4 sm:px-8 py-3 sm:py-4 rounded-2xl border w-full sm:w-auto"
                      style={{
                        borderColor: theme.heroBtnBorder,
                        background: theme.heroBtnBg,
                        color: theme.heroBtnColor,
                        fontSize: "clamp(14px, 4vw, 16px)",
                        fontWeight: 600,
                        fontFamily: "'Poppins', sans-serif",
                      }}
                    >
                      {t("meetMascot")} <ChevronDown size={16} />
                    </motion.button>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-wrap gap-4 sm:gap-8 pt-2 justify-center lg:justify-start"
                  >
                    {[
                      { val: "3", label: t("miniGames") },
                      { val: "20", label: t("hotsQ") },
                      { val: "∞", label: t("adventure") },
                    ].map((s) => (
                      <div key={s.label}>
                        <div
                          style={{
                            color: theme.accentColor,
                            fontWeight: 800,
                            fontSize: 28,
                            fontFamily: "'Poppins', sans-serif",
                          }}
                        >
                          {s.val}
                        </div>
                        <div
                          style={{
                            color: theme.mutedColor,
                            fontSize: 14,
                            fontWeight: 600,
                            fontFamily: "'Poppins', sans-serif",
                          }}
                        >
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex items-center justify-center mt-6 sm:mt-0"
                >
                  <motion.div
                    className="relative z-10 cursor-pointer select-none flex items-center justify-center group active:cursor-grabbing w-[200px] h-[180px] sm:w-[320px] sm:h-[300px] lg:w-[480px] lg:h-[440px]"
                    animate={{ y: [0, -12, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    drag
                    dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                    dragElastic={0.7}
                    whileDrag={{ scale: 1.15, rotate: 2 }}
                    onClick={() => {
                      setSmileIdx((prev) => (prev + 1) % 3);
                      const types: ("leaf" | "heart")[] = ["leaf", "heart"];
                      const newElements = Array.from({ length: 35 }).map(
                        (_, i) => ({
                          id: `${Date.now()}-${i}`,
                          x: (Math.random() - 0.5) * 800,
                          y: (Math.random() - 0.5) * 800 - 150,
                          rotation: Math.random() * 360,
                          scale: Math.random() * 1.5 + 1,
                          type: "leaf" as "leaf" | "heart" | "sparkle",
                        }),
                      );
                      setFlyingElements((prev) => [...prev, ...newElements]);
                      setTimeout(() => {
                        setFlyingElements((prev) =>
                          prev.filter(
                            (l) => !newElements.find((nl) => nl.id === l.id),
                          ),
                        );
                      }, 2000);
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95, cursor: "grabbing" }}
                  >
                    {/* Glass Green Tree Background replacing the glow */}
                    <div className="absolute inset-0 flex justify-center z-0 transition-transform group-hover:scale-[1.015]">
                      {/* Background Tree Left */}
                      <div className="hidden sm:block absolute bottom-[45%] left-[5%] opacity-75 sm:scale-100 origin-bottom-left">
                        <div className="w-28 h-36 bg-gradient-to-b from-emerald-300/40 to-teal-400/30 backdrop-blur-md rounded-[50%_50%_40%_40%] shadow-[inset_0_4px_15px_rgba(255,255,255,0.6)] border border-white/50 z-10 relative flex justify-center pt-4">
                          <div className="w-10 h-10 bg-white/40 rounded-full blur-md" />
                        </div>
                        <div className="w-8 h-12 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm -mt-4 mx-auto rounded-b-lg border-x border-white/40 z-0 relative" />
                      </div>

                      {/* Background Tree Right */}
                      <div className="hidden sm:block absolute bottom-[50%] right-[2%] opacity-85 sm:scale-100 origin-bottom-right">
                        <div className="w-36 h-48 bg-gradient-to-b from-teal-300/40 to-emerald-400/30 backdrop-blur-md rounded-[50%_50%_40%_40%] shadow-[inset_0_4px_15px_rgba(255,255,255,0.6)] border border-white/50 z-10 relative flex justify-center pt-6">
                          <div className="w-12 h-12 bg-white/40 rounded-full blur-md" />
                        </div>
                        <div className="w-10 h-16 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm -mt-6 mx-auto rounded-b-lg border-x border-white/40 z-0 relative" />
                      </div>

                      {/* Background Tree Center (Behind Mascot) */}
                      <div className="absolute bottom-[10%] sm:bottom-[40%] left-[20%] right-[20%] flex flex-col items-center opacity-30 sm:opacity-60 scale-[0.2] sm:scale-100 origin-bottom">
                        <div className="w-full h-64 max-w-[280px] bg-gradient-to-b from-green-300/40 to-emerald-400/30 backdrop-blur-md rounded-[50%_50%_40%_40%] shadow-[inset_0_4px_15px_rgba(255,255,255,0.6)] border border-white/50 z-10 relative flex justify-center pt-8">
                          <div className="w-20 h-20 bg-white/40 rounded-full blur-md" />
                        </div>
                        <div className="w-14 h-24 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm -mt-10 rounded-b-lg border-x border-white/40 z-0 relative" />
                      </div>

                      {/* Additional floating leaf accents */}
                      <Leaf
                        size={48}
                        className="hidden sm:block absolute top-[30%] right-[15%] text-teal-600/30 -rotate-12 drop-shadow-sm z-20"
                      />
                      <Leaf
                        size={32}
                        className="hidden sm:block absolute top-[50%] left-[18%] text-emerald-600/30 rotate-12 drop-shadow-sm z-20"
                      />
                      <Heart
                        size={24}
                        className="hidden sm:block absolute top-[20%] left-[45%] text-white/50 rotate-6 drop-shadow-sm z-20"
                      />
                    </div>

                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.img
                        key={smileIdx}
                        src={
                          smileIdx === 0
                            ? mascotSmile1
                            : smileIdx === 1
                              ? mascotSmile2
                              : mascotSmile3
                        }
                        alt="Maskot WEBSWAP"
                        className="absolute max-w-[85%] max-h-[85%] object-contain z-10"
                        style={{ filter: theme.mascotGlow }}
                        initial={{ opacity: 0, scale: 0.82, rotate: -10 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.82, rotate: 10 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 16,
                        }}
                      />
                    </AnimatePresence>

                    <AnimatePresence>
                      {flyingElements.map((el) => (
                        <motion.div
                          key={el.id}
                          initial={{
                            opacity: 1,
                            scale: 0.5,
                            x: 0,
                            y: 0,
                            rotate: 0,
                          }}
                          animate={{
                            opacity: [1, 1, 0],
                            scale: el.scale * 2.5,
                            x: el.x,
                            y: el.y,
                            rotate: el.rotation,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1.8, ease: "easeOut" }}
                          className="absolute top-1/2 left-1/2 flex items-center justify-center pointer-events-none z-[5]"
                          style={{
                            filter:
                              "drop-shadow(0px 10px 15px rgba(0,0,0,0.3))",
                            marginLeft: "-24px",
                            marginTop: "-24px",
                            width: "48px",
                            height: "48px",
                          }}
                        >
                          {el.type === "leaf" &&
                            (isFrozenIce ? (
                              <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                className="w-5 h-5 opacity-90 drop-shadow-md"
                              >
                                <path
                                  d="M12 2 L12 22 M2 12 L22 12 M4.9 4.9 L19.1 19.1 M4.9 19.1 L19.1 4.9 M12 6 L9 9 M12 6 L15 9 M12 18 L9 15 M12 18 L15 15 M6 12 L9 9 M6 12 L9 15 M18 12 L15 9 M18 12 L15 15"
                                  stroke="#bae6fd"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            ) : (
                              <img
                                src={daunBeterbanganImg}
                                alt=""
                                className="w-5 h-5 object-contain opacity-90"
                                style={{
                                  filter:
                                    "drop-shadow(0px 8px 12px rgba(0,0,0,0.25))",
                                }}
                              />
                            ))}
                          {el.type === "heart" && (
                            <div
                              className="relative flex items-center justify-center group"
                              style={{
                                filter:
                                  "drop-shadow(0px 8px 10px rgba(56,189,248,0.5))",
                              }}
                            >
                              <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                className="w-5 h-5 opacity-90 rotate-[-15deg]"
                              >
                                <defs>
                                  <linearGradient
                                    id="softBlueGrad"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                  >
                                    <stop offset="0%" stopColor="#bae6fd" />
                                    <stop offset="100%" stopColor="#0ea5e9" />
                                  </linearGradient>
                                </defs>
                                <path
                                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                                  fill="url(#softBlueGrad)"
                                  stroke="#e0f2fe"
                                  strokeWidth="1"
                                />
                                <path
                                  d="M7 6c-1 0-2 .6-2.5 1.5.5-1.5 2-2.5 3.5-2.5 1.2 0 2.2.8 2.5 1.8-.3-1-1.4-1.8-2.5-1.8z"
                                  fill="white"
                                  opacity="0.7"
                                />
                              </svg>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                  {[
                    { text: t("bubble1"), left: "5%", top: "15%", delay: 0.2 },
                    { text: t("bubble2"), right: "5%", top: "10%", delay: 0.4 },
                    {
                      text: t("bubble3"),
                      right: "10%",
                      bottom: "10%",
                      delay: 0.6,
                    },
                  ].map((b) => (
                    <motion.div
                      key={b.text}
                      className="absolute px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-full border text-[9px] sm:text-[11px] lg:text-[12px]"
                      style={{
                        left: b.left,
                        right: b.right,
                        top: b.top,
                        bottom: b.bottom,
                        borderColor: theme.bubbleBorder,
                        background: theme.bubbleBg,
                        backdropFilter: "blur(12px)",
                        color: theme.bubbleColor,
                        fontWeight: 700,
                        fontFamily: "'DynaPuff', system-ui, sans-serif",
                        whiteSpace: "nowrap",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                        zIndex: 30,
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
                      transition={{
                        opacity: { delay: b.delay, duration: 0.4 },
                        scale: { delay: b.delay, duration: 0.4 },
                        y: {
                          duration: 3.5,
                          repeat: Infinity,
                          delay: b.delay,
                          ease: "easeInOut",
                        },
                      }}
                    >
                      {b.text}
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
                style={{ zIndex: 10 }}
                animate={{ opacity: [0.4, 1, 0.4], y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span style={{ color: theme.mutedColor, fontSize: 11 }}>
                  {t("scroll")}
                </span>
                <ChevronDown size={16} style={{ color: theme.mutedColor }} />
              </motion.div>
            </section>

            {/* ── FITUR ── */}
            <section id="fitur" className="relative py-24 px-6 overflow-hidden">
              {/* Animated Cute Decorative Blobs - 3D Multimedia effect */}
              <div className="absolute top-20 left-10 pointer-events-none z-0">
                <motion.div
                  animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-300 to-teal-400 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(20,184,166,0.3)] opacity-30 blur-[1px]"
                />
              </div>
              <div className="absolute top-60 right-5 pointer-events-none z-0">
                <motion.div
                  animate={{ y: [0, 25, 0], rotate: [0, -20, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-300 to-orange-400 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(245,158,11,0.3)] opacity-30 blur-[2px]"
                  style={{ borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%" }}
                />
              </div>
              <div className="absolute bottom-20 left-1/4 pointer-events-none z-0">
                <motion.div
                  animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                  }}
                  className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-300 to-cyan-400 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(6,182,212,0.3)] opacity-20 blur-[3px]"
                />
              </div>

              <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="text-center mb-16"
                >
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-4"
                    style={{
                      borderColor: theme.chipBorder,
                      background: theme.chipBg,
                    }}
                  >
                    <Sparkles size={13} style={{ color: theme.chipColor }} />
                    <span
                      style={{
                        color: theme.chipColor,
                        fontSize: 14,
                        fontWeight: 600,
                        fontFamily: "'Poppins', sans-serif",
                      }}
                    >
                      {t("featuresChip")}
                    </span>
                  </div>
                  <h2
                    style={{
                      color: theme.headingColor,
                      fontWeight: 800,
                      fontSize: "clamp(28px,4vw,48px)",
                      lineHeight: 1.2,
                      fontFamily: "'Poppins', sans-serif",
                    }}
                  >
                    {t("featuresH2a")}
                    <br />
                    <span
                      style={{
                        background: theme.accentGradient,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {t("featuresH2b")}
                    </span>
                  </h2>
                </motion.div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 relative z-10">
                  {features.map((f, i) => (
                    <motion.button
                      key={f.title}
                      onClick={() => onEnterPressed(f.tab)}
                      initial={{ opacity: 0, y: 40, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.15,
                        type: "spring",
                        stiffness: 100,
                      }}
                      whileHover={{
                        y: -10,
                        scale: 1.03,
                        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                      }}
                      whileTap={{ scale: 0.96 }}
                      className="relative rounded-[32px] p-8 border backdrop-blur-md text-left w-full cursor-pointer overflow-hidden group flex flex-col items-center text-center"
                      style={{
                        background: theme.cardBg,
                        borderColor: theme.cardBorder,
                      }}
                    >
                      {/* Interactive Hover Glow Background */}
                      <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/0 group-hover:from-white/10 group-hover:to-transparent transition-all duration-500 rounded-[32px]" />

                      {/* Rich 3D Animated Illustration Area */}
                      <div className="relative w-full h-40 mb-8 flex items-center justify-center">
                        {/* Dynamic Background Blob for the Icon */}
                        <motion.div
                          className="absolute inset-0 m-auto rounded-full opacity-40 blur-xl group-hover:opacity-60 transition-opacity duration-500"
                          style={{
                            width: "100px",
                            height: "100px",
                            background: f.iconBg,
                          }}
                          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />

                        {/* Floating 3D Geometric Shape based on index */}
                        <motion.div
                          className="absolute z-0 w-24 h-24 rounded-3xl shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(0,0,0,0.1)]"
                          style={{
                            background: f.iconColor.replace("text-", "bg-"), // fallback, will be overwritten by gradient below
                            backgroundImage:
                              i === 0
                                ? "linear-gradient(135deg, #6ee7b7, #2dd4bf)"
                                : i === 1
                                  ? "linear-gradient(135deg, #a78bfa, #818cf8)"
                                  : i === 2
                                    ? "linear-gradient(135deg, #fcd34d, #fb923c)"
                                    : "linear-gradient(135deg, #7dd3fc, #38bdf8)",
                            borderRadius:
                              i % 2 === 0
                                ? "30% 70% 70% 30% / 30% 30% 70% 70%"
                                : "50%",
                          }}
                          animate={{
                            y: [-10, 10, -10],
                            rotate: [0, i % 2 === 0 ? 15 : -15, 0],
                          }}
                          transition={{
                            duration: 4 + i,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />

                        <div className="w-20 h-20 rounded-[24px] flex items-center justify-center border border-white/40 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 relative z-10 backdrop-blur-md bg-white/10">
                          <f.icon
                            size={40}
                            className="text-white drop-shadow-md"
                          />
                        </div>
                      </div>

                      <h3
                        className="relative z-10 w-full"
                        style={{
                          color: theme.cardTitleColor,
                          fontWeight: 800,
                          fontSize: 20,
                          marginBottom: 12,
                          letterSpacing: "-0.02em",
                          fontFamily: "'DynaPuff', system-ui, sans-serif",
                        }}
                      >
                        {f.title.split(" ")[0]}{" "}
                        {f.title.split(" ").length > 1 && (
                          <span
                            style={{
                              background: theme.accentGradient,
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                            }}
                          >
                            {f.title.split(" ").slice(1).join(" ")}
                          </span>
                        )}
                      </h3>
                      <p
                        className="relative z-10 w-full"
                        style={{
                          color: theme.cardDescColor,
                          fontSize: 15,
                          lineHeight: 1.6,
                          fontWeight: 500,
                        }}
                      >
                        {f.desc}
                      </p>

                      {/* Cute Corner Decoration */}
                      <div
                        className="absolute -bottom-8 -right-8 opacity-5 group-hover:opacity-10 group-hover:scale-125 transition-all duration-500 rotate-12"
                        style={{ color: theme.accentColor }}
                      >
                        <f.icon size={150} />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </section>

            {/* ── MASKOT ── */}
            <section
              id="maskot"
              className="relative py-24 px-6 overflow-hidden"
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 50%,rgba(34,211,238,0.04),transparent)",
                }}
              />

              {/* Cute 3D Flying Elements */}
              <div className="absolute top-1/4 left-5 pointer-events-none z-0">
                <motion.div
                  animate={{
                    y: [0, -30, 0],
                    rotate: [0, 10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-300 to-rose-400 shadow-[inset_0_-8px_15px_rgba(0,0,0,0.2),0_10px_15px_rgba(244,63,94,0.3)] opacity-40 blur-[1px]" />
                </motion.div>
              </div>
              <div className="absolute bottom-1/4 right-5 pointer-events-none z-0">
                <motion.div
                  animate={{
                    y: [0, 30, 0],
                    rotate: [0, -15, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                >
                  <div
                    className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-purple-300 to-indigo-400 shadow-[inset_0_-8px_15px_rgba(0,0,0,0.2),0_10px_15px_rgba(99,102,241,0.3)] opacity-30 blur-[2px]"
                    style={{
                      borderRadius: "50% 50% 40% 60% / 60% 40% 60% 40%",
                    }}
                  />
                </motion.div>
              </div>

              <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center mb-16"
                >
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-4"
                    style={{
                      borderColor: theme.chipBorder,
                      background: theme.chipBg,
                    }}
                  >
                    <Leaf size={13} style={{ color: theme.chipColor }} />
                    <span
                      style={{
                        color: theme.chipColor,
                        fontSize: 14,
                        fontWeight: 600,
                        fontFamily: "'Poppins', sans-serif",
                      }}
                    >
                      {t("mascotChip")}
                    </span>
                  </div>
                  <h2
                    style={{
                      color: theme.headingColor,
                      fontWeight: 800,
                      fontSize: "clamp(28px,4vw,48px)",
                      fontFamily: "'Poppins', sans-serif",
                    }}
                  >
                    {t("mascotH2a")}{" "}
                    <span
                      style={{
                        background: theme.accentGradient,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {t("mascotH2b")}
                    </span>
                  </h2>
                  <p
                    style={{
                      color: theme.mutedColor,
                      fontSize: 15,
                      marginTop: 8,
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: "bold",
                    }}
                  >
                    {t("mascotHint")}
                  </p>
                </motion.div>
                <PengenalanMaskot />
              </div>
            </section>

            {/* ── CTA ── */}
            <section className="relative py-32 px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, type: "spring" }}
                className="max-w-4xl mx-auto rounded-[40px] pt-16 pb-12 px-8 text-center relative overflow-visible"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(191, 219, 254, 0.25) 0%, rgba(167, 243, 208, 0.25) 100%)", // soft blue to soft mint green
                  border: "3px solid rgba(255, 255, 255, 0.6)",
                  backdropFilter: "blur(24px) saturate(120%)",
                  boxShadow:
                    "0 25px 50px -12px rgba(0,0,0,0.1), inset 0 4px 20px rgba(255,255,255,0.7)",
                }}
              >
                {/* Cute Lanyard Strap & Clip */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center">
                  {/* Lanyard Strap */}
                  <div className="w-8 h-40 rounded-t-full rounded-b-lg absolute bottom-12 -z-10 bg-gradient-to-b from-teal-200/90 to-blue-200/90 border border-white/60 shadow-[0_4px_10px_rgba(0,0,0,0.05),inset_0_2px_4px_rgba(255,255,255,0.9)]" />

                  {/* Metal Carabiner Clip */}
                  <div className="w-12 h-16 bg-gradient-to-b from-gray-100 to-gray-300 rounded-2xl border-2 border-white shadow-lg relative flex items-end justify-center pb-2 z-10 bottom-4">
                    <div className="w-5 h-6 rounded-full border-4 border-gray-400/40"></div>
                  </div>

                  {/* Hole Punch in the Glass Card */}
                  <div className="w-20 h-7 bg-white/40 backdrop-blur-md rounded-full shadow-inner border-[1.5px] border-white -mt-7 z-20 flex items-center justify-center">
                    <div className="w-12 h-2.5 bg-black/10 rounded-full shadow-inner"></div>
                  </div>
                </div>

                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[40px]">
                  <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full blur-3xl bg-blue-300/30" />
                  <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-teal-300/30" />
                </div>
                <motion.img
                  src={webswap3DLogo}
                  alt="WEBSWAP"
                  className="mx-auto mb-6 relative z-10"
                  style={{
                    width: 200,
                    filter: "drop-shadow(0 15px 25px rgba(20,184,166,0.3))",
                  }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <h2
                  className="relative z-10"
                  style={{
                    color: theme.headingColor,
                    fontWeight: 800,
                    fontSize: "clamp(28px,4vw,48px)",
                    marginBottom: 16,
                  }}
                >
                  {t("ctaH2a")}{" "}
                  <span
                    style={{
                      background: theme.accentGradient,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {t("ctaH2b")}
                  </span>
                </h2>
                <p
                  className="relative z-10"
                  style={{
                    color: "#475569",
                    fontSize: 16,
                    marginBottom: 36,
                    lineHeight: 1.7,
                    fontWeight: 500,
                  }}
                >
                  {t("ctaDesc")}
                </p>
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 40px rgba(167,243,208,0.6)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCTA}
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-[24px] text-teal-900 border-2 border-white/80 relative z-10"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(167, 243, 208, 0.8) 0%, rgba(191, 219, 254, 0.8) 100%)",
                    fontSize: 18,
                    fontWeight: 800,
                    boxShadow:
                      "0 10px 25px rgba(20,184,166,0.2), inset 0 2px 10px rgba(255,255,255,0.7)",
                    backdropFilter: "blur(10px)",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  <Sparkles size={20} className="text-teal-700" />{" "}
                  {existingStudent ? t("continueAdventure") : t("startNow")}{" "}
                  <ArrowRight size={20} className="text-teal-700" />
                </motion.button>
              </motion.div>
            </section>
          </>
        )}

        {/* Footer */}
        <footer
          className="relative border-t py-8 px-6"
          style={{ borderColor: theme.footerBorder }}
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center justify-center text-center gap-2 flex-wrap">
              <Recycle size={16} style={{ color: theme.accentColor }} />
              <span
                style={{
                  color: theme.footerTextColor,
                  fontSize: 13,
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: "bold",
                }}
              >
                {t("footerCopy")}
              </span>
            </div>
            <div className="flex items-center justify-center text-center gap-2 flex-wrap">
              <Leaf size={12} style={{ color: theme.accentColor }} />
              <span
                style={{
                  color: theme.footerTaglineColor,
                  fontSize: 13,
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: "bold",
                }}
              >
                {t("footerTagline")}
              </span>
            </div>
          </div>
        </footer>
      </div>
      {/* end content layer */}
    </div>
  );
}
