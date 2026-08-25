"use client";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import { showToast } from "@/components/common/Toast";

export default function PasswordForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        showToast("Password updated");
      }}
      className="rounded-[18px] border border-[#F2E4E7] bg-white p-7"
    >
      <h2 className="mb-5 text-[19px] font-extrabold text-[#1A1013]">Change password</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input label="Current" type="password" />
        <Input label="New" type="password" />
        <Input label="Confirm" type="password" />
      </div>
      <Button type="submit" variant="outline" className="mt-[22px]">
        Update password
      </Button>
    </form>
  );
}
