import { useArchive } from "./archiveState";
export default function LensSwitch() {
  const { lens, setLens } = useArchive();
  return (
    <div className="archive-lens" role="group" aria-label="Project perspective">
      {["experience", "engineering"].map((value) => (
        <button
          type="button"
          key={value}
          onClick={() => setLens(value)}
          aria-pressed={lens === value}
        >
          {value === "experience" ? "Experience" : "Engineering"}
        </button>
      ))}
    </div>
  );
}
