"use client";

import { useState } from "react";
import type { Review } from "@/types/product";
import ReviewCard from "./ReviewCard";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import ReviewForm from "./ReviewForm";

export default function ReviewList({ reviews, productName }: { reviews: Review[]; productName: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4.5">
      {reviews.length === 0 ? (
        <p className="text-sm text-[#8A6B72]">No reviews yet — be the first to share your experience.</p>
      ) : (
        reviews.map((r) => <ReviewCard key={r.name} review={r} />)
      )}
      <Button variant="outline" onClick={() => setOpen(true)} className="self-start">
        Write a review
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title={`Review ${productName}`}>
        <ReviewForm onSubmit={() => setOpen(false)} onCancel={() => setOpen(false)} />
      </Modal>
    </div>
  );
}
