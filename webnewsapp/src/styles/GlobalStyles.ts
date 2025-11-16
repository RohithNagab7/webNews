"use client";

import { FlexRowDivProps } from "@/utils/GlobalUtils";
import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    background: ${({ theme }) => theme.primaryBG};
    color: ${({ theme }) => theme.text.primary};
    font-family: 'Inter', sans-serif;
    transition: background 0.25s ease, color 0.25s ease;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    cursor: pointer;
    font-family: inherit;
  }
`;

export const FlexRowDiv = styled.div<FlexRowDivProps>`
  width: ${(props) => props.$width || "100%"};
  justify-content: ${(props) => props.$justifycontent || "center"};
  align-items: ${(props) => props.$alignitems || "flex-start"};
  gap: ${(props) => props.$gap || ""};
  display: flex;
  flex-direction: row;

    @media (max-width: ${(props) => props.theme.breakPoints.mobileDimension}) {
    flex-direction: ${(props) => props.$mobileflexdirection || "row"};
  }
`;
export const ColumnFlexRowDiv = styled.div<FlexRowDivProps>`
  width: ${(props) => props.$width || "100%"};
  justify-content: ${(props) => props.$justifycontent || "center"};
  align-items: ${(props) => props.$alignitems || "flex-start"};
  gap: ${(props) => props.$gap || ""};
  display: flex;
  flex-direction: column;
`;

export const GlobalStyledButton = styled.button<{ $width?: string }>`
  color: white;
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.border.primary};
  padding: 12px 12px;
  background: ${(props) => props.theme.button.colorGradient};
  transition: opacity 0.2s ease;
  &:hover {
    opacity: 0.85;
  }
  width: ${(props) => props.$width || ""};
`;

export const GlobalContentWrapper = styled.main`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 16px;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: full;
`;

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  height: 100%;
`;

export const MainHeaderText = styled.p`
  color: ${(props) => props.theme.text.tertiary};
  font-size: 22px;
  font-weight: 600;
`;

export const ArticleCardWrapperDiv = styled.div`
  overflow-y: scroll;
  width: 100%;

  min-height: 64vh;
  max-height: 64vh;
`;

export const ArticleCardGridDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  padding: 6px;
  gap: 20px;

    @media (max-width: ${(props) => props.theme.breakPoints.mobileDimension}) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

export const StyledLink = styled.a`
  color: ${(props) => props.theme.text.tertiary};              /* Blue-600 */
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;

  border-bottom: 1px solid transparent;
  transition: all 0.2s ease;

  &:hover {
    color: #1e40af;            /* Blue-700 */
    border-bottom-color: #1d4ed8;
  }

  &:active {
    opacity: 0.7;
  }
`;
