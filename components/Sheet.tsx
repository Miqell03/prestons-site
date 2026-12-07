"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Pop-up panel: slides up from the bottom on phones, a centered card or right drawer on desktop.
 * Tap outside, press Esc, or use the big Close button to close. Focus stays inside while open.
 */
export function Sheet({ open, onClose, labelledBy, side = "center", children }: { open: boolean; onClose: () => void; labelledBy: string; side?: "center" | "right"; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    back.current = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const t = window.setTimeout(() => (panel.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panel.current)?.focus({ preventScroll: true }), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const f = [...panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) (e.preventDefault(), f[f.length - 1].focus());
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) (e.preventDefault(), f[0].focus());
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
      back.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  const desk =
    side === "right"
      ? "md:inset-y-0 md:left-auto md:right-0 md:top-0 md:h-full md:max-h-none md:w-[460px] md:rounded-none md:rounded-l-3xl"
      : "md:bottom-auto md:left-1/2 md:top-1/2 md:w-[min(620px,92vw)] md:max-h-[88vh] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-3xl";

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none invisible"}`} aria-hidden={!open} inert={!open}>
      <div className={`absolute inset-0 bg-choc/55 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`absolute inset-x-0 bottom-0 flex max-h-[92svh] flex-col overflow-hidden rounded-t-3xl bg-ivory text-choc shadow-2xl outline-none transition-[opacity,transform] duration-200 ${desk} ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {children}
      </div>
    </div>
  );
}

export function CloseButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} data-autofocus aria-label={label} className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border-2 border-choc/25 bg-white px-4 font-bold hover:border-choc">
      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
      Close
    </button>
  );
}

export function QtyStepper({ value, onChange, min = 1, label }: { value: number; onChange: (n: number) => void; min?: number; label: string }) {
  const b = "grid h-12 w-12 place-items-center rounded-full text-2xl leading-none hover:bg-choc/5 disabled:opacity-35";
  return (
    <div className="inline-flex items-center rounded-full border-2 border-line bg-white" role="group" aria-label={label}>
      <button type="button" className={b} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={min === 0 && value === 1 ? "Remove" : "One less"}>
        <span aria-hidden>−</span>
      </button>
      <output className="min-w-7 text-center text-lg font-bold tabular-nums" aria-live="polite">{value}</output>
      <button type="button" className={b} onClick={() => onChange(Math.min(99, value + 1))} aria-label="One more">
        <span aria-hidden>+</span>
      </button>
    </div>
  );
}
