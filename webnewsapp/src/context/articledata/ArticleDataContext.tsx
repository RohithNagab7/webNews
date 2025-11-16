"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { ArticleProps } from "@/utils/GlobalUtils";

// Context type
interface ArticleContextType {
  article: ArticleProps | null;
  setArticle: (a: ArticleProps) => void;
}

// Create context
const ArticleDataContext = createContext<ArticleDataContextType>({
  article: null,
  setArticle: () => {},
});

// Provider
export const ArticleProvider = ({ children }: { children: React.ReactNode }) => {
  const [article, setArticleState] = useState<ArticleProps | null>(null);

  const setArticle = (a: ArticleProps) => {
    setArticleState(a);
    localStorage.setItem("selected_article", JSON.stringify(a));
  };

  // On refresh → restore from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("selected_article");
    if (stored) {
      setArticleState(JSON.parse(stored));
    }
  }, []);

  return (
    <ArticleDataContext.Provider value={{ article, setArticle }}>
      {children}
    </ArticleDataContext.Provider>
  );
};

export const useArticle = () => useContext(ArticleDataContext);
