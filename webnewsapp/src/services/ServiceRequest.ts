// import axios, { AxiosResponse } from "axios";

// const BaseAPIURL = process.env.NEWS_API_BASE_URL;

// export class ServiceRequest {
//   private apiKey: string;

//   constructor() {
//     const key = process.env.NEWS_API_KEY || "111";

//     if (!key) {
//       throw new Error("Missing NEWS_API_KEY in .env");
//     }

//     this.apiKey = key;
//   }

//   async get<T>(endpoint: string, params: Record<string, any> = {}): Promise<T> {
//     try {
//       const response: AxiosResponse<T> = await axios.get(
//         `${BaseAPIURL}${endpoint}`,
//         {
//           params: {
//             apiKey: this.apiKey,
//             ...params,
//           },
//           timeout: 10000,
//         }
//       );

//       return response.data;
//     } catch (error: any) {
//       console.error("API GET Error:", {
//         endpoint,
//         params,
//         message: error.message,
//       });
//       throw new Error(error?.response?.data?.message || "Failed to fetch data");
//     }
//   }
// }

// export const serviceRequest = new ServiceRequest();

import axios, { AxiosResponse } from "axios";

const BaseAPIURL = process.env.NEWS_API_BASE_URL;

export class ServiceRequest {
  private apiKey: string | null;

  constructor() {
    const key = process.env.NEWS_API_KEY || null;

    // Do NOT throw here — only warn
    if (!key) {
      console.warn("⚠️ WARNING: Missing NEWS_API_KEY in .env");
    }

    this.apiKey = key;
  }

  async get<T>(endpoint: string, params: Record<string, any> = {}): Promise<T> {
    if (!this.apiKey) {
      // Throw here so Next.js error.tsx handles it
      throw new Error("NEWS API key missing. Please set NEWS_API_KEY in .env");
    }

    try {
      const response: AxiosResponse<T> = await axios.get(
        `${BaseAPIURL}${endpoint}`,
        {
          params: {
            apiKey: this.apiKey,
            ...params,
          },
          timeout: 10000,
        }
      );

      return response.data;
    } catch (error: any) {
      console.error("API GET Error:", {
        endpoint,
        params,
        message: error?.message,
      });

      throw new Error(
        error?.response?.data?.message ||
          "Failed to fetch data. Check your API key or network."
      );
    }
  }
}

export const serviceRequest = new ServiceRequest();

