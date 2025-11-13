import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { ImageIcon, ThumbsDown, ThumbsUp, Video } from "lucide-react";

export default function ReviewsList({
  reviews,
  onAuthRequired,
}: {
  reviews: any[];
  onAuthRequired: () => void;
}) {
  return (
    <div className="space-y-6">
      {reviews.map((review, index) => (
        <div key={review.id} className="space-y-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            {/* Review Content */}
            <div className="space-y-3 md:space-y-4 flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <StarRating rating={review.rating} size={16} />
                {review.hasImage && (
                  <ImageIcon size={14} className="text-[#666666]" />
                )}
                {review.hasVideo && (
                  <Video size={14} className="text-[#666666]" />
                )}
              </div>

              <div className="space-y-1">
                <h4 className="font-semibold text-sm md:text-base text-[#141414] font-['Clash_Grotesk']">
                  {review.title}
                </h4>
                <p className="text-[#818B9C] text-xs md:text-sm">
                  {review.comment}
                </p>
              </div>

              {/* Review Images */}
              {review.images && review.images.length > 0 && (
                <div className="flex gap-2 overflow-x-auto">
                  {review.images.map((img: string, i: number) => (
                    <div
                      key={i}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-md overflow-hidden bg-[#F2F2F2] shrink-0"
                    >
                      <img
                        src={img}
                        alt={`Review ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-7 h-7 md:w-8 md:h-8 bg-gray-200 rounded-full shrink-0" />
                <div className="flex flex-wrap items-center gap-1 md:gap-2 min-w-0">
                  <span className="font-medium text-[#0B0F0E] text-xs md:text-sm">
                    {review.author}
                  </span>
                  <span className="text-[#818B9C] text-xs md:text-sm">
                    {review.date}
                  </span>
                </div>
              </div>
            </div>

            {/* Like/Dislike Buttons */}
            <div className="flex items-center gap-2 md:gap-4 justify-start md:justify-end">
              <Button
                variant="outline"
                className="h-10 md:h-12 border-[#E4E9EE] hover:border-[#333333] flex-1 md:flex-initial"
                onClick={onAuthRequired}
              >
                <div className="flex items-center gap-1 md:gap-2">
                  <ThumbsUp size={16} className="md:w-5 md:h-5" />
                  <span className="text-[#0B0F0E] text-sm md:text-base">
                    {review.likes}
                  </span>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-10 md:h-12 border-[#E4E9EE] hover:border-[#333333] flex-1 md:flex-initial"
                onClick={onAuthRequired}
              >
                <div className="flex items-center gap-1 md:gap-2">
                  <ThumbsDown size={16} className="md:w-5 md:h-5" />
                  <span className="text-[#0B0F0E] text-sm md:text-base">
                    {review.dislikes}
                  </span>
                </div>
              </Button>
            </div>
          </div>

          {/* Separator */}
          {index < reviews.length - 1 && (
            <div className="border-t border-dashed border-[#A3A3A3]" />
          )}
        </div>
      ))}
    </div>
  );
}
