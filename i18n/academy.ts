// Conteudo da rota /academy. Gancho pra https://academy.effront.gg/.
// Trilhas, labs e certificacao reais da Effront Academy. Bilingue.

export type Trilha = {
  name: string;
  level: string;
  hours: string;
  desc: string;
};

export type AcademyContent = {
  nav: string;
  meta: { title: string; desc: string };
  back: string;
  kicker: string;
  title: string;
  lead: string;
  ctaPrimary: string;
  ctaGhost: string;
  academyUrl: string;
  frames: { weblab: string; dashboard: string; labs: string; cert: string };
  trilhas: {
    idx: string;
    label: string;
    heading: string;
    intro: string;
    items: Trilha[];
  };
  labs: {
    idx: string;
    label: string;
    heading: string;
    intro: string;
    tags: string[];
  };
  cert: {
    idx: string;
    label: string;
    heading: string;
    name: string;
    desc: string;
    meta: { k: string; v: string }[];
    forWho: string[];
    prereq: string[];
    cta: string;
  };
  closing: { head: string; text: string; cta: string };
};

const URL = "https://academy.effront.gg/";
const FRAMES = {
  weblab: {
    src: "/academy/weblab.webp",
    en: "Effront Academy WebLab: an in-browser proxy, fuzzer and terminal against a real vulnerable target.",
    pt: "WebLab da Effront Academy: proxy, fuzzer e terminal no navegador contra um alvo vulnerável real.",
  },
  dashboard: {
    src: "/academy/dashboard.webp",
    en: "Effront Academy dashboard: tracks, XP, streaks, ranking and certificates.",
    pt: "Dashboard da Effront Academy: trilhas, XP, streaks, ranking e certificados.",
  },
  labs: {
    src: "/academy/labs.webp",
    en: "Effront Academy labs catalog, each one an isolated vulnerable target.",
    pt: "Catálogo de labs da Effront Academy, cada um um alvo vulnerável isolado.",
  },
  cert: {
    src: "/academy/cert.webp",
    en: "Effront Certified Web Pentester (ECWP): a hands-on practical exam.",
    pt: "Effront Certified Web Pentester (ECWP): um exame prático hands-on.",
  },
};

