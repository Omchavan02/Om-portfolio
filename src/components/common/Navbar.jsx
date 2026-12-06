import RecruiterToggle from "../recruiter/RecruiterToggle";
import { useRecruiterMode } from "../../context/RecruiterContext";
import useActiveSection from "../../hooks/useActiveSection";
import { Menu, X, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const moduleNavigation = [
  { id: "hero", label: "Command" },
  { id: "command-console", label: "Terminal" },
  { id: "project-database", label: "Projects" },
  { id: "skills-reactor", label: "Arsenal" },
  { id: "core-evolution", label: "Evolution" },
  { id: "internship-dossier", label: "Experience" },
  { id: "achievement-wall", label: "Vault" },
  { id: "secure-transmission", label: "Contact" },
];

const recruiterNavigation = [
  { id: "hero", label: "Profile" },
  { id: "project-database", label: "Projects" },
  { id: "skills-reactor", label: "Skills" },
  { id: "internship-dossier", label: "Experience" },
  { id: "secure-transmission", label: "Contact" },
];

function Navbar() {
  const { recruiterMode } = useRecruiterMode();
  const activeSection = useActiveSection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const items = recruiterMode ? recruiterNavigation : moduleNavigation;

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileOpen]);

  const activateModule = (id) => {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "/");
    setMobileOpen(false);
  };

  const openTerminal = () => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("omx:terminal"));
  };

  return (
    <header ref={headerRef} className={`mission-nav sticky top-0 z-[70] ${recruiterMode ? "is-recruiter" : ""}`}>
      <div className="nav-frame mx-auto flex max-w-[1600px] items-center justify-between gap-2 px-3 py-3 sm:gap-5 sm:px-4 sm:py-4 md:px-8 xl:gap-3 min-[1380px]:gap-5">
        {/* OM-X Logo */}
        <button
          type="button"
          onClick={() => activateModule("hero")}
          className="group flex shrink-0 select-none items-center gap-2 text-left sm:gap-3"
        >
          <span className="brand-reactor" aria-hidden="true">
            <span />
          </span>
          <span>
            <span className="block text-lg font-black tracking-[0.14em] text-white sm:text-2xl sm:tracking-[0.18em]">OM-X</span>
          </span>
        </button>

        {/* Navigation */}
        <nav className="hidden items-center xl:flex xl:gap-1.5 min-[1380px]:gap-2" aria-label="Primary navigation">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => activateModule(item.id)}
              className={`
                relative px-3.5 py-3 text-sm min-[1380px]:px-6 min-[1380px]:text-base rounded-lg font-semibold text-white/80
                transition-all duration-300 hover:text-cyan-300 hover:bg-cyan-500/10
                ${activeSection === item.id ? "text-cyan-300 bg-cyan-500/15" : ""}
              `}
            >
              {/* Hover Glow */}
              {activeSection === item.id && (
                <div className="absolute inset-0 rounded-lg border border-cyan-500/40 shadow-[0_0_15px_rgba(0,229,255,0.25)]" />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4 xl:gap-2.5 min-[1380px]:gap-4">
          <button
            type="button"
            onClick={openTerminal}
            className="nav-terminal hidden md:flex items-center gap-2 px-4 py-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all"
            title="Open command terminal"
          >
            <Terminal size={16} aria-hidden="true" />
            <span className="font-semibold">CMD</span>
            <kbd className="text-[10px] px-1 py-0.5 rounded bg-white/10 border border-white/20">/</kbd>
          </button>
          <RecruiterToggle onToggle={() => setMobileOpen(false)} />
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="nav-mobile-toggle xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation" : "Toggle navigation"}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="nav-mobile-grid xl:hidden"
        >
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => activateModule(item.id)}
              className={activeSection === item.id ? "is-active" : ""}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={openTerminal}
            className="nav-mobile-terminal col-span-2 md:hidden"
          >
            <Terminal size={16} aria-hidden="true" />
            <span>Open Command Terminal</span>
            <kbd>/</kbd>
          </button>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
