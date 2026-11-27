"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { computeQuote, emptyQuote, type QuoteDetails, type QuoteState } from "@/lib/quote";
import { getProduct } from "@/data/equipment";

const KEY = "event-hire-quote-v1";

type Ctx = ReturnType<typeof computeQuote> & {
  state: QuoteState;
  ready: boolean;
  toast: string | null;
  qtyOf: (id: string) => number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  addMany: (items: { id: string; qty: number }[]) => void;
  clear: () => void;
  setArea: (slug: string) => void;
  setSetup: (on: boolean) => void;
  setDetails: (d: Partial<QuoteDetails>) => void;
};

const QuoteContext = createContext<Ctx | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<QuoteState>(emptyQuote);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Load saved quote
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<QuoteState>;
        setState({ ...emptyQuote, ...saved, details: { ...emptyQuote.details, ...(saved.details ?? {}) } });
      }
    } catch {
      /* storage unavailable — quote just won't persist */
    }
    setReady(true);
  }, []);

  // Persist
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state, ready]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setState((s) => {
      const items = { ...s.items };
      const n = Math.max(0, Math.min(99999, Math.floor(qty || 0)));
      if (n === 0) delete items[id];
      else items[id] = n;
      return { ...s, items };
    });
  }, []);

  const add = useCallback(
    (id: string, qty = 1) => {
      setState((s) => ({ ...s, items: { ...s.items, [id]: (s.items[id] ?? 0) + qty } }));
      const p = getProduct(id);
      if (p) notify(`${p.name} added to your quote`);
    },
    [notify],
  );

  const addMany = useCallback(
    (list: { id: string; qty: number }[]) => {
      setState((s) => {
        const items = { ...s.items };
        list.forEach(({ id, qty }) => {
          if (qty > 0) items[id] = (items[id] ?? 0) + qty;
        });
        return { ...s, items };
      });
      notify(`${list.length} items added to your quote`);
    },
    [notify],
  );

  const value = useMemo<Ctx>(() => {
    const q = computeQuote(state);
    return {
      ...q,
      state,
      ready,
      toast,
      qtyOf: (id) => state.items[id] ?? 0,
      add,
      setQty,
      addMany,
      clear: () => setState((s) => ({ ...s, items: {} })),
      setArea: (area) => setState((s) => ({ ...s, area })),
      setSetup: (setup) => setState((s) => ({ ...s, setup })),
      setDetails: (d) => setState((s) => ({ ...s, details: { ...s.details, ...d } })),
    };
  }, [state, ready, toast, add, setQty, addMany]);

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}
