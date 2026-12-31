// Conteudo bilingue do rebrand "loop". Tom manifesto + sobriedade estilo OFJAAAH,
// preenchido com projetos e estatisticas reais do Michael.

export type Seg = { t: string; em?: boolean; mut?: boolean };
export type ExpItem = { title: string; body: string };
export type CaseItem = {
  name: string;
  domain?: string;
  stack: string;
  tags: string[];
  status: string;
  href?: string;
};
export type Stat = { n: string; l: string; src?: string };
export type Step = {
  ph: string;
  title: string;
  body: string;
  cmd: string;
  out: string[];
  comment: string;
  badge: string;
};

export type LoopContent = {
  nav: {
    expertise: string;
    work: string;
    about: string;
    contact: string;
    talk: string;
  };
  hero: {
    kicker: string;
    title: Seg[];
    lead: string;
    ctaPrimary: string;
    ctaGhost: string;
    scroll: string;
  };
  marquee: string[];
  manifesto: { kicker: string; text: string; keywords: string[] };
  expertise: {
    idx: string;
    label: string;
    heading: string;
    intro: string;
    items: ExpItem[];
  };
  cases: {
    idx: string;
    label: string;
    heading: string;
    intro: string;
    items: CaseItem[];
  };
  proof: {
    idx: string;
    label: string;
    heading: string;
    intro: string;
    stats: Stat[];
  };
  method: {
    idx: string;
    label: string;
    heading: string;
    intro: string;
    steps: Step[];
  };
  about: {
    idx: string;
    label: string;
    statement: Seg[];
    side: string[];
  };
  cta: {
    idx: string;
    label: string;
    head: Seg[];
    email: string;
    ctaPrimary: string;
  };
  footer: {
    tagline: string;
    rights: string;
    wordmark: string;
    colPages: string;
    colFollow: string;
    ctaLabel: string;
    ctaText: string;
    pages: { label: string; href: string }[];
  };
};

const EMAIL = "michael@effront.gg";
const CV =
  "https://drive.google.com/file/d/1WZX2Oo753y_65rwlVq2lc9tv_t6MhIiX/view";

