import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Trophy,
  AlertTriangle,
  AlertCircle,
  Heart,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useStore } from "../../store";
import { playSFX } from "../../utils/sfx";
import * as THREE from "three";
import SignatureCanvas from "react-signature-canvas";
import { db } from "../../../lib/firebase/firebase";
import { collection, addDoc } from "firebase/firestore";

type LevelId = 1 | 2 | 3 | 4;

interface PerjalananEcoHeroProps {
  onClose: () => void;
}

export function PerjalananEcoHero({ onClose }: PerjalananEcoHeroProps) {
  const { setTab } = useStore();
  const [level, setLevel] = useState<LevelId>(1);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);

  const handleWrong = () => {
    if (lives > 1) {
      setLives((p) => p - 1);
    } else {
      setLives(0);
      setGameOver(true);
    }
  };

  const restartGame = () => {
    setLevel(1);
    setScore(0);
    setLives(3);
    setGameOver(false);
  };

  if (gameOver) {
    return (
      <div className="fixed inset-0 z-[999] bg-slate-900 font-sans flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-slate-800 border-4 border-red-500 rounded-[40px] p-10 max-w-lg text-center shadow-[0_0_100px_rgba(239,68,68,0.4)]"
        >
          <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart size={48} className="text-red-500 fill-red-500" />
            <div className="absolute w-24 h-2 h-1 bg-red-600 rotate-45" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4">GAME OVER</h2>
          <p className="text-xl text-slate-300 mb-8">
            Nyawa kamu telah habis. Jangan menyerah, ayo belajar lagi dan
            selamatkan bumi!
          </p>
          <button
            onClick={restartGame}
            className="w-full bg-white text-slate-900 py-4 rounded-full font-black text-xl hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <RotateCcw /> MULAI DARI LEVEL 1
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[999] bg-slate-950 overflow-hidden font-sans">
      {/* Absolute Header HUD */}
      <div className="absolute top-4 right-4 z-50 flex items-center gap-2">
        <button
          onClick={restartGame}
          className="bg-emerald-500/80 hover:bg-emerald-500 backdrop-blur-md px-4 py-2 rounded-full text-white transition-colors border border-emerald-400 font-bold flex items-center gap-1.5 shadow-md"
          style={{ fontSize: 13 }}
        >
          <RotateCcw size={16} /> Ulangi
        </button>
        <button
          onClick={onClose}
          className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-2.5 rounded-full text-white/80 transition-colors border border-white/20 flex items-center justify-center shadow-md cursor-pointer"
        >
          <X size={20} />
        </button>
      </div>

      <div className="absolute top-4 left-4 z-50 flex items-center gap-4">
        <div className="bg-slate-900/80 backdrop-blur-md px-5 py-2.5 rounded-full text-white border border-slate-700 font-bold flex items-center gap-2 shadow-lg">
          <span>LEVEL {level}</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-300 ml-1">
            {level === 1 && "Taman Sekolah (3D)"}
            {level === 2 && "Zona Bahaya B3 (3D)"}
            {level === 3 && "Krisis Sungai (3D)"}
            {level === 4 && "Lab Daur Ulang"}
          </span>
        </div>
        <div className="bg-amber-500/20 backdrop-blur-md px-4 py-2.5 rounded-full text-amber-400 border border-amber-550/30 font-black flex items-center gap-2 shadow-lg">
          <Trophy size={18} />
          {score} XP
        </div>
        <div className="bg-red-500/20 backdrop-blur-md px-4 py-2.5 rounded-full border border-red-550/30 flex items-center gap-1.5 shadow-lg">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={i <= lives ? { scale: [1, 1.2, 1] } : { opacity: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <Heart
                size={20}
                className={
                  i <= lives ? "text-red-500 fill-red-500" : "text-slate-500"
                }
              />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {level === 1 && (
          <Level1Taman
            key="lv1"
            onNext={() => setLevel(2)}
            onScore={(s) => setScore((p) => p + s)}
            onWrong={handleWrong}
          />
        )}
        {level === 2 && (
          <Level2ZonaB3
            key="lv2"
            onNext={() => setLevel(3)}
            onScore={(s) => setScore((p) => p + s)}
            onWrong={handleWrong}
          />
        )}
        {level === 3 && (
          <Level3KrisisSungai
            key="lv3"
            onNext={() => setLevel(4)}
            onScore={(s) => setScore((p) => p + s)}
            onWrong={handleWrong}
          />
        )}
        {level === 4 && (
          <Level4Lab
            key="lv4"
            onFinish={() => {
              onClose();
              setTab("galeri");
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// =============================================================
// LEVEL 1: TAMAN SEKOLAH (WebGL 3D Falling Items)
// =============================================================
function Level1Taman({
  onNext,
  onScore,
  onWrong,
}: {
  onNext: () => void;
  onScore: (s: number) => void;
  onWrong: () => void;
}) {
  const [gameState, setGameState] = useState<
    "intro" | "playing" | "matching" | "typing"
  >("intro");
  const [caughtOrganic, setCaughtOrganic] = useState(0);
  const [typedText, setTypedText] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Use refs to bridge state to ThreeJS loop
  const caughtOrganicRef = useRef(0);
  const gameStateRef = useRef(gameState);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    if (gameState !== "playing" || !canvasRef.current || !containerRef.current)
      return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Initial 3D Assets
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xa5f3fc); // Cozy Sky Blue
    scene.fog = new THREE.FogExp2(0xa5f3fc, 0.02);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 10, 20);
    camera.lookAt(0, 2, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfffbeb, 0.9);
    dirLight.position.set(10, 25, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // 3D Grass Land
    const grassGeo = new THREE.PlaneGeometry(100, 100);
    const grassMat = new THREE.MeshPhongMaterial({
      color: 0x10b981,
      flatShading: true,
    }); // Emerald grass
    const grass = new THREE.Mesh(grassGeo, grassMat);
    grass.rotation.x = -Math.PI / 2;
    grass.receiveShadow = true;
    scene.add(grass);

    // Little Cozy low-poly trees in the distant background
    const createCozyTree = (tx: number, tz: number) => {
      const treeGroup = new THREE.Group();

      const trunkGeo = new THREE.CylinderGeometry(0.3, 0.5, 4, 6);
      const trunkMat = new THREE.MeshPhongMaterial({ color: 0x78350f }); // Brown Wood
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 2;
      treeGroup.add(trunk);

      const leafGeo = new THREE.ConeGeometry(2, 4, 6);
      const leafMat = new THREE.MeshPhongMaterial({ color: 0x047857 }); // Forest Green
      const leaves = new THREE.Mesh(leafGeo, leafMat);
      leaves.position.y = 4.5;
      treeGroup.add(leaves);

      treeGroup.position.set(tx, 0, tz);
      scene.add(treeGroup);
    };

    // Plant trees at back
    for (let i = -6; i <= 6; i++) {
      if (i !== 0) createCozyTree(i * 4, -12);
    }

    // 3D Basket (The Collector)
    // Cylinder geometry with rim for collector
    const basketGroup = new THREE.Group();
    const basketGeo = new THREE.CylinderGeometry(2, 1.6, 2.5, 8);
    const basketMat = new THREE.MeshPhongMaterial({
      color: 0x10b981,
      flatShading: true,
    }); // Organic green collector
    const basketMesh = new THREE.Mesh(basketGeo, basketMat);
    basketMesh.position.y = 1.25;
    basketGroup.add(basketMesh);

    // Dark interior collector rim
    const rGeo = new THREE.TorusGeometry(1.9, 0.15, 6, 12);
    const rMat = new THREE.MeshPhongMaterial({ color: 0x059669 });
    const rim = new THREE.Mesh(rGeo, rMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 2.5;
    basketGroup.add(rim);

    // Basket starts at center
    basketGroup.position.set(0, 0, 4);
    scene.add(basketGroup);

    // Tracking active falling meshes
    interface Trash3D {
      mesh: THREE.Group;
      type: "organik" | "anorganik" | "b3";
      label: string;
      speed: number;
    }
    const trashList: Trash3D[] = [];

    // Spawning items pool
    const itemConfig = [
      { type: "organik", color: 0xef4444, shape: "apple", label: "Sisa Apel" },
      { type: "organik", color: 0xf59e0b, shape: "leaf", label: "Daun Kering" },
      { type: "organik", color: 0x22c55e, shape: "veggie", label: "Sayuran" },
      {
        type: "anorganik",
        color: 0x3b82f6,
        shape: "bottle",
        label: "Botol Plastik",
      },
      { type: "b3", color: 0xa855f7, shape: "battery", label: "Baterai Bekas" },
    ];

    const spawn3DTrashItem = () => {
      const conf = itemConfig[Math.floor(Math.random() * itemConfig.length)];
      const grp = new THREE.Group();

      let mainMesh: THREE.Mesh;
      if (conf.shape === "apple") {
        mainMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.7, 8, 8),
          new THREE.MeshPhongMaterial({ color: conf.color, flatShading: true }),
        );
        // stem stem
        const stem = new THREE.Mesh(
          new THREE.BoxGeometry(0.15, 0.4, 0.15),
          new THREE.MeshPhongMaterial({ color: 0x78350f }),
        );
        stem.position.y = 0.8;
        grp.add(stem);
      } else if (conf.shape === "leaf") {
        mainMesh = new THREE.Mesh(
          new THREE.ConeGeometry(0.6, 1.2, 5),
          new THREE.MeshPhongMaterial({ color: conf.color, flatShading: true }),
        );
      } else if (conf.shape === "veggie") {
        mainMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.4, 0.4, 1.2, 6),
          new THREE.MeshPhongMaterial({ color: conf.color, flatShading: true }),
        );
      } else if (conf.shape === "bottle") {
        mainMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.3, 0.35, 1.4, 6),
          new THREE.MeshPhongMaterial({
            color: conf.color,
            transparent: true,
            opacity: 0.85,
          }),
        );
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.15, 0.15, 0.25, 6),
          new THREE.MeshPhongMaterial({ color: 0xffffff }),
        );
        cap.position.y = 0.825;
        grp.add(cap);
      } else {
        // battery
        mainMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.35, 1.2, 6),
          new THREE.MeshPhongMaterial({ color: conf.color, flatShading: true }),
        );
        const tip = new THREE.Mesh(
          new THREE.CylinderGeometry(0.15, 0.15, 0.15, 6),
          new THREE.MeshPhongMaterial({ color: 0xfacc15 }),
        );
        tip.position.y = 0.655;
        grp.add(tip);
      }

      grp.add(mainMesh);
      grp.position.set(
        (Math.random() - 0.5) * 16, // Spawn range
        15,
        4, // Drop directly along z-aligned lane of the basket
      );
      scene.add(grp);

      trashList.push({
        mesh: grp,
        type: conf.type as any,
        label: conf.label,
        speed: 0.12 + Math.random() * 0.08,
      });
    };

    let spawnTimer = 0;

    // Movement Target Mapping
    let basketTargetX = 0;
    const handleMove = (e: any) => {
      const rect = containerRef.current!.getBoundingClientRect();
      let clientX = e.clientX;
      if (e.touches && e.touches.length > 0) clientX = e.touches[0].clientX;
      const progress = (clientX - rect.left) / rect.width;
      // Map progress 0..1 to -10..10 space
      basketTargetX = (progress - 0.5) * 20;
    };

    containerRef.current.addEventListener("mousemove", handleMove);
    containerRef.current.addEventListener("touchmove", handleMove);
    containerRef.current.addEventListener("touchstart", handleMove);

    // Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      if (gameStateRef.current !== "playing") return;
      animationId = requestAnimationFrame(animate);

      const delta = clock.getDelta();

      // Smooth move the basket towards target x
      basketGroup.position.x += (basketTargetX - basketGroup.position.x) * 0.22;
      basketGroup.position.x = Math.max(
        -10,
        Math.min(10, basketGroup.position.x),
      );

      // Spawn manager
      spawnTimer += delta;
      if (spawnTimer > 1.25) {
        spawn3DTrashItem();
        spawnTimer = 0;
      }

      // Update falling items
      for (let i = trashList.length - 1; i >= 0; i--) {
        const item = trashList[i];
        item.mesh.position.y -= item.speed;
        item.mesh.rotation.x += 0.01;
        item.mesh.rotation.y += 0.02;

        // Catch logic
        if (item.mesh.position.y <= 2.2 && item.mesh.position.y >= 0.8) {
          const dist = Math.abs(item.mesh.position.x - basketGroup.position.x);
          if (dist < 2.0) {
            // Caught!
            scene.remove(item.mesh);
            trashList.splice(i, 1);

            if (item.type === "organik") {
              playSFX("correct");
              onScore(20);
              caughtOrganicRef.current += 1;
              setCaughtOrganic(caughtOrganicRef.current);

              if (caughtOrganicRef.current >= 5) {
                setGameState("matching");
              }
            } else {
              playSFX("wrong");
              onWrong();
            }
            continue;
          }
        }

        // Out of bounds on ground
        if (item.mesh.position.y < 0.2) {
          scene.remove(item.mesh);
          trashList.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanups
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      if (containerRef.current) {
        containerRef.current.removeEventListener("mousemove", handleMove);
        containerRef.current.removeEventListener("touchmove", handleMove);
        containerRef.current.removeEventListener("touchstart", handleMove);
      }
      renderer.dispose();
    };
  }, [gameState]);

  const handleMatchingDone = () => {
    setGameState("typing");
  };

  const handleTypingSubmit = () => {
    if (typedText.trim().length < 5) {
      alert(
        "Tuliskan barang organik apa saja yang berhasil kamu tangkap tadi!",
      );
      return;
    }
    onScore(100);
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center p-0"
      ref={containerRef}
    >
      {/* 3D WebGL render port */}
      {gameState === "playing" && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />
      )}

      {gameState === "intro" && (
        <div className="bg-white/95 backdrop-blur-md p-8 rounded-3xl text-center max-w-lg shadow-2xl z-50 border-4 border-emerald-400">
          <div className="text-6xl mb-3">🍃</div>
          <h2 className="text-3xl font-black text-emerald-700 mb-4">
            Hujan Sampah Organik!
          </h2>
          <p className="text-slate-600 font-bold mb-6 text-sm leading-relaxed">
            Tangkap sampah organik (Sisa Apel, Daun Kering, Sisa Sayuran) ke
            dalam tong sampah 3D Organik berwarna hijau.
            <br />
            <br />
            Gunakan mouse atau geser jarimu di layar!
            <br />
            Hati-hati! <b>JANGAN</b> menangkap sampah Anorganik atau B3!
          </p>
          <button
            onClick={() => setGameState("playing")}
            className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 transition-all text-white px-8 py-3 rounded-full font-black text-lg shadow-lg shadow-emerald-500/20"
          >
            Mulai Kumpulkan (3D)
          </button>
        </div>
      )}

      {gameState === "playing" && (
        <div className="absolute top-24 left-4 bg-slate-900/90 backdrop-blur p-4 rounded-2xl font-black text-white text-lg shadow-lg border border-slate-700 z-40">
          <span className="text-emerald-400">ORGANIK TERKUMPUL:</span>{" "}
          {caughtOrganic} / 5
        </div>
      )}

      {gameState === "matching" && (
        <MatchingMiniGame
          onComplete={handleMatchingDone}
          onScore={onScore}
          onWrong={onWrong}
        />
      )}

      {gameState === "typing" && (
        <div className="bg-white/95 backdrop-blur-xl p-8 rounded-[40px] text-center max-w-2xl shadow-2xl z-50 border-4 border-emerald-400 m-4">
          <div className="text-5xl mb-3">⭐</div>
          <h2 className="text-3xl font-black text-emerald-700 mb-4">
            Misi Pengumpulan Selesai!
          </h2>
          <p className="text-sm text-slate-600 font-bold mb-5 leading-relaxed">
            Hebat sekali! Sampah organik berhasil dipisahkan. Sebagai pembuktian
            pemahaman, diskusikan:
            <br />
            <br />
            <strong>
              Sebutkan benda/sampah organik apa saja yang tadi berhasil kamu
              tangkap dalam 3D?
            </strong>
          </p>

          <textarea
            value={typedText}
            onChange={(e) => setTypedText(e.target.value)}
            className="w-full h-28 p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:outline-none focus:border-emerald-500 text-slate-800 text-sm resize-none mb-5 font-semibold"
            placeholder="Tulis jawabanmu di sini..."
          />

          <button
            onClick={handleTypingSubmit}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-2xl font-black text-base active:scale-95 transition-all shadow-lg"
          >
            SIMPAN & LANJUT LEVEL 2
          </button>
        </div>
      )}
    </motion.div>
  );
}

