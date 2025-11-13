import type { Dispatch, SetStateAction } from "react";

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sale_price?: number;
  thumb: string;
  images: string[];
  categories: Category[];
  track_stock?: boolean;
}

export interface ColorOption {
  id: string;
  name: string;
  image: string;
}

export interface SizeOption {
  id: string;
  name: string;
}

export interface ProductInformationProps {
  product: Product;
  displayPrice: number;
  displaySalePrice: number;
  isSelectedVariantAvailable: boolean;
  finalPrice: number;
  showFullDescription: boolean;
  sizeOptions: SizeOption[];
  selectedSizeId: string;
  shouldShowSeeMore: boolean;
  shortDescription: string;
  fullDescription: string;
  setShowFullDescription: (show: boolean) => void;
  setSelectedColorId: (colorId: string) => void;
  selectedColorName: string;
  selectedColorId: string;
  colorOptions: ColorOption[];
  isSizeAvailable: (sizeId: string) => boolean;
  setSelectedSizeId: (sizeId: string) => void;
  handleCartToggle: () => void;
  itemInCart: boolean;
  selectedSizeName: string;
  isColorAvailable: (colorId: string) => boolean;
}

export interface ProductImage {
  id: number;
  src: string;
  alt: string;
}

export interface MobileShareAndFavoriteButtonsAndNavigationButtonsProps {
  handleShare: () => void | Promise<void>;
  selectedImage: number;
  isProductFavorite: boolean;
  setSelectedImage: React.Dispatch<SetStateAction<number>>;
  productImages: ProductImage[];
  handleFavoriteToggle: () => void;
}

export interface ProductImage {
  id: number;
  src: string;
  alt: string;
}

export interface ImageGalleryProps {
  productImages: ProductImage[];
  selectedImage: number;
  isSelectedVariantAvailable: boolean;
  itemInCart: boolean;
  itemQuantityInCart: number;
  setSelectedImage: React.Dispatch<SetStateAction<number>>;
  selectedColorId: string;
  handleCartToggle: () => void;
}

export interface MobileShareAndFavoriteButtonsProps {
  handleFavoriteToggle: () => void;
  isProductFavorite: boolean;
  handleShare: () => void | Promise<void>;
}

export interface PaginationProductReviewsProps {
  currentPage: number;
  totalPages: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
}

export interface FilterContentProps {
  toggleRating: (rating: number) => void;
  selectedRatings: number[];
  selectedTopics: string[];
  setShowMobileFilters: Dispatch<SetStateAction<boolean>>;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  setSelectedTopics: Dispatch<SetStateAction<string[]>>;
  setSelectedRatings: Dispatch<SetStateAction<number[]>>;
  toggleTopic: (topic: string) => void;
}

export interface ErrorPageProps {
  error?: Error;
  resetError?: () => void;
}
