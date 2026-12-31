"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import type { Step } from "../../../../i18n/loop";

/**
 * Seção 05: loop radial (fases) à esquerda + terminal sincronizado à direita.
 * Ao avançar/clicar numa fase, o terminal mostra o comando real daquela fase.
 * Auto-avança 2.6s, pausa no hover / fora da tela / reduced-motion.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function tokClass(tok: string) {
  const t = tok.toLowerCase();
  if (t === "[inf]" || t === "[ver]" || t === "[dbg]") return "t-inf";
  if (t === "[wrn]" || t === "[warn]") return "t-wrn";
  if (/^\[\d{3}\]$/.test(tok)) {
    const code = Number(tok.slice(1, 4));
    if (code < 300) return "t-ok";
    if (code < 400) return "t-wrn";
    return "t-err";
  }
  if (t === "[high]" || t === "[critical]") return "t-hit";
  if (t === "[medium]" || t === "[low]") return "t-wrn";
  if (t === "[info]") return "t-dim";
  if (/^\[(idor|exposure|sqli|ssrf|xss|rce|lfi|ssti|bola)\]$/.test(t))
    return "t-hit";
  return "t-tag";
}

function renderLine(line: string) {
  const parts = line.split(/(\[[^\]]*\])/g);
  return parts.map((p, i) => {
    if (p.startsWith("[") && p.endsWith("]"))
      return (
        <span key={i} className={tokClass(p)}>
          {p}
        </span>
      );
    if (p.includes("://"))
      return (
        <span key={i} className="t-url">
          {p}
        </span>
      );
    if (/^\s*(fix|report|title|severity|evidence):/.test(p))
      return (
        <span key={i} className="t-key">
          {p}
        </span>
      );
    return <span key={i}>{p}</span>;
  });
}

export default function MethodLoop({ steps }: { steps: Step[] }) {
  const n = steps.length;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!inView || hover || reduce || n === 0) return;
    const id = window.setInterval(() => {
      setActive((e) => (e + 1) % n);
    }, 2600);
    return () => window.clearInterval(id);
  }, [inView, hover, reduce, n]);

  if (n === 0) return null;
  const cur = (steps[active] ?? steps[0]) as Step;
  const pad = (v: number) => String(v).padStart(2, "0");

  return (
    <div className="mloop-split" ref={ref}>
      {/* ---- loop radial ---- */}
      <div className="mloop-left">
        <div
          className="mloop"
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
        >
          <div className="mloop-ring-out" aria-hidden="true" />
          <div className="mloop-ring-in" aria-hidden="true" />

          <motion.div
            className="mloop-dot-wrap"
            aria-hidden="true"
            animate={{ rotate: (active / n) * 360 }}
            transition={{ duration: reduce ? 0 : 0.9, ease: EASE }}
          >
            <span className="mloop-dot" />
          </motion.div>

          {steps.map((s, i) => {
            const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
            const left = 50 + 38 * Math.cos(ang);
            const top = 50 + 38 * Math.sin(ang);
            const on = i === active;
            return (
              <button
                key={s.ph}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className="mloop-step"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <motion.span
                  className={on ? "mloop-pill is-on" : "mloop-pill"}
                  animate={{ scale: on ? 1.06 : 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <span className="mloop-pill-n">{pad(i + 1)}</span>
                  {s.title}
                </motion.span>
              </button>
            );
          })}

          <div className="mloop-hub">
            <motion.div
              className="mloop-hub-ring"
              aria-hidden="true"
              animate={reduce ? {} : { rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <span className="mloop-hub-label">LOOP</span>
            <span className="mloop-counter-box">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={active}
                  className="mloop-counter"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {pad(active + 1)} / {pad(n)}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </div>

        <div className="mloop-desc">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active}
              initial={{ y: 16, opacity: 0, filter: "blur(6px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -16, opacity: 0, filter: "blur(6px)" }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <span className="mloop-desc-t">{cur.title}.</span> {cur.body}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mloop-progress" aria-hidden="true">
          <motion.div
            key={`${active}-${hover}`}
            className="mloop-bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: hover || reduce ? 0 : 1 }}
            transition={{ duration: 2.6, ease: "linear" }}
          />
        </div>
      </div>

      {/* ---- terminal sincronizado ---- */}
      <div className="mterm" aria-hidden="true">
        <div className="mterm-chrome">
          <span className="mterm-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mterm-path">bullet@recon: ~/effront</span>
          <span className="mterm-count">
            {pad(active + 1)} / {pad(n)}
          </span>
        </div>
        <div className="mterm-body">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <p className="mterm-cmd">
                <span className="mterm-prompt">❯ </span>
                {cur.cmd}
              </p>
              {cur.out.map((o, i) => (
                <motion.p
                  key={i}
                  className="mterm-out"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.14 + i * 0.09,
                    duration: 0.3,
                  }}
                >
                  {renderLine(o)}
                </motion.p>
              ))}
              <p className="mterm-comment"># {cur.comment}</p>
              <p className="mterm-promptline">
                <span className="mterm-ctx">~/effront</span>
                <span className="mterm-git"> on  recon</span>
                <span className="mterm-prompt"> ❯ </span>
                <span className="mterm-cursor" />
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            key={`badge-${active}`}
            className="mterm-badge"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ delay: reduce ? 0 : 0.5, duration: 0.4, ease: EASE }}
          >
            <svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor">
              <path d="M236.8,188.09,149.35,36.22a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z" />
            </svg>
            <span>{cur.badge}</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
