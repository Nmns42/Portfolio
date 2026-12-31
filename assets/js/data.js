/* =========================================================
   data.js — Contenu complet du portfolio de Nura MEHDI NAFAA
   ========================================================= */
window.PORTFOLIO_DATA = {
  marquee: [
    "Administration Réseau", "Équipements Actifs", "Routage Dynamique", "CCNA (en cours)",
    "Linux", "Active Directory", "Python", "Scripting Bash", "Cybersécurité",
    "Sécurité des Accès SI", "Root-Me", "TryHackMe", "Osintopia", "Services Virtualisés",
    "Automatisation IA", "Agents IA", "Télécommunications", "Réseaux Mobiles & IOM"
  ],

  skills: [
    {
      id: "reseau",
      icon: "network",
      title: "Administrer un réseau",
      text: "Configuration des équipements actifs (switchs, routeurs), déploiement des outils réseaux et mise en œuvre du routage dynamique.",
      tags: ["Équipements actifs", "Outils réseaux", "Routage dynamique", "VLAN"],
      sections: [
        { title: "En pratique",
          text: "En TP au BUT R&T, je configure des switchs et des routeurs : adressage IP, VLAN, routage statique puis dynamique, et vérification de la connectivité." },
        { title: "Outils et notions",
          text: "Ligne de commande des équipements Cisco, simulateurs (Packet Tracer, GNS3), analyse de trames avec Wireshark, protocoles de routage dynamique." },
        { title: "Ce que ça m'apporte",
          text: "Comprendre comment circulent les données dans un réseau et savoir diagnostiquer une panne de façon méthodique, couche par couche." }
      ]
    },
    {
      id: "connecter",
      icon: "globe",
      title: "Connecter les entreprises et les usagers",
      text: "Analyser et identifier les composants d'un système complexe en télécommunications. Proposer et mettre en œuvre des services virtualisés.",
      tags: ["Télécoms", "Services virtualisés", "Interconnexion"],
      sections: [
        { title: "En pratique",
          text: "Analyse des éléments d'une chaîne de transmission (émetteur, support, récepteur) et mise en place de services sur des machines virtuelles." },
        { title: "Outils et notions",
          text: "Supports de transmission (cuivre, fibre, radio), notions de débit et d'atténuation, virtualisation de serveurs et de services." },
        { title: "Ce que ça m'apporte",
          text: "Une vision d'ensemble : du signal physique jusqu'au service rendu à l'utilisateur." }
      ]
    },
    {
      id: "outils",
      icon: "wrench",
      title: "Créer des outils et applications pour les R&T",
      text: "Automatiser des scripts (Bash, Python), administrer des systèmes informatiques (Linux, Active Directory), déployer et maintenir une solution informatique.",
      tags: ["Bash", "Python", "Linux", "Active Directory"],
      sections: [
        { title: "En pratique",
          text: "Écriture de scripts Bash et Python pour automatiser des tâches d'administration, gestion de systèmes Linux et d'un domaine Active Directory (utilisateurs, groupes, droits)." },
        { title: "Outils et notions",
          text: "Bash, Python, ligne de commande Linux, Windows Server et Active Directory." },
        { title: "Ce que ça m'apporte",
          text: "Gagner du temps et éviter les erreurs en automatisant les tâches répétitives, et savoir déployer puis maintenir une solution dans le temps." }
      ]
    },
    {
      id: "cyber",
      icon: "shield-check",
      title: "Cybersécurité",
      text: "Assurer la sécurité des accès aux systèmes d'information : contrôle d'accès, durcissement et bonnes pratiques de sécurité.",
      tags: ["Sécurité des accès", "Contrôle d'accès", "Hardening"],
      sections: [
        { title: "En pratique",
          text: "Gestion des droits et des accès des utilisateurs, application de bonnes pratiques de sécurité sur les systèmes et les équipements réseau." },
        { title: "Outils et notions",
          text: "Authentification, principe du moindre privilège, durcissement des systèmes, filtrage. Complété par ma pratique des CTF." },
        { title: "Ce que ça m'apporte",
          text: "Le réflexe de penser sécurité dès la configuration d'un système, et pas seulement après coup." }
      ]
    },
    {
      id: "iom",
      icon: "radio-tower",
      title: "IOM — Réseaux mobiles",
      text: "Choisir des objets connectés et les raccorder aux réseaux mobiles.",
      tags: ["IoT", "Réseaux mobiles", "Raccordement"],
      sections: [
        { title: "En pratique",
          text: "Choix d'objets connectés selon un besoin (portée, consommation, débit) et étude de leur raccordement à un réseau mobile." },
        { title: "Outils et notions",
          text: "Architecture des réseaux mobiles, technologies de l'IoT, contraintes radio." },
        { title: "Ce que ça m'apporte",
          text: "Savoir choisir une technologie adaptée à un besoin réel plutôt que la plus performante sur le papier." }
      ]
    },
    {
      id: "ccna",
      icon: "award",
      title: "Certification CCNA",
      text: "Préparation en cours de la certification Cisco CCNA : commutation, routage, adressage IP, services et sécurité réseau.",
      tags: ["Cisco", "CCNA", "En cours"],
      sections: [
        { title: "Où j'en suis",
          text: "Certification en cours de préparation, en parallèle de mon BUT R&T." },
        { title: "Le programme",
          text: "Fondamentaux réseau, commutation et VLAN, routage, adressage IPv4/IPv6, services IP, bases de la sécurité et de l'automatisation réseau." },
        { title: "Pourquoi la CCNA",
          text: "C'est une certification reconnue par les entreprises, qui valide des compétences directement utiles en stage." }
      ]
    },
    {
      id: "ctf",
      icon: "flag",
      title: "Pratique CTF & OSINT",
      text: "Entraînement régulier depuis 2025 sur Root-Me, TryHackMe et Osintopia : analyse réseau, sécurité système et investigation OSINT.",
      tags: ["Root-Me", "TryHackMe", "Osintopia", "OSINT"],
      sections: [
        { title: "En pratique",
          text: "Résolution régulière de challenges depuis 2025 sur Root-Me, TryHackMe et Osintopia." },
        { title: "Domaines travaillés",
          text: "Analyse de trames réseau, sécurité Linux et Windows, sécurité web, OSINT (recherche d'informations en sources ouvertes)." },
        { title: "Ce que ça m'apporte",
          text: "Comprendre concrètement comment fonctionne une attaque pour mieux s'en protéger, et développer la persévérance." }
      ]
    },
    {
      id: "ia",
      icon: "bot",
      title: "Automatisation IA",
      text: "Création d'agents IA pour automatiser des tâches (depuis 2026), en combinant scripting Python et orchestration d'outils.",
      tags: ["Agents IA", "Python", "Workflows"],
      sections: [
        { title: "En pratique",
          text: "Depuis 2026, je crée des agents IA et des bots Telegram qui automatisent des tâches : planning, rappels, suivi de révisions." },
        { title: "Outils et notions",
          text: "Python, API (Telegram, Notion, Google Agenda), outils d'IA reliés en workflows." },
        { title: "Ce que ça m'apporte",
          text: "De la pratique en scripting et en intégration d'outils, utile pour automatiser l'administration réseau et système." }
      ]
    }
  ],

  softSkills: ["Réactive", "Rigoureuse", "Esprit d'analyse", "Adaptabilité", "Autonomie"],

  languages: [
    { name: "Français / Espagnol", level: "Bilingue Franco-Espagnole (Nationalité espagnole)", pct: 100 },
    { name: "Arabe (Hassaniya)", level: "Courant", pct: 85 },
    { name: "Anglais", level: "Niveau B1", pct: 55 }
  ],

  formations: [
    {
      id: "but-rt",
      icon: "graduation-cap",
      title: "BUT Réseaux et Télécommunications",
      school: "IUT de Blagnac (31)",
      year: "Depuis 2025 (Actuellement en 2e année)",
      diploma: "En cours",
      formation: "BUT (Bachelor Universitaire de Technologie) Réseaux et Télécommunications",
      status: "Étudiante en 2e année — En recherche de stage (19 avril - 25 juin 2027)",
      summary: "Formation universitaire et technologique en 3 ans : réseaux, télécoms, cybersécurité, systèmes et automatisation.",
      sections: [
        {
          title: "Objectif de la Formation",
          text: "Le BUT Réseaux et Télécommunications est une formation universitaire et technologique en 3 ans qui forme des spécialistes capables d'administrer des réseaux, de connecter les entreprises et les usagers, de sécuriser les systèmes d'information, de déployer des services virtualisés et de créer des outils d'automatisation."
        },
        {
          title: "Pourquoi l'IUT de Blagnac ?",
          text: "J'ai choisi d'intégrer l'IUT de Blagnac (31) pour la qualité de son enseignement pratique (TP sur équipements actifs, laboratoires de virtualisation Linux/Active Directory, bancs de télécommunications et projets SAÉ) ainsi que pour son ancrage fort dans l'écosystème technologique toulousain."
        },
        {
          title: "Et maintenant ?",
          text: "Actuellement en 2e année de BUT R&T, je consolide mes compétences en cybersécurité, administration système/réseau et scripting (Python, Bash). Je suis à la recherche d'un stage de 10 semaines du 19 avril 2027 au 25 juin 2027 afin de mettre ma rigueur et ma réactivité au service d'une entreprise."
        }
      ]
    },
    {
      id: "bac",
      icon: "book-open",
      title: "Baccalauréat Général",
      school: "Lycée polyvalent Pierre d'Aragon — Muret (31)",
      year: "2025",
      diploma: "OUI (Obtenu en 2025)",
      formation: "Baccalauréat Général — Spécialités Mathématiques et NSI (Numérique et Sciences Informatiques)",
      status: "Diplômée",
      summary: "Spécialités Mathématiques et NSI : raisonnement mathématique, algorithmique, Python, architectures et réseaux.",
      sections: [
        {
          title: "Objectif de la Formation",
          text: "Acquérir un socle scientifique, analytique et informatique rigoureux combinant le raisonnement mathématique avancé et les fondements des sciences informatiques (algorithmique, programmation Python, architectures matérielles, systèmes d'exploitation et réseaux)."
        },
        {
          title: "Pourquoi les spécialités Mathématiques et NSI ?",
          text: "Passionnée par l'informatique, l'algorithmique et le fonctionnement des réseaux dès le lycée, j'ai choisi le duo Mathématiques et NSI pour développer mon esprit d'analyse et maîtriser la programmation ainsi que la logique des systèmes numériques avant d'entrer en études supérieures."
        },
        {
          title: "Et maintenant ?",
          text: "L'obtention de ce baccalauréat en 2025 m'a apporté des bases en programmation (Python) et en logique algorithmique, que je continue de consolider en BUT R&T à travers l'automatisation de scripts et le développement d'applications."
        }
      ]
    }
  ],

  experiences: [
    {
      id: "rentree-discount",
      icon: "package",
      title: "Préparatrice de commande",
      company: "RentréeDiscount",
      location: "Toulouse (31)",
      year: "2026",
      status: "Job étudiant / Préparatrice de commandes",
      summary: "Préparation rapide et conforme de commandes de fournitures scolaires en période de forte activité.",
      sections: [
        {
          title: "Situation initiale",
          text: "En parallèle de mon parcours universitaire, j'ai intégré l'équipe logistique de RentréeDiscount à Toulouse en 2026 pour participer aux opérations de préparation de commandes de fournitures scolaires."
        },
        {
          title: "But",
          text: "Garantir une préparation rapide, conforme et sans erreur des commandes clients afin de respecter les cadences et les délais d'expédition lors d'une période de forte activité."
        },
        {
          title: "Tâches",
          text: "Analyse des bons de commande, prélèvement précis des références de fournitures scolaires, vérification quantitative et qualitative des articles, conditionnement soigné et maintien de l'organisation de la zone de travail."
        },
        {
          title: "Valeur ajoutée (technique & humaine)",
          text: "Cette expérience m'a permis de renforcer ma rigueur, mon sens de l'organisation et ma réactivité sous contrainte de temps. Savoir suivre des procédures strictes sans commettre d'erreur est une compétence directement transférable à l'administration système et au déploiement d'infrastructures réseaux."
        }
      ]
    },
    {
      id: "menage",
      icon: "sparkles",
      title: "Job étudiant — Ménage",
      company: "Deux entreprises",
      location: "Muret (31)",
      year: "2026",
      status: "Job étudiant",
      summary: "Entretien des locaux de deux entreprises à Muret.",
      sections: [
        {
          title: "Situation initiale",
          text: "En 2026, j'ai occupé un job étudiant à Muret, au service de deux entreprises."
        },
        {
          title: "But",
          text: "Garder propres les locaux de chacune des deux entreprises."
        },
        {
          title: "Tâches",
          text: "Entretien des locaux des deux entreprises."
        },
        {
          title: "Valeur ajoutée (technique & humaine)",
          text: "Ce job a renforcé mon autonomie et ma rigueur : un travail régulier et soigné, sur lequel deux entreprises doivent pouvoir compter."
        }
      ]
    },
    {
      id: "atelier-jeune",
      icon: "trees",
      title: "Job étudiant — Nettoyage de la ville",
      company: "Dispositif Atelier Jeune — Ville de Muret",
      location: "Muret (31)",
      year: "2025",
      status: "Job étudiant",
      summary: "Mission d'intérêt collectif dédiée à l'entretien et à la valorisation de l'espace public.",
      sections: [
        {
          title: "Situation initiale",
          text: "En 2025, j'ai participé au dispositif municipal Atelier Jeune à Muret pour réaliser une mission d'intérêt collectif dédiée à l'entretien de l'espace public."
        },
        {
          title: "But",
          text: "Contribuer activement à la propreté et à la valorisation du cadre de vie urbain de la commune en travaillant en équipe."
        },
        {
          title: "Tâches",
          text: "Entretien de l'espace public, interventions coordonnées sur différents secteurs de la ville de Muret, application des consignes de sécurité et travail collaboratif."
        },
        {
          title: "Valeur ajoutée (technique & humaine)",
          text: "Cette première expérience sur le terrain a développé mon esprit d'équipe, ma ponctualité, mon sens de l'engagement et ma persévérance face à des tâches exigeantes."
        }
      ]
    }
  ],

  projectFilters: [
    { id: "all", label: "Tous" },
    { id: "ia", label: "IA & Dev" },
    { id: "cyber", label: "Cybersécurité & CTF" },
    { id: "reseau", label: "Réseaux & Systèmes" }
  ],

  projects: [
    {
      id: "agents-ia",
      group: "perso",
      category: "ia",
      icon: "bot",
      title: "Agents d'Automatisation IA",
      meta: "Personnel · Depuis 2026",
      tags: ["Automatisation IA", "Agents IA", "Python", "Workflows"],
      summary: "Création d'agents IA intelligents pour automatiser des tâches techniques, le traitement d'informations et la gestion de workflows.",
      details: "Depuis 2026, je conçois et développe des agents d'intelligence artificielle dédiés à l'automatisation de tâches répétitives et techniques. Ce projet combine mes compétences en scripting Python, l'orchestration d'outils et la structuration logique pour gagner en productivité et fiabiliser l'exécution de processus complexes."
    },
    {
      id: "metacognition",
      group: "perso",
      category: "ia",
      icon: "brain",
      title: "Application de Métacognition & Projets Pédagogiques",
      meta: "Personnel · En cours depuis 2026",
      tags: ["Développement", "Métacognition", "Projets Pédagogiques", "Conception App"],
      summary: "Développement en cours d'une application dédiée à la métacognition et à l'accompagnement de projets pédagogiques.",
      details: "Projet démarré en 2026 visant à créer une application informatique centrée sur la métacognition (apprendre à mieux apprendre, analyser ses propres processus cognitifs et structurer ses révisions et projets pédagogiques). Ce projet me permet de mettre en pratique la conception applicative, la structuration de données et le développement d'outils utiles aux étudiants."
    },
    {
      id: "lab-cyber",
      group: "perso",
      category: "cyber",
      icon: "shield",
      title: "Lab Cybersécurité, OSINT & CTF (Root-Me / TryHackMe / Osintopia)",
      meta: "Personnel · Depuis 2025",
      tags: ["Root-Me", "TryHackMe", "Osintopia", "CTF", "OSINT"],
      summary: "Pratique régulière de challenges Capture The Flag et d'investigation numérique sur Root-Me, TryHackMe et Osintopia depuis 2025.",
      details: "Entraînement continu sur les plateformes Root-Me, TryHackMe et Osintopia depuis 2025. Résolution de challenges orientés analyse de trames réseau, sécurité système (Linux/Windows), contrôle des accès aux systèmes d'information et OSINT (Open Source Intelligence). Cette pratique renforce mon esprit d'analyse et ma compréhension concrète des vecteurs d'attaque pour mieux sécuriser les infrastructures."
    },
    {
      id: "infra-reseau",
      group: "acad",
      category: "reseau",
      icon: "network",
      title: "Déploiement & Administration d'une Infrastructure Réseau et Système",
      meta: "Académique · BUT R&T",
      tags: ["Équipements Actifs", "Routage Dynamique", "Linux", "Active Directory", "Services Virtualisés"],
      summary: "Configuration d'équipements actifs, interconnexion réseau, déploiement de services virtualisés et administration Active Directory / Linux.",
      details: "Mise en œuvre des compétences clés du BUT R&T : administrer un réseau, configurer les équipements actifs (switchs, routeurs), mettre en œuvre le routage dynamique, connecter les entreprises et les usagers, administrer des systèmes Linux et Windows Server (Active Directory) et déployer des services virtualisés sécurisés."
    },
    {
      id: "scripting",
      group: "acad",
      category: "reseau",
      icon: "terminal",
      title: "Scripting & Outils d'Administration pour les R&T",
      meta: "Académique · BUT R&T",
      tags: ["Bash", "Python", "Linux", "Automatisation"],
      summary: "Création de scripts Bash et Python et d'outils informatiques pour automatiser le déploiement et la maintenance réseau/système.",
      details: "Conception et développement de scripts d'automatisation en Bash et Python ainsi que d'applications dédiées aux Réseaux & Télécoms pour automatiser la configuration, la sauvegarde, le diagnostic et la maintenance de solutions informatiques."
    },
    {
      id: "telecom-iom",
      group: "acad",
      category: "reseau",
      icon: "radio-tower",
      title: "Systèmes de Télécommunications & Objets Connectés (IOM)",
      meta: "Académique · BUT R&T",
      tags: ["Télécommunications", "IOM", "Réseaux Mobiles", "Analyse Système"],
      summary: "Analyse de systèmes complexes en télécommunications et raccordement d'objets connectés aux réseaux mobiles.",
      details: "Identification et analyse des composants d'une chaîne de télécommunications complexe. Sélection d'objets connectés (IOM) et mise en œuvre de leur raccordement aux réseaux mobiles avec étude de la couverture et de la transmission."
    }
  ],

  divers: [
    {
      id: "ctf",
      icon: "flag",
      title: "Plateformes de CTF",
      since: "Depuis 2025",
      text: "Root-Me, TryHackMe et Osintopia : challenges de cybersécurité, logique et OSINT.",
      sections: [
        { title: "Ce que je fais",
          text: "Je m'entraîne régulièrement sur Root-Me, TryHackMe et Osintopia. Je résous des challenges d'analyse réseau, de sécurité système (Linux, Windows), de sécurité web et d'OSINT (recherche d'informations en sources ouvertes)." },
        { title: "Ma méthode",
          text: "Je lis l'énoncé, je cherche par moi-même, puis je documente ce que j'ai appris. Quand je bloque, je reprends la notion de cours qui manque avant de continuer." },
        { title: "Ce que ça m'apporte",
          text: "Une compréhension concrète des failles et de la façon de s'en protéger, de la persévérance et un esprit d'analyse. Ce sont des bases utiles pour sécuriser les accès aux systèmes d'information, une compétence de mon BUT R&T." }
      ]
    },
    {
      id: "ia",
      icon: "bot",
      title: "Automatisation IA",
      since: "Depuis 2026",
      text: "Création d'agents IA pour automatiser des tâches.",
      sections: [
        { title: "Ce que je fais",
          text: "Je crée des agents IA et des bots Telegram qui automatisent des tâches répétitives : organisation de mon planning, rappels, suivi de mes révisions." },
        { title: "Les outils",
          text: "Scripts Python, API (Telegram, Notion, Google Agenda) et outils d'IA, reliés entre eux pour former un workflow automatique." },
        { title: "Ce que ça m'apporte",
          text: "De la pratique en scripting Python et en intégration d'outils, et le réflexe d'automatiser ce qui peut l'être. C'est directement utile en administration réseau et système." }
      ]
    },
    {
      id: "pedago",
      icon: "brain",
      title: "Projets pédagogiques",
      since: "Depuis 2026",
      text: "Développement en cours d'une application de métacognition.",
      sections: [
        { title: "Le projet : CognicQuest",
          text: "Une application de métacognition, en cours de développement, qui aide les étudiants à apprendre à apprendre : planifier ses révisions, suivre sa progression et analyser ses erreurs." },
        { title: "Pourquoi ce projet",
          text: "Je l'utilise d'abord pour moi : organiser mes révisions m'a montré l'intérêt d'un outil simple pour structurer son travail." },
        { title: "Ce que ça m'apporte",
          text: "De l'expérience en conception d'application, en structuration de données et en conduite d'un projet sur la durée." }
      ]
    },
    {
      id: "sport",
      icon: "dumbbell",
      title: "Sport",
      since: "Depuis 2024",
      text: "Training Workout, fractionné et basket : discipline, esprit d'équipe et dépassement de soi.",
      sections: [
        { title: "Ma pratique",
          text: "Training Workout (renforcement musculaire), course en fractionné et basket, de façon régulière depuis 2024." },
        { title: "Ce que ça m'apporte",
          text: "De la discipline et de la régularité, l'esprit d'équipe avec le basket, et la capacité à tenir un effort dans la durée." },
        { title: "Au quotidien",
          text: "Le sport m'aide à garder un bon équilibre avec mes études et à rester concentrée." }
      ]
    }
  ],

  contact: {
    email: "nura.mehdinafaa@ikmail.com",
    phone: "06 04 02 17 39",
    phoneIntl: "+33604021739",
    linkedin: "https://www.linkedin.com/in/nura-mehdi-nafaa-78ba903a7",
    cv: "assets/docs/CV_Nura_Mehdi_Nafaa.pdf"
  },

  credits: {
    stack: [
      { name: "Bai Jamjuree", role: "Police titres & UI", license: "SIL Open Font License 1.1 — Google Fonts" },
      { name: "Space Mono", role: "Police badges, terminal, tags", license: "SIL Open Font License 1.1 — Google Fonts" },
      { name: "AOS v2.3.4", role: "Animate On Scroll", license: "MIT — Michał Sajnóg" },
      { name: "Lucide Icons", role: "Icônes", license: "ISC — Lucide Contributors" },
      { name: "HTML5 / CSS3 / JavaScript", role: "Code natif, sans framework", license: "—" }
    ],
    changelog: [
      { version: "v1.2", date: "Décembre 2026", items: [
        "Nouveau CV (PDF)",
        "Ajout : job étudiant de ménage à Muret (2026)"
      ] },
      { version: "v1.1", date: "Décembre 2026", items: [
        "Contenu aligné sur le nouveau CV (compétences, centres d'intérêt, expériences)",
        "Ajout : routage dynamique, certification CCNA (en cours), TryHackMe",
        "Photo de profil, période de stage : 19 avril → 25 juin 2027",
        "CV avec QR code vers le portfolio, lien LinkedIn"
      ] },
      { version: "v1.0", date: "Novembre 2026", items: [
        "Lancement initial du portfolio",
        "Sections À propos, Compétences, Formations, Expériences, Projets, Divers, CV, Contact",
        "Modales « Lire plus » (méthodologie BUT R&T) pour Formations et Expériences",
        "Filtres de projets et modales détaillées",
        "Terminal zsh interactif, copie d'email avec toast",
        "Sélecteur de langue FR / ES / EN"
      ] }
    ]
  }
};

