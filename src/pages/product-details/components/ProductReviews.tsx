import { useState } from "react";
import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Image as ImageIcon, Video, Filter } from "lucide-react";
import { allReviews, ratingDistribution } from "@/constant/data";
import { StarRating } from "../../../components/StarRating";
import ReviewsListComponent from "./ReviewsListComponent";
import { useAuthModalStore } from "@/stores/useAuthModalStore"; // ✅ Import Zustand store
import ProgressBar from "./ProgressBar";
import FilterContent from "./FilterContent";
import PaginationProductReviews from "./PaginationProductReviews";

export default function ProductReviews() {
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState("all");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const { openAuthModal } = useAuthModalStore();

  const reviewsPerPage = 5;

  const toggleRating = (rating: number) => {
    setSelectedRatings((prev) =>
      prev.includes(rating)
        ? prev.filter((r) => r !== rating)
        : [...prev, rating]
    );
    setCurrentPage(1);
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
    setCurrentPage(1);
  };

  const handleAuthAction = () => {
    openAuthModal();
  };

  const getFilteredReviews = () => {
    let filtered = [...allReviews];

    if (activeTab === "with-description") {
      filtered = filtered.filter((review) => review.comment.length > 50);
    } else if (activeTab === "with-media") {
      filtered = filtered.filter(
        (review) => review.hasImage || review.hasVideo
      );
    }

    if (selectedRatings.length > 0) {
      filtered = filtered.filter((review) =>
        selectedRatings.includes(review.rating)
      );
    }

    return filtered;
  };

  const filteredReviews = getFilteredReviews();
  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);
  const startIndex = (currentPage - 1) * reviewsPerPage;
  const currentReviews = filteredReviews.slice(
    startIndex,
    startIndex + reviewsPerPage
  );

  return (
    <div className="max-w-[1200px] mx-auto p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Review Chart Section */}
      <div className="space-y-4 md:space-y-6">
        <h2 className="text-xl md:text-2xl font-semibold text-[#141414] font-['Clash_Grotesk']">
          Product Reviews
        </h2>

        <div className="border border-dashed border-[#B8B8B8] rounded-lg p-4 md:p-6">
          <div className="flex flex-col md:flex-row items-start gap-6 md:gap-0 md:justify-between">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative w-16 h-16 md:w-20 md:h-20">
                <div className="absolute inset-0 bg-[#E4E9EE] rounded-full" />
                <div
                  className="absolute inset-0 bg-[#FFA439] rounded-full"
                  style={{ clipPath: "inset(0 0 0 50%)" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-base md:text-lg font-semibold text-[#0B0F0E]">
                    4.5
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <StarRating rating={5} size={16} />
                <p className="text-[#525252] text-xs md:text-sm">
                  Based on 219 reviews
                </p>
              </div>
            </div>

            <div className="flex-1 w-full space-y-3 md:space-y-4 max-w-full">
              {ratingDistribution.map((item) => (
                <div
                  key={item.stars}
                  className="flex items-center justify-between gap-3 md:gap-6"
                >
                  <div className="flex items-center gap-2 w-12 md:w-20">
                    <span className="text-xs md:text-sm font-medium text-[#0B0F0E] w-3 md:w-4">
                      {item.stars}
                    </span>
                    <Star
                      size={14}
                      className="fill-[#FFA439] text-[#FFA439] md:w-4 md:h-4"
                    />
                  </div>

                  <ProgressBar percentage={item.percentage} />

                  <span className="text-xs md:text-sm font-medium text-[#0B0F0E] w-8 md:w-12 text-right">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-10">
        <div className="hidden md:block w-[278px] shrink-0">
          <div className="border border-dashed border-[#BBBBBB] rounded-lg p-6 sticky top-4">
            <h3 className="text-lg font-semibold text-[#292929] mb-4 font-['Clash_Grotesk']">
              Reviews Filter
            </h3>
            <FilterContent
              toggleRating={toggleRating}
              selectedRatings={selectedRatings}
              selectedTopics={selectedTopics}
              setShowMobileFilters={setShowMobileFilters}
              setCurrentPage={setCurrentPage}
              setSelectedTopics={setSelectedTopics}
              setSelectedRatings={setSelectedRatings}
              toggleTopic={toggleTopic}
            />
          </div>
        </div>

        <div className="flex-1 space-y-6 md:space-y-8 min-w-0">
          <Sheet open={showMobileFilters} onOpenChange={setShowMobileFilters}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="md:hidden w-full border-[#BBBBBB] flex items-center justify-center gap-2"
              >
                <Filter size={20} />
                Filters
                {(selectedRatings.length > 0 || selectedTopics.length > 0) && (
                  <span className="ml-2 bg-[#141414] text-white text-xs px-2 py-0.5 rounded-full">
                    {selectedRatings.length + selectedTopics.length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px]">
              <SheetHeader>
                <SheetTitle>Reviews Filter</SheetTitle>
                <SheetDescription>
                  Filter reviews by rating and topics
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6">
                <FilterContent
                  toggleRating={toggleRating}
                  selectedRatings={selectedRatings}
                  selectedTopics={selectedTopics}
                  setShowMobileFilters={setShowMobileFilters}
                  setCurrentPage={setCurrentPage}
                  setSelectedTopics={setSelectedTopics}
                  setSelectedRatings={setSelectedRatings}
                  toggleTopic={toggleTopic}
                />
              </div>
            </SheetContent>
          </Sheet>

          <Tabs
            value={activeTab}
            onValueChange={(value) => {
              setActiveTab(value);
              setCurrentPage(1);
            }}
          >
            <div className="space-y-4">
              <h3 className="text-base md:text-lg font-semibold text-[#292929] font-['Clash_Grotesk']">
                Review Lists ({filteredReviews.length} reviews)
              </h3>

              <TabsList className="bg-transparent border-b border-[#E6E6E6] rounded-none p-0 h-auto w-full flex-col md:flex-row items-start md:items-center gap-2">
                <TabsTrigger
                  value="all"
                  className="data-[state=active]:bg-[#EBEBEB] data-[state=active]:border-[#333333] border border-transparent rounded-md px-3 md:px-4 py-2 text-sm md:text-base w-full md:w-auto"
                >
                  All Reviews
                </TabsTrigger>
                <TabsTrigger
                  value="with-description"
                  className="data-[state=active]:bg-[#EBEBEB] data-[state=active]:border-[#333333] border border-transparent rounded-md px-3 md:px-4 py-2 text-sm md:text-base w-full md:w-auto"
                >
                  With Description
                </TabsTrigger>
                <TabsTrigger
                  value="with-media"
                  className="data-[state=active]:bg-[#EBEBEB] data-[state=active]:border-[#333333] border border-transparent rounded-md px-3 md:px-4 py-2 flex items-center justify-center gap-2 text-sm md:text-base w-full md:w-auto"
                >
                  <ImageIcon size={14} className="md:w-4 md:h-4" />
                  <Video size={14} className="md:w-4 md:h-4" />
                  <span className="hidden md:inline">With Photo & Video</span>
                  <span className="md:hidden">Media</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                <ReviewsListComponent
                  reviews={currentReviews}
                  onAuthRequired={handleAuthAction}
                />
              </TabsContent>
              <TabsContent value="with-description" className="mt-6">
                <ReviewsListComponent
                  reviews={currentReviews}
                  onAuthRequired={handleAuthAction}
                />
              </TabsContent>
              <TabsContent value="with-media" className="mt-6">
                <ReviewsListComponent
                  reviews={currentReviews}
                  onAuthRequired={handleAuthAction}
                />
              </TabsContent>
            </div>
          </Tabs>

          {totalPages > 1 && (
            <div className="mt-6 md:mt-8">
              <PaginationProductReviews
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
              />
            </div>
          )}

          {filteredReviews.length === 0 && (
            <div className="text-center py-12 text-[#7A7A7A]">
              <p className="text-base md:text-lg">
                No reviews match your filters.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSelectedRatings([]);
                  setSelectedTopics([]);
                  setActiveTab("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
