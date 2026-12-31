// Conteudo da rota /ferramentas (arsenal). Bilingue, mesmo padrao do loop.ts.
// Tools = ferramentas de seguranca reais que o Bullet codou (GitHub).
// Lab = arsenal de labs da Effront Academy (trilhas + vuln-apps).

export type ArsenalTool = {
  name: string;
  lang: string;
  desc: string;
  href: string;
  tag?: string;
};
export type ArsenalLab = { name: string; desc: string; href: string };

export type ArsenalContent = {
  nav: string;
  meta: { title: string; desc: string };
  back: string;
  kicker: string;
  title: string;
  lead: string;
  tools: {
    idx: string;
    label: string;
    heading: string;
    intro: string;
    items: ArsenalTool[];
  };
};

const TOOLS_EN: ArsenalTool[] = [
  {
    name: "OhmZ",
    lang: "Zig",
    desc: "Network scanner: SYN scan and banner grabbing, Zig-fast.",
    href: "https://github.com/effront/OhmZ",
  },
  {
    name: "ZatchBuster",
    lang: "Zig",
    desc: "High-speed web, DNS and vhost fuzzer.",
    href: "https://github.com/effront/ZatchBuster",
  },
  {
    name: "AnarCry",
    lang: "Java",
    desc: "Bug bounty scanner: CVSS v3.1 scoring, HackerOne/Bugcrowd export.",
    href: "https://github.com/effront/anarcry",
  },
  {
    name: "ARTEX",
    lang: "Go / Next",
    desc: "AI-driven autonomous pentest: orchestrates scanners, chains findings, writes the report.",
    href: "https://github.com/Bulletdev/ARTEX",
    tag: "flagship",
  },
  {
    name: "TAISHO",
    lang: "Ops",
    desc: "Tactical automated intrusion system for offensive operations.",
    href: "https://github.com/effront/TAISHO",
  },
  {
    name: "JHasher",
    lang: "Java",
    desc: "Pentest toolkit for hashing and crypto, the offensive Swiss army knife.",
    href: "https://github.com/Bulletdev/JHasher",
  },
  {
    name: "php2shell",
    lang: "PHP",
    desc: "PoC for CVE-2026-109618/109619: pre-auth RCE via session.upload_progress.",
    href: "https://github.com/Bulletdev/php2shell-poc",
    tag: "CVE PoC",
  },
  {
    name: "CamelLeaked",
    lang: "Perl",
    desc: "Leaked-credentials scanner, high-performance regex in Perl.",
    href: "https://github.com/Bulletdev/CamelLeaked",
  },
  {
    name: "Haunter",
    lang: "Elixir",
    desc: "Distributed threat-hunting and security-intelligence engine.",
    href: "https://github.com/effront/Haunter",
  },
  {
    name: "ThirdBrain",
    lang: "Go",
    desc: "Security intelligence engine: shared knowledge, memory and context.",
    href: "https://github.com/effront/ThirdBrain",
  },
  {
    name: "BulletPentest",
    lang: "Shell",
    desc: "Shell-based pentest toolkit for fast recon on an engagement.",
    href: "https://github.com/Bulletdev/BulletPentest",
  },
  {
    name: "rustsec-2026-0620",
    lang: "Zig",
    desc: "PoC for an AVX-512 backend arithmetic bug (RUSTSEC-2026-0620).",
    href: "https://github.com/Bulletdev/rustsec-2026-0620-PoC",
    tag: "RUSTSEC",
  },
];

