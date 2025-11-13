import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useFavoritesStore } from "@/stores/useFavoritesStore";
import { useCartStore } from "@/stores/useCartStore";
import { toast } from "sonner";
import type {
  CartItem,
  ColorOption,
  ProductDisplayProps,
  ProductImage,
  ProductVariant,
  SizeOption,
  UseCartStore,
  UseFavoritesStore,
} from "@/types/api.types";
import MobileShareAndFavoriteButtons from "./MobileShareAndFavoriteButtons";
import MobileShareAndFavoriteButtonsAndNavigationButtons from "./MobileShareAndFavoriteButtonsAndNavigationButtons";
import ProductInformation from "./ProductInformation";
import ImageGallery from "./ImageGallery";

export default function ProductDisplay({ product }: ProductDisplayProps) {
  const { toggleFavorite, isFavorite } =
    useFavoritesStore() as UseFavoritesStore;
  const { addToCart, removeFromCart, isInCart, getItemQuantity } =
    useCartStore() as UseCartStore;

  const isProductFavorite = isFavorite(product?.id);

  const colorVariation = product?.variations?.find((v) => v.name === "color");
  const colorOptions: ColorOption[] =
    colorVariation?.props?.map((prop) => ({
      id: prop.id,
      name: prop.name,
      image: prop.value,
    })) || [];

  const sizeVariation = product?.variations?.find((v) => v.name === "size");
  const sizeOptions: SizeOption[] =
    sizeVariation?.props?.map((prop) => ({
      id: prop.id,
      name: prop.name,
    })) || [];

  const [selectedColorId, setSelectedColorId] = useState<string>(
    colorOptions?.[0]?.id || ""
  );
  const [selectedSizeId, setSelectedSizeId] = useState<string>(
    sizeOptions?.[0]?.id || ""
  );

  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [showFullDescription, setShowFullDescription] =
    useState<boolean>(false);

  const selectedVariant: ProductVariant | undefined = product?.variants?.find(
    (variant) => {
      const colorProp = variant.variation_props.find(
        (vp) => vp.variation === "color"
      );
      const sizeProp = variant.variation_props.find(
        (vp) => vp.variation === "size"
      );
      const selectedColor = colorOptions.find((c) => c.id === selectedColorId);
      const selectedSize = sizeOptions.find((s) => s.id === selectedSizeId);
      return (
        colorProp?.variation_prop === selectedColor?.name &&
        sizeProp?.variation_prop === selectedSize?.name
      );
    }
  );

  const displayPrice: number = selectedVariant?.price || product?.price || 0;
  const displaySalePrice: number =
    selectedVariant?.sale_price || product?.sale_price || 0;
  const finalPrice: number =
    displaySalePrice > 0 ? displaySalePrice : displayPrice;

  const selectedColorName: string =
    colorOptions.find((c) => c.id === selectedColorId)?.name || "";

  const selectedSizeName: string =
    sizeOptions.find((s) => s.id === selectedSizeId)?.name || "";

  const isSelectedVariantAvailable: boolean = Boolean(
    selectedVariant &&
      (!product.track_stock ||
        (selectedVariant.quantity !== undefined &&
          selectedVariant.quantity > 0))
  );

  const cartItemId: string =
    selectedVariant?.id || `${product.id}-${selectedColorId}-${selectedSizeId}`;
  const itemInCart: boolean = isInCart(cartItemId);
  const itemQuantityInCart: number = getItemQuantity(cartItemId);

  const handleColorChange = (colorId: string): void => {
    setSelectedColorId(colorId);
    setSelectedImage(0); // Reset image to first when color changes
  };

  const handleShare = async (): Promise<void> => {
    const shareData: ShareData = {
      title: product.name,
      text: `Check out ${product.name} - EGP ${finalPrice}`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast.success("Shared successfully!");
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard!");
      }
    } catch (error) {
      console.error("Error sharing:", error);
      toast.error("Failed to share");
    }
  };

  const handleFavoriteToggle = (): void => {
    toggleFavorite({
      id: product.id,
      name: product.name,
      price: finalPrice,
      image: product.thumb,
      slug: product.slug,
    });
    if (isProductFavorite) {
      toast.success("Removed from favorites", {
        description: `${product.name} removed from favorites`,
      });
    } else {
      toast.success("Added to favorites", {
        description: `${product.name} added to favorites`,
        action: {
          label: "View",
          onClick: () => (window.location.href = "/favorites"),
        },
      });
    }
  };

  const handleCartToggle = (): void => {
    if (!isSelectedVariantAvailable) {
      toast.error("Product is out of stock");
      return;
    }

    const selectedColor = colorOptions.find((c) => c.id === selectedColorId);
    const selectedSize = sizeOptions.find((s) => s.id === selectedSizeId);

    if (itemInCart) {
      removeFromCart(cartItemId);
      toast.success("Removed from cart", {
        description: `${product.name} removed from cart`,
      });
    } else {
      const cartItem: CartItem = {
        id: cartItemId,
        productId: product.id,
        name: product.name,
        price: finalPrice,
        quantity: 1,
        image: selectedColor?.image || product.thumb,
        slug: product.slug,
        selectedColor: selectedColor?.name,
        selectedSize: selectedSize?.name,
        colorImage: selectedColor?.image,
        variantId: selectedVariant?.id,
      };
      addToCart(cartItem, 1);
      toast.success("Added to cart successfully!", {
        description: `${product.name} added to cart`,
        action: {
          label: "View Cart",
          onClick: () => (window.location.href = "/cart"),
        },
        icon: <ShoppingCart className="w-5 h-5" />,
      });
    }
  };

  const isColorAvailable = (colorId: string): boolean => {
    const color = colorOptions.find((c) => c.id === colorId);
    if (!color) return false;
    return (
      product?.variants?.some((variant) => {
        const colorProp = variant.variation_props.find(
          (vp) => vp.variation === "color"
        );
        const hasStock =
          !product.track_stock ||
          Boolean(variant.quantity && variant.quantity > 0);
        return colorProp?.variation_prop === color.name && hasStock;
      }) || false
    );
  };

  const isSizeAvailable = (sizeId: string): boolean => {
    const size = sizeOptions.find((s) => s.id === sizeId);
    const color = colorOptions.find((c) => c.id === selectedColorId);
    if (!size || !color) return false;
    const variant = product?.variants?.find((v) => {
      const colorProp = v.variation_props.find(
        (vp) => vp.variation === "color"
      );
      const sizeProp = v.variation_props.find((vp) => vp.variation === "size");
      return (
        colorProp?.variation_prop === color.name &&
        sizeProp?.variation_prop === size.name
      );
    });
    return !variant
      ? false
      : !product.track_stock ||
          Boolean(variant.quantity && variant.quantity > 0);
  };

  const getImagesForColor = (): ProductImage[] => {
    const selectedColor = colorOptions.find((c) => c.id === selectedColorId);
    if (!selectedColor) {
      return [
        { id: 1, src: product.thumb, alt: product.name },
        ...product.images.map((img, index) => ({
          id: index + 2,
          src: img,
          alt: `${product.name} - view ${index + 1}`,
        })),
      ];
    }
    return [
      {
        id: 1,
        src: selectedColor.image,
        alt: `${product.name} - ${selectedColor.name}`,
      },
      ...product.images.map((img, index) => ({
        id: index + 2,
        src: img,
        alt: `${product.name} - view ${index + 1}`,
      })),
    ];
  };

  const productImages: ProductImage[] = getImagesForColor();

  const getCleanDescription = (): string =>
    product.description?.replace(/<[^>]*>/g, "") || "";

  const fullDescription: string = getCleanDescription();
  const shortDescription: string = fullDescription.substring(0, 150);
  const shouldShowSeeMore: boolean = fullDescription.length > 150;

  return (
    <div className="flex flex-col lg:flex-row items-start justify-between max-sm:p-4 lg:p-0 gap-8 md:gap-12 w-full mx-auto">
      <div className="flex items-start gap-4 md:gap-[35px] w-full lg:w-[545px]">
        <ImageGallery
          productImages={productImages}
          selectedImage={selectedImage}
          isSelectedVariantAvailable={isSelectedVariantAvailable}
          itemInCart={itemInCart}
          itemQuantityInCart={itemQuantityInCart}
          setSelectedImage={setSelectedImage}
          selectedColorId={selectedColorId}
          handleCartToggle={handleCartToggle}
        />

        <MobileShareAndFavoriteButtonsAndNavigationButtons
          handleShare={handleShare}
          selectedImage={selectedImage}
          isProductFavorite={isProductFavorite}
          setSelectedImage={setSelectedImage}
          productImages={productImages}
          handleFavoriteToggle={handleFavoriteToggle}
        />
      </div>

      <div className="flex flex-col items-start gap-6 md:gap-[38px] w-full">
        <MobileShareAndFavoriteButtons
          handleFavoriteToggle={handleFavoriteToggle}
          isProductFavorite={isProductFavorite}
          handleShare={handleShare}
        />

        <ProductInformation
          product={product}
          displayPrice={displayPrice}
          displaySalePrice={displaySalePrice}
          isSelectedVariantAvailable={isSelectedVariantAvailable}
          finalPrice={finalPrice}
          showFullDescription={showFullDescription}
          sizeOptions={sizeOptions}
          selectedSizeId={selectedSizeId}
          shouldShowSeeMore={shouldShowSeeMore}
          shortDescription={shortDescription}
          fullDescription={fullDescription}
          setShowFullDescription={setShowFullDescription}
          setSelectedColorId={handleColorChange}
          selectedColorName={selectedColorName}
          selectedColorId={selectedColorId}
          colorOptions={colorOptions}
          isSizeAvailable={isSizeAvailable}
          setSelectedSizeId={setSelectedSizeId}
          handleCartToggle={handleCartToggle}
          itemInCart={itemInCart}
          selectedSizeName={selectedSizeName}
          isColorAvailable={isColorAvailable}
        />

        <div className="text-sm md:text-[16px] font-medium leading-[120%] underline text-[#7A7A7A] font-['Clash_Grotesk'] cursor-pointer hover:text-[#525252] transition-colors">
          Delivery T&C
        </div>
      </div>
    </div>
  );
}
