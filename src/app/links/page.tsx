"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTelegram,
  FaXTwitter,
  FaYoutube,
  FaCode,
  FaRss,
} from "react-icons/fa6";
import { SiHackerrank, SiHackerone } from "react-icons/si";
import { HiArrowUpRight } from "react-icons/hi2";
import { PiTranslateBold } from "react-icons/pi";
import { useLanguage } from "../contexts/languageContext";
import { useLinks } from "../hooks/useLinks";
import { Reveal } from "../components/loop/Reveal";
import { TryHackMeBadge } from "../components/TryHackMeBadge";
import type { LinkIconKey } from "../../../i18n/links";

function HBHIcon() {
  return (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor">
      <path fillRule="evenodd" d="M12 1C8 6 5 10 5 14.5a7 7 0 0014 0C19 10 16 6 12 1zm0 6c-2 3-3.5 5-3.5 7.5a3.5 3.5 0 007 0c0-2.5-1.5-4.5-3.5-7.5z"/>
    </svg>
  );
}

function HackenProofIcon() {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M1 1h11v9L6.5 18 1 10V1zm5.5 3a2.2 2.2 0 100 4.4 2.2 2.2 0 000-4.4zm0 1.2a1 1 0 110 2 1 1 0 010-2z"
      />
      <path
        d="M12 5h11v9l-5.5 8L12 14V5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="17.5" cy="10.5" r="1.8" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="17.5" cy="10.5" r=".7" />
    </svg>
  );
}

function TryHackMeIcon() {
  return (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor">
      <path d="M10.705 0C7.54 0 4.902 2.285 4.349 5.291a4.525 4.525 0 0 0-4.107 4.5 4.525 4.525 0 0 0 4.52 4.52h6.761a.625.625 0 1 0 0-1.25H4.761a3.273 3.273 0 0 1-3.27-3.27A3.273 3.273 0 0 1 6.59 7.08a.625.625 0 0 0 .7-1.035 4.488 4.488 0 0 0-1.68-.69 5.223 5.223 0 0 1 5.096-4.104 5.221 5.221 0 0 1 5.174 4.57 4.489 4.489 0 0 0-.488.305.625.625 0 1 0 .731 1.013 3.245 3.245 0 0 1 1.912-.616 3.278 3.278 0 0 1 3.203 2.61.625.625 0 0 0 1.225-.251 4.533 4.533 0 0 0-4.428-3.61 4.54 4.54 0 0 0-.958.105C16.556 2.328 13.9 0 10.705 0z"/>
    </svg>
  );
}

// Mapa chave -> icone (Map.get evita bracket access sinalizado pelo Codacy).
const ICONS = new Map<LinkIconKey, ReactNode>([
  ["code", <FaCode key="code" />],
  ["github", <FaGithub key="github" />],
  ["linkedin", <FaLinkedin key="linkedin" />],
  ["rss", <FaRss key="rss" />],
  ["instagram", <FaInstagram key="instagram" />],
  ["x", <FaXTwitter key="x" />],
  ["telegram", <FaTelegram key="telegram" />],
  ["youtube", <FaYoutube key="youtube" />],
  ["hackerrank", <SiHackerrank key="hackerrank" />],
  ["hbh", <HBHIcon key="hbh" />],
  ["hackerone", <SiHackerone key="hackerone" />],
  ["hackenproof", <HackenProofIcon key="hackenproof" />],
]);

/** Rotulo com roll-char (cada letra sobe no hover) - assinatura LOOP. */
function RollLabel({ label }: { label: string }) {
  const chars = Array.from(label);
  return (
    <>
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
    </>
  );
}

