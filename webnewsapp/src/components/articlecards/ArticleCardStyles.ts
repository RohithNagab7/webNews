"use client";

import styled from "styled-components";

export const ArticleCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  justify-content: center;
  align-items: flex-start;
  border: 1px solid ${(props) => props.theme.border.secondary};
  border-radius: ${(props) => props.theme.dimensions.primaryBorderRadius};
  padding: 12px;
  width: 100%;
  text-align: justify;

  transition: border 0.4s ease-in-out;

  &:hover {
    border: 1px solid ${(props) => props.theme.button.primary};
  }

    @media (max-width: ${(props) => props.theme.breakPoints.mobileDimension}) {
    gap: 20px
  }
`;

export const ImageWrapper = styled.div<{ $width?: string }>`
  width: ${(props) => props.$width || "15%"};
  aspect-ratio: 1 / 1;
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid ${(props) => props.theme.button.primary};

    @media (max-width: ${(props) => props.theme.breakPoints.mobileDimension}) {
    width: 100%;
    aspect-ratio: 2/1;
  }
`;

export const TitleText = styled.p`
  color: ${(props) => props.theme.text.secondary};
  font-size: 16px;
  font-weight: 600;
  white-space: normal;
`;

export const SubText = styled.p`
  color: ${(props) => props.theme.text.tertiary};
  font-size: 14px;
  font-weight: 500;
  white-space: normal;
`;

export const LightText = styled.p`
  color: ${(props) => props.theme.text.secondary};
  font-size: 14px;
  font-weight: 400;
  white-space: normal;
`;

export const DescWrapper = styled.div`
  display: flex;
  overflow-y: scroll;
  min-height: 50px;
  max-height: 50px;

  /* Hide scrollbar – Chrome, Edge, Safari */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar – Firefox */
  scrollbar-width: none;

  /* Hide scrollbar – IE/Edge */
  -ms-overflow-style: none;
`;
export const Desctext = styled.p`
  color: ${(props) => props.theme.text.primary};
  font-size: 16px;
  font-weight: 500;
  white-space: normal;
`;
