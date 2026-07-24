"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

type SavedContextValue = {
  savedIds: Set<string>;
  count: number;
  isSaved: (id: string) => boolean;
  toggleSave: (jobId: string) => Promise<boolean>;
};

const SavedContext = createContext<SavedContextValue | null>(null);

/**
 * Holds the visitor's saved-job ids for the whole app. Lives in the root
 * layout, which App Router keeps mounted across client navigations — so the
 * header count and every SaveButton stay in sync without refetching.
 * Updates are optimistic and revert if the API call fails.
 */
export function SavedProvider({
  initialSavedIds,
  children,
}: {
  initialSavedIds: string[];
  children: React.ReactNode;
}) {
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(initialSavedIds),
  );
  const savedRef = useRef(savedIds);
  savedRef.current = savedIds;

  const setSaved = useCallback((jobId: string, saved: boolean) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (saved) next.add(jobId);
      else next.delete(jobId);
      return next;
    });
  }, []);

  const toggleSave = useCallback(
    async (jobId: string) => {
      const wasSaved = savedRef.current.has(jobId);
      const next = !wasSaved;
      setSaved(jobId, next); // optimistic

      try {
        const res = await fetch("/api/saved", {
          method: next ? "POST" : "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ jobId }),
        });
        if (!res.ok) throw new Error("Request failed");
        return next;
      } catch {
        setSaved(jobId, wasSaved); // revert
        return wasSaved;
      }
    },
    [setSaved],
  );

  const value = useMemo<SavedContextValue>(
    () => ({
      savedIds,
      count: savedIds.size,
      isSaved: (id) => savedIds.has(id),
      toggleSave,
    }),
    [savedIds, toggleSave],
  );

  return (
    <SavedContext.Provider value={value}>{children}</SavedContext.Provider>
  );
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error("useSaved must be used within SavedProvider");
  return ctx;
}
