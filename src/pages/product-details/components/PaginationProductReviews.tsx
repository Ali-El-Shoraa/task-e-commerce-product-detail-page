import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PaginationProductReviewsProps } from "@/types/type";
import { ChevronDown } from "lucide-react";

export default function PaginationProductReviews({
  currentPage,
  totalPages,
  setCurrentPage,
}: PaginationProductReviewsProps) {
  const pages: number[] = [];
  const maxPagesToShow = window.innerWidth < 768 ? 3 : 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
  const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

  if (endPage - startPage < maxPagesToShow - 1) {
    startPage = Math.max(1, endPage - maxPagesToShow + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        className="w-8 h-8 md:w-10 md:h-10 border-[#E4E9EE] p-0 transition-colors"
        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <ChevronDown size={16} className="-rotate-90" />
      </Button>

      {pages?.map((page) => (
        <Button
          key={page}
          variant="outline"
          size="sm"
          className={cn(
            "w-8 h-8 md:w-10 md:h-10 transition-colors",
            currentPage === page
              ? "border-[#333333] bg-[#EBEBEB]"
              : "border-[#E4E9EE] text-[#7A7A7A]"
          )}
          onClick={() => setCurrentPage(page)}
          aria-label={`Go to page ${page}`}
          aria-current={currentPage === page ? "page" : undefined}
        >
          {page}
        </Button>
      ))}

      <Button
        variant="outline"
        size="sm"
        className="w-8 h-8 md:w-10 md:h-10 border-[#E4E9EE] p-0 transition-colors"
        onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <ChevronDown size={16} className="rotate-90" />
      </Button>
    </div>
  );
}