// -------------------------------------------------------------
// Level 1: Matching Mini-Game Inside Level 1
// -------------------------------------------------------------
function MatchingMiniGame({ onComplete, onScore, onWrong }: any) {
  const [lines, setLines] = useState<{ from: string; to: string }[]>([]);
  const [dragging, setDragging] = useState<string | null>(null);

  const leftItems = [
    { id: "L1", emoji: "🍎", label: "Sisa Apel", type: "organik" },
    { id: "L2", emoji: "🛍️", label: "Kantong Plastik", type: "anorganik" },
    { id: "L3", emoji: "🔋", label: "Baterai", type: "b3" },
  ];
  const rightItems = [
    { id: "R1", label: "Tong B3", type: "b3", color: "bg-red-500" },
    {
      id: "R2",
      label: "Tong Organik",
      type: "organik",
      color: "bg-emerald-500",
    },
    {
      id: "R3",
      label: "Tong Anorganik",
      type: "anorganik",
      color: "bg-yellow-400",
    },
  ];

  const handleDrop = (leftId: string, rightId: string) => {
    const leftItem = leftItems.find((i) => i.id === leftId);
    const rightItem = rightItems.find((i) => i.id === rightId);
    if (!leftItem || !rightItem) return;

    if (leftItem.type === rightItem.type) {
      playSFX("correct");
      onScore(50);
      setLines((p) => {
        const nr = [...p, { from: leftId, to: rightId }];
        if (nr.length === 3) {
          setTimeout(() => onComplete(), 1500);
        }
        return nr;
      });
    } else {
      playSFX("wrong");
      onWrong();
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-xl bg-white rounded-[40px] p-8 shadow-2xl relative border-4 border-emerald-400"
      >
        <h2 className="text-2xl font-black text-center text-slate-800 mb-6">
          Cocokkan Sampah ke Tong yang Benar!
        </h2>

        <div className="flex justify-between items-center relative h-80 px-4">
          {/* Left items draggable simulation */}
          <div className="flex flex-col justify-between h-full space-y-3 z-10">
            {leftItems.map((item) => {
              const matched = lines.find((l) => l.from === item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    // Quick-matching helper on click
                    if (matched) return;
                    // Auto match simple trigger for easier friendly UX
                    let rTarget = "R1";
                    if (item.type === "organik") rTarget = "R2";
                    else if (item.type === "anorganik") rTarget = "R3";
                    handleDrop(item.id, rTarget);
                  }}
                  className={`w-36 bg-slate-50 p-3 rounded-2xl border-2 hover:bg-slate-100 ${matched ? "border-emerald-500 opacity-45" : "border-slate-200 cursor-pointer"} flex items-center shadow-md relative transition-all`}
                >
                  <span className="text-2xl mr-2">{item.emoji}</span>
                  <span className="font-extrabold text-xs text-slate-700">
                    {item.label}
                  </span>
                  {matched && (
                    <div className="absolute -right-10 w-10 h-1 bg-emerald-400" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="text-slate-350 flex flex-col justify-center items-center font-bold text-[11px] max-w-[80px] text-center">
            <span>KLIK UNTUK COCOKKAN</span>
            <span className="text-lg animate-pulse mt-0.5">➔</span>
          </div>

          {/* Right Targets */}
          <div className="flex flex-col justify-between h-full space-y-3 z-10">
            {rightItems.map((item) => {
              const matched = lines.find((l) => l.to === item.id);
              return (
                <div
                  key={item.id}
                  className={`w-36 ${item.color} p-4 rounded-2xl border-2 border-white shadow-md flex items-center justify-center text-white font-black text-sm transition-all ${matched ? "ring-4 ring-emerald-400 scale-[1.03]" : "opacity-80"}`}
                >
                  {item.label}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// =============================================================
// LEVEL 2: ZONA BAHAYA B3 (WebGL 3D Interactive Room + Quiz)
// =============================================================
function Level2ZonaB3({
  onNext,
  onScore,
  onWrong,
}: {
  onNext: () => void;
  onScore: (s: number) => void;
  onWrong: () => void;
}) {
  const [items, setItems] = useState([
    { id: "baterai", label: "Baterai", visible: true },
    { id: "kaleng", label: "Aerosol", visible: true },
  ]);
  const [activeQuiz, setActiveQuiz] = useState<any>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync state refs for loop
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a); // Deep dark scientific lab tone

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Dark ambient light
    const ambient = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambient);

    // Spotlight acting as player's flashlight that tracks mouse coordinates
    const flashlight = new THREE.SpotLight(
      0xfffae0,
      10,
      20,
      Math.PI / 8,
      0.5,
      1,
    );
    flashlight.position.set(0, 4, 10);
    scene.add(flashlight);

    // Target for flashlight
    const lightTarget = new THREE.Object3D();
    scene.add(lightTarget);
    flashlight.target = lightTarget;

    // Cozy lab workbench shelf table
    const tableGeo = new THREE.BoxGeometry(10, 0.6, 3);
    const tableMat = new THREE.MeshPhongMaterial({
      color: 0x475569,
      flatShading: true,
    }); // Dark workspace slab
    const shelf = new THREE.Mesh(tableGeo, tableMat);
    shelf.position.set(0, -2, 0);
    scene.add(shelf);

    // 3D battery item
    const batGroup = new THREE.Group();
    const bBodyGeo = new THREE.CylinderGeometry(0.5, 0.5, 1.6, 8);
    const bBodyMat = new THREE.MeshPhongMaterial({
      color: 0x64748b,
      emissive: 0x111111,
    });
    const bBody = new THREE.Mesh(bBodyGeo, bBodyMat);
    batGroup.add(bBody);

    const bCapGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.25, 8);
    const bCapMat = new THREE.MeshPhongMaterial({ color: 0xeab308 }); // Orange top cap
    const bCap = new THREE.Mesh(bCapGeo, bCapMat);
    bCap.position.y = 0.9;
    batGroup.add(bCap);

    batGroup.position.set(-2.5, -0.8, 0);
    scene.add(batGroup);

    // 3D Aerosol Can item
    const canGroup = new THREE.Group();
    const canBodyGeo = new THREE.CylinderGeometry(0.6, 0.6, 1.8, 8);
    const canBodyMat = new THREE.MeshPhongMaterial({
      color: 0xef4444,
      emissive: 0x221111,
    }); // Dangerous Red
    const canBody = new THREE.Mesh(canBodyGeo, canBodyMat);
    canGroup.add(canBody);

    const canCapGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.3, 8);
    const canCapMat = new THREE.MeshPhongMaterial({ color: 0xd9f99d }); // Luminous spray tip
    const canCap = new THREE.Mesh(canCapGeo, canCapMat);
    canCap.position.y = 1.0;
    canGroup.add(canCap);

    canGroup.position.set(2.5, -0.7, 0);
    scene.add(canGroup);

    // Flashlight mouse position tracker
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: any) => {
      const rect = containerRef.current!.getBoundingClientRect();
      const pointerX = e.clientX || (e.touches && e.touches[0].clientX);
      const pointerY = e.clientY || (e.touches && e.touches[0].clientY);

      if (!pointerX || !pointerY) return;

      mouse.x = ((pointerX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((pointerY - rect.top) / rect.height) * 2 + 1;

      // Map ray light point in coordinates
      lightTarget.position.set(mouse.x * 6, mouse.y * 4, 0);
      flashlight.position.x = mouse.x * 3;
    };

    const handlePointerClick = (e: any) => {
      // Cast ray to check hit on battery or can B3
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(scene.children, true);

      let hitId: string | null = null;
      for (const hit of intersects) {
        let parent: THREE.Object3D | null = hit.object;
        while (parent && parent !== scene) {
          if (parent === batGroup && itemsRef.current[0].visible) {
            hitId = "baterai";
            break;
          }
          if (parent === canGroup && itemsRef.current[1].visible) {
            hitId = "kaleng";
            break;
          }
          parent = parent.parent;
        }
        if (hitId) break;
      }

      if (hitId) {
        if (hitId === "baterai") {
          setActiveQuiz({
            title: "BAHAYA! Deteksi Baterai Bekas!",
            question:
              "Mengapa baterai bocor sangat dilarang dikubur begitu saja di tanah lingkungan sekolah?",
            options: [
              "Baterai bisa merembes mengalirkan listrik bertegangan tinggi.",
              "Logam berat (kadmium, timbal) yang bocor meracuni mikroorganisme sirkulasi tanah dan mencemari air minum.",
              "Penguburan membuat baterai meledak menghasilkan emas murni.",
            ],
            correct: 1,
            danger: true,
          });
        } else if (hitId === "kaleng") {
          setActiveQuiz({
            title: "Awas! Kaleng Logam Bertekanan!",
            question:
              "Apa risiko bahaya jika kaleng aerosol bekas pengharum ruangan dibakar langsung bersama sampah daun?",
            options: [
              "Perbedaan panas tinggi memicu peningkatan tekanan gas sisa di dalam kaleng hingga meledak berbahaya.",
              "Udaranya akan otomatis beraroma segar seperti wangi aslinya.",
              "Kaleng melebur meleleh menyuburkan kesuburan mineral daun.",
            ],
            correct: 0,
            danger: true,
          });
        }
      }
    };

    containerRef.current.addEventListener("mousemove", handlePointerMove);
    containerRef.current.addEventListener("touchmove", handlePointerMove);
    containerRef.current.addEventListener("click", handlePointerClick);

    // Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Rotate items slightly
      if (itemsRef.current[0].visible) {
        batGroup.rotation.y += 0.015;
        // Float
        batGroup.position.y = -0.8 + Math.sin(Date.now() * 0.002) * 0.15;
      } else {
        batGroup.scale.set(0, 0, 0); // Hide
      }

      if (itemsRef.current[1].visible) {
        canGroup.rotation.y -= 0.012;
        // Float
        canGroup.position.y = -0.7 + Math.cos(Date.now() * 0.0025) * 0.15;
      } else {
        canGroup.scale.set(0, 0, 0); // Hide
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      if (containerRef.current) {
        containerRef.current.removeEventListener(
          "mousemove",
          handlePointerMove,
        );
        containerRef.current.removeEventListener(
          "touchmove",
          handlePointerMove,
        );
        containerRef.current.removeEventListener("click", handlePointerClick);
      }
      renderer.dispose();
    };
  }, [items]);

  const answerQuiz = (optIndex: number) => {
    if (activeQuiz.correct === optIndex) {
      onScore(150);
      const isBat = activeQuiz.title.includes("Baterai");

      const nextItems = items.map((i) =>
        i.id === (isBat ? "baterai" : "kaleng") ? { ...i, visible: false } : i,
      );
      setItems(nextItems);
      setActiveQuiz(null);

      // If both completed
      if (nextItems.filter((i) => i.visible).length === 0) {
        setTimeout(() => setShowAnalysis(true), 1200);
      }
    }
  };

  const submitAnalysis = () => {
    onScore(100);
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full relative overflow-hidden"
      ref={containerRef}
    >
      {/* 3D WebGL FLASH LIGHT RENDER */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* TOP HEADER HUD */}
      <div className="absolute top-24 left-4 right-4 text-center pointer-events-none z-10">
        <h3 className="text-white font-extrabold text-xl uppercase tracking-wider drop-shadow-md">
          <AlertCircle className="inline text-yellow-500 mr-2" />
          Arahkan Senter & Sentuh Sampah B3 Berbahaya!
        </h3>
        <p className="text-slate-400 text-xs font-semibold drop-shadow-md mt-1">
          Uji analisismu terhadap racun berbahaya.
        </p>
      </div>

      {activeQuiz && (
        <QuizOverlay
          quiz={activeQuiz}
          onAnswer={answerQuiz}
          onWrong={onWrong}
        />
      )}

      {showAnalysis && (
        <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[40px] p-8 max-w-xl text-center border-4 border-yellow-500 shadow-2xl m-3"
          >
            <div className="text-6xl mb-4">☣️</div>
            <h2 className="text-2xl font-black text-rose-600 mb-4 font-sans">
              Hasil Analisis Terkunci!
            </h2>
            <p className="text-slate-600 font-bold mb-6 text-sm leading-relaxed">
              Tim Sukses! Kalian telah berhasil menganalisis & mensterilkan
              sampah B3 halaman. Mari komitmen:
              <br />
              <br />
              <strong>
                "Apa tindakan paling bijak jika di sekolah kalian menemukan
                sampah baterai bekas?"
              </strong>
            </p>
            <button
              onClick={submitAnalysis}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-full font-black text-base transition-all shadow-md"
            >
              SELESAI & LANJUT KE LEVEL 3 →
            </button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

// =============================================================
// LEVEL 3: KRISIS SUNGAI (WebGL 3D Wavy River Flow + evaluation)
// =============================================================
function Level3KrisisSungai({
  onNext,
  onScore,
  onWrong,
}: {
  onNext: () => void;
  onScore: (s: number) => void;
  onWrong: () => void;
}) {
  const [phase, setPhase] = useState<"crisis" | "discussion">("crisis");
  const [argumentText, setArgumentText] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current || phase !== "crisis")
      return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c4a6e); // Deep River Blue

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 8, 14);
    camera.lookAt(0, 1, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ambLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambLight);

    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.2); // sky blue tint light
    dirLight.position.set(5, 15, 5);
    scene.add(dirLight);

    // River Plane
    const riverGeo = new THREE.PlaneGeometry(30, 30, 20, 20);
    const riverMat = new THREE.MeshPhongMaterial({
      color: 0x0284c7, // Cyan blue river
      flatShading: true,
      shininess: 90,
    });
    const river = new THREE.Mesh(riverGeo, riverMat);
    river.rotation.x = -Math.PI / 2;
    scene.add(river);

    // Flowing logs of wood (Organic) & Plastic Bottles floating
    interface FloatingTrash {
      mesh: THREE.Group;
      type: "kayu" | "plastik";
      offset: number;
    }
    const trashItems: FloatingTrash[] = [];

    const createFloatingLog = (x: number, z: number, offset: number) => {
      const gp = new THREE.Group();
      const logMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.3, 2, 6),
        new THREE.MeshPhongMaterial({ color: 0x78350f, flatShading: true }),
      );
      logMesh.rotation.z = Math.PI / 2 + (Math.random() - 0.5) * 0.4;
      gp.add(logMesh);
      gp.position.set(x, 0.2, z);
      scene.add(gp);
      trashItems.push({ mesh: gp, type: "kayu", offset });
    };

    const createFloatingPlastic = (x: number, z: number, offset: number) => {
      const gp = new THREE.Group();
      const capMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.25, 1, 6),
        new THREE.MeshPhongMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.85,
        }),
      );
      gp.add(capMesh);
      gp.position.set(x, 0.25, z);
      scene.add(gp);
      trashItems.push({ mesh: gp, type: "plastik", offset });
    };

    // Spawn 3 floaters
    createFloatingLog(-2.2, 1, 0);
    createFloatingLog(2.5, -2, 120);
    createFloatingPlastic(-1, -1, 30);
    createFloatingPlastic(1.5, 2, 90);

    // Two big claws (cranes) above
    const crane1 = new THREE.Group(); // Claw left
    const base1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 4, 0.5),
      new THREE.MeshPhongMaterial({ color: 0x475569 }),
    );
    base1.position.y = 2;
    crane1.add(base1);
    const grabber1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.7, 0.5, 6),
      new THREE.MeshPhongMaterial({ color: 0xfacc15 }),
    );
    grabber1.position.y = 0;
    crane1.add(grabber1);
    crane1.position.set(-3, 1, 1);
    scene.add(crane1);

    const crane2 = new THREE.Group(); // Claw right
    const base2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 4, 0.5),
      new THREE.MeshPhongMaterial({ color: 0x475569 }),
    );
    base2.position.y = 2;
    crane2.add(base2);
    const grabber2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.7, 0.5, 6),
      new THREE.MeshPhongMaterial({ color: 0xfacc15 }),
    );
    grabber2.position.y = 0;
    crane2.add(grabber2);
    crane2.position.set(3, 1, -1);
    scene.add(crane2);

    // Animate waveforms
    const posAttribute = riverGeo.attributes.position;
    const vertexCount = posAttribute.count;

    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Rippling river water vertex wave displacement
      for (let i = 0; i < vertexCount; i++) {
        const vx = posAttribute.getX(i);
        const vy = posAttribute.getY(i);

        // Cozy wave displacement
        const zValue =
          Math.sin(vx * 0.4 + time * 1.5) * 0.15 +
          Math.cos(vy * 0.3 + time * 1.8) * 0.12;
        posAttribute.setZ(i, zValue);
      }
      posAttribute.needsUpdate = true;

      // Bobbing floating trash items along waves
      trashItems.forEach((t) => {
        t.mesh.position.y = 0.2 + Math.sin(time * 2.2 + t.offset) * 0.15;
        t.mesh.rotation.x += 0.005;
        t.mesh.rotation.y += 0.007;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
    };
  }, [phase]);

  const handleSubmit = () => {
    if (argumentText.trim().length < 10) {
      alert("Tuliskan argumen ekologis tim kalian minimal 10 karakter ya!");
      return;
    }
    onScore(250);
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full relative overflow-hidden"
      ref={containerRef}
    >
      {phase === "crisis" && (
        <>
          {/* Animated 3D River Wavy Under */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block"
          />

          {/* FLOAT INFO COMPONENT */}
          <div className="absolute inset-x-0 bottom-8 max-w-4xl mx-auto px-4 z-40 text-center">
            <div className="bg-slate-900/90 backdrop-blur-xl border-2 border-cyan-500/30 p-6 md:p-8 rounded-[32px] shadow-2xl">
              <div className="inline-block bg-red-600 text-white font-extrabold px-6 py-1.5 rounded-full text-base animate-pulse ring-4 ring-red-600/20 mb-4">
                <AlertTriangle className="inline mr-2" size={18} /> KRISIS
                BANJIR SUNGAI!
              </div>

              <p className="text-sm md:text-base text-blue-100 font-bold leading-relaxed mb-6">
                Sungai tersumbat oleh dahan kayu dan kemasan plastik bekas.
                Kepedulian lingkungan memerlukan aksi penyelamatan cepat:
                <br />
                <span className="text-yellow-400">
                  Pilihlah: Jenis sampah mana yang harus diselamatkan oleh mesin
                  pencapit 3D lebih dahulu untuk mencegah penyumbatan air
                  ekosistem terparah?
                </span>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setPhase("discussion")}
                  className="bg-sky-500 hover:bg-sky-600 border-b-4 border-sky-700 text-white font-extrabold text-sm py-4 rounded-xl active:translate-y-1 transition-all"
                >
                  ANGKAT PLASTIK DAHULU (3D CAPIT)
                </button>
                <button
                  onClick={() => setPhase("discussion")}
                  className="bg-emerald-600 hover:bg-emerald-700 border-b-4 border-emerald-800 text-white font-extrabold text-sm py-4 rounded-xl active:translate-y-1 transition-all"
                >
                  ANGKAT KAYU DAHULU (3D CAPIT)
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {phase === "discussion" && (
        <div className="absolute inset-0 bg-slate-950/95 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border-2 border-amber-500/30 p-8 rounded-[40px] text-center max-w-xl shadow-2xl w-full m-3"
          >
            <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} className="text-white animate-bounce" />
            </div>
            <h2 className="text-2xl font-black text-white mb-4">
              Tindakan Diamankan!
            </h2>
            <p className="text-slate-300 font-medium leading-relaxed text-sm mb-5">
              Sekarang ketikkan{" "}
              <span className="text-amber-400 font-bold">
                ALASAN EKOLOGIS (ARGUMEN)
              </span>{" "}
              mengapa kalian mengambil tindakan tersebut demi keberlanjutan
              kepedulian lingkungan.
            </p>
            <div className="mb-6">
              <textarea
                value={argumentText}
                onChange={(e) => setArgumentText(e.target.value)}
                className="w-full h-28 p-4 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 text-sm font-semibold resize-none"
                placeholder="Mengapa tindakan tim kalian itu yang terbaik?..."
              />
            </div>
            <button
              onClick={handleSubmit}
              className="w-full bg-amber-400 text-slate-900 py-3 rounded-full font-black text-sm hover:scale-[1.01] active:scale-[0.99] transition-transform"
            >
              UNGGAP ARGUMEN & LANJUT →
            </button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

// =============================================================
// LEVEL 4: LABORATORIUM (Creative Drawing Blueprint Recycle)
// =============================================================
function Level4Lab({ onFinish }: { onFinish: () => void }) {
  const [showCanvas, setShowCanvas] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const sigCanvas = useRef<SignatureCanvas>(null);

  const clearCanvas = () => {
    sigCanvas.current?.clear();
  };

  const handleSimpan = () => {
    if (sigCanvas.current?.isEmpty()) {
      alert("Gambarlah sketsa blueprint terlebih dahulu sebelum menyimpan!");
      return;
    }
    try {
      const canvas = sigCanvas.current?.getTrimmedCanvas();
      if (!canvas) return;
      const finalCanvas = document.createElement("canvas");
      finalCanvas.width = canvas.width;
      finalCanvas.height = canvas.height;
      const ctx = finalCanvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);
        ctx.drawImage(canvas, 0, 0);
      }

      const dataUrl = finalCanvas.toDataURL("image/jpeg", 0.9);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `blueprint-ecohero-${Date.now()}.jpg`;
      link.click();
      setShowSuccess(true);
    } catch (e) {
      console.error(e);
      alert("Gagal mengunduh gambar.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full relative overflow-hidden bg-slate-900 flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #f8fafc, #cbd5e1)",
      }}
    >
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-1000 ${showCanvas ? "opacity-10" : "opacity-100"}`}
      >
        <div
          style={{
            transform: "rotateX(60deg) rotateZ(-30deg)",
            transformStyle: "preserve-3d",
          }}
          className="w-[70vw] h-[50vw] max-w-[600px] max-h-[400px] bg-white rounded-3xl border-[10px] border-slate-300 shadow-2xl relative flex items-center justify-center"
        >
          {/* Hologram 3D Table styling */}
          <div
            className="w-52 h-36 bg-blue-50/70 border border-blue-200 shadow-[0_0_50px_rgba(59,130,246,0.3)] absolute rounded"
            style={{ transform: "translateZ(20px)" }}
          >
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_10px,rgba(59,130,246,0.05)_10px,rgba(59,130,246,0.05)_11px)]" />
            <div
              className="absolute -top-10 left-10 w-12 h-16 bg-blue-400/80 rounded-md shadow-lg"
              style={{ transform: "rotateX(-90deg) translateZ(30px)" }}
            />
            <div
              className="absolute -top-10 left-24 w-10 h-10 bg-amber-400/80 rounded-sm shadow-lg"
              style={{ transform: "rotateX(-90deg) translateZ(20px)" }}
            />
          </div>
        </div>
      </div>

      {!showCanvas && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-xl bg-white/95 backdrop-blur-md p-8 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-slate-200 text-center z-20">
          <h2 className="text-2xl font-black text-slate-800 mb-3 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-blue-600">
            Laboratorium Daur Ulang Mandiri
          </h2>
          <p className="text-sm text-slate-500 font-bold mb-6 leading-relaxed">
            Misi Puncak Eco Hero: Tuangkan kepedulian lingkungan paling inovatif
            yaitu mendesain sistem cetak biru botol & kardus yang akan didaur
            ulang.
          </p>
          <button
            onClick={() => setShowCanvas(true)}
            className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 rounded-full font-black text-lg tracking-widest transition-all shadow-md cursor-pointer"
          >
            BUKA MEJA GAMBAR CETAK BIRU
          </button>
        </div>
      )}

      {showCanvas && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-0 z-50 p-4 md:p-8 flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-lg"
        >
          <div className="w-full max-w-4xl bg-white rounded-[32px] shadow-2xl flex flex-col md:flex-row overflow-hidden border-4 border-slate-300">
            {/* Canvas Area */}
            <div className="flex-1 bg-white relative">
              <div className="absolute top-4 left-4 flex gap-2 z-10">
                <button
                  onClick={clearCanvas}
                  className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold text-xs hover:bg-red-200 transition-colors flex items-center shadow-sm border border-red-200 cursor-pointer"
                >
                  <Trash2 size={13} className="mr-1.5" /> Hapus Semua
                </button>
              </div>
              <div className="w-full h-[55vh] border-b-2 md:border-b-0 md:border-r-2 border-dashed border-slate-300 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] cursor-crosshair">
                <SignatureCanvas
                  ref={sigCanvas}
                  canvasProps={{ className: "w-full h-full" }}
                  penColor="black"
                  backgroundColor="rgba(0,0,0,0)"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="w-full md:w-72 bg-slate-50 p-6 flex flex-col justify-center gap-4">
              <h3 className="font-black text-lg text-slate-800 text-center">
                Blueprint Karya
              </h3>
              <p className="text-slate-500 text-center mb-2 leading-relaxed font-semibold text-xs">
                Ayo gambar sketsa daur ulang karya kalian. Simpan file gambarnya
                lalu upload ke galeri karya kita.
              </p>

              <button
                onClick={handleSimpan}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-black py-4 rounded-xl shadow-md transition-all cursor-pointer"
                style={{ fontSize: 13 }}
              >
                💾 DOWNLOAD BLUEPRINT (JPG)
              </button>

              <button
                onClick={() => onFinish()}
                className="w-full bg-teal-500 hover:bg-teal-600 text-white font-black py-4 rounded-xl shadow-md transition-all cursor-pointer"
                style={{ fontSize: 13 }}
              >
                📤 KE GALERI KARYA →
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex items-center justify-center bg-white/95 backdrop-blur-md p-4"
          >
            <div className="text-center max-w-md bg-white p-8 rounded-3xl border-4 border-teal-500 shadow-2xl">
              <div className="text-6xl mb-4 animate-bounce">🎉</div>
              <h2 className="text-3xl font-black text-teal-600 mb-2">
                Simpan Berhasil!
              </h2>
              <p className="text-sm text-slate-600 font-bold mb-6">
                File Blueprint cetak birumu berhasil diunduh ke komputer!
              </p>
              <button
                onClick={() => {
                  setShowSuccess(false);
                  onFinish();
                }}
                className="bg-teal-500 hover:bg-teal-600 text-white font-black px-10 py-3.5 rounded-full text-base shadow-md cursor-pointer"
              >
                Lanjut ke Galeri Karya
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// =============================================================
// REUSABLE POPUP QUIZ OVERLAY
// =============================================================
function QuizOverlay({
  quiz,
  onAnswer,
  onWrong,
}: {
  quiz: any;
  onAnswer: (optIndex: number) => void;
  onWrong: () => void;
}) {
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const handleAnswer = (idx: number) => {
    if (idx === quiz.correct) {
      playSFX("correct");
      setFeedback("correct");
      setTimeout(() => {
        onAnswer(idx);
      }, 1800);
    } else {
      playSFX("wrong");
      setFeedback("wrong");
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="w-full max-w-lg rounded-3xl p-6 shadow-2xl bg-white border-4 border-rose-500 m-3"
      >
        <h3 className="text-xl font-black mb-3 text-rose-600">{quiz.title}</h3>
        <p className="font-bold text-sm mb-6 leading-relaxed text-slate-700">
          {quiz.question}
        </p>

        <div className="space-y-2.5">
          {quiz.options.map((opt: string, idx: number) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className="w-full text-left p-3.5 rounded-xl border-2 font-bold text-xs transition-all flex gap-3 hover:bg-slate-50 hover:border-slate-400 bg-white text-slate-800 cursor-pointer"
            >
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-slate-200 text-slate-600 font-extrabold">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="pt-0.5 flex-1">{opt}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {feedback === "wrong" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-rose-950/95 z-[100] flex-col p-6 text-center backdrop-blur-lg"
          >
            <div className="text-7xl mb-4">❌</div>
            <h2 className="text-3xl font-black text-white mb-2">
              Jawaban Kurang Tepat
            </h2>
            <p className="text-sm text-rose-200 mb-6 max-w-xs font-semibold">
              Bahaya terdeteksi! Kualitas lingkungan menurun. Kurangi 1 Nyawa.
            </p>
            <button
              onClick={() => {
                setFeedback(null);
                onWrong();
              }}
              className="bg-white text-rose-600 font-black px-8 py-3 rounded-full text-sm hover:scale-105 active:scale-95 transition-transform"
            >
              COBA ULANGI
            </button>
          </motion.div>
        )}

        {feedback === "correct" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-emerald-950/95 z-[100] flex-col p-6 text-center backdrop-blur-lg"
          >
            <div className="text-7xl mb-4 animate-bounce">⭐</div>
            <h2 className="text-3xl font-black text-white mb-2">CEMERLANG!</h2>
            <p className="text-sm text-emerald-250 font-bold max-w-xs">
              Tepat sekali! Solusi tim kamu menyelamatkan masa depan bumi.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
