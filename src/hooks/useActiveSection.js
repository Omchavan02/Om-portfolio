import { useEffect, useRef, useState } from "react";
import { useRecruiterMode } from "../context/RecruiterContext";

const STANDARD_SECTIONS = [
  "hero",
  "command-console",
  "project-database",
  "skills-reactor",
  "core-evolution",
  "internship-dossier",
  "achievement-wall",
  "secure-transmission",
];

const RECRUITER_SECTIONS = [
  "hero",
  "project-database",
  "skills-reactor",
  "internship-dossier",
  "secure-transmission",
];

export default function useActiveSection() {
  const { recruiterMode } = useRecruiterMode();
  const [activeSection, setActiveSection] = useState("hero");
  const activeSectionRef = useRef("hero");

  useEffect(() => {
    const sections = recruiterMode ? RECRUITER_SECTIONS : STANDARD_SECTIONS;
    activeSectionRef.current = "hero";

    const observer = new IntersectionObserver(
      (entries) => {
        let nextActiveSection = activeSectionRef.current;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id !== nextActiveSection) {
            nextActiveSection = entry.target.id;
          }
        });

        if (nextActiveSection !== activeSectionRef.current) {
          activeSectionRef.current = nextActiveSection;
          setActiveSection(nextActiveSection);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    const frameId = window.requestAnimationFrame(() => {
      setActiveSection(activeSectionRef.current);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [recruiterMode]);

  return activeSection;
}
