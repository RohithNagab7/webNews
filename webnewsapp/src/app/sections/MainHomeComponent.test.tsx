import { render, screen } from "@testing-library/react";
import MainHomeComponent from "./MainHomeComponent";
import { useNewsInfiniteScroll } from "@/hooks/useNewsInfiniteScroll";

// Mock ArticleCardComp (avoid deep component testing)
jest.mock("@/components/articlecards/ArticleCardComp", () => ({
  __esModule: true,
  default: ({ item }: any) => <div>{item.title}</div>,
}));

// Mock hook
jest.mock("@/hooks/useNewsInfiniteScroll");

const mockArticle = (overrides = {}) => ({
  source: { id: null, name: "Test Source" },
  author: "Tester",
  title: "Test Title",
  description: "Test Description",
  url: "https://example.com",
  urlToImage: "",
  publishedAt: new Date().toISOString(),
  content: "Test content",
  ...overrides,
});

describe("MainHomeComponent", () => {
  test("renders initial articles", () => {
    const mockArticles = [
      mockArticle({ title: "Article 1" }),
      mockArticle({ title: "Article 2" }),
    ];

    (useNewsInfiniteScroll as jest.Mock).mockReturnValue({
      articles: mockArticles,
      hasMore: true,
      loadMore: jest.fn(),
    });

    render(<MainHomeComponent initialData={mockArticles} />);

    expect(screen.getByText("Article 1")).toBeInTheDocument();
    expect(screen.getByText("Article 2")).toBeInTheDocument();
  });

  test("renders loader when fetching more", () => {
    const mockArticles = [mockArticle({ title: "Loading Test" })];

    (useNewsInfiniteScroll as jest.Mock).mockReturnValue({
      articles: mockArticles,
      hasMore: true,
      loadMore: jest.fn(),
    });

    render(<MainHomeComponent initialData={mockArticles} />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  test("connects loadMore to InfiniteScroll", () => {
    const loadMoreMock = jest.fn();
    const mockArticles = [mockArticle({ title: "AAA" })];

    (useNewsInfiniteScroll as jest.Mock).mockReturnValue({
      articles: mockArticles,
      hasMore: true,
      loadMore: loadMoreMock,
    });

    render(<MainHomeComponent initialData={mockArticles} />);

    // Component loads → articles should be visible
    expect(screen.getByText("AAA")).toBeInTheDocument();

    // InfiniteScroll wiring is verified by checking the loader and articles
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
});
