"use client";

import { motion } from "framer-motion";
import { useLoop } from "../../hooks/useLoop";
import { SOCIALS } from "./icons";

/** Link com roll-char (cada letra sobe no hover) - assinatura LOOP. */
function RollLink({
  label,
  href,
  external,
}: {
  label: string;
  href: string;
  external?: boolean;
}) {
  const chars = Array.from(label);
  return (
    <a
      className="roll-btn"
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      <span className="sr-only">{label}</span>
      <span className="roll-row" aria-hidden="true">
        {chars.map((c, i) => (
          <span
            key={i}
            className="roll-char"
            data-char={c === " " ? "\u00a0" : c}
            style={{ transitionDelay: `${i * 14}ms` }}
          >
            {c === " " ? "\u00a0" : c}
          </span>
        ))}
      </span>
    </a>
  );
}

export default function Footer() {
  const t = useLoop();
  const year = new Date().getFullYear();
  const word = t.footer.wordmark;

  return (
    <footer className="lfoot">
      <div className="lfoot-panel">
        <div className="lwrap">
          <div className="lfoot-cols">
            <nav className="lfoot-col" aria-label={t.footer.colPages}>
              <span className="lfoot-col-h">{t.footer.colPages}</span>
              {t.footer.pages.map((p) => (
                <RollLink key={p.label} label={p.label} href={p.href} />
              ))}
            </nav>

            <nav className="lfoot-col" aria-label={t.footer.colFollow}>
              <span className="lfoot-col-h">{t.footer.colFollow}</span>
              {SOCIALS.map(({ label, href }) => (
                <RollLink key={label} label={label} href={href} external />
              ))}
              <RollLink label="Links" href="/links" external />
            </nav>

            <div className="lfoot-col lfoot-col--cta">
              <span className="lfoot-col-h">{t.footer.ctaLabel}</span>
              <p className="lfoot-cta-text">{t.footer.ctaText}</p>
              <a className="lfoot-cta-mail" href={`mailto:${t.cta.email}`}>
                {t.cta.email}
              </a>
            </div>
          </div>

          <h2 className="lfoot-huge">
            <span className="sr-only">{word}</span>
            <motion.span
              aria-hidden="true"
              className="impact lfoot-huge-word"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </h2>
        </div>
      </div>

      <div className="lfoot-base">
        <div className="lwrap lfoot-base-row">
          <a href="#top" className="lfoot-mark" aria-label="Michael Bullet">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/bullet-wordmark.png" alt="Michael Bullet" />
          </a>
          <span className="lfoot-copy">
            &copy; {year} Michael Bullet. {t.footer.rights}
          </span>
          <span className="lfoot-tagline">{t.footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
