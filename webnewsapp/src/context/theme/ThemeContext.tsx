"use client";

import { ThemeContextProps, ThemeMode } from "@/utils/GlobalUtils";
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext<ThemeContextProps | null>(null);

export const ThemeProviderContext = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [mode, setMode] = useState<ThemeMode>("lightTheme");

  const toggleTheme = () => {
    setMode((prevState) =>
      prevState === "lightTheme" ? "darkTheme" : "lightTheme"
    );
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx)
    throw new Error("useThemeContext must be used inside ThemeProviderContext");
  return ctx;
};
