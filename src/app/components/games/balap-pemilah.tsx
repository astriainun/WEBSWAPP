import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import {
  RotateCcw,
  Trophy,
  ArrowLeft,
  Zap,
  Star,
  Clock,
  ShieldAlert,
} from "lucide-react";

// Types for game items
type Item = {
  id: number;
  name: string;
  type: "organik" | "anorganik" | "B3";
  description: string;
  render3D: () => React.JSX.Element;
};

// ── HANDCRAFTED 3D-STYLED CUSTOM SVGS FOR THE TRASH ITEMS ──

// 1. Apel Sisa Busuk (Rotten biting-apple core)
function SVGAppleCore() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="appleFlesh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="65%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#ca8a04" />
        </radialGradient>
        <radialGradient id="appleSkin" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f87171" stopOpacity="0.4" />
          <stop offset="80%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
      </defs>
      {/* Curved Wilted Stem */}
      <path
        d="M50 30 C50 15 58 10 64 6"
        stroke="#78350f"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M64 6 C62 14 55 18 49 19"
        fill="#15803d"
        stroke="#166534"
        strokeWidth="1"
      />
      {/* Top Cap (Uneaten red skin) */}
      <path
        d="M30 35 C30 25 70 25 70 35 C64 42 36 42 30 35 Z"
        fill="url(#appleSkin)"
      />
      {/* Bitten Core Column */}
      <path
        d="M42 35 C45 42 45 58 42 65 L58 65 C55 58 55 42 58 35 Z"
        fill="url(#appleFlesh)"
        stroke="#713f12"
        strokeWidth="1.5"
      />
      {/* Rotten Spots */}
      <circle cx="48" cy="46" r="3" fill="#854d0e" opacity="0.8" />
      <circle cx="53" cy="54" r="2" fill="#713f12" opacity="0.9" />
      {/* Dark apple seeds */}
      <path d="M47 48 C46 51 48 53 48 53 C48 53 50 51 49 48 Z" fill="#451a03" />
      <path d="M53 52 C54 49 52 47 52 47 C52 47 50 49 51 52 Z" fill="#451a03" />
      {/* Bottom Cap (Uneaten base skin) */}
      <path
        d="M30 65 C36 58 64 58 70 65 C70 75 30 75 30 65 Z"
        fill="url(#appleSkin)"
      />
    </svg>
  );
}

// 2. Kulit Pisang Layu (Wilted banana peel with brown bruises)
function SVGBananaPeel() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bananaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
      </defs>
      {/* Dark Stem Tip */}
      <path d="M50 20 L53 10 C50 8 47 8 45 12 L47 20 Z" fill="#422006" />
      {/* Peeling skin flap 1 (center) */}
      <path
        d="M49 20 C42 40 20 60 10 65 C22 65 38 48 48 30 Z"
        fill="url(#bananaGrad)"
        stroke="#713f12"
        strokeWidth="1"
      />
      {/* Peeling skin flap 2 (right) */}
      <path
        d="M51 20 C58 40 80 60 90 65 C78 65 62 48 52 30 Z"
        fill="url(#bananaGrad)"
        stroke="#713f12"
        strokeWidth="1"
      />
      {/* Peeling skin flap 3 (downwards) */}
      <path
        d="M50 20 C46 38 40 70 54 85 C51 70 54 45 52 30 Z"
        fill="url(#bananaGrad)"
        stroke="#451a03"
        strokeWidth="1"
      />
      {/* Rotten dark spots and decay patches */}
      <circle cx="28" cy="50" r="3.5" fill="#422006" />
      <circle cx="70" cy="52" r="3" fill="#422006" />
      <circle cx="48" cy="65" r="4" fill="#422006" />
      <path d="M48 11 L52 13" stroke="#accf23" strokeWidth="1.5" />
    </svg>
  );
}

// 3. Daun Kering Layu & Berlubang (Aged dried autumn leaf with hole)
function SVGDecayingLeaf() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="decayLeafGrad" x1="0%" y1="0%" x2="100%" y2="80%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      {/* Curled leaf outer shape */}
      <path
        d="M15 80 C30 55 45 40 80 20 C70 45 50 75 15 80 Z"
        fill="url(#decayLeafGrad)"
        stroke="#451a03"
        strokeWidth="2.5"
      />
      {/* Stem veins in leaf */}
      <path
        d="M15 80 L73 24"
        stroke="#451a03"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M35 63 C45 61 50 63 55 60" stroke="#451a03" strokeWidth="1.5" />
      <path d="M50 51 C60 48 65 49 70 45" stroke="#451a03" strokeWidth="1.5" />
      <path d="M26 71 C32 68 36 69 40 65" stroke="#451a03" strokeWidth="1.5" />
      {/* Rotten decomposition holes in the leaf */}
      <circle
        cx="62"
        cy="38"
        r="4.5"
        fill="#def7ec"
        opacity="0.6"
        stroke="#451a03"
        strokeWidth="1"
      />
      <ellipse
        cx="42"
        cy="54"
        rx="3"
        ry="5"
        fill="#def7ec"
        opacity="0.6"
        stroke="#451a03"
        strokeWidth="1"
      />
      {/* Decayed crisp edge cuts */}
      <path
        d="M78 22 C74 25 78 28 80 30"
        stroke="#451a03"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

