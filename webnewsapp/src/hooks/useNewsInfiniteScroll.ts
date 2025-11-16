"use client";

import { ArticleProps, MainHomeStateProps } from "@/utils/GlobalUtils";
import { useState, useCallback } from "react";

export function useNewsInfiniteScroll(
  initialData: ArticleProps[],
  fetchUrl: string
) {
  const initialState = {
    articles: initialData,
    page: 2,
    hasMore: true,
  };
  const [state, setState] = useState<MainHomeStateProps>(initialState);
  const { articles, hasMore } = state;
  const loadMore = useCallback(async () => {
    const res = await fetch(`${fetchUrl}&page=${state.page}`);
    const data = await res.json();

    if (!data.articles || data.articles.length === 0) {
      setState((prevState) => ({ ...prevState, hasMore: false }));
      return;
    }

    setState((prevState) => ({
      ...prevState,
      articles: [...prevState.articles, ...data.articles],
      page: prevState.page + 1,
    }));
  }, [state.page, fetchUrl]);

  const resetData = (newInitialData: ArticleProps[]) => {
    setState({
      articles: newInitialData,
      page: 2,
      hasMore: true,
    });
  };
  return {
    articles: articles,
    hasMore: hasMore,
    loadMore,
    resetData
  };
}