export default function LinksPage() {
  const { toggleLanguage } = useLanguage();
  const t = useLinks();
  const year = new Date().getFullYear();

  return (
    <main className="links-page">
      <div className="links-bg" aria-hidden="true" />

      <Link href="/" className="links-wordmark" aria-label={t.backAria}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bullet-wordmark.png" alt="Michael Bullet" />
      </Link>

      <div className="links-col">
        {/* Avatar + identidade */}
        <Reveal>
          <header className="links-head">
            <div className="links-avatar-wrap">
              <div className="links-avatar-glow" aria-hidden="true" />
              <div className="links-avatar">
                <Image
                  src="/avatar-bullet.png"
                  alt={t.name}
                  width={112}
                  height={112}
                  priority
                  style={{
                    width: 112,
                    height: 112,
                    objectFit: "cover",
                    objectPosition: "center top",
                    borderRadius: 999,
                  }}
                />
              </div>
            </div>

            <h1 className="links-name impact">{t.name}</h1>
            <p className="links-tagline">{t.tagline}</p>
            <a href={`mailto:${t.email}`} className="links-email">
              {t.email}
            </a>
          </header>
        </Reveal>

        {/* Portfolio (destaque) */}
        <Reveal delay="d1">
          <Link
            href={t.portfolio.href}
            target="_blank"
            rel="noopener noreferrer"
            className="links-row links-row--primary"
          >
            <span className="links-icon" aria-hidden="true">
              {ICONS.get(t.portfolio.icon)}
            </span>
            <span className="links-label">
              <RollLabel label={t.portfolio.label} />
            </span>
            <HiArrowUpRight className="links-arrow" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Card do Academy */}
        <Reveal delay="d1">
          <Link href="/academy" className="links-academy">
            <div className="links-academy-media">
              <Image
                src="/academy/lab-desktop.webp"
                alt=""
                aria-hidden="true"
                fill
                sizes="480px"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
              <span className="links-academy-badge">{t.academy.badge}</span>
            </div>
            <div className="links-academy-body">
              <div className="links-academy-head">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icons/graduation-cap-white.svg"
                  alt=""
                  aria-hidden="true"
                  width={22}
                  height={22}
                />
                <span className="links-academy-title">{t.academy.title}</span>
              </div>
              <p className="links-academy-desc">{t.academy.desc}</p>
              <span className="links-academy-cta">
                {t.academy.cta}
                <HiArrowUpRight aria-hidden="true" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Kicker: redes */}
        <Reveal delay="d2">
          <div className="kicker links-kicker">
            <span className="idx">{t.kickerIdx}</span>
            {t.kicker}
          </div>
        </Reveal>

        {/* Fileira de icones das redes */}
        <Reveal delay="d2">
          <nav className="links-socials" aria-label={t.socialsAria}>
            {t.items.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="links-social"
                aria-label={s.label}
              >
                <span aria-hidden="true">{ICONS.get(s.icon)}</span>
              </a>
            ))}
          </nav>
        </Reveal>

        {/* Separador: plataformas de seguranca */}
        <Reveal delay="d1">
          <div className="kicker links-kicker links-kicker--sec">
            <span className="idx">{"::"}</span>
            {t.secLabel}
          </div>
        </Reveal>

        {/* Chips de plataformas */}
        <Reveal delay="d1">
          <div className="links-chips">
            {t.sec.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="links-chip"
              >
                <span className="links-chip-icon" aria-hidden="true">
                  {ICONS.get(s.icon)}
                </span>
                {s.label}
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Badge TryHackMe */}
        <Reveal delay="d2">
          <div className="links-thm">
            <TryHackMeBadge />
          </div>
        </Reveal>

        {/* Rodape */}
        <Reveal delay="d2">
          <footer className="links-foot">
            <button
              type="button"
              onClick={toggleLanguage}
              className="links-toggle"
              aria-label={t.langAria}
            >
              <PiTranslateBold aria-hidden="true" />
              {t.toggleLabel}
            </button>
            <span className="links-foot-dot" aria-hidden="true">
              ·
            </span>
            <span className="links-copy">
              © {year} {t.copyright}
            </span>
          </footer>
        </Reveal>
      </div>
    </main>
  );
}
