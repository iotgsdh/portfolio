"use client";

import { useAfterViewTransition } from "@/hooks/useAfterViewTransition";
import styles from "./TypingText.module.css";

export function TypingStage({ children }: { children: React.ReactNode }) {
  const ready = useAfterViewTransition();

  return <div className={ready ? styles.show : undefined}>{children}</div>;
}
