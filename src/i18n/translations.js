const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm Ney.",
      build: "I build",
      words: ["backends.", "APIs.", "systems.", "products."],
      desc: "Back-end developer working with Java and Spring Boot. Software Engineering student at IFCE.",
      ctaLinkedin: "LinkedIn",
      ctaWhatsapp: "WhatsApp",
      scroll: "SCROLL",
    },
    about: {
      label: "About me",
      title: "Who I am",
      titleDim: "beyond the stack",
      name: "Ney Adrian",
      role: "Back-End Developer · Software Engineering",
      slides: [
        {
          kicker: "Back-End Developer · IFCE",
          title: "Ney Adrian",
          body: "I am a Software Engineering student at IFCE and a back-end developer. I like turning messy problems into clear APIs and architectures that other people can actually maintain.",
        },
        {
          kicker: "How I work",
          title: "Curious, practical, shipping",
          body: "I learn by building: banking sims, GPS graphs, HR systems, and products that went live like Commit Card. I care about clean structure, SQL done right, and code that still makes sense months later.",
        },
        {
          kicker: "What I am exploring",
          title: "Better workflows",
          body: "I am drawn to new tools — including language-model automations — when they save time and raise quality. If you want to talk back-end, products or that mix, let's connect.",
        },
      ],
    },
    skills: {
      label: "Technologies",
      title: "What I",
      titleDim: "work with",
      items: {
        java: {
          title: "Java",
          desc: "Object-oriented language I use to build solid, scalable back-end systems.",
        },
        spring: {
          title: "Spring Boot",
          desc: "Framework I use to ship REST APIs, security and production-ready services.",
        },
        mysql: {
          title: "MySQL",
          desc: "Relational database I use for structured data and transactional workloads.",
        },
        postgres: {
          title: "PostgreSQL",
          desc: "Advanced SQL database I use when I need reliability and richer queries.",
        },
        docker: {
          title: "Docker",
          desc: "I containerize apps so they run the same way locally and in production.",
        },
        nodejs: {
          title: "Node.js",
          desc: "I use Node.js for APIs, tooling and JavaScript services around the Java stack.",
        },
      },
    },
    experience: {
      label: "Career",
      title: "Experience",
      titleDim: "and education",
      current: "Current",
      items: [
        {
          key: "acelera",
          type: "work",
          current: true,
          role: "Software Engineer",
          org: "Acelera Hub · Part-time · Remote",
          date: "Jan 2026 — present",
          tags: ["Software design", "Java"],
        },
        {
          key: "ifce-lead",
          type: "work",
          role: "Tech Lead · Scholarship",
          org: "IFCE Campus Acopiara · Hybrid",
          date: "Sep — Dec 2026",
          desc: "Scholarship holder in the Software Engineering I Integrator Project, connecting real community needs to the development of technology solutions.",
          tags: ["Project management", "Team management"],
        },
        {
          key: "inec",
          type: "work",
          role: "Administrative Assistant",
          org: "Instituto Nordeste Cidadania · Apprentice",
          date: "Jul 2025 — Jun 2026",
          tags: ["Customer service", "Teamwork"],
        },
        {
          key: "ifce",
          type: "study",
          role: "BSc in Software Engineering",
          org: "IFCE · In progress",
          date: "2025 — 2028",
        },
        {
          key: "matrix",
          type: "work",
          role: "Graphic Designer",
          org: "Matrix Corporate · Internship",
          date: "Sep — Dec 2024",
          tags: ["Graphic design", "Teamwork"],
        },
        {
          key: "eeep",
          type: "study",
          role: "IT Technician",
          org: "EEEP Alfredo Nunes de Melo",
          date: "2022 — 2024",
        },
      ],
      certsTitle: "Certificates",
      certsAll: "See all on LinkedIn",
      certs: [
        { key: "java", title: "Complete Java: Object-Oriented Programming", issuer: "Udemy", date: "Jul 2026" },
        { key: "cyber", title: "Certified Cybersecurity Framework Professional", issuer: "BluePex Cybersecurity", date: "May 2026" },
        { key: "assistec", title: "Brasil Inovador National Pre-Incubation Track", issuer: "Assistec Inova", date: "May 2026" },
        { key: "inclusao", title: "Digital Inclusion for Seniors Project", issuer: "IFCE", date: "Jan 2026" },
        { key: "fiap", title: "Nano Course: Java Fundamentals", issuer: "FIAP", date: "Dec 2025" },
        { key: "sts", title: "The New Relationship Game: Strategy, Data and AI", issuer: "Sebrae", date: "Oct 2025" },
      ],
    },
    contributions: {
      label: "GitHub",
      title: "A year of",
      titleDim: "commits",
      unit: "contribution",
      unitPlural: "contributions",
    },
    projects: {
      label: "Portfolio",
      title: "Recent",
      titleDim: "projects",
      featured: "Featured",
      visitSite: "Visit site",
      viewGithub: "View on GitHub",
      items: {
        commitcard: {
          title: "Commit Card",
          desc: "Turns a GitHub profile into a shareable portfolio and PDF resume. GitHub OAuth login, featured projects, certificates and awards, and one-click resume export — built solo, live in production at commitcard.com.br.",
        },
        consolen2: {
          title: "Console N2",
          desc: "Web panel that operates the network services of a Debian server: Apache, FTP, e-mail, SSH, DNS and DHCP. Includes an internal certificate authority, on-demand virtual desktops, role-based access and a full audit trail.",
        },
        banco: {
          title: "Banking System",
          desc: "Desktop banking simulator in Java: deposits, withdrawals, PIX transfers, detailed statements and loan simulation. Built with MVC architecture and SOLID principles (SRP, OCP, LSP).",
        },
        gps: {
          title: "GPS System",
          desc: "Terminal navigation app in C that uses graphs and Dijkstra's algorithm to find the shortest route between cities, with file persistence and automatic logging.",
        },
        cinema: {
          title: "Cinema Seating System",
          desc: "Java app for managing a cinema's seating chart with a 10x10 matrix, seat reservation and occupied-seat validation.",
        },
        rh: {
          title: "HR Management System",
          desc: "Java employee management system using inheritance, polymorphism, enums and collections to calculate manager and salesperson pay.",
        },
        logitrack: {
          title: "LogiTrack",
          desc: "Java fleet management system applying the Singleton and Strategy design patterns and the SOLID SRP and DIP principles.",
        },
        supermercado: {
          title: "Product Lookup System",
          desc: "Java client-server app for product price lookups over TCP and UDP sockets, with a central catalog and multi-threaded connections.",
        },
        geladao: {
          title: "Geladão Bebidas Inventory",
          desc: "Inventory management system for Geladão Bebidas.",
        },
      },
    },
    footer: {
      ready: "Ready to begin?",
      sub: "Have an opening, a project or an idea? Message me on WhatsApp.",
      copy: "Copy",
      copied: "Copied",
      navigate: "Explore",
      top: "Back to top",
    },
    themeToggle: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    langToggle: "Switch language",
  },

  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      skills: "Skills",
      projects: "Projetos",
      contact: "Contato",
    },
    hero: {
      greeting: "Olá, eu sou o Ney.",
      build: "Eu construo",
      words: ["backends.", "APIs.", "sistemas.", "produtos."],
      desc: "Desenvolvedor Back-End com Java e Spring Boot. Estudante de Engenharia de Software pelo IFCE.",
      ctaLinkedin: "LinkedIn",
      ctaWhatsapp: "WhatsApp",
      scroll: "ROLAR",
    },
    about: {
      label: "Sobre mim",
      title: "Quem eu sou",
      titleDim: "fora do stack",
      name: "Ney Adrian",
      role: "Desenvolvedor Back-End · Engenharia de Software",
      slides: [
        {
          kicker: "Desenvolvedor Back-End · IFCE",
          title: "Ney Adrian",
          body: "Sou estudante de Engenharia de Software no IFCE e desenvolvedor back-end. Gosto de transformar problemas bagunçados em APIs claras e arquiteturas que dá para manter de verdade.",
        },
        {
          kicker: "Como eu trabalho",
          title: "Curioso, prático, entregando",
          body: "Aprendo construindo: simuladores bancários, GPS com grafos, sistemas de RH e produtos no ar como o Commit Card. Ligo para estrutura limpa, SQL bem feito e código que ainda faz sentido daqui a meses.",
        },
        {
          kicker: "O que estou explorando",
          title: "Fluxos melhores",
          body: "Me interesso por ferramentas novas — inclusive automações com modelos de linguagem — quando elas poupam tempo e sobem a qualidade. Se quiser falar de back-end, produto ou essa mistura, vamos nos conectar.",
        },
      ],
    },
    skills: {
      label: "Tecnologias",
      title: "O que eu",
      titleDim: "uso",
      items: {
        java: {
          title: "Java",
          desc: "Linguagem orientada a objetos que uso para construir sistemas back-end solidos e escalaveis.",
        },
        spring: {
          title: "Spring Boot",
          desc: "Framework que uso para entregar APIs REST, seguranca e servicos prontos para producao.",
        },
        mysql: {
          title: "MySQL",
          desc: "Banco relacional que uso para dados estruturados e cargas transacionais.",
        },
        postgres: {
          title: "PostgreSQL",
          desc: "Banco SQL avancado que uso quando preciso de confiabilidade e consultas mais ricas.",
        },
        docker: {
          title: "Docker",
          desc: "Empacoto aplicacoes em containers para rodarem igual no local e em producao.",
        },
        nodejs: {
          title: "Node.js",
          desc: "Uso Node.js para APIs, ferramentas e serviços em JavaScript ao redor do stack Java.",
        },
      },
    },
    experience: {
      label: "Trajetória",
      title: "Experiência",
      titleDim: "e formação",
      current: "Atual",
      items: [
        {
          key: "acelera",
          type: "work",
          current: true,
          role: "Engenheiro de Software",
          org: "Acelera Hub · Meio período · Remoto",
          date: "jan 2026 — hoje",
          tags: ["Design de software", "Java"],
        },
        {
          key: "ifce-lead",
          type: "work",
          role: "Tech Lead · Bolsista",
          org: "IFCE Campus Acopiara · Híbrido",
          date: "set — dez 2026",
          desc: "Bolsista do Projeto Integrador em Engenharia de Software I, conectando demandas reais da comunidade ao desenvolvimento de soluções tecnológicas.",
          tags: ["Gestão de projetos", "Gestão de equipes"],
        },
        {
          key: "inec",
          type: "work",
          role: "Assistente Administrativo",
          org: "Instituto Nordeste Cidadania · Aprendiz",
          date: "jul 2025 — jun 2026",
          tags: ["Atendimento ao cliente", "Trabalho em equipe"],
        },
        {
          key: "ifce",
          type: "study",
          role: "Bacharelado em Engenharia de Software",
          org: "IFCE · Cursando",
          date: "2025 — 2028",
        },
        {
          key: "matrix",
          type: "work",
          role: "Designer Gráfico",
          org: "Matrix Corporate · Estágio",
          date: "set — dez 2024",
          tags: ["Design gráfico", "Trabalho em equipe"],
        },
        {
          key: "eeep",
          type: "study",
          role: "Técnico em Informática",
          org: "EEEP Alfredo Nunes de Melo",
          date: "2022 — 2024",
        },
      ],
      certsTitle: "Certificados",
      certsAll: "Ver todos no LinkedIn",
      certs: [
        { key: "java", title: "Java COMPLETO: Programação Orientada a Objetos", issuer: "Udemy", date: "jul 2026" },
        { key: "cyber", title: "Certified Cybersecurity Framework Professional", issuer: "BluePex Cybersecurity", date: "mai 2026" },
        { key: "assistec", title: "Trilha Nacional de Pré-Incubação Brasil Inovador", issuer: "Assistec Inova", date: "mai 2026" },
        { key: "inclusao", title: "Projeto Inclusão Digital na Melhor Idade", issuer: "IFCE", date: "jan 2026" },
        { key: "fiap", title: "Nano Course: Java Fundamentos", issuer: "FIAP", date: "dez 2025" },
        { key: "sts", title: "O Novo Jogo do Relacionamento: Estratégia, Dados e IA", issuer: "Sebrae", date: "out 2025" },
      ],
    },
    contributions: {
      label: "GitHub",
      title: "Um ano de",
      titleDim: "commits",
      unit: "contribuição",
      unitPlural: "contribuições",
    },
    projects: {
      label: "Portfólio",
      title: "Projetos",
      titleDim: "recentes",
      featured: "Destaque",
      visitSite: "Acessar site",
      viewGithub: "Ver no GitHub",
      items: {
        commitcard: {
          title: "Commit Card",
          desc: "Transforma o perfil do GitHub em um portfólio compartilhável e currículo em PDF. Login via OAuth do GitHub, projetos em destaque, certificados e prêmios, e exportação de currículo com um clique — construído sozinho, no ar em produção em commitcard.com.br.",
        },
        consolen2: {
          title: "Console N2",
          desc: "Painel web que opera os serviços de rede de um servidor Debian: Apache, FTP, e-mail, SSH, DNS e DHCP. Inclui autoridade certificadora interna, desktops virtuais sob demanda, perfis de acesso e auditoria completa.",
        },
        banco: {
          title: "Sistema Bancário",
          desc: "Simulador bancário desktop em Java: depósitos, saques, transferências via PIX, extrato detalhado e simulação de empréstimos. Construído com arquitetura MVC e princípios SOLID (SRP, OCP, LSP).",
        },
        gps: {
          title: "Sistema de GPS",
          desc: "Sistema de navegação via terminal em C que usa grafos e o algoritmo de Dijkstra para calcular a rota mais curta entre cidades, com persistência em arquivo e logs automáticos.",
        },
        cinema: {
          title: "Sistema de Assentos de Cinema",
          desc: "Aplicação em Java para gerenciar o mapa de assentos de uma sala de cinema com matriz 10x10, reserva de poltronas e validação de assentos ocupados.",
        },
        rh: {
          title: "Sistema de Gestão de RH",
          desc: "Sistema de gestão de funcionários em Java usando herança, polimorfismo, enums e collections para calcular o salário de gerentes e vendedores.",
        },
        logitrack: {
          title: "LogiTrack",
          desc: "Sistema de gerenciamento de frota em Java aplicando os padrões de projeto Singleton e Strategy, além dos princípios SOLID SRP e DIP.",
        },
        supermercado: {
          title: "Sistema de Consulta de Produtos",
          desc: "Aplicação cliente-servidor em Java para consulta de preços via sockets TCP e UDP, com catálogo central e conexões multi-thread.",
        },
        geladao: {
          title: "Estoque Geladão Bebidas",
          desc: "Sistema de gerenciamento de estoque para o Geladão Bebidas.",
        },
      },
    },
    footer: {
      ready: "Pronto para começar?",
      sub: "Tem uma vaga, um projeto ou uma ideia? Me chama no WhatsApp.",
      copy: "Copiar",
      copied: "Copiado",
      navigate: "Navegar",
      top: "Voltar ao topo",
    },
    themeToggle: {
      toLight: "Mudar para modo claro",
      toDark: "Mudar para modo escuro",
    },
    langToggle: "Mudar idioma",
  },
};

export default translations;
