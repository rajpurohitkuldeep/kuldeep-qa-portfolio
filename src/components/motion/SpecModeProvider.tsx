"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface SpecModeContextValue {
  specMode: boolean;
  toggleSpecMode: () => void;
}

const SpecModeContext = createContext<SpecModeContextValue>({
  specMode: false,
  toggleSpecMode: () => {},
});

export function SpecModeProvider({ children }: { children: React.ReactNode }) {
  const [specMode, setSpecMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("spec-mode", specMode);
    return () => {
      document.body.classList.remove("spec-mode");
    };
  }, [specMode]);

  const toggleSpecMode = () => setSpecMode((prev) => !prev);

  return (
    <SpecModeContext.Provider value={{ specMode, toggleSpecMode }}>
      {children}
    </SpecModeContext.Provider>
  );
}

export function useSpecMode() {
  return useContext(SpecModeContext);
}