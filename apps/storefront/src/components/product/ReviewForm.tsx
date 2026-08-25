"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import { Textarea } from "@/components/common/Input";
import { showToast } from "@/components/common/Toast";

export default function ReviewForm({ onSubmit, onCancel }: { onSubmit: () => void; onCancel: () => void }) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        showToast("Review submitted for approval");
        onSubmit();
      }}
    >
      <div className="mb-4">
        <span className="mb-2 block text-[13px] font-semibold text-[#4A343C]">Your rating</span>
        <div className="flex gap-1 text-2xl text-[#E0A400]">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" onClick={() => setRating(n)} className="leading-none">
              {n <= rating ? "★" : "☆"}
            </button>
          ))}
        </div>
      </div>
      <Textarea
        label="Your review"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What did you think of this product?"
      />
      <div className="mt-5 flex gap-3">
        <Button type="submit" variant="primary">
          Submit review
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
