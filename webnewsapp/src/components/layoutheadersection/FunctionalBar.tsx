"use client";

import { CategoryData } from "@/utils/GlobalResourceData";
import {
  CategoryLink,
  CategoryWrapper,
  FunctionalBarWrapper,
  RecentSearchBox,
  RecentSearchItem,
  SearchWrapper,
  StyledForm,
  StyledInput,
} from "./LayoutHeaderStyles";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { InitialStateType } from "./LayoutHeaderUtils";
import { GlobalStyledButton } from "@/styles/GlobalStyles";

const RECENT_KEY = "news_recent_searches_v1";

const initialState: InitialStateType = {
  q: "",
  showList: false,
  recentSearches: [],
};

const FunctionalBar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const boxRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<InitialStateType>(initialState);
  const { q, recentSearches, showList } = state;

  useEffect(() => {
    const fetchRecentSearches = () => {
      try {
        const response = localStorage.getItem(RECENT_KEY);
        if (response) {
          setState((prevState) => ({
            ...prevState,
            recentSearches: JSON.parse(response),
          }));
        }
      } catch (err) {
        console.log("Error while fetching search data", err);
      }
    };
    fetchRecentSearches();
  }, []);

  const saveRecent = (term: string) => {
    const updated = [term, ...recentSearches.filter((x) => x !== term)].slice(
      0,
      10
    );
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    setState((prevState) => ({
      ...prevState,
      recentSearches: updated,
    }));
  };

  const submitHandler = (e: any) => {
    e.preventDefault();
    console.log("clicked");
    const term = q.trim();
    if (!term) return;

    saveRecent(term);
    router.push(`/search?q=${encodeURIComponent(term)}`);
    setState((prevState) => ({
      ...prevState,
      showList: false,
      // q: "",
    }));
  };

  const onSelectRecentSearch = (term: string) => {
    saveRecent(term);
    router.push(`/search?q=${encodeURIComponent(term)}`);
    setState((prevState) => ({
      ...prevState,
      showList: false,
    }));
  };

  const clearHistory = () => {
    localStorage.removeItem(RECENT_KEY);
    setState((prevState) => ({
      ...prevState,
      recentSearches: [],
    }));
  };

  return (
    <FunctionalBarWrapper>
      {/* category comp */}
      <CategoryWrapper>
        {CategoryData.map((item, index) => {
          const isActive = pathname === item.path;
          return (
            <CategoryLink key={index} href={item.path} $active={isActive}>
              {item.title}
            </CategoryLink>
          );
        })}
      </CategoryWrapper>

      <SearchWrapper ref={boxRef}>
        <StyledForm onSubmit={submitHandler}>
          <StyledInput
            value={q}
            onChange={(e) => {
              setState((prevState) => ({
                ...prevState,
                q: e.target.value,
                showList: true,
              }));
            }}
            onFocus={() =>
              setState((prevState) => ({
                ...prevState,
                showList: true,
              }))
            }
            placeholder="Search News"
          />
          <GlobalStyledButton type="submit">search</GlobalStyledButton>
          {showList && recentSearches.length > 0 && (
            <RecentSearchBox>
              {recentSearches.map((item, index) => {
                return (
                  <RecentSearchItem
                    key={index}
                    onClick={() => onSelectRecentSearch(item)}
                  >
                    {item}
                  </RecentSearchItem>
                );
              })}
              <RecentSearchItem onClick={clearHistory}>
                Clear History
              </RecentSearchItem>
            </RecentSearchBox>
          )}
        </StyledForm>
      </SearchWrapper>
    </FunctionalBarWrapper>
  );
};

export default FunctionalBar;
