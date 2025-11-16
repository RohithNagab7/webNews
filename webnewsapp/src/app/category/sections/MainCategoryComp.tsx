"use client"

import ArticleCardComp from "@/components/articlecards/ArticleCardComp";
import { useNewsInfiniteScroll } from "@/hooks/useNewsInfiniteScroll";
import { ArticleCardGridDiv } from "@/styles/GlobalStyles";
import { CategoryProps } from "@/utils/GlobalUtils";
import React from "react";
import InfiniteScroll from "react-infinite-scroll-component";

const MainCategoryComp = (
  { initialData, category }: CategoryProps
) => {
  const APIEndPoint = `/api/news?type=category&category=${category}`;
  const { articles, hasMore, loadMore } = useNewsInfiniteScroll(
    initialData,
    APIEndPoint
  );

  return (
    <InfiniteScroll
      dataLength={articles.length}
      next={loadMore}
      hasMore={hasMore}
      loader={<p style={{ textAlign: "center" }}>Loading...</p>}
      style={{ overflow: "visible" }}
    >
      <ArticleCardGridDiv>
        {articles.map((item, i) => (
          <ArticleCardComp key={i} item={item} />
        ))}
      </ArticleCardGridDiv>
    </InfiniteScroll>
  );
};

export default MainCategoryComp;
