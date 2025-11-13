// src/api/endpoints.ts
export const API_ENDPOINTS = {
  products: {
    single: (slug: string) => `/products/slug/clear-theme/${slug}`,
  },
} as const;
