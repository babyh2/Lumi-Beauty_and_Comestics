import { starString } from "@/lib/format";

export default function StarRating({
  rating,
  reviewCount,
  size = "text-[13px]",
}: {
  rating: number | null;
  reviewCount?: string;
  size?: string;
}) {
  if (rating == null) {
    return <span className="text-xs font-medium text-[#8A6B72]">No ratings yet</span>;
  }

  return (
    <div className="flex items-center gap-1.5">
      <span className={`${size} font-semibold text-[#E0A400]`}>{starString(rating)}</span>
      <span className="text-xs font-medium text-[#6B4F58]">
        {rating.toFixed(1)}
        {reviewCount ? ` (${reviewCount})` : ""}
      </span>
    </div>
  );
}

export { StarRating };
