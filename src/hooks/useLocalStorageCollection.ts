"use client";

import { useEffect, useState } from "react";
import { LocalStorageAdapter } from "@/lib/storage";

//* ADAPTER MUST BE A MODULE-LEVEL CONSTANT IN THE CALLING HOOK — STABLE REFERENCE
//* GUARANTEES THIS EFFECT RUNS EXACTLY ONCE ON MOUNT, NOT ON EVERY RENDER.
//* CROSS-TAB SYNC: THE NATIVE "storage" EVENT FIRES IN OTHER TABS ONLY.
//* SAME-TAB SYNC: THE CUSTOM changeEvent FIRES AFTER EVERY adapter.write() CALL.
export const useLocalStorageCollection = <T>(adapter: LocalStorageAdapter<T>) => {
  const [items, setItems] = useState<T[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setItems(adapter.read());
    setIsHydrated(true);

    const sync = () => setItems(adapter.read());
    window.addEventListener(adapter.eventName, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(adapter.eventName, sync);
      window.removeEventListener("storage", sync);
    };
  }, [adapter]);

  return { items, isHydrated, count: items.length };
};
