"use client";

import Link from "next/link";
import { useArsenal } from "../../hooks/useArsenal";
import { Reveal } from "./Reveal";
import { ArrowIcon } from "./icons";

function Kicker({ idx, label }: { idx: string; label: string }) {
  return (
    <div className="kicker">
      <span className="idx">{idx}</span>
      {label}
    </div>
  );
}

export default function Arsenal() {
  const t = useArsenal();

  return (
    <main className="ars">
      <section className="lsection ars-hero">
        <div className="lwrap">
          <Reveal>
            <Link href="/" className="ars-back">
              {"<"} {t.back}
            </Link>
          </Reveal>
          <Reveal delay="d1">
            <div className="kicker ars-hero-kicker">
              <span className="idx">{"//"}</span>
              {t.kicker}
            </div>
          </Reveal>
          <Reveal delay="d1">
            <h1 className="impact ars-title">{t.title}</h1>
          </Reveal>
          <Reveal delay="d2">
            <p className="ars-lead">{t.lead}</p>
          </Reveal>
        </div>
      </section>

      {/* ---- Ferramentas que eu codei ---- */}
      <section className="lsection" id="tools">
        <div className="lwrap">
          <Reveal>
            <Kicker idx={t.tools.idx} label={t.tools.label} />
          </Reveal>
          <div className="lhead">
            <Reveal>
              <h2>{t.tools.heading}</h2>
            </Reveal>
            <Reveal delay="d1">
              <p>{t.tools.intro}</p>
            </Reveal>
          </div>
          <div className="ars-grid">
            {t.tools.items.map((tool, i) => (
              <Reveal key={tool.name} delay={i % 2 ? "d1" : undefined}>
                <a
                  className="ars-card"
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="ars-card-top">
                    <span className="ars-card-name">{tool.name}</span>
                    {tool.tag && <span className="ars-card-tag">{tool.tag}</span>}
                  </div>
                  <p className="ars-card-desc">{tool.desc}</p>
                  <div className="ars-card-foot">
                    <span className="ars-card-lang">{tool.lang}</span>
                    <span className="ars-card-arrow" aria-hidden="true">
                      <ArrowIcon width={18} height={18} />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
