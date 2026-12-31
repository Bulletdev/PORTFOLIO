// Conteudo da rota /links (linktree). Bilingue, mesmo padrao do arsenal.ts.
// Dados puros: cada link guarda uma chave de icone (icon) que a pagina mapeia
// para o componente real via um Map, mantendo este arquivo livre de JSX.

export type LinkIconKey =
  | "code"
  | "github"
  | "linkedin"
  | "rss"
  | "instagram"
  | "x"
  | "telegram"
  | "youtube"
  | "hackerrank"
  | "hbh"
  | "hackerone"
  | "hackenproof";

export type LinksItem = {
  href: string;
  label: string;
  icon: LinkIconKey;
  primary?: boolean;
};

export type LinksSec = {
  href: string;
  label: string;
  icon: LinkIconKey;
};

export type AcademyCard = {
  badge: string;
  title: string;
  desc: string;
  cta: string;
};

export type LinksContent = {
  name: string;
  tagline: string;
  email: string;
  kickerIdx: string;
  kicker: string;
  secLabel: string;
  socialsAria: string;
  toggleLabel: string;
  langAria: string;
  backAria: string;
  copyright: string;
  portfolio: LinksItem;
  academy: AcademyCard;
  items: LinksItem[];
  sec: LinksSec[];
};

const PORTFOLIO_EN: LinksItem = {
  href: "https://michaelbullet.dev",
  label: "Portfolio",
  icon: "code",
  primary: true,
};
const PORTFOLIO_PT: LinksItem = { ...PORTFOLIO_EN, label: "Portfólio" };

const SOCIALS: LinksItem[] = [
  { href: "https://github.com/bulletdev", label: "GitHub", icon: "github" },
  { href: "https://www.linkedin.com/in/michael-bullet/", label: "LinkedIn", icon: "linkedin" },
  { href: "https://bulletonrails.com/", label: "Blog", icon: "rss" },
  { href: "https://www.instagram.com/bullet.jar/", label: "Instagram", icon: "instagram" },
  { href: "https://x.com/CraqueBullet", label: "X (Twitter)", icon: "x" },
  { href: "https://t.me/PwnedByBullet", label: "Telegram", icon: "telegram" },
  { href: "https://www.youtube.com/@bulletonrails", label: "YouTube", icon: "youtube" },
];

const SEC: LinksSec[] = [
  { href: "https://www.hackerrank.com/craquebullet", label: "HackerRank", icon: "hackerrank" },
  { href: "https://hbh.sh/user/MitnickBR", label: "HBH", icon: "hbh" },
  { href: "https://hackerone.com/bulletonrails", label: "HackerOne", icon: "hackerone" },
  { href: "https://hackenproof.com/hackers/bulletonrails", label: "HackenProof", icon: "hackenproof" },
];

export const linksContent: { en: LinksContent; pt: LinksContent } = {
  en: {
    name: "Michael Bullet",
    tagline: "Software Architect • AppSec • DevSecOps",
    email: "michael@effront.gg",
    kickerIdx: "//",
    kicker: "Elsewhere",
    secLabel: "Security platforms",
    socialsAria: "Social networks",
    toggleLabel: "PT",
    langAria: "Change language",
    backAria: "Back to portfolio",
    copyright: "michaelbullet.dev",
    portfolio: PORTFOLIO_EN,
    academy: {
      badge: "New",
      title: "Effront Academy",
      desc: "Hands-on offensive security, real labs, guided tracks and the ECWP certification.",
      cta: "Enter the academy",
    },
    items: SOCIALS,
    sec: SEC,
  },
  pt: {
    name: "Michael Bullet",
    tagline: "Software Architect • AppSec • DevSecOps",
    email: "michael@effront.gg",
    kickerIdx: "//",
    kicker: "Nas redes",
    secLabel: "Plataformas de segurança",
    socialsAria: "Redes sociais",
    toggleLabel: "EN",
    langAria: "Mudar idioma",
    backAria: "Voltar ao portfólio",
    copyright: "michaelbullet.dev",
    portfolio: PORTFOLIO_PT,
    academy: {
      badge: "Novo",
      title: "Effront Academy",
      desc: "Segurança ofensiva na prática, labs reais, trilhas guiadas e a certificação ECWP.",
      cta: "Entrar na academy",
    },
    items: SOCIALS,
    sec: SEC,
  },
};
