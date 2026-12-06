import { useRecruiterMode } from "../../context/RecruiterContext";

function RecruiterToggle({ onToggle }) {
  const { recruiterMode, toggleRecruiterMode } = useRecruiterMode();

  const handleClick = () => {
    onToggle?.();
    toggleRecruiterMode();
  };

  return (
    <button
      id="recruiter-toggle"
      type="button"
      onClick={handleClick}
      aria-pressed={recruiterMode}
      aria-label={recruiterMode ? "Exit Recruiter Mode" : "Activate Recruiter Mode"}
      className={`recruiter-toggle ${recruiterMode ? "is-active" : ""}`}
    >
      <span className="recruiter-toggle-light" aria-hidden="true" />
      <span className="sm:hidden">{recruiterMode ? "Exit Recruiter" : "Recruiter"}</span>
      <span className="hidden sm:inline">{recruiterMode ? "Exit Brief" : "Recruiter"}</span>
    </button>
  );
}

export default RecruiterToggle;