// 4. Sayur Kubis Layu (Wilted rotting green vegetable leaf)
function SVGWiltedVeggie() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="vegGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="40%" stopColor="#22c55e" />
          <stop offset="85%" stopColor="#854d0e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>
      {/* Cabbage folding leaves */}
      <path
        d="M30 75 C10 60 20 20 50 15 C80 10 90 50 70 75 C55 90 45 90 30 75 Z"
        fill="url(#vegGrad)"
        stroke="#165314"
        strokeWidth="2"
      />
      {/* Wilted layered petals */}
      <path
        d="M35 70 C30 50 40 30 65 25"
        stroke="#4f801a"
        strokeWidth="2.5"
        fill="none"
      />
      <path
        d="M42 78 C45 60 55 45 76 50"
        stroke="#4f801a"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Brown spot textures */}
      <circle cx="56" cy="36" r="3" fill="#713f12" />
      <circle cx="38" cy="50" r="2.5" fill="#451a03" />
      {/* Crumpled base */}
      <path d="M30 75 L32 85 L42 88 L52 83" stroke="#451a03" strokeWidth="2" />
    </svg>
  );
}

// 5. Roti Sisa Berjamur (Bitten moldy bread crust)
function SVGMoldyBread() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="crustGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <radialGradient id="moldGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Back Crust rim */}
      <path
        d="M15 40 C15 15 85 15 85 41 C82 60 76 75 55 85 C35 75 18 60 15 40 Z"
        fill="url(#crustGrad)"
      />
      {/* White center soft crumb (Bitten away on the left) */}
      <path
        d="M22 43 C22 25 78 25 78 43 C76 58 70 68 50 78 C34 68 25 58 22 43 Z"
        fill="#fffbeb"
      />
      {/* Mold patches */}
      <circle cx="36" cy="42" r="8" fill="url(#moldGrad)" />
      <circle cx="55" cy="62" r="7" fill="url(#moldGrad)" />
      <circle cx="68" cy="46" r="5" fill="url(#moldGrad)" />
      {/* Bitten curves (craggy circles representing bites on top left side) */}
      <circle cx="21" cy="34" r="9" fill="#f1f5f9" />
      <circle cx="17" cy="48" r="8" fill="#f1f5f9" />
      <circle cx="28" cy="27" r="7" fill="#f1f5f9" />
    </svg>
  );
}

// 6. Cangkang Telur Pecah (Cracked stained egghell)
function SVGCrackedEgg() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="eggGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {/* Stained messy bottom yolk spill */}
      <path
        d="M20 70 C40 85 70 85 80 65 L60 62 Z"
        fill="#f59e0b"
        opacity="0.65"
      />
      {/* Egg shell lower piece */}
      <path
        d="M15 50 L28 40 L38 52 L50 38 L62 50 L72 38 L85 50 C85 75 75 85 50 85 C25 85 15 75 15 50 Z"
        fill="url(#eggGrad)"
        stroke="#b45309"
        strokeWidth="2.5"
      />
      {/* Inner dirt shadow */}
      <path
        d="M15 50 L28 46 L38 52 L50 42 L62 50 L72 40 L85 50"
        stroke="#78350f"
        strokeWidth="1.5"
      />
      {/* Splattered yellow drops */}
      <circle cx="48" cy="68" r="5" fill="#f59e0b" />
      <circle cx="64" cy="72" r="2.5" fill="#d97706" />
    </svg>
  );
}

// 7. Botol Plastik Penyok (Crushed plastic mineral bottle)
function SVGCrushedBottle() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="plasticGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="40%" stopColor="#e0f2fe" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      {/* Bottle neck & cap */}
      <rect
        x="42"
        y="10"
        width="16"
        height="10"
        rx="3"
        fill="#2563eb"
        stroke="#1d4ed8"
        strokeWidth="1"
      />
      {/* Crushed upper ring */}
      <path
        d="M35 30 L65 30 L60 42 L40 42 Z"
        fill="url(#plasticGrad)"
        stroke="#0284c7"
        strokeWidth="1.5"
      />
      {/* Dented / Crushed tiny waist */}
      <path
        d="M40 42 L60 42 L48 58 L38 54 Z"
        fill="url(#plasticGrad)"
        stroke="#0284c7"
        strokeWidth="1.5"
      />
      {/* Bottom distorted base */}
      <path
        d="M38 54 L62 58 L65 80 C65 85 35 85 35 80 Z"
        fill="url(#plasticGrad)"
        stroke="#0284c7"
        strokeWidth="1.5"
      />
      {/* Crumpled reflection lines */}
      <path
        d="M42 32 L40 40 L45 52 L41 72"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M58 32 L54 50 L58 75"
        stroke="#0284c7"
        strokeWidth="1.5"
        opacity="0.6"
      />
    </svg>
  );
}