/* ---------- Traductions de l'interface ---------- */
window.I18N = {
  fr: {
    "nav.about": "À propos", "nav.skills": "Compétences", "nav.formations": "Formations",
    "nav.experiences": "Expériences", "nav.projects": "Projets", "nav.divers": "Divers & Cyber",
    "nav.cv": "CV", "nav.contact": "Contact", "btn.cv": "Télécharger mon CV",
    "hero.status": "Disponible · Recherche de stage de 10 semaines (du 19 avril 2027 au 25 juin 2027)",
    "hero.subtitle": "Étudiante en Réseaux & Télécoms · Administration Systèmes · Cybersécurité · Télécommunications",
    "hero.contact": "Me contacter",
    "about.title": "À propos de moi",
    "about.text": "J'ai 19 ans, de nationalité espagnole et bilingue franco-espagnole. Actuellement étudiante en 2e année de BUT Réseaux et Télécommunications à l'IUT de Blagnac (31) depuis 2025, je me forme aux concepts fondamentaux et avancés de l'administration réseau, de la sécurité des systèmes d'information, de la virtualisation et des télécommunications. En parallèle de mes études, je pratique les CTF (Root-Me, TryHackMe, Osintopia) depuis 2025, je prépare la certification CCNA, je conçois des agents d'automatisation IA tels que des bots Telegram et je développe une application de métacognition appelée CognicQuest depuis 2026. Réactive, rigoureuse et dotée d'un esprit d'équipe, je recherche un stage technique de 10 semaines du 19 avril 2027 au 25 juin 2027 pour mettre mes compétences au service de vos infrastructures.",
    "kpi.1": "🎓 2e année BUT R&T · Blagnac (31)", "kpi.2": "🛡️ CTF · Root-Me · TryHackMe · Osintopia",
    "kpi.3": "🌍 Bilingue FR/ES · Arabe (Hassaniya) courant · Anglais B1",
    "update.badge": "Compétences BUT R&T mises à jour · Décembre 2026 · Semestre 3",
    "skills.title": "Compétences", "skills.sub": "Les compétences du référentiel BUT R&T, consolidées par la pratique.",
    "soft.title": "Qualités personnelles", "lang.title": "Compétences linguistiques",
    "formations.title": "Formations", "formations.sub": "Mon parcours académique — cliquez sur « Lire plus » pour le détail.",
    "experiences.title": "Expériences professionnelles", "experiences.sub": "Situation initiale → But → Tâches → Valeur ajoutée.",
    "projects.title": "Projets", "projects.sub": "Lab personnel et SAÉ du BUT R&T — cliquez sur une carte pour l'explorer.",
    "projects.perso": "Projets Personnels & Innovation", "projects.acad": "Projets Académiques & Compétences BUT R&T (IUT de Blagnac)",
    "divers.title": "Divers & Cyber", "divers.sub": "Curiosité intellectuelle, veille et discipline.",
    "cv.title": "Curriculum Vitae", "cv.sub": "L'essentiel de mon CV en un coup d'œil.",
    "cv.download": "Télécharger le CV (PDF)", "cv.view": "Ouvrir dans un onglet",
    "contact.title": "Contact", "contact.sub": "Un stage à proposer ? Le terminal est ouvert.",
    "contact.mail": "Envoyer un email", "contact.copy": "Copier l'email", "contact.linkedin": "Mon LinkedIn", "contact.call": "Appeler : 06 04 02 17 39",
    "toast.copied": "Adresse email copiée !",
    "btn.readmore": "Lire plus", "btn.close": "Fermer",
    "footer.credits": "Crédits & Stack technique", "footer.legal": "Mentions légales & Confidentialité"
  },
  es: {
    "nav.about": "Sobre mí", "nav.skills": "Competencias", "nav.formations": "Formación",
    "nav.experiences": "Experiencia", "nav.projects": "Proyectos", "nav.divers": "Varios & Ciber",
    "nav.cv": "CV", "nav.contact": "Contacto", "btn.cv": "Descargar mi CV",
    "hero.status": "Disponible · Busco prácticas de 10 semanas (del 19 de abril al 25 de junio de 2027)",
    "hero.subtitle": "Estudiante de Redes y Telecomunicaciones · Administración de Sistemas · Ciberseguridad · Telecomunicaciones",
    "hero.contact": "Contactarme",
    "about.title": "Sobre mí",
    "about.text": "Tengo 19 años, soy de nacionalidad española y bilingüe francés-español. Estudiante de 2.º año del BUT Redes y Telecomunicaciones en el IUT de Blagnac (31) desde 2025, me formo en administración de redes, seguridad de los sistemas de información, virtualización y telecomunicaciones. Paralelamente, practico CTF (Root-Me, TryHackMe, Osintopia) desde 2025, preparo la certificación CCNA, diseño agentes de automatización con IA, como bots de Telegram, y desarrollo una aplicación de metacognición llamada CognicQuest desde 2026. Reactiva, rigurosa y con espíritu de equipo, busco unas prácticas técnicas de 10 semanas del 19 de abril al 25 de junio de 2027 para poner mis competencias al servicio de sus infraestructuras.",
    "kpi.1": "🎓 2.º año BUT R&T · Blagnac (31)", "kpi.2": "🛡️ CTF · Root-Me · TryHackMe · Osintopia",
    "kpi.3": "🌍 Bilingüe FR/ES · Árabe (hasanía) fluido · Inglés B1",
    "update.badge": "Competencias BUT R&T actualizadas · Diciembre 2026 · Semestre 3",
    "skills.title": "Competencias", "skills.sub": "Las competencias del programa BUT R&T, consolidadas con la práctica.",
    "soft.title": "Cualidades personales", "lang.title": "Idiomas",
    "formations.title": "Formación", "formations.sub": "Mi trayectoria académica — pulsa « Leer más » para el detalle.",
    "experiences.title": "Experiencia profesional", "experiences.sub": "Situación inicial → Objetivo → Tareas → Valor añadido.",
    "projects.title": "Proyectos", "projects.sub": "Laboratorio personal y proyectos SAÉ del BUT R&T — pulsa una tarjeta.",
    "projects.perso": "Proyectos personales e innovación", "projects.acad": "Proyectos académicos BUT R&T (IUT de Blagnac)",
    "divers.title": "Varios & Ciber", "divers.sub": "Curiosidad intelectual, vigilancia tecnológica y disciplina.",
    "cv.title": "Currículum", "cv.sub": "Lo esencial de mi CV de un vistazo.",
    "cv.download": "Descargar el CV (PDF)", "cv.view": "Abrir en una pestaña",
    "contact.title": "Contacto", "contact.sub": "¿Unas prácticas que proponer? El terminal está abierto.",
    "contact.mail": "Enviar un email", "contact.copy": "Copiar el email", "contact.linkedin": "Mi LinkedIn", "contact.call": "Llamar: 06 04 02 17 39",
    "toast.copied": "¡Email copiado!",
    "btn.readmore": "Leer más", "btn.close": "Cerrar",
    "footer.credits": "Créditos y stack técnico", "footer.legal": "Aviso legal y privacidad"
  },
  en: {
    "nav.about": "About", "nav.skills": "Skills", "nav.formations": "Education",
    "nav.experiences": "Experience", "nav.projects": "Projects", "nav.divers": "Misc & Cyber",
    "nav.cv": "Resume", "nav.contact": "Contact", "btn.cv": "Download my resume",
    "hero.status": "Available · Seeking a 10-week internship (April 19 – June 25, 2027)",
    "hero.subtitle": "Networks & Telecom Student · Systems Administration · Cybersecurity · Telecommunications",
    "hero.contact": "Contact me",
    "about.title": "About me",
    "about.text": "I'm 19, a Spanish national, bilingual in French and Spanish. Second-year student in the BUT Networks & Telecommunications program at IUT de Blagnac (31) since 2025, I'm training in network administration, information systems security, virtualization and telecommunications. Alongside my studies, I've been playing CTFs (Root-Me, TryHackMe, Osintopia) since 2025, I'm preparing the CCNA certification, and since 2026 I've been building AI automation agents such as Telegram bots and developing a metacognition app called CognicQuest. Responsive, rigorous and a team player, I'm looking for a 10-week technical internship from April 19 to June 25, 2027 to put my skills to work for your infrastructure.",
    "kpi.1": "🎓 2nd year BUT R&T · Blagnac (31)", "kpi.2": "🛡️ CTF · Root-Me · TryHackMe · Osintopia",
    "kpi.3": "🌍 Bilingual FR/ES · Fluent Arabic (Hassaniya) · English B1",
    "update.badge": "BUT R&T skills updated · December 2026 · Semester 3",
    "skills.title": "Skills", "skills.sub": "BUT R&T competencies, strengthened through practice.",
    "soft.title": "Soft skills", "lang.title": "Languages",
    "formations.title": "Education", "formations.sub": "My academic path — click « Read more » for details.",
    "experiences.title": "Work experience", "experiences.sub": "Context → Goal → Tasks → Added value.",
    "projects.title": "Projects", "projects.sub": "Personal lab and BUT R&T academic projects — click a card to explore.",
    "projects.perso": "Personal Projects & Innovation", "projects.acad": "Academic Projects — BUT R&T (IUT de Blagnac)",
    "divers.title": "Misc & Cyber", "divers.sub": "Intellectual curiosity, tech watch and discipline.",
    "cv.title": "Resume", "cv.sub": "My resume at a glance.",
    "cv.download": "Download resume (PDF)", "cv.view": "Open in a new tab",
    "contact.title": "Contact", "contact.sub": "Got an internship? The terminal is open.",
    "contact.mail": "Send an email", "contact.copy": "Copy email", "contact.linkedin": "My LinkedIn", "contact.call": "Call: +33 6 04 02 17 39",
    "toast.copied": "Email address copied!",
    "btn.readmore": "Read more", "btn.close": "Close",
    "footer.credits": "Credits & Tech stack", "footer.legal": "Legal notice & Privacy"
  }
};
