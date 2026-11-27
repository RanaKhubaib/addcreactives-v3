"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Renders children only once the section is near the viewport.
 * Keeps below-fold sections (and their JS, e.g. GSAP) out of first load.
 */
export function LazySection({
  children,
  minHeight = 480,
}: {
  children: ReactNode;
  minHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-lazy-section style={visible ? undefined : { minHeight }}>
      {visible ? children : null}
    </div>
  );
}
