"use client";

import { createContext, useContext, useState } from "react";

export type PortfolioMode = "immersive" | "recruiter";

interface ModeContextValue {
  mode: PortfolioMode;
  setMode: (mode: PortfolioMode) => void;
  toggleMode: () => void;
}

const ModeContext = createContext<ModeContextValue>({
  mode: "immersive",
  setMode: () => { },
  toggleMode: () => { },
});

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<PortfolioMode>("immersive");

  const toggleMode = () => {
    setMode((prev) => (prev === "immersive" ? "recruiter" : "immersive"));
  };

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function usePortfolioMode() {
  return useContext(ModeContext);
}

