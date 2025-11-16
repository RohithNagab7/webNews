"use client";

import InfiniteScroll from "react-infinite-scroll-component";
import { useNewsInfiniteScroll } from "@/hooks/useNewsInfiniteScroll";
import { ArticleProps } from "@/utils/GlobalUtils";
import { ArticleCardGridDiv } from "@/styles/GlobalStyles";
import ArticleCardComp from "@/components/articlecards/ArticleCardComp";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

interface Props {
  initialData: ArticleProps[];
  query: string;
}

export default function SearchSection({ initialData }: Props) {
  const searchParams = useSearchParams();
  const currentQuery = searchParams.get("q") || "";

  const APIEndPoint = `/api/news?type=search&query=${currentQuery}`;
  const { articles, hasMore, loadMore, resetData } = useNewsInfiniteScroll(
    initialData,
    APIEndPoint
  );

  useEffect(() => {
    resetData(initialData);
  }, [currentQuery]);

  return (
    <InfiniteScroll
      dataLength={articles.length}
      next={loadMore}
      hasMore={hasMore}
      loader={<p style={{ textAlign: "center" }}>Loading...</p>}
      style={{ overflow: "visible" }}
    >
      <ArticleCardGridDiv>
        {articles.map((item: ArticleProps, i: number) => (
          <ArticleCardComp key={i} item={item} />
        ))}
      </ArticleCardGridDiv>
    </InfiniteScroll>
  );
}
