"use client";

import { useEffect, useState } from "react";

export function useAfterViewTransition() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // View Transitionの擬似要素で動いているアニメーションだけを集める
    const animations = document
      .getAnimations()
      .filter((a) =>
        (a.effect as KeyframeEffect | null)?.pseudoElement?.startsWith(
          "::view-transition",
        ),
      );

    Promise.allSettled(animations.map((a) => a.finished)).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
      setReady(false);
    };
  }, []);

  return ready;
}
