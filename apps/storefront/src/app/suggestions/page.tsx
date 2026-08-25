"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import SuggestionForm from "@/components/account/SuggestionForm";

export default function SuggestionsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3 sm:mb-[22px]">
        <h1 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#1A1013] sm:text-[30px]">Product suggestions</h1>
        <Button variant="primary" onClick={() => setOpen(true)} className="w-full !py-3 !text-[13px] sm:ml-auto sm:w-auto sm:!py-3.5 sm:!text-sm">+ Suggest a product</Button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Suggest a product">
        <SuggestionForm onSubmit={() => setOpen(false)} onCancel={() => setOpen(false)} />
      </Modal>

      <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-10 text-center">
        <p className="text-[15px] text-[#6F5A63]">You have not submitted any product suggestions yet.</p>
      </div>
    </div>
  );
}