export const academyContent: { en: AcademyContent; pt: AcademyContent } = {
  en: {
    nav: "Academy",
    meta: {
      title: "Effront Academy - Michael Bullet",
      desc: "The hands-on security academy I built: tracks, isolated labs and the ECWP certification.",
    },
    back: "Home",
    kicker: "Effront Academy",
    title: "The lab where offense is learned.",
    lead: "The security academy I built from the ground up: structured tracks, isolated hands-on labs over WireGuard, and a practical certification. Not slides, real targets.",
    ctaPrimary: "Open the Academy",
    ctaGhost: "See the tracks",
    academyUrl: URL,
    frames: {
      weblab: FRAMES.weblab.en,
      dashboard: FRAMES.dashboard.en,
      labs: FRAMES.labs.en,
      cert: FRAMES.cert.en,
    },
    trilhas: {
      idx: "01",
      label: "Tracks",
      heading: "From zero to pentest.",
      intro: "Structured paths from the basics to advanced, each with clear objectives, hands-on labs and a certificate at the end. XP, streaks and ranking keep it honest.",
      items: [
        {
          name: "IT Foundations for Security",
          level: "Beginner",
          hours: "20h",
          desc: "Networks, protocols, Linux, Windows, Docker, proxy and lab. The IT base every security pro needs before testing anything.",
        },
        {
          name: "Offensive Security Essentials",
          level: "Beginner",
          hours: "40h",
          desc: "Zero to first pentest: fundamentals, recon, web vulnerabilities and infrastructure exploitation.",
        },
        {
          name: "Zero to Pentest",
          level: "Full path",
          hours: "120h",
          desc: "The complete road from networking fundamentals to the pentest report, every roadmap module in order, with labs.",
        },
        {
          name: "Web Pentest",
          level: "Intermediate",
          hours: "25h",
          desc: "Focused on web apps: OWASP Top 10, XSS, SQLi, SSRF, IDOR, auth bypass and more, each lesson with a practical lab.",
        },
        {
          name: "Red Team Fundamentals",
          level: "Advanced",
          hours: "50h",
          desc: "Active Directory, privilege escalation, pivoting, post-exploitation and reporting, the path into red team and internal pentest.",
        },
        {
          name: "Blue Team & DFIR",
          level: "Intermediate",
          hours: "20h",
          desc: "Incident response, digital forensics, threat hunting and detection, the defensive side of security.",
        },
        {
          name: "Cryptography, TLS & PQC",
          level: "Advanced",
          hours: "20h",
          desc: "From entropy to post-quantum crypto: modes of operation, RSA, elliptic curves, TLS, real crypto attacks and PQC migration.",
        },
      ],
    },
    labs: {
      idx: "02",
      label: "Labs",
      heading: "Real targets, isolated per session.",
      intro: "Every lab spins up its own Docker target on a per-user subnet over WireGuard. Burp-style proxy, fuzzer and terminal, right in the browser. Offense gets practiced, not claimed.",
      tags: [
        "DVWA",
        "WebGoat",
        "Hash cracking",
        "Attack surface",
        "DNS enum",
        "SMB/LDAP/SNMP",
        "Nmap recon",
        "Linux sandbox",
        "Buffer overflow",
      ],
    },
    cert: {
      idx: "03",
      label: "Certification",
      heading: "Prove it on a real target.",
      name: "Effront Certified Web Pentester",
      desc: "A hands-on certification that measures your ability to run a full web penetration test, from recon to a professional report with severity, evidence and recommendations. No multiple choice: real vulnerable apps, demonstrated skill.",
      meta: [
        { k: "Duration", v: "7 days" },
        { k: "Format", v: "Online, any time" },
        { k: "Exam", v: "Hands-on, real targets" },
      ],
      forWho: [
        "Students who finished the Web Pentest track",
        "Security pros validating web pentest skills",
        "Bug hunters formalizing their knowledge",
        "Developers who want to write safer code",
      ],
      prereq: [
        "Networking fundamentals (TCP/IP, HTTP, DNS)",
        "Comfort with Linux and the command line",
        "Basic HTML, JavaScript and SQL",
        "Tools like Burp Suite, Nmap, ffuf",
      ],
      cta: "See the ECWP",
    },
    closing: {
      head: "Come break something.",
      text: "The tracks, labs and certification are live now. Create an account and pick up where the real work starts.",
      cta: "Enter Effront Academy",
    },
  },
  pt: {
    nav: "Academy",
    meta: {
      title: "Effront Academy - Michael Bullet",
      desc: "A academia de segurança hands-on que eu construí: trilhas, labs isolados e a certificação ECWP.",
    },
    back: "Início",
    kicker: "Effront Academy",
    title: "O laboratório onde ofensiva se aprende.",
    lead: "A academia de segurança que eu construí do zero: trilhas estruturadas, labs hands-on isolados via WireGuard, e uma certificação prática - não é slide, é alvo real.",
    ctaPrimary: "Acessar a Academy",
    ctaGhost: "Ver as trilhas",
    academyUrl: URL,
    frames: {
      weblab: FRAMES.weblab.pt,
      dashboard: FRAMES.dashboard.pt,
      labs: FRAMES.labs.pt,
      cert: FRAMES.cert.pt,
    },
    trilhas: {
      idx: "01",
      label: "Trilhas",
      heading: "Do zero ao pentest.",
      intro: "Percursos estruturados do básico ao avançado, cada um com objetivos claros, laboratórios práticos e certificado no fim. XP, streaks e ranking mantêm o jogo honesto.",
      items: [
        {
          name: "Fundamentos de TI para Segurança",
          level: "Iniciante",
          hours: "20h",
          desc: "Redes, protocolos, Linux, Windows, Docker, proxy e laboratório. A base de TI que todo profissional de segurança precisa antes de testar.",
        },
        {
          name: "Segurança Ofensiva Essencial",
          level: "Iniciante",
          hours: "40h",
          desc: "Do zero ao primeiro pentest: fundamentos, reconhecimento, vulnerabilidades web e exploração de infraestrutura.",
        },
        {
          name: "Do Zero ao Pentest",
          level: "Completa",
          hours: "120h",
          desc: "O caminho completo dos fundamentos de rede até o relatório de pentest, todos os módulos do roadmap em ordem, com laboratório.",
        },
        {
          name: "Pentest Web",
          level: "Intermediário",
          hours: "25h",
          desc: "Foco em aplicações web: OWASP Top 10, XSS, SQLi, SSRF, IDOR, auth bypass e mais, cada aula com lab prático.",
        },
        {
          name: "Red Team Fundamentals",
          level: "Avançado",
          hours: "50h",
          desc: "Active Directory, escalada de privilégio, pivoting, pós-exploração e relatório, o caminho de quem quer red team ou pentest interno.",
        },
        {
          name: "Blue Team e DFIR",
          level: "Intermediário",
          hours: "20h",
          desc: "Resposta a incidentes, forense digital, threat hunting e detecção, o lado defensivo da segurança.",
        },
        {
          name: "Criptografia, TLS e PQC",
          level: "Avançado",
          hours: "20h",
          desc: "Da entropia até criptografia pós-quântica: modos de operação, RSA, curvas elípticas, TLS, ataques criptográficos reais e migração PQC.",
        },
      ],
    },
    labs: {
      idx: "02",
      label: "Labs",
      heading: "Alvo real, isolado por sessão.",
      intro: "Cada lab sobe o próprio alvo Docker numa subnet por usuário via WireGuard, proxy estilo Burp, fuzzer e terminal direto no navegador - ofensiva se pratica, não se afirma.",
      tags: [
        "DVWA",
        "WebGoat",
        "Quebra de hashes",
        "Superfície de ataque",
        "Enum DNS",
        "SMB/LDAP/SNMP",
        "Recon Nmap",
        "Sandbox Linux",
        "Buffer overflow",
      ],
    },
    cert: {
      idx: "03",
      label: "Certificação",
      heading: "Prove num alvo real.",
      name: "Effront Certified Web Pentester",
      desc: "Uma certificação hands-on que mede a sua capacidade de conduzir um teste de penetração web completo, do reconhecimento até um relatório profissional com severidade, evidências e recomendações, sem múltipla escolha: aplicações reais com falhas, habilidade demonstrada.",
      meta: [
        { k: "Duração", v: "7 dias" },
        { k: "Formato", v: "Online, a qualquer hora" },
        { k: "Exame", v: "Prático, alvos reais" },
      ],
      forWho: [
        "Estudantes que completaram a trilha de Pentest Web",
        "Profissionais validando habilidades em pentest web",
        "Bug hunters formalizando o conhecimento",
        "Devs que querem escrever código mais seguro",
      ],
      prereq: [
        "Fundamentos de redes (TCP/IP, HTTP, DNS)",
        "Familiaridade com Linux e linha de comando",
        "HTML, JavaScript e SQL básico",
        "Ferramentas como Burp Suite, Nmap, ffuf",
      ],
      cta: "Ver a ECWP",
    },
    closing: {
      head: "Vem quebrar algo.",
      text: "As trilhas, os labs e a certificação estão no ar agora, cria uma conta e começa de onde o trabalho de verdade começa.",
      cta: "Entrar na Effront Academy",
    },
  },
};
