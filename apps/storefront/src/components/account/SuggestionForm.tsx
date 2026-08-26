"use client";

import Button from "@/components/common/Button";
import Input, { Textarea } from "@/components/common/Input";
import { showToast } from "@/components/common/Toast";

export default function SuggestionForm({ onSubmit, onCancel }: { onSubmit: () => void; onCancel: () => void }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        showToast("Suggestion submitted");
        onSubmit();
      }}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Product name" placeholder="Fenty Beauty Pro Filt'r" />
        <Input label="Brand" placeholder="Fenty Beauty" />
        <Textarea label="Why should we carry it?" span2 rows={3} />
        <Input label="Image URL" hint="(optional)" span2 />
      </div>
      <div className="mt-[22px] flex gap-3">
        <Button type="submit" variant="primary">
          Submit suggestion
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="!border-[#EFDCE1] !text-[#7C6670]">
          Cancel
        </Button>
      </div>
    </form>
  );
}
