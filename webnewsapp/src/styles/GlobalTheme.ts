import { DefaultTheme } from "styled-components";

export const LightTheme: DefaultTheme = {
  name: "lightTheme",

  primaryBG: "#F7F9FC",
  lightPrimaryBG: "#FFFFFF",
  navBarBG: "#FFFFFF",

  text: {
    primary: "#0c0f14ff",
    secondary: "#4A5568",
    tertiary: "#2563EB",
  },

  button: {
    primary: "#2563EB",
    secondary: "#93C5FD",
    colorGradient: "linear-gradient(to top, #418affff, #1D4ED8)",
  },

  border: {
    primary: "#E2E8F0",
    secondary: "#CBD5E1",
  },

  dimensions: {
    primaryBorderRadius: "8px",
  },

  breakPoints: {
    mobileDimension: "600px",
    tabDimension: "900px",
    laptopDimension: "1200px",
  },
};

export const DarkTheme: DefaultTheme = {
  name: "darkTheme",

  primaryBG: "#111111",
  lightPrimaryBG: "#1A1A1A",
  navBarBG: "#141414",

  text: {
    primary: "#E2E8F0",
    secondary: "#94A3B8",
    tertiary: "#2563EB",

  },

  button: {
    primary: "#3B82F6",
    secondary: "#60A5FA",
    colorGradient: "linear-gradient(to top, #2B6EF3, #1E4ED8)",
  },

  border: {
    primary: "#2D2D2D",
    secondary: "#3F3F3F",
  },

  dimensions: {
    primaryBorderRadius: "8px",
  },

  breakPoints: {
    mobileDimension: "600px",
    tabDimension: "900px",
    laptopDimension: "1200px",
  },
};
