import { useCallback, useEffect, useState } from "react";

export type LCStatus = "not_started" | "solved" | "skipped";

const KEY = "leetcode-progress-v1";

type Store = Record<string, LCStatus>;

const read = (): Store => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    return {};
  }
};

export const useLeetcodeProgress = () => {
  const [store, setStore] = useState<Store>({});

  useEffect(() => {
    setStore(read());
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setStore(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setStatus = useCallback((id: string, status: LCStatus) => {
    setStore((prev) => {
      const next = { ...prev };
      if (status === "not_started") delete next[id];
      else next[id] = status;
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const getStatus = useCallback(
    (id: string): LCStatus => store[id] ?? "not_started",
    [store],
  );

  const counts = (ids: string[]) => {
    let solved = 0,
      skipped = 0;
    for (const id of ids) {
      const s = store[id];
      if (s === "solved") solved++;
      else if (s === "skipped") skipped++;
    }
    return { solved, skipped, total: ids.length };
  };

  const reset = () => {
    localStorage.removeItem(KEY);
    setStore({});
  };

  return { getStatus, setStatus, counts, reset };
};
