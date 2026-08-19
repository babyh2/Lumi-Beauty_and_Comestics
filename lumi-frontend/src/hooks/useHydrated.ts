"use client";

import { useEffect, useState } from "react";

/**
 * True only after the first client render. Persisted (localStorage) stores
 * render their default value on the server, so anything derived from them
 * must wait for this flag or React reports a hydration mismatch.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
