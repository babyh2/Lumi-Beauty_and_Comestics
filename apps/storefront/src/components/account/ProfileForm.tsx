"use client";

import Avatar from "@/components/common/Avatar";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Select from "@/components/common/Select";
import { showToast } from "@/components/common/Toast";

const FIELDS = [
  { label: "First name", value: "John" },
  { label: "Last name", value: "Doe" },
  { label: "Email", value: "john@mail.com" },
  { label: "Phone", value: "+1 234 567 890" },
  { label: "Birth date", value: "1990-01-01" },
];

export default function ProfileForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        showToast("Profile updated");
      }}
      className="rounded-[18px] border border-[#F2E4E7] bg-white p-7"
    >
      <div className="mb-[26px] flex items-center gap-[18px]">
        <Avatar initials="JD" size="lg" />
        <Button type="button" variant="outline" className="!px-[22px] !py-[11px] !text-[13.5px]">
          Upload photo
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <Input key={f.label} label={f.label} defaultValue={f.value} />
        ))}
        <Select label="Gender" options={[{ label: "Female" }, { label: "Male" }, { label: "Prefer not to say" }]} />
      </div>
      <Button type="submit" variant="primary" className="mt-6">
        Save changes
      </Button>
    </form>
  );
}