// 8. Kaleng Soda Penyok (Crushed colorful aluminum can)
function SVGCrushedCan() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="canMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="40%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id="silverTop" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      {/* Top metallic dented rim */}
      <ellipse
        cx="50"
        cy="18"
        rx="20"
        ry="6"
        fill="url(#silverTop)"
        stroke="#64748b"
        strokeWidth="1.5"
      />
      {/* Pop tab opening detail */}
      <circle cx="50" cy="18" r="3.5" fill="#475569" />
      {/* Crushed dented cylinder body shape */}
      <path
        d="M30 18 C30 18 36 32 46 36 C34 44 32 58 48 64 C35 70 30 78 30 78 L70 78 C70 78 64 68 54 64 C66 56 68 40 52 36 C64 32 70 18 70 18 Z"
        fill="url(#canMetal)"
        stroke="#991b1b"
        strokeWidth="2.5"
      />
      {/* Jagged crumple highlights */}
      <path
        d="M34 26 L48 36 L38 48 Q55 58 45 68"
        stroke="#fca5a5"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Bottom edge */}
      <ellipse
        cx="50"
        cy="78"
        rx="20"
        ry="7"
        fill="url(#silverTop)"
        stroke="#64748b"
        strokeWidth="1.5"
      />
    </svg>
  );
}

// 9. Kardus Robek Mewah (Wilted wet cardboard box)
function SVGCrumpledBox() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="cardboard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      {/* Left side panel (dented) */}
      <path
        d="M15 35 L50 25 L50 65 L20 80 Z"
        fill="#b45309"
        stroke="#78350f"
        strokeWidth="1.5"
      />
      {/* Right side panel (battered) */}
      <path
        d="M50 25 L85 35 L80 80 L50 65 Z"
        fill="url(#cardboard)"
        stroke="#78350f"
        strokeWidth="1.5"
      />
      {/* Top flapping open covers (ripped) */}
      <path
        d="M15 35 L40 45 L50 25"
        fill="#f59e0b"
        stroke="#78350f"
        strokeWidth="1.5"
      />
      <path
        d="M85 35 L62 48 L50 25"
        fill="#d97706"
        stroke="#78350f"
        strokeWidth="1.5"
      />
      {/* Sogginess decay wet texture drops */}
      <circle cx="34" cy="55" r="4" fill="#451a03" opacity="0.4" />
      <circle cx="68" cy="62" r="3" fill="#451a03" opacity="0.4" />
      <path
        d="M25 65 L40 60"
        stroke="#451a03"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

// 10. Kantong Plastik Robek (Torn crumpled shopping plastic bag)
function SVGTornBag() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      {/* Handles */}
      <path
        d="M28 35 C28 15 40 15 40 30"
        stroke="#94a3b8"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M60 35 C60 15 72 15 72 30"
        stroke="#cbd5e1"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Crumpled body */}
      <path
        d="M22 35 C25 30 75 30 78 35 C82 50 68 85 52 85 C32 85 18 55 22 35 Z"
        fill="url(#bagGrad)"
        stroke="#475569"
        strokeWidth="1.5"
      />
      {/* Shredded torn holes */}
      <path
        d="M38 52 Q34 60 44 64 Q46 54 38 52"
        fill="#def7ec"
        stroke="#475569"
        strokeWidth="1"
      />
      <path
        d="M58 48 Q64 56 60 62 Q52 56 58 48"
        fill="#def7ec"
        stroke="#475569"
        strokeWidth="1"
      />
      {/* Creases and folds */}
      <path
        d="M28 42 L48 55"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M72 40 L50 65"
        stroke="white"
        strokeWidth="2.3"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

// 11. Baterai Berkarat Bocor (Rusted toxic leaking terminal battery)
function SVGRustedBattery() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="battBody" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="rustSpurs" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      {/* Plus Tip Pin */}
      <rect
        x="44"
        y="10"
        width="12"
        height="7"
        rx="1.5"
        fill="#d1d5db"
        stroke="#4b5563"
      />
      {/* Cylinder Shell */}
      <rect
        x="25"
        y="17"
        width="50"
        height="66"
        rx="4"
        fill="url(#battBody)"
        stroke="#000"
        strokeWidth="2"
      />
      {/* Label band (faded rusted yellow) */}
      <rect
        x="26"
        y="35"
        width="48"
        height="25"
        fill="#fef08a"
        opacity="0.6"
        stroke="#ca8a04"
      />
      {/* Rust patches on body */}
      <path
        d="M26 22 Q32 26 28 34"
        stroke="url(#rustSpurs)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M68 62 Q62 65 72 75 L74 60"
        stroke="url(#rustSpurs)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="34" cy="72" r="6.5" fill="url(#rustSpurs)" />
      {/* Toxic fluorescent green leak spill drops */}
      <path
        d="M25 50 C20 54 28 62 25 68 C27 75 22 78 20 85"
        stroke="#22c55e"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="21" cy="85" r="3" fill="#4ade80" />
      <circle cx="50" cy="46" r="3" fill="#ef4444" /> {/* Warning marker */}
    </svg>
  );
}

