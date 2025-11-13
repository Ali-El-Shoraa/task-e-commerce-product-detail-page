import { Star } from "lucide-react";

export const StarRating = ({
  rating,
  size = 20,
}: {
  rating: number;
  size?: number;
}) => {
  return (
    <div className="flex items-center gap-1">
      {[1].map((star) => (
        <Star
          key={star}
          size={size}
          className={`${
            star <= rating ? "fill-[#FFA439] text-[#FFA439]" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
};
