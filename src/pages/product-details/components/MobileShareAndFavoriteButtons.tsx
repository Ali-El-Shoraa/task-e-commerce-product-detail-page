import { Heart, Share2 } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { cn } from "@/lib/utils";
import type { MobileShareAndFavoriteButtonsProps } from "@/types/type";

export default function MobileShareAndFavoriteButtons({
  handleFavoriteToggle,
  isProductFavorite,
  handleShare,
}: MobileShareAndFavoriteButtonsProps) {
  return (
    <div className="flex md:hidden gap-3 w-full">
      <Button
        variant="outline"
        className="flex-1 h-12 gap-2 transition-colors"
        onClick={handleShare}
        aria-label="Share product"
      >
        <Share2 size={20} />
        Share
      </Button>
      <Button
        variant="outline"
        className={cn(
          `flex-1 h-12 gap-2 transition-colors`,
          isProductFavorite ? "bg-red-50 border-red-200 hover:bg-red-100" : ""
        )}
        onClick={handleFavoriteToggle}
        aria-label={
          isProductFavorite ? "Remove from favorites" : "Add to favorites"
        }
      >
        <Heart
          size={20}
          className={`transition-colors ${
            isProductFavorite ? "fill-red-500 text-red-500" : ""
          }`}
        />
        {isProductFavorite ? "Saved" : "Save"}
      </Button>
    </div>
  );
}
