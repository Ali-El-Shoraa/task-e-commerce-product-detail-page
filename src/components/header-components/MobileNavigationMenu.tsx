import { useState } from "react";
import { Button } from "../ui/button";
import { Menu, User, X } from "lucide-react";
import { Separator } from "../ui/separator";
import { categories } from "@/constant/data";

export default function MobileNavigationMenu() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden w-9 h-9 sm:w-10 sm:h-10"
        onClick={() => setIsMobileMenuOpen(true)}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="absolute top-0 left-0 w-80 max-w-[85vw] h-full bg-white shadow-xl overflow-y-auto">
            <div className="p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
              <div className="flex items-center justify-between">
                <img
                  src="/image/logo.png"
                  alt="Logo"
                  className="h-7 object-contain"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* <Button
                variant="ghost"
                className="w-full justify-start gap-3 h-12 text-base"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
              >
                <Search className="w-5 h-5" />
                Search
              </Button> */}

              <Button
                variant="ghost"
                className="w-full justify-start gap-3 h-12 text-base"
              >
                <User className="w-5 h-5" />
                Sign In
              </Button>

              <Separator />

              <div className="pt-2">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map((category) => (
                    <Button
                      key={category.name}
                      variant="ghost"
                      className="w-full justify-start gap-3 h-12"
                    >
                      <span className="text-lg">{category.icon}</span>
                      <span className="text-sm">{category.name}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
