"use client";

import {
  ThemeProviderContext,
  useThemeContext,
} from "@/context/theme/ThemeContext";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { DarkTheme, LightTheme } from "@/styles/GlobalTheme";
import { ThemeProvider } from "styled-components";

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { mode, toggleTheme } = useThemeContext();

  const activeTheme =
    mode === "lightTheme"
      ? { ...LightTheme, toggleTheme }
      : { ...DarkTheme, toggleTheme };

  return (
    <ThemeProvider theme={activeTheme}>
      <GlobalStyles />
      {children}
    </ThemeProvider>
  );
}

function GlobalThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProviderContext>
      <ThemeWrapper>{children}</ThemeWrapper>
    </ThemeProviderContext>
  );
}

export default GlobalThemeProvider;
