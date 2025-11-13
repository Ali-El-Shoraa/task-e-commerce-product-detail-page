import { Button } from "@/components/ui/button";
import { Search, ArrowLeft, Home, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProductNotFound() {
  const suggestedSearches = [
    "Sneakers",
    "Running Shoes",
    "Casual Shoes",
    "Sports Footwear",
    "Latest Collection",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#F2F2F2]">
        <div className="max-w-[1200px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#141414] rounded-lg"></div>
              <span className="text-xl font-semibold text-[#141414] font-['Clash_Grotesk']">
                Brand
              </span>
            </Link>

            <Button variant="outline" asChild>
              <Link to="/" className="flex items-center gap-2">
                <ArrowLeft size={16} />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="text-center space-y-8">
          {/* Illustration */}
          <div className="relative w-64 h-64 mx-auto">
            <div className="absolute inset-0 bg-[#F8F8F8] rounded-full"></div>
            <div className="absolute inset-8 bg-[#F2F2F2] rounded-full"></div>
            <div className="absolute inset-16 bg-[#EBEBEB] rounded-full flex items-center justify-center">
              <ShoppingBag size={48} className="text-[#8F8F8F]" />
            </div>
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#141414] rounded-full flex items-center justify-center">
              <Search size={24} className="text-white" />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-[#141414] font-['Clash_Grotesk']">
              Product Not Found
            </h1>
            <p className="text-xl text-[#666666] max-w-2xl mx-auto font-['Clash_Grotesk']">
              We couldn't find the product you're looking for. It might be
              unavailable, out of stock, or the link might be incorrect.
            </p>
          </div>

          {/* Suggested Searches */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#292929] font-['Clash_Grotesk']">
              Try searching for:
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {suggestedSearches.map((search, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="border-[#E6E6E6] text-[#525252] hover:bg-[#F8F8F8] font-['Clash_Grotesk']"
                  asChild
                >
                  <Link to={`/search?q=${encodeURIComponent(search)}`}>
                    {search}
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 pt-8">
            <Button
              className="bg-[#141414] hover:bg-[#2a2a2a] text-white font-['Clash_Grotesk']"
              asChild
            >
              <Link to="/products">
                <ShoppingBag size={16} className="mr-2" />
                Browse All Products
              </Link>
            </Button>

            <Button
              variant="outline"
              className="border-[#B8B8B8] text-[#333333] font-['Clash_Grotesk']"
              asChild
            >
              <Link to="/">
                <Home size={16} className="mr-2" />
                Go to Homepage
              </Link>
            </Button>
          </div>

          {/* Support Info */}
          <div className="pt-8 border-t border-[#F2F2F2]">
            <p className="text-[#8F8F8F] text-sm font-['Clash_Grotesk']">
              Need help?{" "}
              <a
                href="/contact"
                className="text-[#141414] underline font-medium"
              >
                Contact our support team
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
