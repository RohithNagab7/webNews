import { getTopHeadlines, getCategoryHeadlines, searchNews } from "./NewsServices";
import { serviceRequest } from "./ServiceRequest";

// Mock the serviceRequest.get function
jest.mock("./ServiceRequest", () => ({
  serviceRequest: {
    get: jest.fn(),
  },
}));

describe("NewsServices API tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("getTopHeadlines should call serviceRequest.get with correct params", async () => {
    const mockResponse = { status: "ok", articles: [] };
    (serviceRequest.get as jest.Mock).mockResolvedValue(mockResponse);

    const data = await getTopHeadlines(1, 10);

    expect(serviceRequest.get).toHaveBeenCalledWith("/top-headlines", {
      country: "us",
      page: 1,
      pageSize: 10,
    });

    expect(data).toEqual(mockResponse);
  });

  test("getCategoryHeadlines should call serviceRequest.get with correct params", async () => {
    const mockResponse = { status: "ok", articles: [] };
    (serviceRequest.get as jest.Mock).mockResolvedValue(mockResponse);

    const data = await getCategoryHeadlines("business", 2, 5);

    expect(serviceRequest.get).toHaveBeenCalledWith("/top-headlines", {
      country: "us",
      category: "business",
      page: 2,
      pageSize: 5,
    });

    expect(data).toEqual(mockResponse);
  });

  test("searchNews should call serviceRequest.get with correct params", async () => {
    const mockResponse = { status: "ok", articles: [] };
    (serviceRequest.get as jest.Mock).mockResolvedValue(mockResponse);

    const data = await searchNews("apple", 3, 20);

    expect(serviceRequest.get).toHaveBeenCalledWith("/everything", {
      q: "apple",
      page: 3,
      pageSize: 20,
    });

    expect(data).toEqual(mockResponse);
  });
});
