"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay,
  className,
}: {
  children: ReactNode;
  delay?: "d1" | "d2" | "d3";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const cls = ["reveal", visible && "in", delay, className]
    .filter(Boolean)
    .join(" ");
  return (
    <div ref={ref} className={cls}>
      {children}
    </div>
  );
}
