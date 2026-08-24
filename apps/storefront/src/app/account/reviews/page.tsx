import Button from "@/components/common/Button";

export default function MyReviewsPage() {
  return (
    <div>
      <h1 className="mb-4 text-[22px] font-extrabold tracking-[-0.02em] text-[#1A1013] sm:mb-[22px] sm:text-[30px]">My reviews</h1>
      <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-10 text-center">
        <p className="mb-6 text-[15px] text-[#6F5A63]">You have not written any reviews yet.</p>
        <Button href="/products" variant="primary">Browse products</Button>
      </div>
    </div>
  );
}
