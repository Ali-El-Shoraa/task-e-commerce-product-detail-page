export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  sale_price?: number;
  thumb: string;
  images: string[];
  quantity: number;
  sku: string;
  categories: Category[];
  variations?: Variation[];
  reviews?: Review[];
  is_reviews_enabled: boolean;
  is_free_shipping: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Variation {
  id: string;
  name: string;
  type: "dropdown" | "buttons" | "color";
  props: VariationProp[];
}

export interface VariationProp {
  id: string;
  name: string;
  value: string;
  price: number;
  sale_price?: number;
  quantity: number;
  color?: string;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  comment: string;
  date: string;
  likes: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface BreadcrumbItemType {
  id: number;
  label: string;
  href: string;
  active?: boolean;
}

export interface CustomBreadcrumbProps {
  items: BreadcrumbItemType[];
  className?: string;
  maxItems?: number; // Maximum items to show before collapsing
  showHomeIcon?: boolean; // Show home icon for first item
}

export interface Category {
  id: string;
  updated_at: string;
  thumb: string;
  created_at: string;
  name: string;
  store_id: string;
  children: null;
  slug: string;
  show_in_header: boolean;
  products: Product[] | null;
  position: number;
}

export interface ProductRelatedProducts {
  id: string;
  name: string;
  price: number;
  sale_price?: number;
  thumb: string;
  slug: string;
  description?: string;
}

export interface RelatedProductsProps {
  categories?: Category[];
}
export interface RelatedProductsProps {
  categories?: Category[];
}

export interface FavoriteProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  slug: string;
}

export interface FavoritesState {
  favorites: FavoriteProduct[];
  addToFavorites: (product: FavoriteProduct) => void;
  removeFromFavorites: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (product: FavoriteProduct) => void;
  getTotalFavorites: () => number;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  slug: string;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  colorImage?: string;
  variantId?: string;
}

export interface CartState {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  isInCart: (itemId: string) => boolean;
  getItemQuantity: (itemId: string) => number;
}

// 🔹 أنواع البيانات الأساسية
export interface Category {
  id: string;
  name: string;
}

export interface VariationProp {
  id: string;
  name: string;
  value: string;
}

export interface Variation {
  id: string;
  name: string;
  props: VariationProp[];
}

export interface VariantProp {
  variation: string;
  variation_prop: string;
}

export interface ProductVariant {
  id: string;
  price: number;
  sale_price: number;
  quantity: number;
  variation_props: VariantProp[];
}

export interface ProductDetails {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  sale_price?: number;
  thumb: string;
  images: string[];
  track_stock?: boolean;
  categories: Category[];
  variations?: Variation[];
  variants?: ProductVariant[];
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

export interface ProductImage {
  id: number;
  src: string;
  alt: string;
}

export interface ProductDisplayProps {
  product: ProductDetails;
}

export interface FavoriteItem {
  id: string;
  name: string;
  price: number;
  image: string;
  slug: string;
}

export interface UseFavoritesStore {
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  slug: string;
  selectedColor?: string;
  selectedSize?: string;
  colorImage?: string;
  variantId?: string;
}

export interface UseCartStore {
  addToCart: (item: CartItem, quantity: number) => void;
  removeFromCart: (id: string) => void;
  isInCart: (id: string) => boolean;
  getItemQuantity: (id: string) => number;
}
