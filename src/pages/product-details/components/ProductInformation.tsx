import { ShoppingCart, Star, X } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { cn } from "@/lib/utils";
import type { ProductInformationProps } from "@/types/type";

export default function ProductInformation({
  product,
  displayPrice,
  displaySalePrice,
  isSelectedVariantAvailable,
  finalPrice,
  showFullDescription,
  sizeOptions,
  selectedSizeId,
  shouldShowSeeMore,
  shortDescription,
  fullDescription,
  setShowFullDescription,
  setSelectedColorId,
  selectedColorName,
  selectedColorId,
  colorOptions,
  isSizeAvailable,
  setSelectedSizeId,
  handleCartToggle,
  itemInCart,
  selectedSizeName,
  isColorAvailable,
}: ProductInformationProps) {
  return (
    <div className="flex flex-col items-start gap-8 md:gap-14 w-full">
      <div className="flex flex-col items-start gap-6 md:gap-7 w-full">
        {/* Product Header */}
        <div className="flex flex-col items-start gap-4 md:gap-7 w-full">
          <div className="flex flex-col items-start gap-4 md:gap-5 w-full">
            <div className="flex flex-col items-start gap-2 md:gap-3 w-full">
              <div className="text-sm md:text-[16px] font-medium leading-[120%] tracking-[0.01em] text-[#8F8F8F] font-['Clash_Grotesk']">
                {product.categories?.[0]?.name || "Category"}
              </div>
              <h1 className="text-2xl md:text-[36px] font-semibold leading-[120%] tracking-[-0.005em] text-[#292929] font-['Clash_Grotesk']">
                {product.name}
              </h1>
            </div>

            {/* Price and Rating */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 w-full">
              <div className="flex flex-row items-center gap-3 md:gap-4">
                {displaySalePrice > 0 && displaySalePrice < displayPrice && (
                  <div className="text-base md:text-[18px] font-medium leading-[120%] line-through text-[#666666] font-['Clash_Grotesk']">
                    EGP {displayPrice}
                  </div>
                )}
                <div className="text-2xl md:text-[28px] font-semibold leading-[120%] text-[#141414] font-['Clash_Grotesk']">
                  EGP {finalPrice}
                </div>
              </div>

              <div className="flex flex-row items-center gap-2 flex-wrap">
                {isSelectedVariantAvailable ? (
                  <>
                    <div className="text-base md:text-xl font-normal leading-[100%] text-[#22c55e] font-['Clash_Grotesk']">
                      In Stock
                    </div>
                    <div className="w-1.5 h-1.5 bg-[#E0E0E0] rounded-full"></div>
                  </>
                ) : (
                  <div className="text-base md:text-xl font-semibold leading-[100%] text-[#ef4444] font-['Clash_Grotesk']">
                    Out of Stock
                  </div>
                )}
                <div className="flex flex-row items-center gap-1">
                  <Star className="w-5 h-5 md:w-6 md:h-6 fill-[#FFA439] text-[#FFA439]" />
                  <div className="text-xl md:text-[24px] font-semibold leading-[100%] text-[#141414] font-['Clash_Grotesk']">
                    4.5
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-0 border border-dashed border-[#A3A3A3]"></div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col items-start gap-6 md:gap-10 w-full">
          {/* Description */}
          <div className="flex flex-col items-start gap-2 md:gap-2.5 w-full">
            <div className="text-lg md:text-xl font-bold leading-[120%] text-[#292929] font-['Raleway']">
              Description:
            </div>
            <div className="w-full text-sm md:text-[16px] font-normal leading-[130%] text-[#666666] font-['Clash_Grotesk']">
              {showFullDescription
                ? fullDescription
                : `${shortDescription}${shouldShowSeeMore ? "..." : ""}`}
              {shouldShowSeeMore && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-[#141414] font-medium underline ml-2 hover:text-[#333333] transition-colors"
                >
                  {showFullDescription ? "See Less" : "See More"}
                </button>
              )}
            </div>
          </div>

          {/* Color Selection */}
          {colorOptions.length > 0 && (
            <div className="flex flex-col items-start gap-3 md:gap-[18px] w-full">
              <div className="text-base md:text-xl font-medium leading-[120%] text-[#8F8F8F] font-['Clash_Grotesk']">
                Color:{" "}
                <span className="text-[#141414]">{selectedColorName}</span>
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 w-full">
                {colorOptions.map((color) => {
                  const isAvailable = isColorAvailable(color.id);
                  return (
                    <div
                      key={color.id}
                      className={cn(
                        "w-16 h-16 md:w-[75px] md:h-10 rounded-lg overflow-hidden transition-all relative",
                        selectedColorId === color.id
                          ? "border-2 border-[#141414] bg-white"
                          : "bg-[#EBEBEB]",
                        !isAvailable
                          ? "opacity-40 cursor-not-allowed"
                          : "cursor-pointer hover:scale-105"
                      )}
                      onClick={() =>
                        isAvailable && setSelectedColorId(color.id)
                      }
                    >
                      <img
                        src={color.image}
                        alt={color.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {!isAvailable && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-full h-0.5 bg-red-500 rotate-45"></div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {sizeOptions.length > 0 && (
            <div className="flex flex-col items-start gap-3 md:gap-[18px] w-full">
              <div className="flex flex-row justify-between items-center w-full">
                <div className="text-base md:text-xl font-medium leading-[120%] text-[#8F8F8F] font-['Clash_Grotesk']">
                  Size:{" "}
                  <span className="text-[#141414]">{selectedSizeName}</span>
                </div>
                <div className="text-sm md:text-[16px] font-medium leading-[120%] underline text-[#525252] font-['Clash_Grotesk'] cursor-pointer hover:text-[#141414]">
                  View Size Chart
                </div>
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 w-full">
                {sizeOptions.map((size) => {
                  const isAvailable = isSizeAvailable(size.id);
                  return (
                    <div
                      key={size.id}
                      className={cn(
                        "flex items-center justify-center rounded-lg transition-all px-4 py-2 md:w-[75px] md:h-10",
                        selectedSizeId === size.id
                          ? "bg-[#EBEBEB] border border-[#333333]"
                          : "bg-white border border-[#E6E6E6]",
                        !isAvailable
                          ? "opacity-40 cursor-not-allowed"
                          : "cursor-pointer hover:border-[#666666]"
                      )}
                      onClick={() => isAvailable && setSelectedSizeId(size.id)}
                    >
                      <div
                        className={cn(
                          "text-base md:text-xl font-semibold leading-[120%] font-['Clash_Grotesk']",
                          selectedSizeId === size.id
                            ? "text-[#141414]"
                            : "text-[#525252]",
                          !isAvailable && "line-through"
                        )}
                      >
                        {size.name}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 w-full">
        <Button
          className={cn(
            "w-full md:w-[296px] h-12 md:h-[58px] rounded-lg flex items-center justify-center gap-2",
            isSelectedVariantAvailable
              ? itemInCart
                ? "bg-red-600 hover:bg-red-700"
                : "bg-[#141414] hover:bg-[#2a2a2a]"
              : "bg-gray-400 cursor-not-allowed"
          )}
          disabled={!isSelectedVariantAvailable}
          onClick={handleCartToggle}
        >
          {itemInCart ? (
            <>
              <X className="w-5 h-5" />
              <div className="text-base md:text-xl font-semibold leading-[120%] text-white font-['Clash_Grotesk']">
                Remove from Cart
              </div>
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              <div className="text-base md:text-xl font-semibold leading-[120%] text-white font-['Clash_Grotesk']">
                {isSelectedVariantAvailable ? "Add To Cart" : "Out of Stock"}
              </div>
            </>
          )}
        </Button>

        <Button
          variant="outline"
          className={cn(
            "w-full md:w-[200px] h-12 md:h-[58px] border rounded-lg",
            isSelectedVariantAvailable
              ? "bg-white border-[#B8B8B8] hover:bg-[#f5f5f5]"
              : "bg-gray-100 border-gray-300 cursor-not-allowed"
          )}
          disabled={!isSelectedVariantAvailable}
        >
          <div className="text-base md:text-xl font-medium leading-[120%] text-[#333333] font-['Clash_Grotesk']">
            Checkout Now
          </div>
        </Button>
      </div>
    </div>
  );
}
