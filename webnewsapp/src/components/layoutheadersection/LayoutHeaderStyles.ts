"use client";

import Link from "next/link";
import styled from "styled-components";
import { CategoryItemProps } from "./LayoutHeaderUtils";

export const FunctionalBarWrapper = styled.div`
  display: flex;
  flex-direction: row;
  border: 1px solid ${(props) => props.theme.border.primary};
  padding: 8px;
  justify-content: space-between;
  align-items: center;

  @media (max-width: ${(props) => props.theme.breakPoints.mobileDimension}) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const LayoutHeaderWrapper = styled.nav`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 20px 12px;
  background-color: ${(props) => props.theme.navBarBG};
`;

export const HeadingLogo = styled.a`
  color: ${(props) => props.theme.text.tertiary};
  font-size: 24px;
  font-weight: 700;
  cursor: pointer;
`;

export const NavLink = styled(Link)`
  white-space: nowrap;
  font-weight: 500;
  transition: color 0.25s ease;
  font-size: 16px;
  color: ${(props) => props.theme.button.primary};

  &:active {
    color: ${(props) => props.theme.text.primary};
  }
`;
export const CategoryWrapper = styled.nav`
  display: flex;
  flex-wrap: nowrap;   
  gap: 16px;
  padding: 10px 20px;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;        
  -webkit-overflow-scrolling: touch;

  justify-content: flex-start !important;
  align-items: center;

  border: 1px solid ${({ theme }) => theme.button.primary};
  border-radius: ${(props) => props.theme.dimensions.primaryBorderRadius};

  & > * {
    flex-shrink: 0;
  }

  &::-webkit-scrollbar {
    height: 0;
    width: 0;
    background: transparent;
  }

  scrollbar-width: none;
  -ms-overflow-style: none;

  @media (max-width: ${({ theme }) => theme.breakPoints.mobileDimension}) {
    justify-content: flex-start !important; 
    align-items: center;
    width: 100%;
  }
`;



export const CategoryLink = styled(Link)<CategoryItemProps>`
  color: ${(props) =>
    props.$active ? "white" : props.theme.text.primary};
  background: ${(props) =>
    props.$active ? props.theme.button.colorGradient : "transparent"};
  font-weight: ${(props) => (props.$active ? "600" : "500")};
  white-space: nowrap;
  transition: color 0.2s ease;
  padding: 6px;
  border-radius: ${(props) => props.theme.dimensions.primaryBorderRadius};
`;

export const SearchWrapper = styled.div`
  position: relative;
  padding: 12px;

    @media (max-width: ${(props) => props.theme.breakPoints.mobileDimension}) {
    padding: 12px 0px;
  }
`;

export const StyledForm = styled.form`
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
`;

export const StyledInput = styled.input`
  flex: 1;
  padding: 11px;
  border-radius: ${({ theme }) => theme.dimensions.primaryBorderRadius};
  border: 2px solid ${({ theme }) => theme.border.primary};
  background: ${({ theme }) => theme.lightPrimaryBG};
  color: ${({ theme }) => theme.text.primary};
`;

export const RecentSearchBox = styled.div`
  position: absolute;
  top: 58px;
  left: 20px;
  right: 20px;
  background: ${({ theme }) => theme.lightPrimaryBG};
  border: 1px solid ${({ theme }) => theme.border.secondary};
  border-radius: ${({ theme }) => theme.dimensions.primaryBorderRadius};
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
  z-index: 40;
  padding: 6px 0;
`;

export const RecentSearchItem = styled.div`
  padding: 10px 12px;
  cursor: pointer;
  color: ${({ theme }) => theme.text.secondary};

  &:hover {
    background: ${({ theme }) => theme.primaryBG};
    color: ${({ theme }) => theme.text.primary};
  }
`;
