import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { reviewTopics } from "@/constant/data";
import type { FilterContentProps } from "@/types/type";
import { ChevronDown } from "lucide-react";

export default function FilterContent({
  toggleRating,
  selectedRatings,
  selectedTopics,
  setShowMobileFilters,
  setCurrentPage,
  setSelectedTopics,
  setSelectedRatings,
  toggleTopic,
}: FilterContentProps) {
  const handleClearAllFilters = () => {
    setSelectedRatings([]);
    setSelectedTopics([]);
    setCurrentPage(1);
    setShowMobileFilters(false);
  };

  const hasActiveFilters =
    selectedRatings.length > 0 || selectedTopics.length > 0;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-[#141414]">Rating</h4>
          <ChevronDown size={16} className="text-[#7A7A7A]" />
        </div>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <label
              key={rating}
              className="flex items-center gap-2 cursor-pointer group"
              htmlFor={`rating-${rating}`}
            >
              <Checkbox
                id={`rating-${rating}`}
                checked={selectedRatings.includes(rating)}
                onCheckedChange={() => toggleRating(rating)}
              />
              <div className="flex items-center gap-1 group-hover:opacity-80 transition-opacity">
                <StarRating rating={rating} size={16} />
              </div>
            </label>
          ))}
        </div>
      </div>
      <div className="border-t border-dashed border-[#A3A3A3]" />
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-[#141414]">Review Topics</h4>
          <ChevronDown size={16} className="text-[#7A7A7A]" />
        </div>
        <div className="space-y-2">
          {reviewTopics.map((topic) => (
            <label
              key={topic}
              className="flex items-center gap-2 cursor-pointer group"
              htmlFor={`topic-${topic}`}
            >
              <Checkbox
                id={`topic-${topic}`}
                checked={selectedTopics.includes(topic)}
                onCheckedChange={() => toggleTopic(topic)}
              />
              <span className="text-sm text-[#818B9C] font-medium group-hover:text-[#141414] transition-colors">
                {topic}
              </span>
            </label>
          ))}
        </div>
      </div>
      {hasActiveFilters && (
        <Button
          variant="outline"
          className="w-full transition-colors hover:bg-red-50 hover:text-red-600 hover:border-red-300"
          onClick={handleClearAllFilters}
        >
          Clear All Filters
        </Button>
      )}
    </div>
  );
}
