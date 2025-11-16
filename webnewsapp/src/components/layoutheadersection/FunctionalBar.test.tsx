import { render, screen, fireEvent } from "@testing-library/react";
import FunctionalBar from "./FunctionalBar";
import { usePathname, useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
  useRouter: jest.fn(),
}));

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => (store[key] = value.toString()),
    removeItem: (key: string) => delete store[key],
    clear: () => (store = {}),
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

describe("FunctionalBar Component", () => {
  const pushMock = jest.fn();

  beforeEach(() => {
    (usePathname as jest.Mock).mockReturnValue("/");
    (useRouter as jest.Mock).mockReturnValue({ push: pushMock });

    localStorage.clear();
    jest.clearAllMocks();
  });

  test("renders search input", () => {
    render(<FunctionalBar />);
    expect(screen.getByPlaceholderText("Search News")).toBeInTheDocument();
  });

  test("updates input value when typing", () => {
    render(<FunctionalBar />);

    const input = screen.getByPlaceholderText("Search News");
    fireEvent.change(input, { target: { value: "apple" } });

    expect(input).toHaveValue("apple");
  });

  test("shows recent search list when previous searches exist", () => {
    localStorage.setItem("news_recent_searches_v1", JSON.stringify(["react"]));

    render(<FunctionalBar />);

    const input = screen.getByPlaceholderText("Search News");
    fireEvent.focus(input);

    expect(screen.getByText("react")).toBeInTheDocument();
  });

  test("submitting saves search term and navigates", () => {
    render(<FunctionalBar />);

    const input = screen.getByPlaceholderText("Search News");
    const button = screen.getByRole("button", { name: /search/i });

    fireEvent.change(input, { target: { value: "india" } });
    fireEvent.click(button);

    // Router called with correct query
    expect(pushMock).toHaveBeenCalledWith("/search?q=india");

    // Stored in localStorage
    const saved = JSON.parse(
      localStorage.getItem("news_recent_searches_v1") as string
    );
    expect(saved[0]).toBe("india");
  });

  test("clicking recent search triggers navigation", () => {
    localStorage.setItem("news_recent_searches_v1", JSON.stringify(["nextjs"]));

    render(<FunctionalBar />);

    const input = screen.getByPlaceholderText("Search News");
    fireEvent.focus(input);

    fireEvent.click(screen.getByText("nextjs"));

    expect(pushMock).toHaveBeenCalledWith("/search?q=nextjs");
  });

  test("clear history removes searches", () => {
    localStorage.setItem("news_recent_searches_v1", JSON.stringify(["js"]));

    render(<FunctionalBar />);

    const input = screen.getByPlaceholderText("Search News");
    fireEvent.focus(input);

    fireEvent.click(screen.getByText("Clear History"));

    expect(localStorage.getItem("news_recent_searches_v1")).toBeNull();
  });
});
