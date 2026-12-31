"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAcademy } from "../../hooks/useAcademy";
import { Reveal } from "./Reveal";

function Kicker({ idx, label }: { idx: string; label: string }) {
  return (
    <div className="kicker">
      <span className="idx">{idx}</span>
      {label}
    </div>
  );
}

/** Moldura: mockup de laptop (bezel metalico + notch + base) sobre glow difuso. */
function Frame({ src, alt, url }: { src: string; alt: string; url: string }) {
  return (
    <motion.div
      className="acad-frame"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="acad-frame-glow" aria-hidden="true" />
      <div className="acad-laptop">
        <div className="acad-laptop-lid">
          <div className="acad-laptop-screen">
            <div className="acad-screen-view">
              <span className="acad-notch" aria-hidden="true" />
              <div className="acad-chrome" aria-hidden="true">
                <span className="acad-dots">
                  <i className="d-r" />
                  <i className="d-y" />
                  <i className="d-g" />
                </span>
                <span className="acad-url">{url}</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} loading="lazy" />
            </div>
          </div>
        </div>
        <div className="acad-laptop-base" aria-hidden="true">
          <span className="acad-laptop-divot" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Academy() {
  const t = useAcademy();

  return (
    <main className="acad">
      <section className="lsection acad-hero">
        <div className="lwrap">
          <Reveal>
            <Link href="/" className="ars-back">
              {"<"} {t.back}
            </Link>
          </Reveal>
          <Reveal delay="d1">
            <div className="kicker acad-hero-kicker">
              <span className="idx">{"//"}</span>
              {t.kicker}
            </div>
          </Reveal>
          <Reveal delay="d1">
            <h1 className="impact acad-title">{t.title}</h1>
          </Reveal>
          <Reveal delay="d2">
            <p className="acad-lead">{t.lead}</p>
          </Reveal>
          <Reveal delay="d2">
            <div className="lhero-ctas">
              <a
                className="lbtn"
                href={t.academyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.ctaPrimary}
              </a>
              <a className="lbtn lbtn--ghost" href="#trilhas">
                {t.ctaGhost}
              </a>
            </div>
          </Reveal>
          <Frame src="/academy/weblab.webp" alt={t.frames.weblab} url="academy.effront.gg/labs/weblab" />
        </div>
      </section>

      {/* ---- Trilhas ---- */}
      <section className="lsection" id="trilhas">
        <div className="lwrap">
          <Reveal>
            <Kicker idx={t.trilhas.idx} label={t.trilhas.label} />
          </Reveal>
          <div className="lhead">
            <Reveal>
              <h2>{t.trilhas.heading}</h2>
            </Reveal>
            <Reveal delay="d1">
              <p>{t.trilhas.intro}</p>
            </Reveal>
          </div>
          <div className="acad-trilhas">
            {t.trilhas.items.map((tr) => (
              <Reveal key={tr.name}>
                <div className="acad-trilha">
                  <div className="acad-trilha-head">
                    <h3>{tr.name}</h3>
                    <span className="acad-trilha-meta">
                      <span className="acad-level">{tr.level}</span>
                      <span className="acad-hours">{tr.hours}</span>
                    </span>
                  </div>
                  <p>{tr.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Frame src="/academy/dashboard.webp" alt={t.frames.dashboard} url="academy.effront.gg/dashboard" />
        </div>
      </section>

      {/* ---- Labs ---- */}
      <section className="lsection lsection--band" id="labs">
        <div className="lwrap">
          <Reveal>
            <Kicker idx={t.labs.idx} label={t.labs.label} />
          </Reveal>
          <div className="lhead">
            <Reveal>
              <h2>{t.labs.heading}</h2>
            </Reveal>
            <Reveal delay="d1">
              <p>{t.labs.intro}</p>
            </Reveal>
          </div>
          <Reveal>
            <div className="ars-cats">
              {t.labs.tags.map((tag) => (
                <span className="ars-cat" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
          <Frame src="/academy/labs.webp" alt={t.frames.labs} url="academy.effront.gg/labs" />
        </div>
      </section>

      {/* ---- Certificacao ---- */}
      <section className="lsection" id="cert">
        <div className="lwrap">
          <Reveal>
            <Kicker idx={t.cert.idx} label={t.cert.label} />
          </Reveal>
          <div className="lhead">
            <Reveal>
              <h2>{t.cert.heading}</h2>
            </Reveal>
          </div>
          <div className="acad-cert">
            <Reveal>
              <div className="acad-cert-main">
                <span className="acad-cert-name">{t.cert.name}</span>
                <p className="acad-cert-desc">{t.cert.desc}</p>
                <div className="acad-cert-meta">
                  {t.cert.meta.map((m) => (
                    <div key={m.k} className="acad-cert-meta-item">
                      <span className="acad-cert-meta-k">{m.k}</span>
                      <span className="acad-cert-meta-v">{m.v}</span>
                    </div>
                  ))}
                </div>
                <a
                  className="lbtn"
                  href={t.academyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.cert.cta}
                </a>
              </div>
            </Reveal>
            <Reveal delay="d1">
              <div className="acad-cert-lists">
                <div>
                  <span className="acad-cert-list-h">ECWP</span>
                  <ul>
                    {t.cert.forWho.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="acad-cert-list-h">
                    {t.cert.label === "Certification"
                      ? "Prerequisites"
                      : "Pré-requisitos"}
                  </span>
                  <ul>
                    {t.cert.prereq.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
          <Frame src="/academy/cert.webp" alt={t.frames.cert} url="academy.effront.gg/certificacao" />
        </div>
      </section>

      {/* ---- Closing CTA ---- */}
      <section className="lsection acad-closing" id="start">
        <div className="lwrap">
          <Reveal>
            <h2 className="impact acad-closing-h">{t.closing.head}</h2>
          </Reveal>
          <Reveal delay="d1">
            <p className="acad-closing-text">{t.closing.text}</p>
          </Reveal>
          <Reveal delay="d2">
            <a
              className="lbtn lbtn--lg"
              href={t.academyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.closing.cta}
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
