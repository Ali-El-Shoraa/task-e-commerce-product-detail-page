// src/dataOptions/productOptions.ts
import { queryOptions } from "@tanstack/react-query";
import axiosInstance from "@/api/axios";
import { API_ENDPOINTS } from "@/api/endpoints";
import type { Product } from "@/types/api.types";

// Query Keys Factory
export const productDetailOptions = (slug: string) => {
  return queryOptions({
    queryKey: ["products"],
    queryFn: async (): Promise<Product> => {
      try {
        const { data } = await axiosInstance.get(
          API_ENDPOINTS.products.single(slug),
          {
            params: { join: "reviews" },
          }
        );

        if (data && typeof data === "object" && "id" in data) {
          return data as Product;
        }

        if (data?.data) {
          return data.data as Product;
        }

        if (Array.isArray(data) && data.length > 0) {
          return data[0] as Product;
        }

        throw new Error("Product data not found in response");
      } catch (error) {
        console.error("Error fetching product:", error);
        throw error;
      }
    },
    // staleTime: 5 * 60 * 1000,
    enabled: !!slug,
    retry: false,
  });
};
