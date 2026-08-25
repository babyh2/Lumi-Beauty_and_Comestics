import { Suspense } from "react";
import SearchResults from "./SearchResults";

export default function SearchPage() {
  return (
    <div className="bg-white px-6 pb-16 pt-5 sm:px-10 sm:pb-20 sm:pt-[34px]">
      <Suspense fallback={null}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
