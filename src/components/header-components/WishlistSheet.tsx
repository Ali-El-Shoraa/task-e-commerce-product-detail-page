import { Heart, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { useFavoritesStore } from "@/stores/useFavoritesStore";
import { toast } from "sonner";
import { useState } from "react";

export default function WishlistSheet() {
  const { favorites, removeFromFavorites, getTotalFavorites } =
    useFavoritesStore();
  const totalFavorites = getTotalFavorites();

  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const handleRemoveFromFavorites = (productId: string) => {
    removeFromFavorites(productId);
    toast.success("Removed from favorites");
  };

  return (
    <Sheet open={isFavoritesOpen} onOpenChange={setIsFavoritesOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="w-9 h-9 sm:w-10 sm:h-10 relative group"
        >
          <Heart className="w-5 h-5 transition-colors group-hover:text-red-500" />
          {totalFavorites > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs group-hover:bg-red-600 transition-colors"
            >
              {totalFavorites}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            My Favorites ({totalFavorites})
          </SheetTitle>
          <SheetDescription>Your saved items for later</SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-200px)] mt-6">
          {favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Heart className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No favorites yet
              </h3>
              <p className="text-sm text-gray-500">
                Start adding items to your wishlist
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {favorites.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 border rounded-lg hover:border-gray-300 transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-md shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-2 mb-1">
                      {item.name}
                    </h4>
                    <p className="text-lg font-semibold text-gray-900">
                      EGP {item.price}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="shrink-0 h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                    onClick={() => handleRemoveFromFavorites(item.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {favorites.length > 0 && (
          <SheetFooter className="mt-6">
            <Button
              className="w-full"
              onClick={() => setIsFavoritesOpen(false)}
            >
              Continue Shopping
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