// 12. Botol Susu Kaleng Bekas (Stained rusted tin can)
function SVGRustedTinCan() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ironGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
      {/* Cylindrical ridges */}
      <rect
        x="28"
        y="20"
        width="44"
        height="60"
        rx="3"
        fill="url(#ironGrad)"
        stroke="#334155"
        strokeWidth="2.5"
      />
      <line x1="28" y1="35" x2="72" y2="35" stroke="#334155" strokeWidth="2" />
      <line x1="28" y1="50" x2="72" y2="50" stroke="#334155" strokeWidth="2" />
      <line x1="28" y1="65" x2="72" y2="65" stroke="#334155" strokeWidth="2" />
      {/* Dented waist */}
      <path
        d="M28 42 L34 50 L28 58"
        stroke="#1e293b"
        strokeWidth="3"
        fill="none"
      />
      {/* Heavy Rust Patches */}
      <path
        d="M55 24 Q65 20 62 30"
        stroke="#78350f"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M30 68 Q40 70 34 76"
        stroke="#92400e"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="64" cy="58" r="4" fill="#78350f" />
    </svg>
  );
}

// 13. Obat Nyamuk Semprot Aerosol (Toxic aerosol canister)
function SVGAerosolCan() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl animate-pulse"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="aerosolGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="50%" stopColor="#f87171" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
        <linearGradient id="metalCap" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      {/* Spray nozzle top tip */}
      <rect x="47" y="10" width="6" height="8" fill="url(#metalCap)" rx="1" />
      <path
        d="M49 14 L42 16"
        stroke="#475569"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Cap shoulder */}
      <path
        d="M38 24 L62 24 L58 18 L42 18 Z"
        fill="url(#metalCap)"
        stroke="#475569"
        strokeWidth="1"
      />
      {/* Main can body */}
      <rect
        x="30"
        y="24"
        width="40"
        height="58"
        rx="4"
        fill="url(#aerosolGrad)"
        stroke="#7f1d1d"
        strokeWidth="2.5"
      />
      {/* Yellow warning label banner with hazard symbol */}
      <rect
        x="31"
        y="44"
        width="38"
        height="18"
        fill="#fbbf24"
        stroke="#d97706"
        strokeWidth="1"
      />
      {/* Tiny black hazard skull exclamation line */}
      <path
        d="M50 49 L50 53 M50 57 L50 57"
        stroke="black"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Chemical mist bubbles */}
      <circle cx="20" cy="18" r="2" fill="#ef4444" opacity="0.6" />
      <circle cx="15" cy="22" r="1.5" fill="#ef4444" opacity="0.4" />
    </svg>
  );
}

// 14. Bohlam Merkuri Pecah (Broken mercury light bulb)
function SVGBrokenBulb() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="bulbGlass" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="75%" stopColor="#bae6fd" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.1" />
        </radialGradient>
        <linearGradient id="bulbBase" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
      {/* Threaded screw base */}
      <rect
        x="38"
        y="65"
        width="24"
        height="15"
        fill="url(#bulbBase)"
        stroke="#334155"
        strokeWidth="2"
        rx="2"
      />
      <line x1="38" y1="70" x2="62" y2="70" stroke="#334155" strokeWidth="2" />
      <line x1="38" y1="75" x2="62" y2="75" stroke="#334155" strokeWidth="2" />
      <polygon points="44,80 56,80 50,86" fill="#1e293b" />
      {/* Glass bulb upper outline with jagged broken cracks */}
      <path
        d="M38 65 C32 60 22 45 25 30 C28 12 50 10 65 15 C80 20 78 35 68 45 L58 48 L52 65 Z"
        fill="url(#bulbGlass)"
        stroke="#0284c7"
        strokeWidth="2.5"
      />
      {/* Internal broken glowing filament filament wires */}
      <path d="M46 65 L46 45 L42 40" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M54 65 L54 45 L58 40" stroke="#94a3b8" strokeWidth="1.5" />
      {/* Sparks around glass fracture */}
      <polyline
        points="72,42 82,40 76,48"
        stroke="#38bdf8"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

