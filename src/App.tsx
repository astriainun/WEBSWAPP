/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { localStorage } from "./app/utils/storage";


const GlowingCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    let animationFrameId: number;
    let targetX = -100;
    let targetY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const updateCursor = () => {
      setPosition((prev) => ({
        x: prev.x + (targetX - prev.x) * 0.2, // Smooth interpolation
        y: prev.y + (targetY - prev.y) * 0.2,
      }));
      // Keep main point sharp
      setExactPosition({ x: targetX, y: targetY });
      animationFrameId = requestAnimationFrame(updateCursor);
    };

    const setExactPosition = (pos: { x: number; y: number }) => {
      const dot = document.getElementById("cursor-dot");
      if (dot) {
        dot.style.transform = `translate(${pos.x}px, ${pos.y}px) -translate-x-1/2 -translate-y-1/2`;
        dot.style.left = `${pos.x}px`;
        dot.style.top = `${pos.y}px`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    animationFrameId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-32 h-32 rounded-full pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 blur-2xl transition-opacity duration-300 hidden md:block"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          background: "rgba(34, 197, 94, 0.15)",
        }}
      />
      <div
        id="cursor-dot"
        className="fixed top-0 left-0 w-4 h-4 bg-green-500/50 rounded-full pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 backdrop-blur-sm hidden md:block"
        style={{
          boxShadow: "0 0 10px 2px rgba(34, 197, 94, 0.3)",
        }}
      />
    </>
  );
};

const LeavesEffect = () => {
  const [leaves, setLeaves] = useState<
    Array<{
      id: number;
      size: number;
      left: number;
      duration: number;
      delay: number;
    }>
  >([]);

  useEffect(() => {
    // Generate leaves only on client to avoid hydration mismatch
    const newLeaves = [...Array(15)].map((_, i) => ({
      id: i,
      size: Math.random() * 15 + 10,
      left: Math.random() * 100,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 5,
    }));
    setLeaves(newLeaves);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      <style>
        {`
          @keyframes fall {
            0% { transform: translate(0, -10vh) rotate(0deg); opacity: 0; }
            10% { opacity: 0.8; }
            80% { opacity: 0.8; }
            100% { transform: translate(60px, 110vh) rotate(360deg); opacity: 0; }
          }
        `}
      </style>

      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute bg-green-500/20 dark:bg-green-400/20 backdrop-blur-sm"
          style={{
            width: `${leaf.size}px`,
            height: `${leaf.size}px`,
            left: `${leaf.left}%`,
            top: `-5%`,
            borderRadius: "0 50% 50% 50%",
            animation: `fall ${leaf.duration}s linear infinite`,
            animationDelay: `${leaf.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    // Determine the initial theme
    // 1. Check local storage
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("webswap-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
      }
      // 2. Or fallback to system (app) theme
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("webswap-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("webswap-theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
    >
      <GlowingCursor />
      <LeavesEffect />
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto border-b border-gray-200 dark:border-gray-800 relative z-20">
        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
          WEBSWAP
        </div>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>

      <main className="flex flex-col items-center justify-center px-6 pt-20 pb-32 max-w-5xl mx-auto text-center h-[calc(100vh-80px)]">
        {/* Transparent or translucent background to ensure text rests on top without an opaque box blocking it */}
        <div className="relative z-10 w-full max-w-4xl mx-auto p-4 sm:p-8 rounded-3xl bg-transparent">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 flex flex-col gap-2">
            <span className="text-gray-900 dark:text-white transition-colors duration-300">
              Jadi Hero
            </span>
            <span className="text-green-600 dark:text-green-400 transition-colors duration-300">
              Lingkungan
            </span>
            <span className="text-gray-900 dark:text-white transition-colors duration-300">
              Bersama WEBSWAP
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed transition-colors duration-300">
            Web Education Based on Sorting Waste and Play
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-green-500/30">
              Mulai Sekarang
            </button>
            <button className="px-8 py-4 bg-transparent dark:text-white border border-gray-300 dark:border-gray-700 hover:border-green-600 hover:text-green-600 dark:hover:border-green-400 dark:hover:text-green-400 rounded-full font-semibold text-lg transition-all">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
