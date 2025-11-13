import { ChevronLeft, ChevronRight, ShoppingCart, X } from "lucide-react";
import { Button } from "../../../components/ui/button";
import type { ImageGalleryProps } from "@/types/type";
import { cn } from "@/lib/utils";

export default function ImageGallery({
  productImages,
  selectedImage,
  isSelectedVariantAvailable,
  itemInCart,
  itemQuantityInCart,
  setSelectedImage,
  selectedColorId,
  handleCartToggle,
}: ImageGalleryProps) {
  return (
    <div className="flex flex-col items-start gap-4 md:gap-6 w-full md:w-[458px]">
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[610px] bg-[#F2F2F2] rounded-lg overflow-hidden">
        <img
          src={productImages[selectedImage]?.src}
          alt={productImages[selectedImage]?.alt}
          className="w-full h-full object-cover transition-opacity duration-300"
          loading="lazy"
        />
        {!isSelectedVariantAvailable && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white px-4 md:px-6 py-2 md:py-3 rounded-lg">
              <span className="text-lg md:text-2xl font-bold text-red-600">
                Out of Stock
              </span>
            </div>
          </div>
        )}
        {itemInCart && (
          <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
            <ShoppingCart size={16} />
            {itemQuantityInCart} in cart
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCartToggle();
              }}
              className="ml-1 hover:bg-green-600 rounded-full p-0.5 transition-colors"
              title="Remove from cart"
              aria-label="Remove from cart"
            >
              <X size={14} />
            </button>
          </div>
        )}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 md:hidden">
          <Button
            variant="outline"
            size="icon"
            className="w-10 h-10 bg-white/90 rounded-full hover:bg-white transition-colors disabled:opacity-50"
            onClick={() => setSelectedImage((prev) => Math.max(0, prev - 1))}
            disabled={selectedImage === 0}
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-10 h-10 bg-white/90 rounded-full hover:bg-white transition-colors disabled:opacity-50"
            onClick={() =>
              setSelectedImage((prev) =>
                Math.min(productImages.length - 1, prev + 1)
              )
            }
            disabled={selectedImage === productImages.length - 1}
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>
      <div className="flex flex-row items-center gap-3 md:gap-5 w-full overflow-x-auto scrollbar-hide">
        {productImages.slice(0, 5).map((image, index) => (
          <div
            key={`${image.id}-${selectedColorId}`}
            className={cn(
              `w-16 h-20 md:w-[76px] md:h-[100px] bg-[#F2F2F2] rounded-lg cursor-pointer overflow-hidden transition-all shrink-0 hover:scale-105`,
              selectedImage === index ? "border-2 border-[#141414]" : ""
            )}
            onClick={() => setSelectedImage(index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                setSelectedImage(index);
              }
            }}
            aria-label={`View image ${index + 1}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