// 15. Thermometer Merkuri Retak (Toxic mercury thermometer)
function SVGToxicThermometer() {
  return (
    <svg
      className="w-24 h-24 drop-shadow-xl animate-pulse"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="glassTube" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      {/* Transparent glass tube */}
      <rect
        x="44"
        y="10"
        width="12"
        height="66"
        rx="6"
        fill="url(#glassTube)"
        stroke="#64748b"
        strokeWidth="2"
      />
      {/* Crimson red mercury level indicator */}
      <rect
        x="48"
        y="25"
        width="4"
        height="42"
        fill="#ef4444"
        rx="2"
        stroke="#b91c1c"
        strokeWidth="0.5"
      />
      {/* Round glass bulb bottom base */}
      <circle
        cx="50"
        cy="74"
        r="10"
        fill="url(#glassTube)"
        stroke="#64748b"
        strokeWidth="2"
      />
      {/* Red mercury bulb core */}
      <circle cx="50" cy="74" r="7" fill="#ef4444" />
      {/* Scale ticks */}
      {[18, 28, 38, 48, 58].map((y) => (
        <line
          key={y}
          x1="44"
          y1={y}
          x2="48"
          y2={y}
          stroke="#475569"
          strokeWidth="1.5"
        />
      ))}
      {/* Diagonal cracks on upper glass */}
      <path
        d="M46 22 L54 28 M52 14 L46 16"
        stroke="#ef4444"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Metallic dripping silver toxic droplet representing mercury spill */}
      <path
        d="M50 82 C50 82 45 90 45 94 C45 96 55 96 55 94 C55 90 50 82 50 82 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="1.5"
      />
    </svg>
  );
}

// ── CUSTOM POOL OF 3D VECTOR AGED TRASH DATA ──
const POOL_3D: Omit<Item, "id">[] = [
  {
    name: "Sisa Apel Busuk",
    type: "organik",
    description: "Sisa makanan buah layu terurai alami",
    render3D: () => <SVGAppleCore />,
  },
  {
    name: "Kulit Pisang Layu",
    type: "organik",
    description: "Bahan sisa organik berjamur",
    render3D: () => <SVGBananaPeel />,
  },
  {
    name: "Daun Kering Layu",
    type: "organik",
    description: "Guguran daun tua kering berlubang",
    render3D: () => <SVGDecayingLeaf />,
  },
  {
    name: "Sayur Kubis Busuk",
    type: "organik",
    description: "Wilted rotten green leaf",
    render3D: () => <SVGWiltedVeggie />,
  },
  {
    name: "Sisa Roti Berjamur",
    type: "organik",
    description: "Bitten moldy wheat crust chunk",
    render3D: () => <SVGMoldyBread />,
  },
  {
    name: "Cangkang Telur Pecah",
    type: "organik",
    description: "Cracked stained calcium shell halves",
    render3D: () => <SVGCrackedEgg />,
  },

  {
    name: "Botol Plastik Penyok",
    type: "anorganik",
    description: "Plastik PET remuk daur ulang",
    render3D: () => <SVGCrushedBottle />,
  },
  {
    name: "Kaleng Soda Penyok",
    type: "anorganik",
    description: "Aluminum can crumpled & bent",
    render3D: () => <SVGCrushedCan />,
  },
  {
    name: "Kardus Sobek Basah",
    type: "anorganik",
    description: "Soggy shredded cardboard fiber flat",
    render3D: () => <SVGCrumpledBox />,
  },
  {
    name: "Kantong Plastik Robek",
    type: "anorganik",
    description: "Crumpled shredded shopping bag",
    render3D: () => <SVGTornBag />,
  },
  {
    name: "Kaleng Besi Usang",
    type: "anorganik",
    description: "Corrugated rusted steel tin can",
    render3D: () => <SVGRustedTinCan />,
  },

  {
    name: "Baterai Karat Bocor",
    type: "B3",
    description: "Baterai kimia berkarat korosif / timbal",
    render3D: () => <SVGRustedBattery />,
  },
  {
    name: "Lampu Merkuri Pecah",
    type: "B3",
    description: "Lampu neon merkuri retak berbahaya",
    render3D: () => <SVGBrokenBulb />,
  },
  {
    name: "Semprotan Can Pestisida",
    type: "B3",
    description: "Kaleng aerosol kimia bertekanan beracun",
    render3D: () => <SVGAerosolCan />,
  },
  {
    name: "Termometer Merkuri Retak",
    type: "B3",
    description: "Alat pengukur suhu mengandung cairan merkuri berbahaya",
    render3D: () => <SVGToxicThermometer />,
  },
];

function generateRandomItem(): Item {
  const baseItem = POOL_3D[Math.floor(Math.random() * POOL_3D.length)];
  return {
    ...baseItem,
    id: Math.random(),
  };
}

