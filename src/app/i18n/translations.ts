/** Dictionnaire complet des traductions EN / FR du portfolio */
export const TRANSLATIONS = {
  en: {
    // --- Navbar ---
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      certifications: 'Certifications',
      contact: 'Contact',
      hireMe: 'Hire Me',
    },

    // --- Hero Section ---
    hero: {
      badge: 'Hello, I am',
      name: 'Djibrila Ibrahim',
      subtitle: 'Full-Stack Software Engineer & UI/UX Designer',
      bio: 'I architect and build scalable web applications, robust backend systems, and craft exceptional, user-centric interfaces. Passionate about modern JavaScript ecosystems and high-performance digital solutions.',
      cta: 'Contact me',
      ctaSecondary: 'Explore My Work',
    },

    // --- About Section ---
    about: {
      title: 'Read About My Coding Journey!',
      description:
        'As a Software Engineering student and Full-Stack Developer, I transform complex problems into elegant, scalable digital solutions. From designing intuitive interfaces to architecting robust backend systems, my journey is driven by a relentless passion for modern web technologies and continuous learning.',
      yearsLabel: 'Years of\nExperience',
      skills: {
        frontend: 'Frontend (Angular, React, Next.js)',
        backend: 'Backend (Node.js, NestJS, AdonisJS, HonoJS)',
        databases: 'Databases (PostgreSQL, Prisma)',
        uiux: 'UI/UX Design',
      },
      hireMe: 'Hire Me',
      downloadCv: 'Download CV',
    },

    // --- Projects Section ---
    projects: {
      backgroundTitle: 'SELECTED WORKS_',
      cards: [
        {
          desc: 'Intelligent urban mobility platform. Built for real-time fleet tracking, geofenced zones, and AI-driven command processing at scale.',
          role: 'FULL-STACK',
        },
        {
          desc: 'Autonomous content creation engine. Orchestrates LLMs to curate, summarize, and distribute technical insights across global platforms.',
          role: 'AUTOMATION',
        },
        {
          desc: 'Enterprise academic resource planner. High-performance UI designed to optimize course attribution and faculty quota tracking.',
          role: 'FRONTEND',
        },
        {
          desc: 'Predictive finance dashboard utilizing ML for expenditure analysis. Provides visual insights into savings patterns and budget health.',
          role: 'FULL-STACK',
        },
        {
          desc: 'Robust orchestration engine for headless social media publishing. Implements autonomous workflows to maintain continuous professional visibility.',
          role: 'BACKEND',
        },
        {
          desc: 'Resilient microservices architecture. Leveraging K8s orchestration for domain isolation, high availability, and horizontal scaling.',
          role: 'DEVOPS',
        },
        {
          desc: 'Distributed transaction engine. Handles multi-currency payments, inventory sync, and order processing with strict ACID compliance.',
          role: 'BACKEND',
        },
        {
          desc: 'High-performance engine powering this site. Built with Angular SSR, advanced scroll-jacking and LERP math for a buttery smooth experience.',
          role: 'FULL-STACK',
        },
      ],
      viewLive: 'VIEW LIVE SITE ↗',
      viewGithub: 'GITHUB SOURCE ↗',
      close: '← BACK TO LIST',
    },

    // --- Certifications ---
    certifications: {
      heading: '/ VERIFIED_CREDENTIALS',
      subtitle: 'Cryptographically verified achievements and technical validations.',
      status: 'VALIDATED',
      inspect: 'INSPECT_DATA',
      active: 'STATUS: ACTIVE & VERIFIED',
      skillsLabel: '// SKILLS_VALIDATED_',
    },

    // --- Contact ---
    contact: {
      title1: "LET'S BUILD",
      title2: 'SOMETHING.',
      desc: 'Currently open to new opportunities in Full-Stack Web Development. Whether you have a question, a project proposal, or just want to say hi, my inbox is always open!',
      labelIdentity: '// IDENTITY_',
      identity: 'Djibrila Ibrahim (Abba)',
      labelRole: '// ROLE_',
      role: 'Full-Stack Web Developer',
      labelMail: '// MAIL_',
      labelSocials: '// SOCIALS_',
      formHeader: '/ INITIATE_CONNECTION',
      namePlaceholder: 'Name',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Message',
      nameError: 'Name is required (min 2 chars).',
      emailError: 'Valid email address is required.',
      messageError: 'Message cannot be empty.',
      submit: 'COMPILE_DATA',
      submitting: 'ENCRYPTING_PAYLOAD...',
      successTitle: 'DATA_COMPILED',
      successDesc: 'Launching your native secure mail protocol.',
      successNote: "If the app didn't open automatically, you can",
      successLink: 'click here',
      returnBtn: 'RETURN',
    },
  },

  fr: {
    // --- Navbar ---
    nav: {
      home: 'Accueil',
      about: 'À propos',
      projects: 'Projets',
      certifications: 'Certifications',
      contact: 'Contact',
      hireMe: 'Me recruter',
    },

    // --- Hero Section ---
    hero: {
      badge: 'Bonjour, je suis',
      name: 'Djibrila Ibrahim',
      subtitle: 'Ingénieur Full-Stack & Designer UI/UX',
      bio: "J'architecture et je construis des applications web évolutives, des systèmes backend robustes, et je crée des interfaces centrées sur l'utilisateur. Passionné par l'écosystème JavaScript moderne et les solutions digitales haute performance.",
      cta: 'Me contacter',
      ctaSecondary: 'Voir mes projets',
    },

    // --- About Section ---
    about: {
      title: 'Mon parcours de développeur !',
      description:
        "Étudiant en génie logiciel et développeur Full-Stack, je transforme des problèmes complexes en solutions digitales élégantes et évolutives. De la conception d'interfaces intuitives à l'architecture de systèmes backend robustes, mon parcours est porté par une passion sans faille pour les technologies web modernes.",
      yearsLabel: "Ans\nd'expérience",
      skills: {
        frontend: 'Frontend (Angular, React, Next.js)',
        backend: 'Backend (Node.js, NestJS, AdonisJS, HonoJS)',
        databases: 'Bases de données (PostgreSQL, Prisma)',
        uiux: 'Design UI/UX',
      },
      hireMe: 'Me recruter',
      downloadCv: 'Télécharger le CV',
    },

    // --- Projects Section ---
    projects: {
      backgroundTitle: 'TRAVAUX SÉLECTIONNÉS_',
      cards: [
        {
          desc: "Plateforme intelligente de mobilité urbaine. Conçue pour le suivi de flotte en temps réel, les zones géodelimitées et le traitement de commandes par IA à grande échelle.",
          role: 'FULL-STACK',
        },
        {
          desc: "Moteur autonome de création de contenu. Orchestre des LLMs pour sélectionner, résumer et distribuer des informations techniques sur des plateformes mondiales.",
          role: 'AUTOMATISATION',
        },
        {
          desc: "Planificateur académique d'entreprise. Interface haute performance conçue pour optimiser l'attribution des cours et le suivi des quotas du corps enseignant.",
          role: 'FRONTEND',
        },
        {
          desc: "Dashboard financier prédictif utilisant le ML pour l'analyse des dépenses. Fournit des insights visuels sur les habitudes d'épargne et la santé budgétaire.",
          role: 'FULL-STACK',
        },
        {
          desc: "Moteur d'orchestration robuste pour la publication autonome sur les réseaux sociaux. Implémente des workflows autonomes pour maintenir une visibilité professionnelle continue.",
          role: 'BACKEND',
        },
        {
          desc: "Architecture microservices résiliente. Exploitation de l'orchestration K8s pour l'isolation des domaines, la haute disponibilité et la mise à l'échelle horizontale.",
          role: 'DEVOPS',
        },
        {
          desc: "Moteur de transactions distribué. Gère les paiements multi-devises, la synchronisation des stocks et le traitement des commandes avec conformité ACID stricte.",
          role: 'BACKEND',
        },
        {
          desc: "Moteur haute performance propulsant ce site. Construit avec Angular SSR, scroll-jacking avancé et mathématiques LERP pour une expérience ultra-fluide.",
          role: 'FULL-STACK',
        },
      ],
      viewLive: 'VOIR LE SITE ↗',
      viewGithub: 'CODE SOURCE ↗',
      close: '← RETOUR AU CLASSEMENT',
    },

    // --- Certifications ---
    certifications: {
      heading: '/ CERTIFICATIONS_VÉRIFIÉES',
      subtitle: 'Réalisations vérifiées de manière cryptographique et validations techniques.',
      status: 'VALIDÉ',
      inspect: 'INSPECTER',
      active: 'STATUT: ACTIF & VÉRIFIÉ',
      skillsLabel: '// COMPÉTENCES_VALIDÉES_',
    },

    // --- Contact ---
    contact: {
      title1: 'CONSTRUISONS',
      title2: 'ENSEMBLE.',
      desc: "Actuellement ouvert à de nouvelles opportunités en développement web Full-Stack. Que vous ayez une question, une proposition de projet ou simplement envie de dire bonjour, ma boîte mail est toujours ouverte !",
      labelIdentity: '// IDENTITÉ_',
      identity: 'Djibrila Ibrahim (Abba)',
      labelRole: '// RÔLE_',
      role: 'Développeur Web Full-Stack',
      labelMail: '// EMAIL_',
      labelSocials: '// RÉSEAUX_',
      formHeader: '/ INITIER_CONNEXION',
      namePlaceholder: 'Nom',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Message',
      nameError: 'Le nom est requis (min 2 caractères).',
      emailError: 'Une adresse email valide est requise.',
      messageError: 'Le message ne peut pas être vide.',
      submit: 'COMPILER_DONNÉES',
      submitting: 'CHIFFREMENT_EN_COURS...',
      successTitle: 'DONNÉES_COMPILÉES',
      successDesc: 'Lancement de votre protocole de messagerie sécurisée.',
      successNote: "Si l'application ne s'est pas ouverte automatiquement, vous pouvez",
      successLink: 'cliquer ici',
      returnBtn: 'RETOUR',
    },
  },
} as const;

export type Translations = typeof TRANSLATIONS;
