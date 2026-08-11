import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { AmbientBackground } from "./components/layout/AmbientBackground";
import { CustomCursor } from "./components/layout/CustomCursor";
import { PageTransition } from "./components/layout/PageTransition";
import { CinematicIntro } from "./components/intro/CinematicIntro";
import { Dashboard } from "./pages/Dashboard";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { useScrollRestoration } from "./hooks/useScrollRestoration";

const INTRO_SESSION_KEY = "cinematic-intro-seen";

function readIntroPending() {
  if (typeof window === "undefined") return false;
  try {
    return !sessionStorage.getItem(INTRO_SESSION_KEY);
  } catch {
    return true;
  }
}

function AppRoutes() {
  useScrollRestoration();
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Dashboard />
            </PageTransition>
          }
        />
        {}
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

export default function App() {
  const [introActive, setIntroActive] = useState(readIntroPending);

  useEffect(() => {
    document.body.style.overflow = introActive ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introActive]);

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        {introActive && <CinematicIntro onFinish={() => setIntroActive(false)} />}

        <CustomCursor />

        <motion.div
          initial={false}
          animate={introActive ? "hidden" : "show"}
          variants={{
            hidden: { opacity: 0, y: 10, scale: 0.985, filter: "blur(10px)" },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: introActive ? 0 : 0.1 },
            },
          }}
          className="relative min-h-screen flex flex-col"
        >
          <AmbientBackground />
          <Navbar />
          <main id="top" className="flex-1 flex flex-col relative z-[3]">
            <AppRoutes />
          </main>
          <Footer />
        </motion.div>
      </MotionConfig>
    </BrowserRouter>
  );
}
