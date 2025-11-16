"use client"

import { SubText } from '@/components/articlecards/ArticleCardStyles';
import { ColumnFlexRowDiv, MainHeaderText } from '@/styles/GlobalStyles';
import React from 'react';

export default function error({ error }: { error: Error}) {
  return (
    <ColumnFlexRowDiv>
   <MainHeaderText>Something failed</MainHeaderText>
   <SubText>{error.message}</SubText>
    </ColumnFlexRowDiv>
  )
}
