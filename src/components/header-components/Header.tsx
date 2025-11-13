import { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { ChevronDown, User } from "lucide-react";
import WishlistSheet from "./WishlistSheet";
import { categories } from "@/constant/data";
import EnhancedSearch from "./EnhancedSearch";
import MobileNavigationMenu from "./MobileNavigationMenu";
import ShoppingCartSheet from "./ShoppingCartSheet";

export default function ModernHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-md" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto">
          {/* Top Bar */}
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8 border-b border-dashed">
            {/* Left Section - Mobile Menu & Logo */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Mobile Menu Button */}
              <MobileNavigationMenu />

              {/* Logo */}
              <div className="shrink-0">
                <img
                  src="/image/logo.png"
                  alt="Logo"
                  className="h-7 w-auto sm:h-8 object-contain transition-all duration-300 hover:scale-105"
                  loading="eager"
                />
              </div>
            </div>

            {/* Right Section - Navigation Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search Trigger */}
              <EnhancedSearch />

              {/* Center Section - Desktop Categories */}
              <div className="hidden lg:flex items-center">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 h-10 px-4 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <span>Categories</span>
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className="w-64 p-2 grid grid-cols-2 gap-1"
                  >
                    {categories.map((category) => (
                      <DropdownMenuItem
                        key={category.name}
                        className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-gray-50"
                      >
                        <span className="text-lg">{category.icon}</span>
                        <span className="text-sm font-medium">
                          {category.name}
                        </span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Sign In */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden sm:flex items-center gap-2 h-10 px-3 text-gray-600 hover:text-gray-900"
                  >
                    <User className="w-4 h-4" />
                    <span className="text-sm hidden md:inline">Sign in</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    My Account
                  </DropdownMenuItem>
                  <DropdownMenuItem>Orders</DropdownMenuItem>
                  <DropdownMenuItem>Wishlist</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Wishlist Sheet */}
              <WishlistSheet />

              {/* Shopping Cart Sheet */}
              <ShoppingCartSheet />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
