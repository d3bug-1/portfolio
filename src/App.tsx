import { Component, useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { AmbientBackground } from "./components/layout/AmbientBackground";
import { PageTransition } from "./components/layout/PageTransition";
import { DebugResolveIntro } from "./components/intro/DebugResolveIntro";
import { Dashboard } from "./pages/Dashboard";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { useScrollRestoration } from "./hooks/useScrollRestoration";

const INTRO_SESSION_KEY = "debug-resolve-intro-seen";
let memoryIntroSeen = false;
let initialIntroDecision: boolean | null = null;

function markIntroSeen() {
  memoryIntroSeen = true;
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(INTRO_SESSION_KEY, "1");
  } catch {
    // Fallback to in-memory flag when sessionStorage is unavailable
  }
}

function readInitialIntroActive(): boolean {
  if (typeof window === "undefined") return false;
  if (initialIntroDecision !== null) return initialIntroDecision;

  let reducedMotion = false;
  try {
    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    reducedMotion = false;
  }

  let alreadySeen = memoryIntroSeen;
  try {
    if (sessionStorage.getItem(INTRO_SESSION_KEY)) {
      alreadySeen = true;
    }
  } catch {
    // Use memoryIntroSeen fallback
  }

  const path = window.location.pathname;
  const startedOnHome = path === "/" || path === "/dashboard";

  // Always mark seen for this browser session (even when starting off Home)
  markIntroSeen();

  initialIntroDecision = startedOnHome && !alreadySeen && !reducedMotion;
  return initialIntroDecision;
}

function AppRoutes({
  heroTitleRef,
  hideHeroTitle,
  skipHeroMotion,
}: {
  heroTitleRef: RefObject<HTMLSpanElement | null>;
  hideHeroTitle: boolean;
  skipHeroMotion: boolean;
}) {
  useScrollRestoration();
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Dashboard
                heroTitleRef={heroTitleRef}
                hideHeroTitle={hideHeroTitle}
                skipHeroMotion={skipHeroMotion}
              />
            </PageTransition>
          }
        />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route
          path="/about"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

class IntroErrorBoundary extends Component<
  { onFallback: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onFallback();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function App() {
  const [introActive, setIntroActive] = useState(readInitialIntroActive);
  const [introTravelling, setIntroTravelling] = useState(false);
  const [playedIntro] = useState(introActive);
  const heroTitleRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    document.body.style.overflow = introActive ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introActive]);

  const handleStartTravel = useCallback(() => {
    setIntroTravelling(true);
  }, []);

  const handleFinishIntro = useCallback(() => {
    setIntroTravelling(false);
    setIntroActive(false);
  }, []);

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        {introActive && (
          <IntroErrorBoundary onFallback={handleFinishIntro}>
            <DebugResolveIntro
              targetRef={heroTitleRef}
              onStartTravel={handleStartTravel}
              onFinish={handleFinishIntro}
            />
          </IntroErrorBoundary>
        )}

        <div className="relative min-h-screen flex flex-col">
          <AmbientBackground />
          <Navbar />
          <main id="top" className="flex-1 flex flex-col relative z-[3]">
            <AppRoutes
              heroTitleRef={heroTitleRef}
              hideHeroTitle={introActive && introTravelling}
              skipHeroMotion={playedIntro}
            />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </BrowserRouter>
  );
}
