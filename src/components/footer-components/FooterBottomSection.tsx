import { ChevronDown } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export default function FooterBottomSection() {
  return (
    <div className="max-w-(--my-width) border-t border-dashed border-[#A3A3A3] mx-auto max-sm:px-4 py-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Copyright */}
        <p className="text-[#3E3E59] text-sm text-center sm:text-left">
          © 2024 Nayzak. All rights reserved.
        </p>

        {/* Language & Currency Selectors */}
        <div className="flex items-center gap-6 lg:gap-8">
          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-6 px-0 text-[#121212] text-sm font-medium hover:bg-transparent"
              >
                <div className="flex items-center gap-2">
                  {/* USA Flag SVG */}
                  <span>English</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>Arabic</DropdownMenuItem>
              <DropdownMenuItem>French</DropdownMenuItem>
              <DropdownMenuItem>Spanish</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Currency Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-6 px-0 text-[#121212] text-sm font-medium hover:bg-transparent"
              >
                <div className="flex items-center gap-2">
                  <span>USD</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem>USD - US Dollar</DropdownMenuItem>
              <DropdownMenuItem>EUR - Euro</DropdownMenuItem>
              <DropdownMenuItem>GBP - British Pound</DropdownMenuItem>
              <DropdownMenuItem>SAR - Saudi Riyal</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
