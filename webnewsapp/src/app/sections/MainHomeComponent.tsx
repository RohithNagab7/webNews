"use client";

import ArticleCardComp from "@/components/articlecards/ArticleCardComp";
import { useNewsInfiniteScroll } from "@/hooks/useNewsInfiniteScroll";
import { ArticleCardGridDiv } from "@/styles/GlobalStyles";
import { MainHomeCompProps } from "@/utils/GlobalUtils";
import InfiniteScroll from "react-infinite-scroll-component";

export default function MainHomeComponent({ initialData }: MainHomeCompProps) {
  const APIEndPoint = "/api/news?type=top-headlines";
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
        {articles.map((item, idx) => (
          <ArticleCardComp key={idx} item={item} />
        ))}
      </ArticleCardGridDiv>
    </InfiniteScroll>
  );
}
