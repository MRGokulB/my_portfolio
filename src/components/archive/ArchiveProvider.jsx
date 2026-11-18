import { useMemo, useState } from "react";
import { ArchiveContext } from "./archiveState";
export default function ArchiveProvider({ children }) {
  const [lens, setLens] = useState("experience");
  const value = useMemo(() => ({ lens, setLens }), [lens]);
  return (
    <ArchiveContext.Provider value={value}>{children}</ArchiveContext.Provider>
  );
}
