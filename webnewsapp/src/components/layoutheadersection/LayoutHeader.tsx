"use client"

import { useThemeContext } from "@/context/theme/ThemeContext";
import {
  FlexRowDiv,
  GlobalStyledButton,
} from "@/styles/GlobalStyles";
import { HeadingLogo, LayoutHeaderWrapper, NavLink } from "./LayoutHeaderStyles";

const LayoutHeader = () => {
  const { mode, toggleTheme } = useThemeContext();
  const buttonText = `Switch to ${
    mode === "lightTheme" ? "Dark Theme" : "Light Theme"
  }`;
  return (
    <LayoutHeaderWrapper>
      <HeadingLogo href="/">NEWS WEB</HeadingLogo>
      <FlexRowDiv $width="fit-content" $gap="12px" $alignitems="center">
        <NavLink href={"/"}>Home</NavLink>
        <GlobalStyledButton onClick={toggleTheme}>
          {buttonText}
        </GlobalStyledButton>
      </FlexRowDiv>
    </LayoutHeaderWrapper>
  );
};

export default LayoutHeader;
