"use client";

import { useLoop } from "../../hooks/useLoop";

export default function Marquee() {
  const t = useLoop();
  // duplica a lista para loop continuo (translateX -50%)
  const items = [...t.marquee, ...t.marquee];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((word, i) => (
          <span className="marquee-item" key={i}>
            {word}
            <span className="star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
