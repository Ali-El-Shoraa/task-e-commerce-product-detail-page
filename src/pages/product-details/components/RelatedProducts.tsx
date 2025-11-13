import { Card, CardContent } from "@/components/ui/card";
import type {
  ProductRelatedProducts,
  RelatedProductsProps,
} from "@/types/api.types";
import { Link } from "react-router-dom";
import { StarRating } from "../../../components/StarRating";
import { defaultProducts } from "@/constant/data";

const RelatedProducts = ({ categories }: RelatedProductsProps) => {
  const relatedProducts: ProductRelatedProducts[] =
    categories?.[0]?.products || defaultProducts;

  const ProductCard = ({ product }: { product: ProductRelatedProducts }) => {
    const displayPrice = product.sale_price || product.price;
    const hasDiscount =
      product.sale_price && product.sale_price < product.price;

    const rating = 4.5;
    const reviewCount = Math.floor(Math.random() * 200) + 50;

    return (
      <Card className="w-full border-0 shadow-none hover:shadow-lg transition-shadow cursor-pointer">
        <CardContent className="p-0 space-y-4">
          {/* Product Image */}
          <div className="w-full bg-[#F2F2F2] rounded-lg overflow-hidden relative group">
            <img
              src={product.thumb}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {hasDiscount && (
              <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                SALE
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-2 px-2">
            {/* Title and Price */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-start">
                <Link to={`/products/${product?.slug}`}>
                  <h3 className="text-[18px] font-semibold text-[#292929] leading-[140%] tracking-[-0.2px] max-w-[140px] line-clamp-2 font-['Clash_Grotesk'] hover:text-red-500">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex flex-col items-end">
                  {hasDiscount && (
                    <span className="text-[14px] font-medium text-[#666666] line-through leading-[140%] font-['Clash_Grotesk']">
                      EGP {product.price}
                    </span>
                  )}
                  <span className="text-[20px] font-semibold text-[#141414] leading-[140%] tracking-[-0.2px] font-['Clash_Grotesk']">
                    EGP {displayPrice}
                  </span>
                </div>
              </div>
              {categories?.[0] && (
                <p className="text-[14px] font-normal text-[#8F8F8F] leading-[120%] font-['Clash_Grotesk']">
                  {categories?.[0]?.name}
                </p>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-[16px] font-normal text-[#7A7A7A] leading-[120%] line-clamp-2 font-['Clash_Grotesk']">
                {product.description.replace(/<[^>]*>/g, "").substring(0, 100)}
              </p>
            )}

            {/* Rating and Reviews */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <StarRating rating={rating} size={20} />
                <span className="text-[16px] font-normal text-[#0B0F0E] leading-[160%] font-['Clash_Grotesk']">
                  {rating}
                </span>
              </div>

              <div className="w-1 h-1 bg-[#E0E0E0] rounded-full" />

              <span className="text-[16px] font-normal text-[#666666] leading-[160%] font-['Clash_Grotesk']">
                {reviewCount} Reviews
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  if (!relatedProducts || relatedProducts.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-[1200px] mx-auto space-y-6 py-10 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <h2 className="text-[24px] sm:text-[28px] font-semibold text-[#141414] leading-[120%] font-['Clash_Grotesk']">
          Related Products
          {categories?.[0] && (
            <span className="text-[#8F8F8F] ml-2 text-[18px] sm:text-[20px]">
              from {categories?.[0]?.name}
            </span>
          )}
        </h2>

        <div className="flex items-center gap-4">
          {/* View All link */}
          <Link
            to={`#`}
            className="text-[16px] font-medium text-[#525252] leading-[120%] underline hover:text-[#141414] transition-colors font-['Clash_Grotesk']"
          >
            View All
          </Link>
        </div>
      </div>

      {/* Products Grid - 4 columns on desktop, 2 on mobile */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[35px]">
        {relatedProducts.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