export function BalapPemilah({ onClose }: { onClose: () => void }) {
  const { addXP, addBadge } = useStore();
  const [time, setTime] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [highCombo, setHighCombo] = useState(0);
  const [item, setItem] = useState<Item>(() => generateRandomItem());
  const [feedback, setFeedback] = useState<{ ok: boolean; key: number } | null>(
    null,
  );
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (time <= 0) {
      setDone(true);
      const reward = score * 5;
      addXP(reward, "Menyelesaikan Game Balap Pemilah 3D");
      if (score >= 12) addBadge("🏆");
      return;
    }
    const timer = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [time, done, score, addXP, addBadge]);

  function answer(category: "organik" | "anorganik" | "B3") {
    if (done) return;
    const isCorrect = item.type === category;
    setFeedback({ ok: isCorrect, key: Date.now() });

    if (isCorrect) {
      const comboBonus = Math.floor(combo / 3);
      setScore((s) => s + 1 + comboBonus);
      setCombo((c) => {
        const nextC = c + 1;
        if (nextC > highCombo) setHighCombo(nextC);
        return nextC;
      });
    } else {
      setCombo(0);
      setTime((t) => Math.max(0, t - 3)); // Slightly penalize wrong decisions
    }

    setItem(generateRandomItem());
  }

  function reset() {
    setTime(30);
    setScore(0);
    setCombo(0);
    setDone(false);
    setItem(generateRandomItem());
    setFeedback(null);
  }

  const progressPercent = useMemo(() => (time / 30) * 100, [time]);

  return (
    <div
      id="balap-pemilah-game"
      className="rounded-[36px] bg-gradient-to-b from-emerald-100 via-teal-50 to-white p-6 md:p-8 border-4 border-emerald-400 shadow-2xl relative overflow-hidden font-sans select-none"
    >
      {/* Background aesthetics */}
      <div className="absolute -left-16 -top-16 w-44 h-44 rounded-full bg-emerald-200/40 blur-3xl pointer-events-none" />
      <div className="absolute -right-16 -bottom-16 w-52 h-52 rounded-full bg-teal-200/40 blur-3xl pointer-events-none" />

      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 relative z-10 border-b-2 border-emerald-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-2xl shadow-md rotate-3">
            🏁
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-emerald-950 flex items-center gap-1.5 leading-none">
              Balap Pemilah 3D
            </h1>
            <p className="text-emerald-800/80 font-bold text-xs mt-1">
              Pilahlah limbah organik, anorganik, dan kimia B3 secepat kilat!
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="bg-white hover:bg-slate-100 text-teal-800 font-extrabold px-3.5 py-2 rounded-xl border-2 border-teal-200 shadow-[0_3px_0_rgba(15,118,110,0.15)] text-xs flex items-center gap-1.5 active:scale-95 transition-transform"
          >
            <RotateCcw size={14} /> Atur Ulang
          </button>
          <button
            onClick={onClose}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold px-3.5 py-2 rounded-xl border-2 border-slate-200 shadow-[0_3px_0_rgba(0,0,0,0.1)] text-xs active:scale-95 transition-transform flex items-center gap-1"
          >
            <ArrowLeft size={14} /> Kembali
          </button>
        </div>
      </div>

      {/* Real-time Game HUD Info Panels */}
      <div className="grid grid-cols-3 gap-3 mb-6 max-w-lg mx-auto relative z-10">
        <div className="bg-emerald-950 rounded-2xl p-3 border-2 border-emerald-900 text-white shadow-md">
          <p className="text-[10px] text-emerald-400 font-black uppercase tracking-wider flex items-center gap-1">
            <Clock size={12} /> Waktu
          </p>
          <div className="text-xl md:text-2xl font-black text-amber-300">
            {time}s
          </div>
          <div className="h-1.5 bg-emerald-900 rounded-full mt-1.5 overflow-hidden">
            <div
              className="h-full bg-emerald-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <div className="bg-emerald-950 rounded-2xl p-3 border-2 border-emerald-900 text-white shadow-md text-center">
          <p className="text-[10px] text-emerald-400 font-black uppercase tracking-wider flex items-center justify-center gap-1">
            <Star size={12} /> Skor
          </p>
          <div className="text-xl md:text-2xl font-black text-emerald-200">
            {score}
          </div>
        </div>
        <div className="bg-emerald-950 rounded-2xl p-3 border-2 border-emerald-900 text-white shadow-md text-center relative overflow-hidden flex flex-col justify-between">
          <p className="text-[10px] text-emerald-400 font-black uppercase tracking-wider flex items-center justify-center gap-1">
            <Zap size={12} /> Combo
          </p>
          <div className="text-xl md:text-2xl font-black text-amber-400 flex items-center justify-center gap-0.5">
            x{combo}
          </div>
          {combo >= 5 && (
            <div className="absolute -right-3 -bottom-3 opacity-30 animate-pulse text-amber-400">
              <Zap size={40} fill="currentColor" />
            </div>
          )}
        </div>
      </div>

      {!done ? (
        <>
          {/* Conveyor Belt 3D Stage Environment */}
          <div className="relative h-60 bg-gradient-to-b from-sky-200 via-sky-100 to-orange-50 rounded-[32px] border-4 border-slate-700 p-4 shadow-[inset_0_4px_12px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col justify-between items-center mb-6">
            {/* Ambient visual helper indicators */}
            <div className="absolute top-3 left-4 text-xs font-black text-sky-800/60 flex items-center gap-1">
              <Star size={14} className="text-amber-400 fill-amber-400" /> STAGE
              CONVEYOR BELT
            </div>

            {/* Background rolling conveyor wheels decorative */}
            <div className="absolute bottom-6 left-0 right-0 h-4 bg-slate-800/10 flex justify-around px-8 items-center pointer-events-none">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <div
                  key={n}
                  className="w-5 h-5 rounded-full border-4 border-slate-400/40 animate-spin"
                  style={{ animationDuration: "3s" }}
                />
              ))}
            </div>

            {/* 3D Rolling belt track panel */}
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-slate-700 border-t-4 border-slate-800 flex overflow-hidden">
              <div className="w-[200%] h-full bg-stripes-pattern animate-moving-stripes opacity-40" />
            </div>

            {/* Main Item Stand / Display with 3D shadow depth */}
            <div className="mt-8 relative z-10 flex flex-col items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  initial={{ y: -60, opacity: 0, scale: 0.5, rotate: -15 }}
                  animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ y: 60, opacity: 0, scale: 0.5, rotate: 15 }}
                  transition={{ type: "spring", stiffness: 240, damping: 20 }}
                  className="flex flex-col items-center cursor-pointer"
                >
                  {/* The 3D Render element itself */}
                  <div className="transform hover:scale-110 active:scale-95 transition-transform duration-200">
                    {item.render3D()}
                  </div>

                  {/* 3D Item Shadow ellipse below */}
                  <div className="w-16 h-2 bg-slate-900/15 rounded-full mx-auto blur-[1.5px] mt-1" />

                  {/* High contrast label description box */}
                  <div className="bg-emerald-900/90 text-white font-extrabold text-[11px] px-3 py-1 rounded-full border border-emerald-700/80 shadow-md mt-3 tracking-wide">
                    {item.name}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Instant visual feedback sparkles */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    key={feedback.key}
                    initial={{ scale: 0, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1.4, opacity: 1, rotate: 0 }}
                    exit={{ scale: 2.2, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`absolute inset-0 flex items-center justify-center text-8xl font-black pointer-events-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]`}
                  >
                    {feedback.ok ? (
                      <span className="text-emerald-500 fill-current">✓</span>
                    ) : (
                      <span className="text-rose-600">✗</span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Description tooltip bar */}
            <div className="text-[10px] text-slate-500/80 font-bold bg-white/70 px-3 py-0.5 rounded-full border border-slate-100 z-10 select-none">
              Karakteristik: {item.description}
            </div>
          </div>

          {/* Satisfying Bouncy 3D Action Choice Buttons */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <motion.button
              whileHover={{ y: -4 }}
              whileTap={{ y: 2 }}
              onClick={() => answer("organik")}
              className="bg-gradient-to-b from-emerald-500 to-emerald-700 text-white rounded-[24px] py-5 sm:py-6 shadow-[0_8px_0_#065f46] flex flex-col items-center justify-center gap-1 border-2 border-emerald-400 active:shadow-none active:translate-y-[8px] transition-all cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <svg
                className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-md mb-0.5 sm:mb-1"
                viewBox="0 0 100 100"
                fill="none"
              >
                <path
                  d="M50 15 C45 30 20 40 22 55 C24 70 42 75 50 85 C58 75 76 70 78 55 C80 40 55 30 50 15 Z"
                  fill="#4ade80"
                  stroke="#166534"
                  strokeWidth="3"
                />
                <path
                  d="M50 15 L50 80 M50 35 L35 48 M50 50 L30 65 M50 42 L65 52 M50 58 L70 70"
                  stroke="#166534"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-black text-xs sm:text-lg tracking-wider text-emerald-50">
                ORGANIK
              </span>
              <span className="text-[8px] sm:text-[10px] uppercase font-bold text-emerald-200 tracking-wider mt-0.5 leading-none text-center px-1">
                Sisa Alam
              </span>
            </motion.button>
            <motion.button
              whileHover={{ y: -4 }}
              whileTap={{ y: 2 }}
              onClick={() => answer("anorganik")}
              className="bg-gradient-to-b from-sky-500 to-sky-700 text-white rounded-[24px] py-5 sm:py-6 shadow-[0_8px_0_#0369a1] flex flex-col items-center justify-center gap-1 border-2 border-sky-400 active:shadow-none active:translate-y-[8px] transition-all cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <svg
                className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-md mb-0.5 sm:mb-1"
                viewBox="0 0 100 100"
                fill="none"
              >
                <path
                  d="M50 15 L65 35 L55 35 C55 45 45 55 35 55 L35 48 C42 48 48 42 48 35 L38 35 Z"
                  fill="#7dd3fc"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                />
                <path
                  d="M50 85 L35 65 L45 65 C45 55 55 45 65 45 L65 52 C58 52 52 58 52 65 L62 65 Z"
                  fill="#38bdf8"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                />
                <path
                  d="M25 50 L40 30 L40 40 C50 40 60 50 60 60 L53 60 C53 53 47 47 40 47 L40 57 Z"
                  fill="#0ea5e9"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                />
              </svg>
              <span className="font-black text-xs sm:text-lg tracking-wider text-sky-50">
                ANORGANIK
              </span>
              <span className="text-[8px] sm:text-[10px] uppercase font-bold text-sky-200 tracking-wider mt-0.5 leading-none text-center px-1">
                Kering/Keras
              </span>
            </motion.button>
            <motion.button
              whileHover={{ y: -4 }}
              whileTap={{ y: 2 }}
              onClick={() => answer("B3")}
              className="bg-gradient-to-b from-rose-500 to-rose-700 text-white rounded-[24px] py-5 sm:py-6 shadow-[0_8px_0_#9f1239] flex flex-col items-center justify-center gap-1 border-2 border-rose-400 active:shadow-none active:translate-y-[8px] transition-all cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <svg
                className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-md mb-0.5 sm:mb-1"
                viewBox="0 0 100 100"
                fill="none"
              >
                <polygon
                  points="50,15 90,80 10,80"
                  fill="#facc15"
                  stroke="#a16207"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <rect x="46" y="35" width="8" height="25" rx="3" fill="#000" />
                <circle cx="50" cy="70" r="4.5" fill="#000" />
              </svg>
              <span className="font-black text-xs sm:text-lg tracking-wider text-rose-50">
                B3
              </span>
              <span className="text-[8px] sm:text-[10px] uppercase font-bold text-rose-200 tracking-wider mt-0.5 leading-none text-center px-1">
                Kimia/Bahaya
              </span>
            </motion.button>
          </div>
        </>
      ) : (
        /* Completed Victory Screen of Game */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 relative z-10 max-w-md mx-auto bg-white/95 border-4 border-emerald-300 rounded-[36px] p-6 shadow-2xl"
        >
          <div className="w-24 h-24 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto mb-4 border-4 border-amber-300 animate-bounce">
            <Trophy size={48} className="fill-amber-400 text-amber-500" />
          </div>
          <h2 className="text-2xl font-black text-emerald-950 mb-1">
            Balapan Selesai!
          </h2>
          <p className="text-slate-600 font-bold text-sm mb-6">
            Kerja luar biasa! Kamu sudah membantu Sowie memilah sampah di atas
            sabuk berjalan.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 text-center">
              <span className="text-xs text-emerald-800 font-extrabold uppercase">
                Skor Akhir
              </span>
              <p className="text-3xl font-black text-emerald-600 mt-1">
                ⭐ {score}
              </p>
            </div>
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 text-center">
              <span className="text-xs text-amber-800 font-extrabold uppercase">
                Combo Maksimal
              </span>
              <p className="text-3xl font-black text-amber-600 mt-1">
                🔥 x{highCombo}
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl py-3.5 px-6 flex flex-col items-center mb-6">
            <span className="text-emerald-800 font-black text-xs uppercase tracking-wider">
              Total Reward Terkirim:
            </span>
            <span className="text-3xl font-black text-teal-600 flex items-center gap-1 mt-1 font-mono">
              +{score * 5} XP
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={reset}
              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl transition-all shadow-[0_6px_0_#047857] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 text-sm"
            >
              <RotateCcw size={16} strokeWidth={2.5} /> Main Lagi
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black py-4 rounded-2xl border-2 border-slate-200 transition-all shadow-[0_4px_0_#cbd5e1] active:translate-y-1 active:shadow-none text-sm"
            >
              Udah, Selesai
            </button>
          </div>
        </motion.div>
      )}

      {/* Styled inline animation css rule safely inserted */}
      <style>{`
        .bg-stripes-pattern {
          background-image: linear-gradient(45deg, #1e293b 25%, transparent 25%, transparent 50%, #1e293b 50%, #1e293b 75%, transparent 75%, transparent);
          background-size: 30px 30px;
        }
        @keyframes movingstripes {
          from { background-position: 0 0; }
          to { background-position: 60px 0; }
        }
        .animate-moving-stripes {
          animation: movingstripes 1.2s linear infinite;
        }
      `}</style>
    </div>
  );
}