const TOOLS_PT: ArsenalTool[] = [
  {
    name: "OhmZ",
    lang: "Zig",
    desc: "Scanner de rede: SYN scan e banner grabbing, na velocidade do Zig.",
    href: "https://github.com/effront/OhmZ",
  },
  {
    name: "ZatchBuster",
    lang: "Zig",
    desc: "Fuzzer de web, DNS e vhost de alta velocidade.",
    href: "https://github.com/effront/ZatchBuster",
  },
  {
    name: "AnarCry",
    lang: "Java",
    desc: "Scanner de bug bounty: scoring CVSS v3.1, export HackerOne/Bugcrowd.",
    href: "https://github.com/effront/anarcry",
  },
  {
    name: "ARTEX",
    lang: "Go / Next",
    desc: "Pentest autônomo com IA: orquestra scanners, encadeia achados, escreve o report.",
    href: "https://github.com/Bulletdev/ARTEX",
    tag: "flagship",
  },
  {
    name: "TAISHO",
    lang: "Ops",
    desc: "Sistema tático de intrusão automatizada para operações ofensivas.",
    href: "https://github.com/effront/TAISHO",
  },
  {
    name: "JHasher",
    lang: "Java",
    desc: "Toolkit de pentest para hash e cripto, o canivete suíço ofensivo.",
    href: "https://github.com/Bulletdev/JHasher",
  },
  {
    name: "php2shell",
    lang: "PHP",
    desc: "PoC do CVE-2026-109618/109619: RCE pre-auth via session.upload_progress.",
    href: "https://github.com/Bulletdev/php2shell-poc",
    tag: "CVE PoC",
  },
  {
    name: "CamelLeaked",
    lang: "Perl",
    desc: "Scanner de credenciais vazadas, regex de alta performance em Perl.",
    href: "https://github.com/Bulletdev/CamelLeaked",
  },
  {
    name: "Haunter",
    lang: "Elixir",
    desc: "Engine distribuída de threat hunting e inteligência de segurança.",
    href: "https://github.com/effront/Haunter",
  },
  {
    name: "ThirdBrain",
    lang: "Go",
    desc: "Security intelligence engine: conhecimento, memória e contexto compartilhado.",
    href: "https://github.com/effront/ThirdBrain",
  },
  {
    name: "BulletPentest",
    lang: "Shell",
    desc: "Toolkit de pentest em shell para recon rápido num engagement.",
    href: "https://github.com/Bulletdev/BulletPentest",
  },
  {
    name: "rustsec-2026-0620",
    lang: "Zig",
    desc: "PoC de bug aritmético no backend AVX-512 (RUSTSEC-2026-0620).",
    href: "https://github.com/Bulletdev/rustsec-2026-0620-PoC",
    tag: "RUSTSEC",
  },
];



export const arsenalContent: { en: ArsenalContent; pt: ArsenalContent } = {
  en: {
    nav: "Arsenal",
    meta: {
      title: "Arsenal - Michael Bullet",
      desc: "Offensive security tools I built, plus the Effront Academy lab arsenal.",
    },
    back: "Home",
    kicker: "The arsenal",
    title: "What I use to break things.",
    lead: "Offensive security tools I wrote with my own hands. All code, no adjectives.",
    tools: {
      idx: "01",
      label: "Tools I built",
      heading: "My own code.",
      intro: "Offensive security tooling I designed and shipped - fuzzers, scanners, PoCs and an autonomous pentest engine. Each one links to the source.",
      items: TOOLS_EN,
    },
  },
  pt: {
    nav: "Arsenal",
    meta: {
      title: "Arsenal - Michael Bullet",
      desc: "Ferramentas de segurança ofensiva que eu construí, mais o arsenal de labs da Effront Academy.",
    },
    back: "Início",
    kicker: "O arsenal",
    title: "O que eu uso pra quebrar.",
    lead: "Ferramentas de segurança ofensiva que eu escrevi com a própria mão, só código, sem adjetivo.",
    tools: {
      idx: "01",
      label: "Ferramentas que eu codei",
      heading: "Código meu.",
      intro: "Tooling de segurança ofensiva que eu desenhei e entreguei - fuzzers, scanners, PoCs e um engine de pentest autônomo, cada um leva pro source.",
      items: TOOLS_PT,
    },
  },
};
