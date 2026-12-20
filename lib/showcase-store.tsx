"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { readShowcase, showcaseSeed, type ShowcaseData } from "./showcase";

type Store = {
  data: ShowcaseData;
  ready: boolean;
  save: (apply: (current: ShowcaseData) => ShowcaseData) => boolean;
};

const storageKey = "psf-showcase-v1";
const Context = createContext<Store | null>(null);

export function ShowcaseProvider({ children }: { children: ReactNode }) {
  const current = useRef(showcaseSeed);
  const [data, setData] = useState(showcaseSeed);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function load(raw: string | null) {
      const next = readShowcase(raw);
      current.current = next;
      setData(next);
    }
    try {
      load(window.localStorage.getItem(storageKey));
    } catch {
      // The public showcase still works with its initial content when storage is disabled.
    }
    setReady(true);

    function sync(event: StorageEvent) {
      if (event.storageArea === window.localStorage && (event.key === storageKey || event.key === null)) {
        load(event.newValue);
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const save = useCallback<Store["save"]>((apply) => {
    if (!ready) return false;
    try {
      // Read the latest state so an edit doesn't overwrite an unrelated change in another tab.
      const raw = window.localStorage.getItem(storageKey);
      const next = apply(raw === null ? current.current : readShowcase(raw));
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      current.current = next;
      setData(next);
      return true;
    } catch {
      return false;
    }
  }, [ready]);

  return <Context.Provider value={{ data, ready, save }}>{children}</Context.Provider>;
}

export function useShowcase() {
  const store = useContext(Context);
  if (!store) throw new Error("ShowcaseProvider is missing");
  return store;
}
