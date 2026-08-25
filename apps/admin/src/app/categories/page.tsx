"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Badge from "@/components/Badge";
import { TYPE_FACETS } from "@lumi/shared";

interface Category {
  value: string;
  label: string;
  count: number;
  custom?: boolean;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(TYPE_FACETS.map((c) => ({ ...c })));
  const [editingValue, setEditingValue] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState("");
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [parent, setParent] = useState("");

  const startEdit = (c: Category) => {
    setEditingValue(c.value);
    setEditLabel(c.label);
  };

  const saveEdit = () => {
    setCategories((prev) =>
      prev.map((c) => (c.value === editingValue ? { ...c, label: editLabel.trim() || c.label } : c))
    );
    setEditingValue(null);
  };

  const removeCategory = (value: string, label: string) => {
    if (window.confirm(`Remove category "${label}"? This only affects your local session.`)) {
      setCategories((prev) => prev.filter((c) => c.value !== value));
    }
  };

  const createCategory = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;
    const value = (handle.trim() || trimmedName).toLowerCase().replace(/\s+/g, "_");
    setCategories((prev) => [...prev, { value, label: trimmedName, count: 0, custom: true }]);
    setName("");
    setHandle("");
    setParent("");
  };

  return (
    <PageShell title="Categories" subtitle={`${categories.length} product types`}>
      <div className="grid grid-cols-[1fr_340px] items-start gap-[22px]">
        <div className="overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white px-6">
          <div className="grid grid-cols-[1fr_120px_110px_130px] gap-3.5 border-b border-[#F4E7EA] py-4 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
            <span>Category</span>
            <span className="text-right">Products</span>
            <span>Status</span>
            <span className="text-right">Actions</span>
          </div>
          {categories.map((c) => (
            <div
              key={c.value}
              className="grid grid-cols-[1fr_120px_110px_130px] items-center gap-3.5 border-b border-[#F8F0F2] py-3.5"
            >
              {editingValue === c.value ? (
                <span className="flex items-center gap-[11px]">
                  <input
                    value={editLabel}
                    onChange={(e) => setEditLabel(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                    autoFocus
                    className="w-full rounded-[9px] border border-[#E0356F] px-2.5 py-1.5 text-sm outline-none"
                  />
                </span>
              ) : (
                <span className="flex items-center gap-[11px]">
                  <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-[#FBEAEE] text-[11.5px] font-extrabold text-[#B81C54]">
                    {c.label.slice(0, 2)}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-[#1A1013]">{c.label}</span>
                    <span className="mt-0.5 block font-mono text-[11.5px] text-[#8C7178]">/{c.value.replace(/_/g, "-")}</span>
                  </span>
                </span>
              )}
              <span className="text-right text-[13.5px] font-bold text-[#1A1013]">{c.count}</span>
              <span>
                <Badge tone={c.custom ? "blue" : "green"}>{c.custom ? "Custom" : "Active"}</Badge>
              </span>
              <span className="flex justify-end gap-[7px]">
                {editingValue === c.value ? (
                  <>
                    <button
                      onClick={saveEdit}
                      className="rounded-[9px] border border-[#E0356F] bg-white px-3 py-[7px] text-[11.5px] font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingValue(null)}
                      className="rounded-[9px] border border-[#F2E4E7] bg-white px-3 py-[7px] text-[11.5px] font-bold text-[#8C7178] hover:bg-[#FBEAEE]"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(c)}
                      className="rounded-[9px] border border-[#F2E4E7] bg-white px-3 py-[7px] text-[11.5px] font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => removeCategory(c.value, c.label)}
                      className="rounded-[9px] border border-[#F2E4E7] bg-white px-3 py-[7px] text-[11.5px] font-bold text-[#8C7178] hover:bg-[#FBEAEE] hover:text-[#A03A52]"
                    >
                      Del
                    </button>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-[22px]">
          <div className="mb-[18px] text-[15px] font-extrabold text-[#1A1013]">Add category</div>
          <div className="flex flex-col gap-3.5">
            <label className="block">
              <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Lip gloss"
                className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Handle</span>
              <input
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="lip-gloss"
                className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Parent</span>
              <select
                value={parent}
                onChange={(e) => setParent(e.target.value)}
                className="w-full rounded-[11px] border border-[#F2E4E7] bg-white px-3.5 py-3 text-sm outline-none"
              >
                <option value="">None (top level)</option>
                {TYPE_FACETS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            <button
              onClick={createCategory}
              disabled={!name.trim()}
              className="rounded-full bg-[#E0356F] py-[13px] text-sm font-bold text-white hover:bg-[#B81C54] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Create category
            </button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
