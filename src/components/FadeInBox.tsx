"use client";

import { useAfterViewTransition } from "@/hooks/useAfterViewTransition";

export function FadeInBox({ children }: { children: React.ReactNode }) {
  const ready = useAfterViewTransition();

  return (
    <div className={`${ready ? "opacity-100" : "opacity-0"} border p-4`}>
      {children}
    </div>
  );
}
