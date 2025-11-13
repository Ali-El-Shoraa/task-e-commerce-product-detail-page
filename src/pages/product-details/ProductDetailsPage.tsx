// routes/ProductDetailsPage.tsx
import ProductDisplay from "@/pages/product-details/components/ProductDisplay";
import ProductReviews from "@/pages/product-details/components/ProductReviews";
import RelatedProducts from "@/pages/product-details/components/RelatedProducts";
import { productDetailOptions } from "@/dataOptions/productOptions";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import LoadingPage from "@/components/Loading";
import ErrorPage from "@/components/ErrorComponent";
import ProductNotFound from "../NotFound";

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const productSlug = slug
    ? slug?.slice(0, 1).toUpperCase() + slug?.slice(1).toLowerCase()
    : "";

  const {
    data: product,
    isLoading,
    error,
  } = useSuspenseQuery(productDetailOptions(productSlug));

  if (isLoading) {
    return <LoadingPage />;
  }

  if (error) {
    return <ErrorPage />;
  }

  if (!product) {
    return <ProductNotFound />;
  }

  return (
    <>
      <ProductDisplay product={product} />
      <RelatedProducts categories={product?.categories} />
      <ProductReviews />
      <RelatedProducts />
    </>
  );
}
