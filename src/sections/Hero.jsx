import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Terminal, X, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import projects from "../data/projects";
import skills from "../data/skills";


const roles = [
  "Computer Engineering Student",
  "Full Stack Developer",
  "AI Enthusiast",
  "Mission Control Architect",
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [dossierPinned, setDossierPinned] = useState(false);
  const [dossierBounds, setDossierBounds] = useState({ top: 8, maxHeight: 600 });
  const rightColumnRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const showDossier = isHovered || dossierPinned;
  const techCount = new Set(skills.flatMap((group) => group.items.map((skill) => skill.name))).size;

  const updateDossierBounds = () => {
    if (typeof window === "undefined" || !rightColumnRef.current) return;
    const rect = rightColumnRef.current.getBoundingClientRect();
    const minViewportTop = 96; // Keep panel below sticky navbar (~87px)
    const viewportTop = Math.max(minViewportTop, rect.top + 8);
    setDossierBounds({
      top: Math.max(8, viewportTop - rect.top),
      maxHeight: Math.max(240, window.innerHeight - viewportTop - 16),
    });
  };

  useEffect(() => {
    if (!isHovered || typeof window === "undefined") return;
    const handleReposition = () => updateDossierBounds();
    window.addEventListener("scroll", handleReposition, { passive: true });
    window.addEventListener("resize", handleReposition);
    return () => {
      window.removeEventListener("scroll", handleReposition);
      window.removeEventListener("resize", handleReposition);
    };
  }, [isHovered]);

  useEffect(() => {
    const interval = window.setInterval(() => setRoleIndex((value) => (value + 1) % roles.length), 2300);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!dossierPinned) return;
    const handleEscape = (event) => {
      if (event.key === "Escape") setDossierPinned(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [dossierPinned]);

  const toggleMobileDossier = () => {
    if (typeof window !== "undefined" && window.innerWidth >= 1280) return;
    setDossierPinned((prev) => !prev);
  };

  const renderDossierBody = (isMobileOverlay = false) => (
    <>
      {!shouldReduceMotion && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: "100%" }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/15 to-transparent pointer-events-none z-10"
        />
      )}

      <div className="relative z-20">
        <div className="mb-5 flex items-start justify-between gap-3 border-b border-cyan-500/30 pb-4">
          <div>
            <p className="mb-1 text-[10px] uppercase tracking-[0.35em] xl:tracking-[0.5em] text-cyan-400">
              CLASSIFIED PERSONNEL FILE
            </p>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              OM SURENDRA CHAVAN
            </h3>
          </div>
          {isMobileOverlay && (
            <button
              type="button"
              onClick={() => setDossierPinned(false)}
              className="rounded border border-cyan-500/30 p-2 text-cyan-300 hover:bg-cyan-500/10"
              aria-label="Close personnel dossier"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] xl:tracking-[0.3em] text-slate-500 mb-1">Primary Role</p>
              <p className="text-cyan-300 font-semibold text-sm">Computer Engineering Student</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] xl:tracking-[0.3em] text-slate-500 mb-1">Secondary Role</p>
              <p className="text-cyan-200 font-semibold text-sm">Full Stack Developer</p>
            </div>
          </div>

          <div className="flex justify-between items-center gap-3">
            <p className="text-[10px] uppercase tracking-[0.22em] xl:tracking-[0.3em] text-slate-500">Institution</p>
            <p className="text-white font-medium text-sm text-right">Mumbai University</p>
          </div>

          <div className="flex justify-between items-center gap-3">
            <p className="text-[10px] uppercase tracking-[0.22em] xl:tracking-[0.3em] text-slate-500">Internship</p>
            <p className="text-green-400 font-semibold text-sm">Completed</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-cyan-500/20">
            <div className="bg-cyan-500/12 rounded-xl p-4 border border-cyan-500/25">
              <p className="text-[10px] uppercase tracking-[0.2em] xl:tracking-[0.3em] text-slate-500 mb-1">Projects</p>
              <p className="text-2xl font-black text-cyan-300">{projects.length}</p>
            </div>
            <div className="bg-cyan-500/12 rounded-xl p-4 border border-cyan-500/25">
              <p className="text-[10px] uppercase tracking-[0.2em] xl:tracking-[0.3em] text-slate-500 mb-1">Technologies</p>
              <p className="text-2xl font-black text-cyan-300">{techCount}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-cyan-500/20">
            <span className="inline-flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-4 sm:px-5 py-2.5 text-xs text-green-400 font-bold">
              <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
              Available For Opportunities
            </span>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <section id="hero" className="section-shell hero-neural-bg hero-section-shell min-h-[calc(100vh-90px)] px-4 pt-6 pb-24 sm:px-5 sm:pt-12 sm:pb-20 md:px-8 md:py-12 lg:px-10 flex items-center justify-center">
      <div className="hero-coordinates" aria-hidden="true"><span>19.0760 N</span><span>72.8777 E</span></div>

      <div className="relative z-10 mx-auto w-full max-w-[1350px]">
        <div className="grid items-center gap-7 sm:gap-10 md:grid-cols-[1.08fr_0.92fr] md:gap-8 lg:gap-10 xl:grid-cols-[1.1fr_0.9fr] xl:gap-12">
          {/* LEFT COLUMN: TEXT & INFO */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.85 }}
            className="min-w-0"
          >
            <div className="system-kicker"><span /> IDENTITY NODE / OSC-0201</div>
            <h1 className="hero-title">
              <span>OM SURENDRA</span>
              <strong>CHAVAN</strong>
            </h1>
            <motion.p
              key={roles[roleIndex]}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="hero-role"
            >
              {roles[roleIndex]}
            </motion.p>
            <p className="hero-summary">
              I engineer full-stack products, Java systems, and machine-learning experiments. This interface is the live operating layer for that journey.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
              <button type="button" className="mission-button col-span-2 min-h-[44px] sm:col-span-1 sm:w-auto" onClick={() => document.getElementById("project-database")?.scrollIntoView({ behavior: "smooth" })}>
                <Zap size={17} aria-hidden="true" /> Enter Mission Database
              </button>
              <a className="mission-button secondary min-h-[44px]" href="/resume/om-surendra-chavan-resume.pdf" target="_blank" rel="noreferrer">
                <Download size={17} aria-hidden="true" /> Resume
              </a>
              <button type="button" className="mission-button secondary min-h-[44px]" onClick={() => window.dispatchEvent(new CustomEvent("omx:terminal"))}>
                <Terminal size={17} aria-hidden="true" /> Command
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: HUMAN OPERATOR CORE V3 */}
          <div
            ref={rightColumnRef}
            onMouseLeave={() => setIsHovered(false)}
            className="relative flex flex-col items-center justify-center min-w-0"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.9, delay: shouldReduceMotion ? 0 : 0.2 }}
              className="hero-reactor hero-identity-scanner relative mx-auto my-8 flex aspect-square w-[70%] max-w-[290px] items-center justify-center cursor-pointer sm:my-10 sm:max-w-[330px] md:my-6 md:w-full md:max-w-[260px] lg:max-w-[350px] xl:my-0 xl:max-w-[520px]"
              role="button"
              tabIndex={0}
              aria-expanded={showDossier}
              aria-label="Toggle classified personnel dossier"
              onClick={toggleMobileDossier}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggleMobileDossier();
                }
              }}
              onMouseEnter={() => {
                updateDossierBounds();
                setIsHovered(true);
              }}
            >
              {/* Crosshair Background */}
              <div className="reactor-crosshair opacity-50" />

              {/* PHASE 1: LAYERED SCANNER RINGS (OUTER TO INNER) */}

              {/* LAYER 7 - OUTER ENERGY RING */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: -360, scale: [1, 1.01, 1] }}
                transition={{ rotate: { duration: 48, repeat: Infinity, ease: "linear" }, scale: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                className="absolute w-[130%] h-[130%] rounded-full border border-cyan-400/25 shadow-[0_0_100px_rgba(0,229,255,0.25)]"
              />

              {/* LAYER 6 - ORBIT RING */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
                className="reactor-ring ring-a absolute w-[118%] h-[118%]"
              />

              {/* LAYER 5 - PULSE RING */}
              <motion.div
                animate={shouldReduceMotion ? undefined : {
                  scale: [0.98, 1.02, 0.98],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-[8%] rounded-full border border-purple-400/40 shadow-[0_0_60px_rgba(168,85,247,0.3)]"
              />

              {/* LAYER 4 - BIOMETRIC RING */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="reactor-ring ring-b absolute w-[105%] h-[105%]"
              />

              {/* LAYER 3 - SCANNER RING */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="reactor-ring ring-c absolute w-[92%] h-[92%]"
              />

              {/* LAYER 2 - INNER GLOW RING */}
              <motion.div
                animate={shouldReduceMotion ? undefined : {
                  boxShadow: [
                    "0 0 40px rgba(0,229,255,0.35)",
                    "0 0 70px rgba(0,229,255,0.55)",
                    "0 0 40px rgba(0,229,255,0.35)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-[20%] rounded-full border-2 border-cyan-400/70"
              />

              {/* PROFILE IMAGE - CROPPED & CENTERED PERFECTLY */}
              <div className="relative z-20 w-[62%] h-[62%] rounded-full overflow-hidden border-[4px] xl:border-[5px] border-cyan-400/80 shadow-[0_0_60px_rgba(0,229,255,0.5)] xl:shadow-[0_0_100px_rgba(0,229,255,0.65)]">
                <img
                  src="/images/profile-main.jpeg"
                  alt="Om Surendra Chavan"
                  className="w-full h-full object-cover object-[center_20%]"
                />

                {/* SCAN SWEEP EFFECT (CYAN GRADIENT) */}
                {!shouldReduceMotion && (
                  <motion.div
                    animate={{
                      y: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent"
                  />
                )}

                {/* SOFT INNER GLOW */}
                <div className="absolute inset-0 bg-cyan-400/15" />

                {/* GLOSS OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full" />
              </div>

              {/* PHASE 3: HUD LABELS AROUND PROFILE (MINIMAL, PREMIUM) */}
              <div className="absolute inset-0 pointer-events-none">
                {/* TOP - IDENTITY VERIFIED */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: shouldReduceMotion ? 0 : 0.8 }}
                  className="absolute top-[3%] xl:top-[8%] left-1/2 -translate-x-1/2 text-center"
                >
                  <p className="whitespace-nowrap text-[9px] tracking-[0.2em] sm:text-[10px] sm:tracking-[0.28em] xl:text-xs xl:tracking-[0.45em] uppercase text-green-400 font-semibold">IDENTITY VERIFIED</p>
                </motion.div>

                {/* RIGHT - FULL STACK DEVELOPER */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: shouldReduceMotion ? 0 : 1 }}
                  className="hidden xl:block absolute right-[2%] top-1/2 -translate-y-1/2 text-right"
                >
                  <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-semibold">FULL STACK DEVELOPER</p>
                </motion.div>

                {/* BOTTOM - MISSION STATUS ACTIVE */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: shouldReduceMotion ? 0 : 1.2 }}
                  className="absolute bottom-[3%] xl:bottom-[8%] left-1/2 -translate-x-1/2 text-center"
                >
                  <p className="whitespace-nowrap text-[9px] tracking-[0.2em] sm:text-[10px] sm:tracking-[0.28em] xl:text-xs xl:tracking-[0.45em] uppercase text-cyan-400 font-semibold">MISSION STATUS ACTIVE</p>
                </motion.div>

                {/* LEFT - MUMBAI UNIVERSITY */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: shouldReduceMotion ? 0 : 1.4 }}
                  className="hidden xl:block absolute left-[2%] top-1/2 -translate-y-1/2 text-left"
                >
                  <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-300 font-semibold">MUMBAI UNIVERSITY</p>
                </motion.div>

                {/* CENTER CANDIDATE DETECTED */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="hidden xl:flex absolute inset-[25%] items-center justify-center pointer-events-none"
                >
                  <p className="text-[9px] uppercase tracking-[0.5em] text-cyan-400/50">CANDIDATE DETECTED</p>
                </motion.div>
              </div>

              {/* PHASE 2: REDUCED OM-X CORE (SUBTLE, NOT COMPETING) */}
              <div className="reactor-core hero-ai-core opacity-75 scale-90">
                <span className="text-[10px] xl:text-[13px]">OM-X</span>
                <small className="text-[7px] tracking-[0.16em] xl:text-[9px] xl:tracking-[0.3em]">AI CORE</small>
              </div>
            </motion.div>

            {/* COMPACT MOBILE/TABLET HUD TELEMETRY & DOSSIER TOGGLE */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 xl:hidden">
              <span className="rounded-sm border border-cyan-500/25 bg-slate-950/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Mumbai University
              </span>
              <span className="rounded-sm border border-cyan-500/25 bg-slate-950/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-400">
                Full Stack Developer
              </span>
              <button
                type="button"
                onClick={toggleMobileDossier}
                aria-expanded={dossierPinned}
                className="min-h-[36px] rounded-sm border border-green-400/35 bg-green-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-green-300 transition hover:border-green-300"
              >
                {dossierPinned ? "Hide Dossier" : "Personnel File"}
              </button>
            </div>

            {/* PHASE 4: DESKTOP HOVER DOSSIER PANEL (>=1280px) */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 50, scale: 0.85, filter: "blur(8px)" }}
                  animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 50, scale: 0.85, filter: "blur(8px)" }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ left: "auto", right: 0, top: `${dossierBounds.top}px`, maxHeight: `${dossierBounds.maxHeight}px`, marginRight: 0 }}
                  className="hero-dossier-panel hidden xl:block z-30 w-[320px] overflow-y-auto glass-panel rounded-2xl border border-cyan-500/50 bg-slate-950/85 p-7 backdrop-blur-2xl shadow-[0_0_100px_rgba(0,229,255,0.4)]"
                >
                  {renderDossierBody(false)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {dossierPinned && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDossierPinned(false)}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#01040a]/80 p-4 backdrop-blur-md xl:hidden"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Classified Personnel File"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.25 }}
                  onClick={(event) => event.stopPropagation()}
                  className="relative w-full max-w-[420px] max-h-[85dvh] overflow-y-auto glass-panel rounded-2xl border border-cyan-500/50 bg-slate-950/95 p-5 sm:p-6 shadow-[0_0_80px_rgba(0,229,255,0.3)]"
                >
                  {renderDossierBody(true)}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <a href="#command-console" className="hero-scroll absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <span>SCROLL TO DESCEND</span><ArrowDown size={16} />
      </a>
    </section>
  );
}

export default Hero;
