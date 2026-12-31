"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLoop } from "../../hooks/useLoop";
import type { Seg, CaseItem } from "../../../../i18n/loop";
import { Reveal } from "./Reveal";
import { ArrowIcon } from "./icons";
import InteractivePortrait from "./InteractivePortrait";
import Marquee from "./Marquee";
import AsciiField from "./AsciiField";
import MethodLoop from "./MethodLoop";

const norm = (w: string) => w.toLowerCase().replace(/[^a-zà-ú0-9]/gi, "");

function Segs({ segs }: { segs: Seg[] }) {
  return (
    <>
      {segs.map((s, i) =>
        s.em ? (
          <em key={i}>{s.t}</em>
        ) : s.mut ? (
          <span key={i} className="mut">
            {s.t}
          </span>
        ) : (
          <span key={i}>{s.t}</span>
        ),
      )}
    </>
  );
}

function Kicker({ idx, label }: { idx: string; label: string }) {
  return (
    <div className="kicker">
      <span className="idx">{idx}</span>
      {label}
    </div>
  );
}

/* ---------- Hero (so foto + fundo, parallax no scroll) ---------- */
export function Hero() {
  const t = useLoop();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section className="lhero lhero--solo" id="top" ref={ref}>
      <motion.div
        className="lhero-grain"
        style={{ scale: bgScale }}
        aria-hidden="true"
      />
      <AsciiField className="lhero-ascii" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="lhero-wordmark"
        src="/bullet-wordmark.png"
        alt=""
        aria-hidden="true"
      />
      <div className="lhero-portrait">
        <motion.div
          className="lhero-portrait-inner"
          style={{ y: portraitY, opacity: portraitOpacity }}
        >
          <InteractivePortrait />
        </motion.div>
      </div>
      <div className="lhero-marquee">
        <Marquee />
      </div>
    </section>
  );
}

