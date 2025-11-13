import type { ProductRelatedProducts } from "@/types/api.types";
import { Facebook, Instagram, Mail, Twitter } from "lucide-react";

export const breadcrumbItems = [
  { id: 1, label: "Home", href: "#", active: false },
  { id: 2, label: "Electronics", href: "#", active: false },
  {
    id: 3,
    label: "Smartphones",
    href: "#",
    active: false,
  },
  { id: 4, label: "iPhone 15 Pro", href: "#", active: true },
];

export const footerLinks = {
  company: [
    { name: "About Us", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Blog", href: "#" },
  ],
  services: [
    { name: "Shipping & Delivery", href: "#" },
    { name: "Returns & Refunds", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "Order Tracking", href: "#" },
    { name: "Size Guide", href: "#" },
    { name: "FAQ", href: "#" },
  ],
};

export const socialIcons = [
  {
    icon: Facebook,
    href: "#",
    bgColor: "bg-white",
    iconColor: "text-[#121212]",
  },
  {
    icon: Instagram,
    href: "#",
    bgColor: "bg-white",
    iconColor: "text-[#121212]",
  },
  {
    icon: Twitter,
    href: "#",
    bgColor: "bg-white",
    iconColor: "text-[#121212]",
  },
  {
    icon: Mail,
    href: "#",
    bgColor: "bg-white",
    iconColor: "text-[#121212]",
  },
];

export const popularSearches = [
  { term: "Wireless Earbuds", trending: true },
  { term: "Gaming Laptops", trending: false },
  { term: "Smart Watches", trending: true },
  { term: "Home Decor", trending: false },
  { term: "Fitness Trackers", trending: true },
];

export const recentSearches = ["iPhone 15", "Nike Shoes", "Kitchen Appliances"];

export const categories = [
  { name: "Electronics", icon: "⚡" },
  { name: "Fashion", icon: "👕" },
  { name: "Home & Garden", icon: "🏠" },
  { name: "Sports", icon: "⚽" },
  { name: "Beauty", icon: "💄" },
  { name: "Toys", icon: "🧸" },
  { name: "Books", icon: "📚" },
  { name: "Automotive", icon: "🚗" },
];

export const ratingDistribution = [
  { stars: 5, percentage: 84, count: 128 },
  { stars: 4, percentage: 48, count: 82 },
  { stars: 3, percentage: 15, count: 9 },
  { stars: 2, percentage: 0, count: 0 },
  { stars: 1, percentage: 0, count: 0 },
];

export const reviewTopics = [
  "Product Quality",
  "Seller Services",
  "Product Price",
  "Shipment",
  "Match with Description",
];

export const allReviews = [
  {
    id: 1,
    rating: 5,
    title: "This is amazing product I have.",
    comment:
      "I'm very satisfied with the quality and the delivery was fast. The material is excellent and matches the description perfectly.",
    author: "John D.",
    date: "2 days ago",
    likes: 128,
    dislikes: 5,
    helpful: true,
    hasImage: true,
    hasVideo: false,
    images: [
      "https://easyorders.fra1.digitaloceanspaces.com/1735836944747077894.webp",
    ],
  },
  {
    id: 2,
    rating: 4,
    title: "Good value for money",
    comment:
      "The product is good but could be better in some aspects. Overall satisfied with my purchase.",
    author: "Sarah M.",
    date: "1 week ago",
    likes: 82,
    dislikes: 3,
    helpful: true,
    hasImage: false,
    hasVideo: false,
  },
  {
    id: 3,
    rating: 5,
    title: "Excellent quality and fast shipping",
    comment:
      "Exactly as described. Very happy with this purchase. The photos don't do it justice!",
    author: "Mike R.",
    date: "2 weeks ago",
    likes: 95,
    dislikes: 2,
    helpful: true,
    hasImage: true,
    hasVideo: true,
    images: [
      "https://easyorders.fra1.digitaloceanspaces.com/1735836957769748053.webp",
    ],
  },
  {
    id: 4,
    rating: 4,
    title: "Pretty good product",
    comment: "Nice quality for the price. Would recommend to others.",
    author: "Emily W.",
    date: "3 weeks ago",
    likes: 67,
    dislikes: 4,
    helpful: true,
    hasImage: true,
    hasVideo: false,
    images: [
      "https://easyorders.fra1.digitaloceanspaces.com/1735836966489475540.jpg",
    ],
  },
  {
    id: 5,
    rating: 5,
    title: "Perfect! Love it",
    comment: "This exceeded my expectations. Great quality and fast delivery.",
    author: "David L.",
    date: "1 month ago",
    likes: 104,
    dislikes: 1,
    helpful: true,
    hasImage: false,
    hasVideo: false,
  },
  {
    id: 6,
    rating: 3,
    title: "It's okay",
    comment: "Average product. Nothing special but it works.",
    author: "Lisa K.",
    date: "1 month ago",
    likes: 23,
    dislikes: 8,
    helpful: false,
    hasImage: false,
    hasVideo: false,
  },
  {
    id: 7,
    rating: 5,
    title: "Highly recommended",
    comment: "Excellent product! Will buy again. Check out my video review!",
    author: "Tom H.",
    date: "2 months ago",
    likes: 156,
    dislikes: 2,
    helpful: true,
    hasImage: true,
    hasVideo: true,
    images: [
      "https://easyorders.fra1.digitaloceanspaces.com/1735823720177770018.webp",
    ],
  },
  {
    id: 8,
    rating: 4,
    title: "Good purchase",
    comment: "Happy with the quality. Shipping was quick.",
    author: "Anna P.",
    date: "2 months ago",
    likes: 74,
    dislikes: 5,
    helpful: true,
    hasImage: true,
    hasVideo: false,
    images: [
      "https://easyorders.fra1.digitaloceanspaces.com/1735836944747077894.webp",
    ],
  },
];

export const defaultProducts: ProductRelatedProducts[] = [
  {
    id: "1",
    name: "Achilles Pro Sneakers",
    price: 190,
    sale_price: 160,
    thumb:
      "https://easyorders.fra1.digitaloceanspaces.com/1735836944747077894.webp",
    slug: "Sneakers",
    description:
      "Premium genuine suede and leather sneakers with exceptional comfort and style",
  },
  {
    id: "2",
    name: "Classic Leather Shoes",
    price: 220,
    sale_price: 180,
    thumb:
      "https://easyorders.fra1.digitaloceanspaces.com/1735836957769748053.webp",
    slug: "Sneakers",
    description:
      "Timeless design with premium leather construction for everyday elegance",
  },
  {
    id: "3",
    name: "Sport Runner Elite",
    price: 250,
    thumb:
      "https://easyorders.fra1.digitaloceanspaces.com/1735836966489475540.jpg",
    slug: "Sneakers",
    description:
      "High-performance running shoes with advanced cushioning technology",
  },
  {
    id: "4",
    name: "Urban Casual Mules",
    price: 170,
    sale_price: 140,
    thumb:
      "https://easyorders.fra1.digitaloceanspaces.com/1735823720177770018.webp",
    slug: "Sneakers",
    description: "Comfortable slip-on mules perfect for casual urban lifestyle",
  },
];
