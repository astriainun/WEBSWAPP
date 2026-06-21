import { useState, useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { WebswapDesktop } from "./components/webswap-desktop";
import { WebswapMobile } from "./components/webswap-mobile";
import { LandingPage } from "./components/landing-page";
import { StoreProvider, useStore } from "./store";
import { StudyPet } from "./components/ui/study-pet";
import { ToastViewport } from "./components/toast-viewport";
import { LangProvider, useLang } from "./lang-context";
import { NavThemeProvider, useNavTheme } from "./nav-theme-context";
import type { TabId } from "./store";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);
  return matches;
}

function AppInner() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [showLanding, setShowLanding] = useState(true);
  const [initialTab, setInitialTab] = useState<TabId>("beranda");
  const { lang, t } = useLang();
  const { musicEnabled, musicTrack, musicVolume, student } = useStore();
  const { theme } = useNavTheme();
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = musicVolume;
      if (musicEnabled) {
        audioRef.current.play().catch(e => console.warn("Audio playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [musicVolume, musicEnabled, musicTrack]);

  const handleEnter = (tab?: string) => {
    if (tab) setInitialTab(tab as TabId);
    setShowLanding(false);
  };

  return (
    <>
      <audio ref={audioRef} loop src={musicTrack} />
      {showLanding ? (
        <>
          <LandingPage onEnter={handleEnter} />
          <StudyPet />
        </>
      ) : (
        <div className={`min-h-screen w-full relative overflow-x-hidden ${student?.kelas === "Guru" ? "theme-blue" : ""}`} style={{ background: theme.pageBgGradient || (student?.kelas === "Guru" ? "linear-gradient(to bottom,#e0f2fe 0%,#f0f9ff 50%,#ffffff 100%)" : "linear-gradient(to bottom,#eaf6e6 0%,#f3faf0 50%,#ffffff 100%)") }}>
          <ToastViewport />
          <StudyPet />
          
          {/* Persistent App Header with Back Button */}
          <div className="sticky top-0 z-[60] backdrop-blur border-b px-4 md:px-6 py-2.5 flex items-center justify-between" style={{ background: theme.cardBg, borderColor: theme.cardBorder }}>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowLanding(true)}
                className="flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
                style={{ fontSize: 14, fontWeight: 600, color: theme.headingColor }}
              >
                <ArrowLeft size={16} /> {lang === 'id' ? 'Kembali' : 'Back'}
              </button>
            </div>
          </div>

          {isMobile ? (
            <WebswapMobile initialTab={initialTab} />
          ) : (
            <WebswapDesktop initialTab={initialTab} />
          )}
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <NavThemeProvider>
        <StoreProvider>
          <AppInner />
        </StoreProvider>
      </NavThemeProvider>
    </LangProvider>
  );
}
