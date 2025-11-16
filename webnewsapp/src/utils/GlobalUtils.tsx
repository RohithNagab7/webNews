export type ThemeMode = "lightTheme" | "darkTheme";

export interface ThemeContextProps {
    mode: ThemeMode;
    toggleTheme: () => void;
}

export interface FlexRowDivProps {
    $width?: string;
    $justifycontent?: string;
    $alignitems?: string;
    $gap?: string;
    $mobileflexdirection?: string;
};

export interface CategoryDataProps {
  title: string;
  path: string;
};

export interface NewsResponseTypes {
  status: string;
  totalResults: number;
  articles: ArticleProps[];
}

export interface ArticleProps {
  source: Source;
  author?: string | null;
  title: string;
  description?: string | null;
  url: string;
  urlToImage?: string | null;
  publishedAt: string;
  content?: string | null;
}

export interface Source {
  id: string | null;
  name: string;
}

export interface MainHomeCompProps {
  initialData: ArticleProps[];
}

export interface MainHomeStateProps {
  articles: ArticleProps[] | [];
  page: number;
  hasMore: boolean;
};

export interface CategoryProps {
  initialData: ArticleProps[];
  category: string;
}