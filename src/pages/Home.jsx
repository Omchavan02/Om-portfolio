import { useEffect, useRef, useState } from "react";
import { useRecruiterMode } from "../context/RecruiterContext";

import Hero from "../sections/Hero";
import SkillReactor from "../sections/SkillReactor";
import CommandConsole from "../sections/CommandConsole";
import ProjectDatabase from "../sections/ProjectDatabase";
import CoreEvolution from "../sections/CoreEvolution";
import AchievementWall from "../sections/AchievementWall";
import SecureTransmission from "../sections/SecureTransmission";
import InternshipDossier from "../sections/InternshipDossier";

import RecruiterPanel from "../components/recruiter/RecruiterPanel";
import RecruiterBoot from "../components/recruiter/RecruiterBoot";


import CommandTerminal from "../components/terminal/CommandTerminal";
import SectionReveal from "../components/animations/SectionReveal";

function Home() {
  const { recruiterMode, showBootScreen } = useRecruiterMode();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const terminalOpenRef = useRef(terminalOpen);

  useEffect(() => {
    terminalOpenRef.current = terminalOpen;
  }, [terminalOpen]);

  useEffect(() => {
    let cleanupTimer = null;
    let activeGuardCleanup = null;

    const handler = (e) => {
      const target = e.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen(true);
        return;
      }

      if (e.key === "/" && !e.metaKey && !e.altKey && !terminalOpenRef.current && !isEditable) {
        e.preventDefault();
        activeGuardCleanup?.();

        // Prevent the opening '/' keypress/char event from leaking into the newly focused terminal input.
        const suppressSlashInput = (ev) => {
          if (ev.type === "keypress" && ev.key === "/") {
            ev.preventDefault();
          } else if (ev.type === "beforeinput" && ev.data === "/") {
            ev.preventDefault();
            cleanupGuard();
          }
        };
        const cleanupGuard = () => {
          window.removeEventListener("keypress", suppressSlashInput, true);
          window.removeEventListener("beforeinput", suppressSlashInput, true);
          window.removeEventListener("keyup", onSlashKeyUp, true);
          if (cleanupTimer !== null) {
            window.clearTimeout(cleanupTimer);
            cleanupTimer = null;
          }
          if (activeGuardCleanup === cleanupGuard) activeGuardCleanup = null;
        };
        const onSlashKeyUp = (ev) => {
          if (ev.key === "/") cleanupGuard();
        };

        activeGuardCleanup = cleanupGuard;
        window.addEventListener("keypress", suppressSlashInput, true);
        window.addEventListener("beforeinput", suppressSlashInput, true);
        window.addEventListener("keyup", onSlashKeyUp, true);
        cleanupTimer = window.setTimeout(cleanupGuard, 100);
        setTerminalOpen(true);
      }
    };
    const openTerminal = () => setTerminalOpen(true);

    window.addEventListener("keydown", handler);
    window.addEventListener("omx:terminal", openTerminal);
    return () => {
      activeGuardCleanup?.();
      window.removeEventListener("keydown", handler);
      window.removeEventListener("omx:terminal", openTerminal);
    };
  }, []);

  useEffect(() => {
    if (!recruiterMode) return;

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [recruiterMode]);

  return (
    <>
      {showBootScreen && <RecruiterBoot />}

      {recruiterMode ? (
        <>
          <SectionReveal delay={0}>
            <RecruiterPanel />
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <ProjectDatabase compact />
          </SectionReveal>
          <SectionReveal delay={0.3}>
            <SkillReactor />
          </SectionReveal>
          <SectionReveal delay={0.45}>
            <InternshipDossier compact />
          </SectionReveal>
          <SectionReveal delay={0.6}>
            <SecureTransmission compact />
          </SectionReveal>
        </>
      ) : (
        <>
          <SectionReveal delay={0}>
            <Hero />
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <CommandConsole />
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <ProjectDatabase />
          </SectionReveal>
          <SectionReveal delay={0.3}>
            <SkillReactor />
          </SectionReveal>
          <SectionReveal delay={0.4}>
            <CoreEvolution />
          </SectionReveal>
          <SectionReveal delay={0.5}>
            <InternshipDossier />
          </SectionReveal>
          <SectionReveal delay={0.6}>
            <AchievementWall />
          </SectionReveal>
          <SectionReveal delay={0.7}>
            <SecureTransmission />
          </SectionReveal>
        </>
      )}

      {terminalOpen && <CommandTerminal onClose={() => setTerminalOpen(false)} />}
    </>
  );
}

export default Home;
