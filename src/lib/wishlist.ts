import { useEffect, useState, useCallback } from "react";

const KEY_WISH = "sariki_wishlist";
const KEY_COMPARE = "sariki_compare";

function read(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]");
  } catch {
    return [];
  }
}

function write(key: string, ids: string[]) {
  localStorage.setItem(key, JSON.stringify(ids));
  window.dispatchEvent(new CustomEvent(`sariki:${key}`));
}

function useStoredIds(key: string) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(read(key));
    const handler = () => setIds(read(key));
    window.addEventListener(`sariki:${key}`, handler);
    return () => window.removeEventListener(`sariki:${key}`, handler);
  }, [key]);

  const toggle = useCallback(
    (id: string) => {
      const current = read(key);
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      write(key, next);
    },
    [key],
  );

  const remove = useCallback(
    (id: string) => {
      write(key, read(key).filter((x) => x !== id));
    },
    [key],
  );

  return { ids, toggle, remove, has: (id: string) => ids.includes(id) };
}

export const useWishlist = () => useStoredIds(KEY_WISH);
export const useCompare = () => {
  const s = useStoredIds(KEY_COMPARE);
  const toggleLimited = (id: string) => {
    const current = read(KEY_COMPARE);
    if (current.includes(id)) {
      write(KEY_COMPARE, current.filter((x) => x !== id));
    } else if (current.length < 3) {
      write(KEY_COMPARE, [...current, id]);
    }
  };
  return { ...s, toggle: toggleLimited };
};
