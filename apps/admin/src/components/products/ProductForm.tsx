"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@lumi/shared";
import { BRAND_FACETS, TYPE_FACETS } from "@lumi/shared";

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const back = () => router.push("/products");

  const [tags, setTags] = useState<string[]>(product?.tags ?? ["Vegan", "Cruelty free"]);
  const [addingTag, setAddingTag] = useState(false);
  const [newTag, setNewTag] = useState("");

  const [shades, setShades] = useState(
    product?.colors.length ? product.colors : [{ name: "Default", hex: "#B33A4A" }]
  );

  const removeTag = (tag: string) => setTags((prev) => prev.filter((t) => t !== tag));
  const commitTag = () => {
    const trimmed = newTag.trim();
    if (trimmed && !tags.includes(trimmed)) setTags((prev) => [...prev, trimmed]);
    setNewTag("");
    setAddingTag(false);
  };

  const addShade = () =>
    setShades((prev) => [...prev, { name: `New shade ${prev.length + 1}`, hex: "#CCCCCC" }]);
  const removeShade = (index: number) => setShades((prev) => prev.filter((_, i) => i !== index));

  return (
    <div>
      <button onClick={back} className="mb-4 border-0 bg-transparent p-0 text-[13.5px] font-bold text-[#E0356F]">
        ← Back to products
      </button>
      <div className="grid grid-cols-[1fr_380px] items-start gap-[22px]">
        <div className="flex flex-col gap-5">
          <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
            <div className="mb-5 text-base font-extrabold text-[#1A1013]">Basic information</div>
            <div className="grid grid-cols-2 gap-4">
              <label className="col-span-2 block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Product name</span>
                <input
                  defaultValue={product?.name ?? ""}
                  className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Brand</span>
                <select
                  defaultValue={product?.brandSlug ?? BRAND_FACETS[0]?.value}
                  className="w-full rounded-[11px] border border-[#F2E4E7] bg-white px-3.5 py-3 text-sm outline-none"
                >
                  {BRAND_FACETS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Product type</span>
                <select
                  defaultValue={product?.productTypeSlug ?? TYPE_FACETS[0]?.value}
                  className="w-full rounded-[11px] border border-[#F2E4E7] bg-white px-3.5 py-3 text-sm outline-none"
                >
                  {TYPE_FACETS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Category</span>
                <input
                  defaultValue={product?.category ?? ""}
                  className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Price (USD)</span>
                <input
                  defaultValue={product?.price ?? ""}
                  className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
                />
              </label>
              <label className="col-span-2 block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Description</span>
                <textarea
                  rows={5}
                  defaultValue={product?.description ?? ""}
                  className="w-full resize-y rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
                />
              </label>
              <label className="col-span-2 block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Tags</span>
                <span className="flex flex-wrap items-center gap-2 rounded-[11px] border border-[#F2E4E7] p-[11px_12px]">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="flex items-center gap-1.5 rounded-full bg-[#FBEAEE] px-3 py-1.5 text-xs font-bold text-[#B81C54]"
                    >
                      {t}
                      <button
                        type="button"
                        onClick={() => removeTag(t)}
                        className="border-0 bg-transparent p-0 text-[#B81C54] hover:text-[#8C3A53]"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                  {addingTag ? (
                    <input
                      autoFocus
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && commitTag()}
                      onBlur={commitTag}
                      placeholder="Tag name"
                      className="w-[110px] rounded-full border border-[#F2E4E7] px-3 py-1.5 text-xs outline-none"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAddingTag(true)}
                      className="border-0 bg-transparent p-0 text-[13px] font-medium text-[#A9949A] hover:text-[#E0356F]"
                    >
                      + add tag
                    </button>
                  )}
                </span>
              </label>
            </div>
          </div>

          <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
            <div className="mb-[18px] flex items-center">
              <span className="text-base font-extrabold text-[#1A1013]">Shade variants</span>
              <button
                type="button"
                onClick={addShade}
                className="ml-auto rounded-full border border-[#E9BFCA] bg-white px-4 py-[9px] text-[12.5px] font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
              >
                + Add shade
              </button>
            </div>
            <div className="flex flex-col gap-2.5">
              {shades.map((sh, i) => (
                <div
                  key={`${sh.name}-${i}`}
                  className="flex items-center gap-3 rounded-xl border border-[#F4E7EA] p-[11px_14px]"
                >
                  <span
                    className="block h-[26px] w-[26px] flex-none rounded-full border border-[rgba(46,27,35,0.12)]"
                    style={{ background: sh.hex }}
                  />
                  <span className="flex-1 text-[13.5px] font-semibold text-[#1A1013]">{sh.name}</span>
                  <span className="font-mono text-[12.5px] text-[#8C7178]">{sh.hex}</span>
                  <input
                    defaultValue={Math.max(0, Math.round((product?.inStock ?? 20) / (product?.colors.length || 1)))}
                    className="w-[74px] rounded-[9px] border border-[#F2E4E7] px-2.5 py-2 text-right text-[13px] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeShade(i)}
                    disabled={shades.length <= 1}
                    className="border-0 bg-transparent text-[15px] text-[#B0868F] hover:text-[#A03A52] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-[22px]">
            <div className="mb-4 text-[15px] font-extrabold text-[#1A1013]">Images</div>
            <div className="grid grid-cols-3 gap-[11px]">
              <div className="grid aspect-square cursor-pointer place-items-center rounded-xl border-[1.5px] border-dashed border-[#E4D3D7] text-xl font-bold text-[#B0868F] hover:border-[#E85D93] hover:text-[#E0356F]">
                +
              </div>
              {[product?.image, product?.thumbnail].filter(Boolean).map((src, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-xl bg-white bg-cover bg-center"
                  style={{ backgroundImage: `url(${src})` }}
                />
              ))}
            </div>
            <div className="mt-3 text-xs leading-[1.5] text-[#8C7178]">
              First image is the thumbnail. JPG or PNG, max 2 MB.
            </div>
          </div>

          <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-[22px]">
            <div className="mb-4 text-[15px] font-extrabold text-[#1A1013]">Inventory</div>
            <div className="flex flex-col gap-3.5">
              <label className="block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">SKU</span>
                <input
                  defaultValue={product ? `LB-${product.id}` : ""}
                  className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Total stock</span>
                <input
                  defaultValue={product?.inStock ?? 0}
                  className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
                />
              </label>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#4A343C]">
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-[#E0356F]" />
                Track inventory
              </label>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#4A343C]">
                <input type="checkbox" defaultChecked={(product?.inStock ?? 1) > 0} className="h-4 w-4 accent-[#E0356F]" />
                Active on storefront
              </label>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={back}
              className="flex-1 rounded-full bg-[#E0356F] py-[14px] text-[14.5px] font-bold text-white hover:bg-[#B81C54]"
            >
              Save product
            </button>
            <button
              onClick={back}
              className="rounded-full border border-[#F2E4E7] bg-white px-6 py-[14px] text-[14.5px] font-bold text-[#7C6670]"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