/* ---------- Intro (o bloco de texto, revelado apos o scroll) ---------- */
export function Intro() {
  const t = useLoop();
  return (
    <section className="lsection lintro" id="intro">
      <div className="lwrap">
        <Reveal>
          <div className="kicker">{t.hero.kicker}</div>
        </Reveal>
        <Reveal delay="d1">
          <h1 className="impact lintro-h1">
            <Segs segs={t.hero.title} />
          </h1>
        </Reveal>
        <Reveal delay="d2">
          <p className="lintro-lead">{t.hero.lead}</p>
        </Reveal>
        <Reveal delay="d2">
          <div className="lhero-ctas">
            <a href="#contact" className="lbtn">
              {t.hero.ctaPrimary}
            </a>
            <a href="#work" className="lbtn lbtn--ghost">
              {t.hero.ctaGhost}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Manifesto (palavras recolorem no scroll - assinatura OFJAAAH) ---------- */
function Word({
  word,
  kw,
  progress,
  start,
  end,
}: {
  word: string;
  kw: boolean;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const color = useTransform(
    progress,
    [start, end],
    ["#3a3a3a", kw ? "#ff2d46" : "#f4f4f4"],
  );
  return <motion.span style={{ color }}>{word} </motion.span>;
}

export function Manifesto() {
  const t = useLoop();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });
  const words = t.manifesto.text.split(" ");
  const kset = new Set(t.manifesto.keywords.map(norm));
  const n = words.length;

  return (
    <section className="lsection lmanifesto" ref={ref}>
      <div className="lwrap">
        <div className="kicker lmanifesto-kicker">
          <span className="idx">{"//"}</span>
          {t.manifesto.kicker}
        </div>
        <p className="manifesto-text">
          {words.map((w, i) => {
            const start = (i / n) * 0.72;
            return (
              <Word
                key={i}
                word={w}
                kw={kset.has(norm(w))}
                progress={scrollYProgress}
                start={start}
                end={start + 0.16}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}

/* ---------- Expertise ---------- */
export function Expertise() {
  const t = useLoop();
  return (
    <section className="lsection" id="expertise">
      <div className="lwrap">
        <Reveal>
          <Kicker idx={t.expertise.idx} label={t.expertise.label} />
        </Reveal>
        <div className="lhead">
          <Reveal>
            <h2>{t.expertise.heading}</h2>
          </Reveal>
          <Reveal delay="d1">
            <p>{t.expertise.intro}</p>
          </Reveal>
        </div>
        <div className="exp-list">
          {t.expertise.items.map((it, i) => (
            <Reveal key={it.title} delay={i % 2 ? "d1" : undefined}>
              <div className="exp-row">
                <span className="exp-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="exp-title">{it.title}</span>
                <span className="exp-body">{it.body}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Cases ---------- */
function CaseRow({ c, i }: { c: CaseItem; i: number }) {
  const inner = (
    <>
      <span className="case-num">{String(i + 1).padStart(2, "0")}</span>
      <div>
        <div className="case-name">
          <h3>{c.name}</h3>
          {c.domain && <span className="case-domain">{c.domain}</span>}
        </div>
        <div className="case-tags">
          {c.tags.map((tag) => (
            <span className="case-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      <span className="case-stack">{c.stack}</span>
      <span className="case-status">{c.status}</span>
      {c.href && (
        <span className="case-arrow" aria-hidden="true">
          <ArrowIcon width={22} height={22} />
        </span>
      )}
    </>
  );
  if (c.href) {
    return (
      <a
        className="case-row"
        href={c.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {inner}
      </a>
    );
  }
  return <div className="case-row">{inner}</div>;
}

export function Cases() {
  const t = useLoop();
  return (
    <section className="lsection lsection--band" id="work">
      <div className="lwrap">
        <Reveal>
          <Kicker idx={t.cases.idx} label={t.cases.label} />
        </Reveal>
        <div className="lhead">
          <Reveal>
            <h2>{t.cases.heading}</h2>
          </Reveal>
          <Reveal delay="d1">
            <p>{t.cases.intro}</p>
          </Reveal>
        </div>
        <div className="case-list">
          {t.cases.items.map((c, i) => (
            <Reveal key={c.name}>
              <CaseRow c={c} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Proof (seção flood vermelho, autoridade OFJAAAH) ---------- */
export function Proof() {
  const t = useLoop();
  return (
    <section className="lsection lproof" id="proof">
      <div className="lproof-bleed" aria-hidden="true" />
      <div className="lwrap">
        <Reveal>
          <div className="kicker kicker--invert">
            <span className="idx">{t.proof.idx}</span>
            {t.proof.label}
          </div>
        </Reveal>
        <div className="lhead lhead--invert">
          <Reveal>
            <h2>{t.proof.heading}</h2>
          </Reveal>
          <Reveal delay="d1">
            <p>{t.proof.intro}</p>
          </Reveal>
        </div>
        <div className="proof-rows">
          {t.proof.stats.map((s, i) => (
            <Reveal key={i} delay={i % 2 ? "d1" : undefined}>
              <div className="proof-row">
                <div className="proof-n">{s.n}</div>
                <p className="proof-l">{s.l}</p>
                {s.src && <span className="proof-src">{s.src}</span>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Method ---------- */
export function Method() {
  const t = useLoop();
  return (
    <section className="lsection lsection--band" id="method">
      <div className="lwrap">
        <Reveal>
          <Kicker idx={t.method.idx} label={t.method.label} />
        </Reveal>
        <div className="lhead">
          <Reveal>
            <h2>{t.method.heading}</h2>
          </Reveal>
          <Reveal delay="d1">
            <p>{t.method.intro}</p>
          </Reveal>
        </div>
        <Reveal>
          <MethodLoop steps={t.method.steps} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
export function About() {
  const t = useLoop();
  return (
    <section className="lsection" id="about">
      <div className="lwrap">
        <Reveal>
          <Kicker idx={t.about.idx} label={t.about.label} />
        </Reveal>
        <div className="about-grid" style={{ marginTop: 40 }}>
          <Reveal>
            <p className="about-statement">
              <Segs segs={t.about.statement} />
            </p>
          </Reveal>
          <Reveal delay="d1">
            <div className="about-side">
              {t.about.side.map((p, i) => (
                <p key={i} style={{ marginTop: i ? 16 : 0 }}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
export function Cta() {
  const t = useLoop();
  return (
    <section className="lsection lcta" id="contact">
      <div className="lwrap">
        <Reveal>
          <h2>
            <Segs segs={t.cta.head} />
          </h2>
        </Reveal>
        <Reveal delay="d1">
          <div>
            <a className="lcta-mail" href={`mailto:${t.cta.email}`}>
              {t.cta.email}
            </a>
          </div>
        </Reveal>
        <Reveal delay="d2">
          <div className="lcta-ctas">
            <a className="lbtn" href={`mailto:${t.cta.email}`}>
              {t.cta.ctaPrimary}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
