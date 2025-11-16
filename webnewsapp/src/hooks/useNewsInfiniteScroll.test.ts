import { renderHook, act } from "@testing-library/react";
import { useNewsInfiniteScroll } from "./useNewsInfiniteScroll";

global.fetch = jest.fn();

const mockArticle = (overrides = {}) => ({
  source: { id: null, name: "Test Source" },
  author: "Tester",
  title: "Title",
  description: "Desc",
  url: "https://example.com",
  urlToImage: "",
  publishedAt: new Date().toISOString(),
  content: "Content",
  ...overrides,
});

describe("useNewsInfiniteScroll", () => {
  const initialData = [mockArticle({ title: "A" })];
  const fetchUrl = "/api/news?src=test";

  beforeEach(() => jest.clearAllMocks());

  test("initializes correctly", () => {
    const { result } = renderHook(() =>
      useNewsInfiniteScroll(initialData, fetchUrl)
    );
    expect(result.current.articles).toHaveLength(1);
    expect(result.current.hasMore).toBe(true);
  });

  test("loadMore appends articles", async () => {
    (fetch as jest.Mock).mockResolvedValue({
      json: async () => ({ articles: [mockArticle({ title: "B" })] }),
    });

    const { result } = renderHook(() =>
      useNewsInfiniteScroll(initialData, fetchUrl)
    );

    await act(async () => result.current.loadMore());
    expect(result.current.articles).toHaveLength(2);
  });

  test("loadMore sets hasMore=false when empty", async () => {
    (fetch as jest.Mock).mockResolvedValue({
      json: async () => ({ articles: [] }),
    });

    const { result } = renderHook(() =>
      useNewsInfiniteScroll(initialData, fetchUrl)
    );

    await act(async () => result.current.loadMore());
    expect(result.current.hasMore).toBe(false);
  });

  test("resetData resets", () => {
    const newData = [mockArticle({ title: "New" })];

    const { result } = renderHook(() =>
      useNewsInfiniteScroll(initialData, fetchUrl)
    );

    act(() => result.current.resetData(newData));
    expect(result.current.articles).toEqual(newData);
  });
});
