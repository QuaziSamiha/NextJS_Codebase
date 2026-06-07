"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ICartItem } from "../types/cart.type";

const STORAGE_KEY = "thp:cart";
const CHANGE_EVENT = "thp:cart:change";

const buildCartKey = (productId: number, variantId?: number) =>
  `${productId}${variantId ? `:${variantId}` : ""}`;

const readStorage = (): ICartItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ICartItem[]) : [];
  } catch {
    return [];
  }
};

const writeStorage = (items: ICartItem[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
};

const effectivePrice = (item: ICartItem) =>
  typeof item.salePrice === "number" &&
  item.salePrice > 0 &&
  item.salePrice < item.basePrice
    ? item.salePrice
    : item.basePrice;

export const useCart = () => {
  const [items, setItems] = useState<ICartItem[]>([]);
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

  const addToCart = useCallback(
    (item: Omit<ICartItem, "id" | "addedAt" | "quantity"> & { quantity?: number }) => {
      const current = readStorage();
      const id = buildCartKey(item.productId, item.variantId);
      const qty = item.quantity ?? 1;
      const existingIdx = current.findIndex((entry) => entry.id === id);

      if (existingIdx >= 0) {
        const next = [...current];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + qty,
        };
        writeStorage(next);
        return;
      }

      writeStorage([
        {
          ...item,
          id,
          quantity: qty,
          addedAt: new Date().toISOString(),
        },
        ...current,
      ]);
    },
    [],
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return;
    const current = readStorage();
    writeStorage(
      current.map((entry) =>
        entry.id === id ? { ...entry, quantity } : entry,
      ),
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    const current = readStorage();
    writeStorage(current.filter((entry) => entry.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    writeStorage([]);
  }, []);

  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (acc, item) => acc + item.basePrice * item.quantity,
      0,
    );
    const payable = items.reduce(
      (acc, item) => acc + effectivePrice(item) * item.quantity,
      0,
    );
    const discount = Math.max(0, subtotal - payable);
    const deliveryCharge = items.length > 0 ? 5 : 0;
    const estimatedTotal = payable + deliveryCharge;
    const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);

    return {
      subtotal,
      discount,
      deliveryCharge,
      estimatedTotal,
      totalQuantity,
    };
  }, [items]);

  return {
    items,
    isHydrated,
    count: items.length,
    totalQuantity: totals.totalQuantity,
    subtotal: totals.subtotal,
    discount: totals.discount,
    deliveryCharge: totals.deliveryCharge,
    estimatedTotal: totals.estimatedTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };
};
