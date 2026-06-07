"use client";

import { useCallback, useEffect, useState } from "react";
import { IWishlistItem } from "../types/wishlist.type";

const STORAGE_KEY = "thp:wishlist";
const CHANGE_EVENT = "thp:wishlist:change";

const readStorage = (): IWishlistItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as IWishlistItem[]) : [];
  } catch {
    return [];
  }
};

const writeStorage = (items: IWishlistItem[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
};

export const useWishlist = () => {
  const [items, setItems] = useState<IWishlistItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setItems(readStorage());
    setIsHydrated(true);

    const sync = () => setItems(readStorage());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isInWishlist = useCallback(
    (id: number) => items.some((item) => item.id === id),
    [items],
  );

  const addToWishlist = useCallback((item: IWishlistItem) => {
    const current = readStorage();
    if (current.some((entry) => entry.id === item.id)) return;
    writeStorage([{ ...item, addedAt: new Date().toISOString() }, ...current]);
  }, []);

  const removeFromWishlist = useCallback((id: number) => {
    const current = readStorage();
    writeStorage(current.filter((entry) => entry.id !== id));
  }, []);

  const toggleWishlist = useCallback((item: IWishlistItem) => {
    const current = readStorage();
    const exists = current.some((entry) => entry.id === item.id);
    if (exists) {
      writeStorage(current.filter((entry) => entry.id !== item.id));
      return false;
    }
    writeStorage([{ ...item, addedAt: new Date().toISOString() }, ...current]);
    return true;
  }, []);

  const clearWishlist = useCallback(() => {
    writeStorage([]);
  }, []);

  return {
    items,
    isHydrated,
    count: items.length,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
  };
};
