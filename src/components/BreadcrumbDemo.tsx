import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronRight, MoreHorizontal, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CustomBreadcrumbProps } from "@/types/api.types";

const AdvancedBreadcrumb: React.FC<CustomBreadcrumbProps> = ({
  items,
  className = "",
  maxItems = 3,
  showHomeIcon = true,
}) => {
  // For mobile: show only first and last items
  const renderMobileBreadcrumb = () => {
    if (items.length <= 2) {
      return renderFullBreadcrumb();
    }

    const firstItem = items[0];
    const lastItem = items[items.length - 1];
    const middleItems = items.slice(1, -1);

    return (
      <BreadcrumbList className="flex items-center gap-1 sm:gap-2 max-sm:px-4">
        {/* First Item */}
        <BreadcrumbItem>
          <BreadcrumbLink
            href={firstItem.href}
            className="flex items-center gap-1 text-xs sm:text-sm md:text-base font-medium font-['Clash_Grotesk'] text-[#8F8F8F] hover:text-[#292929] transition-colors"
          >
            {showHomeIcon && <Home className="w-3 h-3 sm:w-4 sm:h-4" />}
            <span className="hidden sm:inline">{firstItem.label}</span>
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator className="[&>svg]:size-3">
          <ChevronRight className="text-[#818B9C]" />
        </BreadcrumbSeparator>

        {/* Middle Items Dropdown */}
        {middleItems.length > 0 && (
          <>
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-1 hover:bg-gray-100"
                  >
                    <MoreHorizontal className="w-4 h-4 text-[#8F8F8F]" />
                    <span className="sr-only">Show more</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {middleItems.map((item) => (
                    <DropdownMenuItem key={item.id} asChild>
                      <a
                        href={item.href}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <ChevronRight className="w-3 h-3" />
                        {item.label}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>

            <BreadcrumbSeparator className="[&>svg]:size-3">
              <ChevronRight className="text-[#818B9C]" />
            </BreadcrumbSeparator>
          </>
        )}

        {/* Last Item */}
        <BreadcrumbItem>
          {lastItem.active ? (
            <BreadcrumbPage className="text-xs sm:text-sm md:text-base font-medium leading-[160%] font-['Clash_Grotesk'] text-[#292929] line-clamp-1">
              {lastItem.label}
            </BreadcrumbPage>
          ) : (
            <BreadcrumbLink
              href={lastItem.href}
              className="text-xs sm:text-sm md:text-base font-medium leading-[160%] font-['Clash_Grotesk'] text-[#8F8F8F] hover:text-[#292929] transition-colors line-clamp-1"
            >
              {lastItem.label}
            </BreadcrumbLink>
          )}
        </BreadcrumbItem>
      </BreadcrumbList>
    );
  };

  // For desktop: show all items or collapse based on maxItems
  const renderFullBreadcrumb = () => {
    const shouldCollapse = items.length > maxItems;

    if (!shouldCollapse) {
      return (
        <BreadcrumbList className="flex items-center gap-1 sm:gap-2">
          {items.map((item, index) => (
            <React.Fragment key={item.id}>
              <BreadcrumbItem>
                {item.active ? (
                  <BreadcrumbPage className="text-xs sm:text-sm md:text-base font-medium leading-[160%] font-['Clash_Grotesk'] text-[#292929]">
                    {index === 0 && showHomeIcon && (
                      <Home className="inline w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    )}
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    href={item.href}
                    className="flex items-center gap-1 text-xs sm:text-sm md:text-base font-medium leading-[160%] font-['Clash_Grotesk'] text-[#8F8F8F] hover:text-[#292929] transition-colors"
                  >
                    {index === 0 && showHomeIcon && (
                      <Home className="w-3 h-3 sm:w-4 sm:h-4" />
                    )}
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < items.length - 1 && (
                <BreadcrumbSeparator className="[&>svg]:size-3">
                  <ChevronRight className="text-[#818B9C]" />
                </BreadcrumbSeparator>
              )}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      );
    }

    // Collapsed view for many items
    const firstItem = items[0];
    const lastItems = items.slice(-2);
    const middleItems = items.slice(1, -2);

    return (
      <BreadcrumbList className="flex items-center gap-1 sm:gap-2">
        {/* First Item */}
        <BreadcrumbItem>
          <BreadcrumbLink
            href={firstItem.href}
            className="flex items-center gap-1 text-xs sm:text-sm md:text-base font-medium font-['Clash_Grotesk'] text-[#8F8F8F] hover:text-[#292929] transition-colors"
          >
            {showHomeIcon && <Home className="w-3 h-3 sm:w-4 sm:h-4" />}
            {firstItem.label}
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator className="[&>svg]:size-3">
          <ChevronRight className="text-[#818B9C]" />
        </BreadcrumbSeparator>

        {/* Collapsed Middle Items */}
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-auto p-1 hover:bg-gray-100"
              >
                <MoreHorizontal className="w-4 h-4 text-[#8F8F8F]" />
                <span className="sr-only">Show {middleItems.length} more</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {middleItems.map((item) => (
                <DropdownMenuItem key={item.id} asChild>
                  <a
                    href={item.href}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3" />
                    {item.label}
                  </a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>

        <BreadcrumbSeparator className="[&>svg]:size-3">
          <ChevronRight className="text-[#818B9C]" />
        </BreadcrumbSeparator>

        {/* Last Items */}
        {lastItems.map((item, index) => (
          <React.Fragment key={item.id}>
            <BreadcrumbItem>
              {item.active ? (
                <BreadcrumbPage className="text-xs sm:text-sm md:text-base font-medium leading-[160%] font-['Clash_Grotesk'] text-[#292929]">
                  {item.label}
                </BreadcrumbPage>
              ) : (
                <BreadcrumbLink
                  href={item.href}
                  className="text-xs sm:text-sm md:text-base font-medium leading-[160%] font-['Clash_Grotesk'] text-[#8F8F8F] hover:text-[#292929] transition-colors"
                >
                  {item.label}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {index < lastItems.length - 1 && (
              <BreadcrumbSeparator className="[&>svg]:size-3">
                <ChevronRight className="text-[#818B9C]" />
              </BreadcrumbSeparator>
            )}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    );
  };

  return (
    <Breadcrumb className={`py-2 md:py-4 ${className}`}>
      {/* Show mobile breadcrumb on small screens */}
      <div className="block lg:hidden">{renderMobileBreadcrumb()}</div>
      {/* Show full breadcrumb on large screens */}
      <div className="hidden lg:block">{renderFullBreadcrumb()}</div>
    </Breadcrumb>
  );
};

export { AdvancedBreadcrumb };
