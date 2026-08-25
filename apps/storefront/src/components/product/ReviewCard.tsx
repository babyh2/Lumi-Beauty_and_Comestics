import type { Review } from "@/types/product";
import StarRating from "@/components/common/StarRating";
import Avatar from "@/components/common/Avatar";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-2xl border border-[#F2E4E7] p-[22px_24px]">
      <div className="flex items-center gap-3">
        <Avatar size="sm" />
        <span className="text-sm font-bold text-[#1A1013]">{review.name}</span>
        <StarRating rating={review.rating} size="text-[13px]" />
        <span className="ml-auto text-xs font-medium text-[#8A6B72]">{review.date}</span>
      </div>
      <p className="mt-3.5 text-[15px] leading-[1.65] text-[#5B444C]">{review.text}</p>
    </div>
  );
}
