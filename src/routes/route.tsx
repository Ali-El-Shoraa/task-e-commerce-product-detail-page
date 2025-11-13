import { createBrowserRouter, Navigate } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import RootLayout from "@/layouts/RootLayout";
import ProductDetailsPage from "@/pages/product-details/ProductDetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Navigate to={`products/Sneakers`} />,
      },
      {
        path: "products/:slug",
        element: <ProductDetailsPage />,
      },
      // {
      //   path: "Checkout",
      //   element: <CheckoutPage />,
      // },
    ],
  },
]);
