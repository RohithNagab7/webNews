"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArticleProps } from "@/utils/GlobalUtils";
import { useArticle } from "@/context/articledata/ArticleDataContext";
import {
  ArticleCard,
  Desctext,
  DescWrapper,
  ImageWrapper,
  LightText,
  SubText,
  TitleText,
} from "@/components/articlecards/ArticleCardStyles";
import {
  ColumnFlexRowDiv,
  FlexRowDiv,
  StyledLink,
} from "@/styles/GlobalStyles";
import Image from "next/image";


export default function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { article } = useArticle();
  const [currentArticle, setCurrentArticle] = useState<ArticleProps | null>(article);

  const { id } = use(params);
  const decodedUrl = decodeURIComponent(id);

  useEffect(() => {
    if (!currentArticle) {
      const stored = localStorage.getItem("selected_article");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.url === decodedUrl) {
          setCurrentArticle(parsed);
          return;
        }
      }
      router.replace("/");
    }
  }, []);

  if (!currentArticle) return null;

  return (
    <ArticleCard>
      <FlexRowDiv $gap="18px" $justifycontent="space-between" $mobileflexdirection="column">
        <ImageWrapper $width="10%">
          <Image
            src={currentArticle.urlToImage || "/news-icon.png"}
            alt={currentArticle.title}
            fill
            style={{ objectFit: "cover" }}
            loading="lazy"
          />
        </ImageWrapper>
        <ColumnFlexRowDiv $width="90%" $gap="4px" $justifycontent="center">
          <TitleText>{currentArticle?.title}</TitleText>

          <SubText>Author: {currentArticle?.author}</SubText>
          <LightText>Published At: {currentArticle?.publishedAt}</LightText>
        </ColumnFlexRowDiv>
      </FlexRowDiv>

      <ColumnFlexRowDiv>
        <ColumnFlexRowDiv>
          <ColumnFlexRowDiv>
            <TitleText>Description: </TitleText>
          </ColumnFlexRowDiv>
          <DescWrapper>
            <Desctext>
              {currentArticle.description ||
                "This Article does not have any description"}
            </Desctext>
          </DescWrapper>
        </ColumnFlexRowDiv>

        <ColumnFlexRowDiv>
          <TitleText>Content: </TitleText>
        </ColumnFlexRowDiv>
        <Desctext>{currentArticle.content}</Desctext>
      </ColumnFlexRowDiv>

      <FlexRowDiv $justifycontent="flex-start">
        <TitleText>URL: </TitleText>
        <StyledLink
          href={currentArticle.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read the full article here
        </StyledLink>
      </FlexRowDiv>
    </ArticleCard>
  );
}