export const en: LoopContent = {
  nav: {
    expertise: "Expertise",
    work: "Work",
    about: "About",
    contact: "Contact",
    talk: "Let's talk",
  },
  hero: {
    kicker: "01 / Security Engineer // Offensive Security",
    title: [
      { t: "I build systems, " },
      { t: "then I learn to ", mut: true },
      { t: "break them.", em: true },
    ],
    lead: "7+ years architecting resilient financial and large-scale systems with Elixir/OTP, Ruby and Go, moving deeper into offensive security, breaking what I build myself. Founder of Effront.",
    ctaPrimary: "Let's talk",
    ctaGhost: "See the work",
    scroll: "Scroll",
  },
  marquee: [
    "Offensive Security",
    "AppSec",
    "Threat Modeling",
    "DevSecOps",
    "Bug Bounty",
  ],
  manifesto: {
    kicker: "The loop",
    text: "Seven years building systems that move money and data at scale. Now I study how they break, so the attacker finds nothing I missed.",
    keywords: ["building", "break", "attacker"],
  },
  expertise: {
    idx: "02",
    label: "Expertise",
    heading: "Security woven into how I build.",
    intro:
      "Not a bolt-on. From the threat model to the crypto layer to the pipeline that ships it.",
    items: [
      {
        title: "Application Security",
        body: "STRIDE threat modeling, OWASP-rooted review, data-flow analysis separating exploitable issues from noise.",
      },
      {
        title: "DevSecOps",
        body: "Security gates in CI/CD, SAST/SCA triage, mitigations that reduce real risk instead of checking a box.",
      },
      {
        title: "Identity & Crypto",
        body: "OAuth2 and mTLS, encryption at rest and in transit, session hardening, controls aligned to PCI-DSS.",
      },
      {
        title: "Offensive Security",
        body: "Exploit simulation, CTFs and TryHackMe - earning the offensive side the hard way, one box at a time.",
      },
      {
        title: "Resilient Systems",
        body: "Fault isolation and high availability on Elixir/OTP and the BEAM, absorbing real transaction spikes.",
      },
    ],
  },
  cases: {
    idx: "03",
    label: "Selected work",
    heading: "Things I shipped.",
    intro:
      "Security tooling, platforms and the engines behind them - most of it running in production.",
    items: [
      {
        name: "Effront",
        domain: "effront.gg",
        stack:
          "Offensive security company for gaming: platform pentest, game-logic audit, exploit simulation.",
        tags: ["Pentest", "Exploit Sim", "Incident Response"],
        status: "Live",
        href: "https://effront.gg",
      },
      {
        name: "AnarCry",
        stack:
          "Offensive security toolkit, Burp-like workflow: target scan, repeater, findings, sitemap. TUI + desktop GUI.",
        tags: ["Java", "Security Tooling", "TUI/GUI"],
        status: "Open source",
        href: "https://github.com/effront/anarcry",
      },
      {
        name: "ProStaff Riot Gateway",
        stack:
          "High-performance Go gateway: token-bucket rate limiting, 2-layer cache, per-region circuit breakers. Image < 20MB.",
        tags: ["Go", "Redis", "JWT"],
        status: "Shipped",
        href: "https://github.com/Bulletdev/prostaff-gateway",
      },
      {
        name: "ProStaff API",
        stack:
          "Modular Rails backend for e-sports teams: scouting, analytics, Riot API, Sidekiq + Redis.",
        tags: ["Ruby on Rails", "PostgreSQL", "Sidekiq"],
        status: "Shipped",
        href: "https://github.com/Bulletdev/prostaff-api",
      },
    ],
  },
  proof: {
    idx: "04",
    label: "Receipts, not promises",
    heading: "The numbers, with context.",
    intro: "Real metrics from production systems I built - not adjectives.",
    stats: [
      {
        n: "-78%",
        l: "p95 latency cut migrating Java monolith to Go + Serverless",
        src: "Effecti",
      },
      {
        n: "500M+",
        l: "bidding records processed in a year by the scrapers I ran",
        src: "Effecti",
      },
      {
        n: "99.8%",
        l: "success rate on resilient background jobs (Sidekiq + Redis)",
        src: "Plathanus",
      },
      {
        n: "PCI-DSS",
        l: "security controls designed and shipped to production",
        src: "Swap Financial",
      },
    ],
  },
  method: {
    idx: "05",
    label: "How I work",
    heading: "Build it, then break it.",
    intro: "The same loop on every system - defense informed by offense.",
    steps: [
      {
        ph: "Phase 01",
        title: "Model the threat",
        body: "STRIDE threat modeling and architecture review to find design flaws before a line ships.",
        cmd: "subfinder -d effront.gg -all -silent | httpx -sc -title -tech-detect",
        out: [
          "[INF] Current httpx version v1.12.0 (outdated)",
          "[WRN] UI Dashboard is disabled, Use -dashboard option to enable",
          "https://labs.effront.gg [200] [Effront Labs] [Nginx:1.24.0,Ubuntu]",
          "https://academy.effront.gg [200] [Effront Academy] [HSTS,Nginx:1.24.0,Node.js,Nuxt.js,Ubuntu,Vue.js]",
        ],
        comment: "surface mapped, STRIDE on every entry that answers",
        badge: "full surface mapped",
      },
      {
        ph: "Phase 02",
        title: "Build the controls",
        body: "Identity, session and crypto layers: OAuth2/mTLS, encryption, hardening, PCI-DSS alignment.",
        cmd: "nuclei -u https://academy.effront.gg -t ssl,http/misconfiguration -silent",
        out: [
          "[INF] Templates loaded: 142 (ssl, misconfiguration)",
          "[tls-version] [info] academy.effront.gg TLS 1.3 only",
          "[http-missing-security-headers] [info] 0 missing",
        ],
        comment: "mTLS, headers and crypto verified in CI",
        badge: "0 missing headers",
      },
      {
        ph: "Phase 03",
        title: "Break it",
        body: "Offensive testing and exploit simulation on my own build - the first to attack it should be me.",
        cmd: "nuclei -l live.txt -severity high,critical -silent",
        out: [
          "[INF] Running 94 templates on 3 hosts",
          "[idor] [high] lab.effront.gg/api/v1/users/{id}",
          "[exposure] [medium] /internal/export [200]",
        ],
        comment: "IDOR proven in the lab, swapping the id reads another tenant",
        badge: "horizontal access proven",
      },
      {
        ph: "Phase 04",
        title: "Harden & verify",
        body: "SAST/SCA triage by exploitability, root-caused to OWASP, fixed in the code with the team.",
        cmd: "semgrep --config p/owasp-top-ten src/ && anarcry report --format hackerone",
        out: [
          "[INF] Scanning 1,204 files with 312 rules",
          "src/api/users.go:42  owasp.a01-bola  [high]",
          "fix: enforce tenant on every lookup",
          "report: 1 high, PoC + impact attached",
        ],
        comment: "root cause fixed in code, CI rule so it can't come back",
        badge: "closed at the root",
      },
    ],
  },
  about: {
    idx: "06",
    label: "Whoami",
    statement: [
      { t: "Most engineers build, " },
      { t: "fewer understand how what they build breaks - ", em: true },
      { t: "I do both.", mut: false },
    ],
    side: [
      "Infra specialist turned software engineer, now a security engineer heading into offensive security. I care about resilient systems, honest threat models and open source.",
    ],
  },
  cta: {
    idx: "07",
    label: "Contact",
    head: [
      { t: "Let's break " },
      { t: "something ", em: true },
      { t: "together." },
    ],
    email: EMAIL,
    ctaPrimary: "Email me",
  },
  footer: {
    tagline: "Security Engineer · AppSec · Offensive Security",
    rights: "All rights reserved.",
    wordmark: "BREAKABLE.",
    colPages: "Pages",
    colFollow: "Follow",
    ctaLabel: "Ready?",
    ctaText: "I build systems, then I break them. If something you ship has to hold, let's talk before someone else tests it.",
    pages: [
      { label: "Expertise", href: "#expertise" },
      { label: "Work", href: "#work" },
      { label: "Method", href: "#method" },
      { label: "Arsenal", href: "/ferramentas" },
      { label: "Academy", href: "/academy" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

export const pt: LoopContent = {
  nav: {
    expertise: "Expertise",
    work: "Trabalho",
    about: "Sobre",
    contact: "Contato",
    talk: "Vamos conversar",
  },
  hero: {
    kicker: "01 / Security Engineer // Segurança Ofensiva",
    title: [
      { t: "Eu construo sistemas, " },
      { t: "depois aprendo a ", mut: true },
      { t: "quebrá-los.", em: true },
    ],
    lead: "+7 anos arquitetando sistemas financeiros e de larga escala resilientes com Elixir/OTP, Ruby e Go, cada vez mais fundo na segurança ofensiva, quebrando o que eu mesmo construo - fundador da Effront.",
    ctaPrimary: "Vamos conversar",
    ctaGhost: "Ver o trabalho",
    scroll: "Rolar",
  },
  marquee: [
    "Segurança Ofensiva",
    "AppSec",
    "Threat Modeling",
    "DevSecOps",
    "Bug Bounty",
  ],
  manifesto: {
    kicker: "O ciclo",
    text: "Sete anos construindo sistemas que movem dinheiro e dados em escala - agora estudo como eles quebram, pro atacante não achar nada que eu deixei passar.",
    keywords: ["construindo", "quebram", "atacante"],
  },
  expertise: {
    idx: "02",
    label: "Expertise",
    heading: "Segurança costurada no modo como eu construo.",
    intro:
      "Não é um apêndice, do threat model à camada de cripto até o pipeline que entrega.",
    items: [
      {
        title: "Application Security",
        body: "Threat modeling STRIDE, review ancorado no OWASP, análise de fluxo de dados separando o explorável do ruído.",
      },
      {
        title: "DevSecOps",
        body: "Security gates no CI/CD, triagem de SAST/SCA, mitigações que reduzem risco real em vez de fechar checkbox.",
      },
      {
        title: "Identidade & Cripto",
        body: "OAuth2 e mTLS, criptografia em repouso e em trânsito, hardening de sessão, controles alinhados ao PCI-DSS.",
      },
      {
        title: "Segurança Ofensiva",
        body: "Simulação de exploits, CTFs e TryHackMe - construindo o lado ofensivo na marra, uma máquina de cada vez.",
      },
      {
        title: "Sistemas Resilientes",
        body: "Isolamento de falhas e alta disponibilidade com Elixir/OTP e a BEAM, absorvendo picos reais de transação.",
      },
    ],
  },
  cases: {
    idx: "03",
    label: "Trabalho selecionado",
    heading: "Coisas que eu entreguei.",
    intro:
      "Ferramental de segurança, plataformas e os motores por trás delas - a maior parte rodando em produção.",
    items: [
      {
        name: "Effront",
        domain: "effront.gg",
        stack:
          "Empresa de segurança ofensiva para gaming: pentest de plataforma, auditoria de lógica de jogo, simulação de exploits.",
        tags: ["Pentest", "Exploit Sim", "Resposta a Incidentes"],
        status: "No ar",
        href: "https://effront.gg",
      },
      {
        name: "AnarCry",
        stack:
          "Toolkit de segurança ofensiva, fluxo estilo Burp: scan de alvo, repeater, findings, sitemap. TUI + GUI desktop.",
        tags: ["Java", "Security Tooling", "TUI/GUI"],
        status: "Open source",
        href: "https://github.com/effront/anarcry",
      },
      {
        name: "ProStaff Riot Gateway",
        stack:
          "Gateway Go de alto desempenho: rate limiting token-bucket, cache em 2 camadas, circuit breakers por região, imagem < 20MB.",
        tags: ["Go", "Redis", "JWT"],
        status: "Entregue",
        href: "https://github.com/Bulletdev/prostaff-gateway",
      },
      {
        name: "ProStaff API",
        stack:
          "Backend Rails modular para times de e-sports: scouting, analytics, API da Riot, Sidekiq + Redis.",
        tags: ["Ruby on Rails", "PostgreSQL", "Sidekiq"],
        status: "Entregue",
        href: "https://github.com/Bulletdev/prostaff-api",
      },
    ],
  },
  proof: {
    idx: "04",
    label: "Provas, não promessas",
    heading: "Os números, com contexto.",
    intro:
      "Métricas reais de sistemas em produção que eu construí - não adjetivos.",
    stats: [
      {
        n: "-78%",
        l: "latência p95 cortada migrando monólito Java pra Go + Serverless",
        src: "Effecti",
      },
      {
        n: "500M+",
        l: "registros de licitação processados em um ano pelos scrapers que rodei",
        src: "Effecti",
      },
      {
        n: "99.8%",
        l: "taxa de sucesso em background jobs resilientes (Sidekiq + Redis)",
        src: "Plathanus",
      },
      {
        n: "PCI-DSS",
        l: "controles de segurança projetados e levados à produção",
        src: "Swap Financial",
      },
    ],
  },
  method: {
    idx: "05",
    label: "Como eu trabalho",
    heading: "Construir, depois quebrar.",
    intro: "O mesmo loop em todo sistema - defesa informada pela ofensiva.",
    steps: [
      {
        ph: "Fase 01",
        title: "Modelar a ameaça",
        body: "Threat modeling STRIDE e review de arquitetura pra achar falha de design antes de uma linha ir pra produção.",
        cmd: "subfinder -d effront.gg -all -silent | httpx -sc -title -tech-detect",
        out: [
          "[INF] Current httpx version v1.12.0 (outdated)",
          "[WRN] UI Dashboard is disabled, Use -dashboard option to enable",
          "https://labs.effront.gg [200] [Effront Labs] [Nginx:1.24.0,Ubuntu]",
          "https://academy.effront.gg [200] [Effront Academy] [HSTS,Nginx:1.24.0,Node.js,Nuxt.js,Ubuntu,Vue.js]",
        ],
        comment: "superfície mapeada, STRIDE em cada entrada que responde",
        badge: "superfície inteira mapeada",
      },
      {
        ph: "Fase 02",
        title: "Construir os controles",
        body: "Camadas de identidade, sessão e cripto: OAuth2/mTLS, criptografia, hardening, alinhamento PCI-DSS.",
        cmd: "nuclei -u https://academy.effront.gg -t ssl,http/misconfiguration -silent",
        out: [
          "[INF] Templates loaded: 142 (ssl, misconfiguration)",
          "[tls-version] [info] academy.effront.gg TLS 1.3 only",
          "[http-missing-security-headers] [info] 0 missing",
        ],
        comment: "mTLS, headers e cripto validados no CI",
        badge: "0 header faltando",
      },
      {
        ph: "Fase 03",
        title: "Quebrar",
        body: "Teste ofensivo e simulação de exploit no que eu mesmo construí - o primeiro a atacar tem que ser eu.",
        cmd: "nuclei -l live.txt -severity high,critical -silent",
        out: [
          "[INF] Running 94 templates on 3 hosts",
          "[idor] [high] lab.effront.gg/api/v1/users/{id}",
          "[exposure] [medium] /internal/export [200]",
        ],
        comment: "IDOR provado no lab, trocar o id lê outro tenant",
        badge: "acesso horizontal provado",
      },
      {
        ph: "Fase 04",
        title: "Endurecer & validar",
        body: "Triagem de SAST/SCA por explorabilidade, causa raiz no OWASP, corrigido no código com o time.",
        cmd: "semgrep --config p/owasp-top-ten src/ && anarcry report --format hackerone",
        out: [
          "[INF] Scanning 1,204 files with 312 rules",
          "src/api/users.go:42  owasp.a01-bola  [high]",
          "fix: enforce tenant on every lookup",
          "report: 1 high, PoC + impact attached",
        ],
        comment: "causa raiz corrigida no código, regra no CI pra não voltar",
        badge: "fechado na raiz",
      },
    ],
  },
  about: {
    idx: "06",
    label: "Whoami",
    statement: [
      { t: "A maioria dos engenheiros constrói, " },
      { t: "poucos entendem como o que constroem se quebra - ", em: true },
      { t: "eu faço os dois.", mut: false },
    ],
    side: [
      "Especialista de infra que virou engenheiro de software, hoje security engineer indo pra segurança ofensiva, me importo com sistemas resilientes, threat models honestos e open source.",
    ],
  },
  cta: {
    idx: "07",
    label: "Contato",
    head: [
      { t: "Vamos quebrar " },
      { t: "alguma coisa ", em: true },
      { t: "juntos." },
    ],
    email: EMAIL,
    ctaPrimary: "Me manda um e-mail",
  },
  footer: {
    tagline: "Security Engineer · AppSec · Segurança Ofensiva",
    rights: "Todos os direitos reservados.",
    wordmark: "QUEBRÁVEL.",
    colPages: "Páginas",
    colFollow: "Siga",
    ctaLabel: "Pronto?",
    ctaText: "Eu construo sistemas, depois quebro - se algo que você entrega precisa aguentar, fala comigo antes que outra pessoa teste.",
    pages: [
      { label: "Expertise", href: "#expertise" },
      { label: "Trabalho", href: "#work" },
      { label: "Método", href: "#method" },
      { label: "Arsenal", href: "/ferramentas" },
      { label: "Academy", href: "/academy" },
      { label: "Contato", href: "#contact" },
    ],
  },
};

export const loopContent = { en, pt };
export const LOOP_CV = CV;
export const LOOP_EMAIL = EMAIL;
