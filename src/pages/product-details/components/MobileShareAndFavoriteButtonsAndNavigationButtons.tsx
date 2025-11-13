import { ChevronLeft, ChevronRight, Heart, Share2 } from "lucide-react";
import { Button } from "../../../components/ui/button";
import type { MobileShareAndFavoriteButtonsAndNavigationButtonsProps } from "@/types/type";

export default function MobileShareAndFavoriteButtonsAndNavigationButtons({
  handleShare,
  selectedImage,
  isProductFavorite,
  setSelectedImage,
  productImages,
  handleFavoriteToggle,
}: MobileShareAndFavoriteButtonsAndNavigationButtonsProps) {
  return (
    <div className="hidden md:flex flex-col items-start justify-between h-full min-h-[610px]">
      <div className="flex flex-col items-start gap-5 w-14">
        <Button
          variant="outline"
          size="icon"
          className="w-14 h-14 bg-[#F2F2F2] rounded-lg hover:bg-[#e5e5e5] transition-colors"
          onClick={handleShare}
          aria-label="Share product"
        >
          <Share2 className="w-5 h-5 text-[#141414]" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className={`w-14 h-14 rounded-lg transition-all ${
            isProductFavorite
              ? "bg-red-50 border-red-200 hover:bg-red-100"
              : "bg-[#F2F2F2] hover:bg-[#e5e5e5]"
          }`}
          onClick={handleFavoriteToggle}
          aria-label={
            isProductFavorite ? "Remove from favorites" : "Add to favorites"
          }
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isProductFavorite ? "fill-red-500 text-red-500" : "text-[#141414]"
            }`}
          />
        </Button>
      </div>
      <div className="flex flex-col items-start gap-5 w-14">
        <Button
          variant="outline"
          size="icon"
          className="w-14 h-14 bg-[#F2F2F2] rounded-lg hover:bg-[#e5e5e5] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => setSelectedImage((prev) => Math.max(0, prev - 1))}
          disabled={selectedImage === 0}
          aria-label="Previous image"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="w-14 h-14 bg-[#F2F2F2] rounded-lg hover:bg-[#e5e5e5] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() =>
            setSelectedImage((prev) =>
              Math.min(productImages.length - 1, prev + 1)
            )
          }
          disabled={selectedImage === productImages.length - 1}
          aria-label="Next image"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
