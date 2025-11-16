import { NewsResponseTypes } from "@/utils/GlobalUtils";
import { serviceRequest } from "./ServiceRequest";

export const getTopHeadlines = async (page: number = 1, pageSize: number = 10) => {
  const response = serviceRequest.get<NewsResponseTypes>("/top-headlines", {
    country: "us",
    page,
    pageSize,
  });

  return response;
};

// export const getCategoryHeadlines = async (
//   category: string,
//   page: number = 1,
//   pageSize: number = 10
// ) => {
//    const response = serviceRequest.get<NewsResponseTypes>("/top-headlines", {
//     country: "us",
//     category,
//     page,
//     pageSize,
//   });
//   return response;
// };

export const getCategoryHeadlines = async (
  category: string,
  page: number = 1,
  pageSize: number = 10
) => {
  const response = await serviceRequest.get<NewsResponseTypes>("/top-headlines", {
    country: "us",
    category,
    page,
    pageSize,
  });

  return response;
};


export const searchNews = async (
  query: string,
  page: number = 1,
  pageSize: number = 10
) => {
  const response = serviceRequest.get<NewsResponseTypes>("/everything", {
    q: query,
    page,
    pageSize,
  });

  return response;
};

