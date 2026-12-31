"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "../../contexts/languageContext";
import { useLoop } from "../../hooks/useLoop";

function Flag({ lang }: { lang: "en" | "pt" }) {
  if (lang === "pt") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <defs>
          <clipPath id="flag-br">
            <circle cx="10" cy="10" r="10" />
          </clipPath>
        </defs>
        <g clipPath="url(#flag-br)">
          <rect width="20" height="20" fill="#009c3b" />
          <polygon points="10,2.2 17.8,10 10,17.8 2.2,10" fill="#ffdf00" />
          <circle cx="10" cy="10" r="3.4" fill="#002776" />
        </g>
      </svg>
    );
  }
  const stripes = Array.from({ length: 13 }, (_, i) => (
    <rect
      key={i}
      y={i * (20 / 13)}
      width="20"
      height={20 / 13}
      fill={i % 2 === 0 ? "#b22234" : "#fff"}
    />
  ));
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <defs>
        <clipPath id="flag-us">
          <circle cx="10" cy="10" r="10" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-us)">
        {stripes}
        <rect width="9" height={(20 / 13) * 7} fill="#3c3b6e" />
      </g>
    </svg>
  );
}

export default function Nav() {
  const { language, toggleLanguage } = useLanguage();
  const t = useLoop();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const to = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // some ao descer depois de 400px, volta ao subir
      if (y > 400 && y > last.current + 4) setHidden(true);
      else if (y < last.current - 4) setHidden(false);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="lnav" data-scrolled={scrolled} data-hidden={hidden}>
      <div className="lwrap lnav-inner">
        <a
          href={onHome ? "#top" : "/"}
          className="lnav-mark"
          aria-label="Michael Bullet"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/bullet-wordmark.png" alt="Michael Bullet" />
        </a>

        <div className="lnav-links">
          <a href={to("expertise")}>{t.nav.expertise}</a>
          <a href={to("work")}>{t.nav.work}</a>
          <a href="/ferramentas">Arsenal</a>
          <a href={to("about")}>{t.nav.about}</a>
          <span className="lnav-divider" aria-hidden="true" />
          <a href="/academy" className="lnav-academy" aria-label="Academy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/graduation-cap-white.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
            />
            <span>Academy</span>
          </a>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <a
            href="/academy"
            className="lnav-academy-m"
            aria-label="Academy"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/graduation-cap-white.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
            />
          </a>
          <button
            type="button"
            className="l-lang"
            onClick={toggleLanguage}
            aria-label={
              language === "pt" ? "Switch to English" : "Mudar para português"
            }
            title={language === "pt" ? "PT → EN" : "EN → PT"}
          >
            <Flag lang={language} />
          </button>
          <a href={to("contact")} className="lbtn lbtn--sm">
            {t.nav.talk}
          </a>
        </div>
      </div>
    </nav>
  );
}
