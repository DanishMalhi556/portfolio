"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const ToastContext = createContext<(message: string) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

type Toast = { id: number; message: string; leaving: boolean };

// CSS-animated so no motion library lands in the initial bundle.
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const show = useCallback((message: string) => {
    timers.current.forEach(clearTimeout);
    setToast({ id: Date.now(), message, leaving: false });
    timers.current = [
      setTimeout(() => setToast((t) => (t ? { ...t, leaving: true } : t)), 2200),
      setTimeout(() => setToast(null), 2500),
    ];
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[9500] flex justify-center px-4"
      >
        {toast && (
          <p
            key={toast.id}
            className={cn(
              "type-label rounded-full bg-fg px-4 py-2.5 text-bg",
              toast.leaving ? "animate-toast-out" : "animate-toast-in",
            )}
          >
            {toast.message}
          </p>
        )}
      </div>
    </ToastContext.Provider>
  );
}
