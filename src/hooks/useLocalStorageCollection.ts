"use client";

import { useEffect, useState } from "react";
import { LocalStorageAdapter } from "@/lib/storage";

//* ADAPTER MUST BE A MODULE-LEVEL CONSTANT IN THE CALLING HOOK — STABLE REFERENCE
//* GUARANTEES THIS EFFECT RUNS EXACTLY ONCE ON MOUNT, NOT ON EVERY RENDER.
//* CROSS-TAB SYNC: THE NATIVE "storage" EVENT FIRES IN OTHER TABS ONLY.
//* SAME-TAB SYNC: THE CUSTOM changeEvent FIRES AFTER EVERY adapter.write() CALL.
export const useLocalStorageCollection = <T>(adapter: LocalStorageAdapter<T>) => {
  //* ITEMS AND isHydrated ARE COMBINED INTO ONE STATE OBJECT SO HYDRATION IS A SINGLE ATOMIC
  //* setState CALL — PREVENTS ANY INTERMEDIATE RENDER WHERE ONE FIELD IS UPDATED BUT NOT THE OTHER.
  //* EMPTY ARRAY IS THE CORRECT SERVER-SIDE INITIAL STATE — localStorage DOES NOT EXIST DURING SSR.
  //* isHydrated IS FALSE UNTIL THE FIRST adapter.read() COMPLETES ON THE CLIENT.
  //* CONSUMERS MUST GATE RENDERING ON isHydrated TO PREVENT AN EMPTY-LIST FLASH.
  const [{ items, isHydrated }, setStorageState] = useState<{
    items: T[];
    isHydrated: boolean;
  }>({ items: [], isHydrated: false });

  useEffect(() => {
    //* INTENTIONAL EXTERNAL-SYSTEM SYNC: localStorage IS OUTSIDE REACT'S STATE MODEL.
    //* THIS IS THE ONLY CORRECT PLACE TO READ STORAGE AND HYDRATE REACT STATE AFTER MOUNT.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStorageState({ items: adapter.read(), isHydrated: true });

    //* READS FRESH FROM STORAGE ON EVERY SYNC CALL — THE CUSTOM EVENT CARRIES NO PAYLOAD.
    //* adapter.read() IS THE ONLY WAY TO OBTAIN THE CURRENT COMMITTED STATE.
    const sync = () => setStorageState({ items: adapter.read(), isHydrated: true });

    //* SAME-TAB: adapter.write() DISPATCHES adapter.eventName AFTER A SUCCESSFUL setItem.
    window.addEventListener(adapter.eventName, sync);
    //* CROSS-TAB: THE BROWSER FIRES "storage" IN EVERY TAB EXCEPT THE ONE THAT WROTE.
    window.addEventListener("storage", sync);

    //* CLEANUP REMOVES BOTH LISTENERS ON UNMOUNT AND BEFORE EACH EFFECT RE-RUN.
    //* WITHOUT THIS, STALE LISTENERS ACCUMULATE AND CALL setStorageState ON AN UNMOUNTED COMPONENT.
    return () => {
      window.removeEventListener(adapter.eventName, sync);
      window.removeEventListener("storage", sync);
    };
  }, [adapter]);

  //* count IS A CONVENIENCE ALIAS FOR items.length — SAVES EVERY CONSUMER FROM COMPUTING IT.
  return { items, isHydrated, count: items.length };
};
