export type NavItem = { href: string; label: string; index: string };

/** Lien du questionnaire de devis (ProjectBrief) — utilisé par tous les CTA du portfolio. */
export const briefUrl = "https://projectbrief-klaus.netlify.app/";

export type Skill = { name: string; level: number; note?: string };

export type SkillCategory = {
  title: string;
  description: string;
  icon: string;
  color: string;
  skills: Skill[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  tags: string[];
  icon: string;
  current?: boolean;
};

export type ProjectFeature = { title: string; description: string };

export type Project = {
  slug: string;
  preview: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  status: string;
  summary: string;
  description: string;
  challenge: string;
  approach: string;
  features: ProjectFeature[];
  stack: string[];
  metrics: { value: string; label: string }[];
  links: { label: string; href: string }[];
  accent: string;
  glow: string;
  icon: string;
  featured: boolean;
};

export type Education = {
  period: string;
  title: string;
  school: string;
  description: string;
  icon: string;
  kind: "diploma" | "certificate" | "language";
};

export const profile = {
  name: "Klaus Samba Gloire Japhet",
  shortName: "Klaus Samba",
  role: "Développeur Full Stack",
  specialty: "Ingénieur IA Agentique",
  location: "Mayanga, Brazzaville, Congo 🇨🇬",
  email: "klauzabusiness@gmail.com",
  phone: "+242 06 781 37 40",
  phoneHref: "+242067813740",
  availability: "Disponible pour de nouvelles opportunités",
  headline: "Je construis des produits web intelligents, robustes et réellement utiles.",
  intro:
    "Développeur Full Stack junior basé à Brazzaville, je conçois des applications modernes et performantes — du back-end Django au front-end React/Next.js, avec une expertise croissante en IA agentique et en systèmes multi-agents.",
  bio: [
    "Je suis un Développeur Full Stack junior basé à Brazzaville, Congo, passionné par la création d'applications web modernes et performantes. Diplômé en Génie Informatique de l'ESTIM, je maîtrise l'écosystème Python/Django et JavaScript/React.",
    "Au-delà du code, j'ai une forte vocation pour la pédagogie. En tant que formateur et enseignant, j'accompagne des apprenants de tous âges dans leur découverte de l'informatique, de la robotique éducative au développement web.",
    "Aujourd'hui, je concentre mon travail sur l'IA agentique : concevoir des moteurs intelligents capables de raisonner, d'utiliser des outils et de collaborer en équipes d'agents pour automatiser des tâches complexes et produire des logiciels plus utiles.",
  ],
  stats: [
    { value: "4+", label: "Expériences pro" },
    { value: "12+", label: "Projets déployés" },
    { value: "50+", label: "Apprenants formés" },
    { value: "10+", label: "Technologies" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/klauza25", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/klaus-gloire-japhet-samba-a63511216",
      icon: "linkedin",
    },
    { label: "Portfolio", href: "https://klauscv.netlify.app", icon: "globe" },
    { label: "Email", href: "mailto:klauzabusiness@gmail.com", icon: "mail" },
    { label: "CV (PDF)", href: "/cv_klaus_samba_gloire_japhet_v3.pdf", icon: "brief" },
  ],
};

export const navigation: NavItem[] = [
  { href: "/", label: "Accueil", index: "00" },
  { href: "/a-propos", label: "À propos", index: "01" },
  { href: "/competences", label: "Compétences", index: "02" },
  { href: "/experiences", label: "Expériences", index: "03" },
  { href: "/projets", label: "Projets", index: "04" },
  { href: "/formation", label: "Formation", index: "05" },
  { href: "/devis", label: "Devis", index: "06" },
  { href: "/contact", label: "Contact", index: "07" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Langages & Front-end",
    description: "Les fondations sur lesquelles je construis des interfaces rapides, accessibles et maintenables.",
    icon: "code",
    color: "violet",
    skills: [
      { name: "Python", level: 90, note: "Backend, automatisation, IA" },
      { name: "JavaScript", level: 85, note: "ES6+, async, DOM" },
      { name: "TypeScript", level: 78, note: "Applications typées" },
      { name: "HTML5 / CSS3", level: 95, note: "Sémantique & responsive" },
      { name: "React / Next.js", level: 82, note: "App Router, SSR, RSC" },
      { name: "Tailwind CSS", level: 85, note: "Design systems" },
    ],
  },
  {
    title: "Back-end & Frameworks",
    description: "Des API solides, une architecture propre et des données cohérentes de bout en bout.",
    icon: "server",
    color: "cyan",
    skills: [
      { name: "Django / Django REST", level: 90, note: "ORM, auth, admin métier" },
      { name: "Node.js / Express", level: 75, note: "API REST & services" },
      { name: "FastAPI", level: 72, note: "API Python modernes" },
      { name: "SQLite / PostgreSQL", level: 88, note: "Modélisation & requêtes" },
      { name: "MySQL / MongoDB", level: 78, note: "SQL & NoSQL" },
      { name: "Tests automatisés", level: 82, note: "782 tests sur Univers Academy" },
    ],
  },
  {
    title: "IA & Systèmes Agentiques",
    description: "Concevoir des agents qui raisonnent, utilisent des outils et collaborent pour résoudre des problèmes réels.",
    icon: "brain",
    color: "lime",
    skills: [
      { name: "Agentic AI / Multi-agents", level: 84, note: "Orchestration de tâches" },
      { name: "LangChain & LangGraph", level: 78, note: "Chaînes & graphes d'agents" },
      { name: "Prompt Engineering", level: 88, note: "Instructions structurées" },
      { name: "RAG & bases vectorielles", level: 76, note: "Embeddings, recherche sémantique" },
      { name: "LLM APIs (OpenAI, Anthropic, Gemini)", level: 80, note: "Intégration & streaming" },
      { name: "MCP & outils", level: 74, note: "Model Context Protocol" },
      { name: "Automatisation (n8n, Make)", level: 72, note: "Workflows intelligents" },
    ],
  },
  {
    title: "DevOps & Livraison",
    description: "Du code à la production : conteneurs, CI/CD, déploiement et supervision.",
    icon: "cloud",
    color: "amber",
    skills: [
      { name: "Git / GitHub", level: 85, note: "Versionning & revues" },
      { name: "Docker", level: 72, note: "Environnements reproductibles" },
      { name: "CI/CD", level: 70, note: "GitHub Actions" },
      { name: "Vercel / Netlify", level: 80, note: "Déploiement front-end" },
      { name: "PythonAnywhere / Railway", level: 74, note: "Hébergement back-end" },
      { name: "PWA & mobile", level: 72, note: "Installable, offline-first" },
    ],
  },
];

export const experiences: Experience[] = [
  {
    role: "Administrateur — Période électorale",
    company: "DGAE",
    period: "2026",
    description: "Gestion et supervision des opérations administratives durant la période électorale.",
    achievements: [
      "Supervision et gestion des processus administratifs durant la période électorale.",
      "Saisie, traitement et vérification de la conformité des données électorales.",
      "Support technique et organisationnel pour garantir le bon déroulement des opérations.",
    ],
    tags: ["Administration", "Données", "Support"],
    icon: "shield",
  },
  {
    role: "Formateur en Robotique Éducative",
    company: "YEKOLAB",
    period: "Oct 2024 — Présent",
    description: "Animation d'ateliers de robotique et d'algorithmique pour les jeunes apprenants.",
    achievements: [
      "Animation d'ateliers pour plus de 50 apprenants (7 à 15 ans).",
      "Introduction à la logique algorithmique via Scratch.",
      "Encadrement de projets STEM.",
      "Vulgarisation de concepts techniques.",
    ],
    tags: ["Robotique", "Scratch", "STEM"],
    icon: "bot",
    current: true,
  },
  {
    role: "Enseignant en Informatique & Bureautique",
    company: "École « Les Merveilles de Marlonde »",
    period: "Nov 2023 — Présent",
    description: "Transmission des fondamentaux de l'informatique et de l'autonomie numérique.",
    achievements: [
      "Enseignement de l'informatique générale et bureautique (Word, Excel, PowerPoint).",
      "Initiation aux fondamentaux du développement web.",
      "Accompagnement pédagogique pour l'autonomie numérique.",
    ],
    tags: ["Bureautique", "Web", "Pédagogie"],
    icon: "graduation",
    current: true,
  },
  {
    role: "Formateur en Développement Web",
    company: "SALTHI GROUPE",
    period: "Nov 2023 — Sept 2024",
    description: "Formation des apprenants aux technologies web et au développement back-end.",
    achievements: [
      "Formation aux fondamentaux du développement web (HTML, CSS, JavaScript).",
      "Introduction au développement back-end avec Django.",
      "Formation aux outils bureautiques et anglais professionnel.",
      "Accompagnement pédagogique et suivi des apprenants.",
    ],
    tags: ["HTML/CSS/JS", "Django", "Anglais"],
    icon: "laptop",
  },
];

export const projects: Project[] = [
  {
    slug: "univers-academy",
    preview: "/previews/univers-academy.png",
    title: "Univers Academy",
    subtitle: "Suite de gestion d'un centre de formation",
    year: "2026",
    category: "Full Stack · SaaS",
    status: "En production",
    summary:
      "Une plateforme complète qui réunit dossiers étudiants, inscriptions, pédagogie, caisse, bourses et audit dans une seule base — pour remplacer les classeurs dispersés.",
    description:
      "Univers Academy est une application web de gestion d'un centre de formation implanté à Brazzaville. Elle réunit dans une seule base les dossiers étudiants, les inscriptions, le catalogue pédagogique, les groupes, les séances, les présences, les ressources, la caisse, les paiements, les bourses et le journal d'audit. Le système remplace la dispersion entre classeurs Excel/Google Sheets, fichiers locaux et saisies parallèles.",
    challenge:
      "Les informations vivaient dans plusieurs fichiers : un classeur des élèves, un journal de caisse, des documents administratifs séparés et des tableaux tenus à la main. Résultat : doublons, montants divergents, oublis de mise à jour, faible traçabilité et dépendance à la disponibilité d'une personne ou d'un fichier.",
    approach:
      "J'ai conçu un back-office métier avec dix rôles et droits fines, un portail public (inscription, demandes d'accès, réinitialisation de mot de passe), un espace bourses, une messagerie interne, une application mobile PWA et une synchronisation horaire avec deux classeurs Google Sheets. L'identité administrative du centre, la devise et les modèles de documents sont paramétrables.",
    features: [
      { title: "10 rôles métier", description: "Super admin, direction, secrétariat, comptabilité, responsable pédagogique, formateur, étudiant et plus, avec permissions granulaires." },
      { title: "Pédagogie complète", description: "Dossiers étudiants, inscriptions, groupes, séances, présences, cahier de texte et supports pédagogiques." },
      { title: "Comptabilité de caisse", description: "Encaissements, dépenses, salaires des formateurs, reçus et filtres par catégorie et période." },
      { title: "Bourses & candidatures", description: "Formulaire de candidature, suivi et confirmation, avec documents générés." },
      { title: "Synchronisation Google Sheets", description: "Écriture horaire automatisée vers deux classeurs publics en lecture." },
      { title: "Journal d'audit & PWA", description: "Traçabilité des actions, notifications, mode sombre et application mobile installable." },
    ],
    stack: ["Django", "Python", "SQLite", "Tailwind CSS", "Google Sheets API", "PWA", "Tests pytest"],
    metrics: [
      { value: "10", label: "Rôles métier" },
      { value: "782", label: "Tests automatisés" },
      { value: "24h/24", label: "Sync. Google Sheets" },
    ],
    links: [
      { label: "Site déployé", href: "https://universe-academy.alwaysdata.net" },
      { label: "Démo PythonAnywhere", href: "https://universeacademy.pythonanywhere.com" },
      { label: "Code source", href: "https://github.com/klauza25/universe-academyPro" },
    ],
    accent: "from-violet-600/25 via-fuchsia-500/10 to-transparent",
    glow: "#8b5cf6",
    icon: "academy",
    featured: false,
  },
  {
    slug: "project-brief",
    preview: "/previews/project-brief.png",
    title: "ProjectBrief",
    subtitle: "Du projet vague au cahier des charges clair",
    year: "2026",
    category: "Next.js · Produit",
    status: "En production",
    summary:
      "Un questionnaire guidé de 14 étapes qui transforme une idée d'application en informations structurées, analysables et prêtes à être chiffrées.",
    description:
      "ProjectBrief est un outil qui aide les porteurs de projet à décrire leur besoin sans connaissance technique. En 10 à 15 minutes, un questionnaire structuré collecte le contexte, les objectifs, les utilisateurs, les fonctionnalités, les contraintes, le budget et les délais. Les réponses sont enregistrées automatiquement puis transmises pour analyse.",
    challenge:
      "Un bon départ fait toute la différence : un questionnaire imprécis produit des malentendus et des estimations approximatives. Il fallait poser les bonnes questions, dans le bon ordre, sans décourager l'utilisateur.",
    approach:
      "J'ai construit une interface Next.js en français, avec une navigation étape par étape, une sauvegarde automatique des réponses, une page de confirmation, une politique de confidentialité dédiée et un formulaire Netlify sécurisé par un champ honeypot.",
    features: [
      { title: "14 étapes guidées", description: "Un parcours progressif, clair et sans jargon technique." },
      { title: "Sauvegarde automatique", description: "Les réponses sont conservées au fil du questionnaire." },
      { title: "Analyse structurée", description: "Distinction entre indispensable et souhaitable, priorités et périmètre." },
      { title: "Confidentialité", description: "Données utilisées uniquement pour étudier la demande, avec politique dédiée." },
      { title: "Formulaire sécurisé", description: "Envoi via Netlify Forms avec protection honeypot." },
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "React Hook Form", "Zod", "Netlify Forms", "localStorage"],
    metrics: [
      { value: "14", label: "Étapes du questionnaire" },
      { value: "10-15 min", label: "Durée moyenne" },
      { value: "100%", label: "Sans paiement" },
    ],
    links: [
      { label: "Voir le projet", href: "https://projectbrief.netlify.app" },
      { label: "Démo alternative", href: "https://projectbrief-klaus.netlify.app/" },
    ],
    accent: "from-cyan-500/25 via-sky-500/10 to-transparent",
    glow: "#22d3ee",
    icon: "brief",
    featured: false,
  },
  {
    slug: "immoplus-bz",
    preview: "/previews/immoplus-bz.svg",
    title: "ImmoPlus BZ",
    subtitle: "Gestion immobilière & annonces",
    year: "2024",
    category: "Full Stack · Web",
    status: "Livré",
    summary: "Plateforme complète de gestion immobilière avec annonces, comptes utilisateurs et administration.",
    description:
      "ImmoPlus BZ est une plateforme de gestion immobilière permettant de publier des annonces, de gérer les utilisateurs et d'administrer le catalogue de biens depuis un back-end Django.",
    challenge: "Centraliser la publication d'annonces et la gestion des comptes dans un outil simple à maintenir.",
    approach: "Modélisation Django, interface administration, authentification et gestion du cycle de vie des annonces.",
    features: [
      { title: "Annonces immobilières", description: "Création, publication et gestion des biens." },
      { title: "Comptes utilisateurs", description: "Inscription, authentification et rôles." },
      { title: "Back-end Django", description: "Administration et cohérence des données." },
    ],
    stack: ["Django", "Python", "SQLite", "HTML5", "CSS3"],
    metrics: [
      { value: "100%", label: "Django" },
      { value: "3", label: "Modules clés" },
    ],
    links: [{ label: "Code source", href: "https://github.com/klauza25" }],
    accent: "from-emerald-500/25 via-teal-500/10 to-transparent",
    glow: "#34d399",
    icon: "building",
    featured: false,
  },
  {
    slug: "estim-for-sante",
    preview: "/previews/estim-for-sante.png",
    title: "Estim For Santé",
    subtitle: "Gestion des patients & consultations",
    year: "2025",
    category: "Full Stack · Santé",
    status: "En ligne",
    summary:
      "Application de gestion des patients et des consultations pour une structure de santé, avec interface React et API Express/MongoDB.",
    description:
      "Estim For Santé est une application de gestion des patients et des consultations pour clinique. L'interface React communique avec une API Node/Express et une base MongoDB ; l'ensemble est déployé sur Render et accessible en ligne.",
    challenge:
      "Structurer les dossiers patients et le suivi des consultations tout en gardant une interface claire pour le personnel soignant.",
    approach:
      "Modélisation MongoDB des patients et consultations, API REST avec Express, interface React responsive et déploiement continu sur Render.",
    features: [
      { title: "Dossiers patients", description: "Création, consultation et suivi des dossiers." },
      { title: "Consultations", description: "Planification et historique des consultations." },
      { title: "Interface React", description: "Tableaux de bord clairs et navigation fluide." },
      { title: "API Express", description: "Endpoints REST sécurisés et documentation." },
    ],
    stack: ["React", "Express", "Node.js", "MongoDB", "Render"],
    metrics: [
      { value: "MERN", label: "Architecture" },
      { value: "Live", label: "Déployé sur Render" },
    ],
    links: [{ label: "Voir le projet", href: "https://estimforsante.onrender.com/accounts/login/?next=/" }],
    accent: "from-rose-500/25 via-orange-500/10 to-transparent",
    glow: "#fb7185",
    icon: "health",
    featured: true,
  },
  {
    slug: "capitole-school",
    preview: "/previews/capitole-school.svg",
    title: "Capitole School",
    subtitle: "Plateforme de gestion scolaire",
    year: "2024",
    category: "Full Stack · Éducation",
    status: "Livré",
    summary: "Une plateforme de gestion scolaire complète : administration simplifiée et expérience éducative améliorée.",
    description:
      "Capitole School simplifie l'administration scolaire et optimise l'apprentissage pour créer une expérience éducative d'excellence pour tous.",
    challenge: "Réunir les processus administratifs et pédagogiques dans une interface unique et accessible.",
    approach: "Interface responsive en HTML5 et Tailwind CSS, pilotée par un back-end Django.",
    features: [
      { title: "Administration", description: "Gestion des flux scolaires du quotidien." },
      { title: "Interface responsive", description: "Design Tailwind CSS, mobile-first." },
      { title: "Back-end Django", description: "Données centralisées et sécurisées." },
    ],
    stack: ["HTML5", "Tailwind CSS", "Django", "SQLite"],
    metrics: [
      { value: "3", label: "Technologies clés" },
      { value: "100%", label: "Responsive" },
    ],
    links: [{ label: "Code source", href: "https://github.com/klauza25" }],
    accent: "from-amber-500/25 via-yellow-500/10 to-transparent",
    glow: "#fbbf24",
    icon: "school",
    featured: false,
  },
  {
    slug: "portfolio-immersif",
    preview: "/previews/portfolio-immersif.svg",
    title: "Portfolio immersif 3D",
    subtitle: "Le studio du développeur en scène",
    year: "2026",
    category: "Creative Dev · 3D",
    status: "En ligne",
    summary:
      "Un portfolio expérientiel en one-page : scène 3D avec bureau, moniteur et personnage, narrative au scroll et terminal animé.",
    description:
      "Ce portfolio immersif raconte le parcours en quatre scènes : le créateur, l'atelier, la transmission et les projets. Une scène Three.js représente un bureau de développeur avec écran, clavier, personnage et particules ; GSAP ScrollTrigger pilote le mouvement au fil du défilement.",
    challenge:
      "Créer un portfolio qui ne ressemble pas à un CV statique, tout en restant léger, rapide et compréhensible.",
    approach:
      "Une seule page HTML/JS, Three.js pour la 3D, GSAP + ScrollTrigger pour le récit, Lenis pour le défilement fluide et une direction artistique sombre aux accents vert lime et cyan.",
    features: [
      { title: "Scène 3D", description: "Bureau, écran, personnage stylisé, lumières et ombres portées." },
      { title: "Scroll narratif", description: "Quatre chapitres animés au fil du défilement avec GSAP." },
      { title: "Terminal animé", description: "Code saisi dynamiquement dans un faux terminal." },
      { title: "One-page léger", description: "Aucun build requis, déploiement direct sur Netlify Drop." },
    ],
    stack: ["HTML5", "JavaScript", "Three.js", "GSAP", "Lenis", "Netlify"],
    metrics: [
      { value: "4", label: "Scènes narrées" },
      { value: "0", label: "Étape de build" },
    ],
    links: [{ label: "Profil GitHub", href: "https://github.com/klauza25" }],
    accent: "from-lime-500/20 via-emerald-500/10 to-transparent",
    glow: "#a3e635",
    icon: "sparkles",
    featured: false,
  },
  {
    slug: "klaus-cv",
    preview: "/previews/klaus-cv.png",
    title: "KlausCV",
    subtitle: "Le CV interactif en ligne",
    year: "2026",
    category: "Site vitrine · CV",
    status: "En ligne",
    summary:
      "La page CV de référence, disponible en français, avec sections à propos, compétences, expériences, projets, formation et formulaire de contact.",
    description:
      "KlausCV est le site vitrine qui présente mon profil de développeur Full Stack et formateur. Il sert de carte de visite publique et renvoie vers mes projets, mon CV PDF, mon GitHub et mon LinkedIn.",
    challenge: "Présenter l'essentiel du profil de façon claire, lisible et immédiatement partageable.",
    approach:
      "Une page statique construite avec Tailwind CSS, Font Awesome et AOS pour les animations d'apparition, déployée sur Netlify sans serveur.",
    features: [
      { title: "Sections complètes", description: "À propos, compétences avec niveaux, expériences, projets et formation." },
      { title: "Formulaire de contact", description: "Nom, email, sujet et message directement dans la page." },
      { title: "CV téléchargeable", description: "Lien direct vers le PDF à jour." },
      { title: "Liens sociaux", description: "GitHub, LinkedIn, email et téléphone." },
    ],
    stack: ["HTML5", "Tailwind CSS", "Font Awesome", "AOS", "Netlify"],
    metrics: [
      { value: "7", label: "Sections" },
      { value: "100%", label: "Statique" },
    ],
    links: [
      { label: "Voir le site", href: "https://klauscv.netlify.app" },
      { label: "Télécharger le CV", href: "/cv_klaus_samba_gloire_japhet_v3.pdf" },
    ],
    accent: "from-blue-500/20 via-indigo-500/10 to-transparent",
    glow: "#60a5fa",
    icon: "brief",
    featured: false,
  },
  {
    slug: "robotique-educative",
    preview: "/previews/robotique-educative.svg",
    title: "Robotique éducative",
    subtitle: "Ateliers d'initiation à la programmation",
    year: "2024",
    category: "Pédagogie · STEM",
    status: "En cours",
    summary:
      "Des ateliers pour les 7-15 ans qui introduisent la logique algorithmique, Scratch et la pensée informatique par le jeu.",
    description:
      "Dans le cadre de YEKOLAB, j'anime des ateliers où les enfants construisent leurs premiers programmes et découvrent la robotique. L'objectif est de rendre l'informatique tangible, ludique et accessible.",
    challenge: "Transmettre des concepts abstraits à des enfants sans jargon ni écrans passifs.",
    approach:
      "Progression par projets, manipulation de robots, activités Scratch et vulgarisation avec des explications adaptées à chaque âge.",
    features: [
      { title: "50+ apprenants", description: "Ateliers animés auprès de jeunes de 7 à 15 ans." },
      { title: "Scratch", description: "Premiers algorithmes sous forme de blocs visuels." },
      { title: "Projets STEM", description: "Robotique et résolution de problèmes concrète." },
    ],
    stack: ["Scratch", "Robotique", "STEM", "Pédagogie"],
    metrics: [
      { value: "50+", label: "Apprenants" },
      { value: "7-15 ans", label: "Âge" },
    ],
    links: [{ label: "En savoir plus", href: "https://klauscv.netlify.app" }],
    accent: "from-orange-500/20 via-amber-500/10 to-transparent",
    glow: "#fb923c",
    icon: "bot",
    featured: false,
  },
  {
    slug: "solutech",
    preview: "/previews/solutech.svg",
    title: "Solutech",
    subtitle: "Suite de gestion d'établissement personnalisée",
    year: "2026",
    category: "Full Stack · ERP",
    status: "En développement",
    summary:
      "Une déclinaison personnalisée de Univers Academy, adaptée à un établissement avec ses propres processus et son identité.",
    description:
      "Solutech est une copie custom indépendante de la suite Univers Academy. Elle reprend le socle Django (inscriptions, pédagogie, comptabilité, rôles) et l'adapte aux règles de gestion et à l'identité visuelle d'un établissement spécifique.",
    challenge: "Répondre à des processus métier différents sans repartir de zéro ni perdre la robustesse du socle existant.",
    approach:
      "Fork du projet de référence, personnalisation des modèles, des rôles, des documents et de l'interface avec Tailwind CSS.",
    features: [
      { title: "Socle Django réutilisé", description: "Inscriptions, groupes, présences, caisse et audit." },
      { title: "Processus adaptés", description: "Règles de gestion et flux propres à l'établissement." },
      { title: "Identité dédiée", description: "Interface et documents personnalisés." },
    ],
    stack: ["Django", "Python", "SQLite", "Tailwind CSS"],
    metrics: [
      { value: "Fork", label: "Base Univers Academy" },
      { value: "100%", label: "Customisable" },
    ],
    links: [{ label: "Code source", href: "https://github.com/klauza25/solutch-complete" }],
    accent: "from-teal-500/20 via-cyan-500/10 to-transparent",
    glow: "#2dd4bf",
    icon: "layers",
    featured: false,
  },
  {
    slug: "ministerculture",
    preview: "/previews/ministerculture.png",
    title: "Portail des cartes professionnelles",
    subtitle: "Digitalisation MTL Congo — contrôle QR",
    year: "2026",
    category: "Gouvernement · Sécurité",
    status: "En ligne",
    summary:
      "Portail officiel de digitalisation des badges professionnels du ministère du Tourisme : enrôlement en 3 étapes, QR cryptographique, impression CR80 et audit.",
    description:
      "Plateforme gouvernementale centralisée pour l'émission, le contrôle en temps réel par QR code cryptographique et la vérification des cartes professionnelles du personnel du Ministère du Tourisme et des Loisirs de la République du Congo. Conforme à la loi n° 29-2019.",
    challenge:
      "Remplacer les cartes papier non tracées par un dispositif national de certification d'identité professionnelle, vérifiable en temps réel par les contrôleurs.",
    approach:
      "Formulaire d'enrôlement en trois étapes (identité civile, affectation ministérielle, données protégées), génération automatique d'un token cryptographique et d'un QR code, répertoire filtrable, journal d'audit, module de scan et aperçu 3D des cartes.",
    features: [
      { title: "Enrôlement 3 étapes", description: "Identité, affectation et données protégées avec photo officielle." },
      { title: "QR cryptographique", description: "Token sécurisé et scan de contrôle en temps réel." },
      { title: "Impression PDF & 3D", description: "Recto/verso au format ISO CR80 avec repères de découpe." },
      { title: "Répertoire des agents", description: "Base centralisée filtrable par direction." },
      { title: "Journal d'audit", description: "Traçabilité des émissions et des scans." },
    ],
    stack: ["HTML5", "JavaScript", "QR Code", "PDF ISO CR80", "Three.js", "Netlify"],
    metrics: [
      { value: "3", label: "Étapes d'enrôlement" },
      { value: "100%", label: "Conforme loi n° 29-2019" },
      { value: "QR", label: "Contrôle cryptographique" },
    ],
    links: [{ label: "Voir le portail", href: "https://ministerculture.netlify.app" }],
    accent: "from-sky-500/20 via-blue-600/10 to-transparent",
    glow: "#38bdf8",
    icon: "shield",
    featured: false,
  },
  {
    slug: "bigshop-bz",
    preview: "/previews/bigshop-bz.png",
    title: "Big Shop BZ",
    subtitle: "La marketplace fiable du Congo",
    year: "2025",
    category: "E-commerce · Marketplace",
    status: "En ligne",
    summary:
      "Marketplace congolaise multi-catégories : mode, beauté, maison, alimentation, numérique et artisanat, avec vendeurs vérifiés et prix en FCFA.",
    description:
      "Big Shop est une marketplace locale pensée pour la confiance : vendeurs vérifiés avec badge, paiement sécurisé, livraison suivie et retours faciles. Le catalogue couvre la femme, l'homme, l'enfant, la beauté, la maison, l'alimentation, le numérique et l'artisanat.",
    challenge: "Créer un point de vente en ligne crédible pour des commerçants locaux, avec une navigation simple et des prix affichés en FCFA.",
    approach:
      "Interface de boutique responsive, catégories claires, promotions mises en avant, fiches produits avec notation et mise en avant des vendeurs vérifiés.",
    features: [
      { title: "Catalogue multi-catégories", description: "Mode, beauté, maison, numérique et artisanat." },
      { title: "Vendeurs vérifiés", description: "Badge de confiance sur les boutiques partenaires." },
      { title: "Promotions", description: "Offres du jour et produits à la une." },
      { title: "Achat sécurisé", description: "Paiement, livraison suivie et retours faciles." },
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    metrics: [
      { value: "9", label: "Catégories" },
      { value: "FCFA", label: "Devise" },
      { value: "✅", label: "Vendeurs vérifiés" },
    ],
    links: [{ label: "Voir la boutique", href: "https://bigshopbz.netlify.app/" }],
    accent: "from-rose-500/20 via-pink-500/10 to-transparent",
    glow: "#f43f5e",
    icon: "building",
    featured: true,
  },
  {
    slug: "afas-association",
    preview: "/previews/afas-association.png",
    title: "AFAS",
    subtitle: "Association pour la Formation et l'Action Sociale",
    year: "2026",
    category: "Association · Site vitrine",
    status: "En ligne",
    summary:
      "Site vitrine d'une association de formation, insertion et action sociale : programmes PAIP, AFAS Kids et AFAS Elykia, inscriptions et partenariats.",
    description:
      "L'AFAS œuvre pour la formation professionnelle, l'insertion socio-économique, l'accompagnement social et l'éducation. Le site présente la mission, les valeurs, les programmes et permet de s'inscrire ou de devenir partenaire.",
    challenge: "Donner de la visibilité à trois programmes distincts et faciliter l'inscription des bénéficiaires.",
    approach:
      "Une page claire et bilingue dans le ton, avec sections mission/vision/impact, cartes de programmes, statistiques et appels à l'action vers l'inscription et le contact.",
    features: [
      { title: "Programmes", description: "PAIP, AFAS Kids et AFAS Elykia présentés séparément." },
      { title: "Inscription", description: "Parcours d'inscription en ligne et devenir partenaire." },
      { title: "Impact chiffré", description: "500+ bénéficiaires, 50+ formations, 30+ partenaires." },
      { title: "Contact", description: "Coordonnées et moyen de contact direct." },
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    metrics: [
      { value: "500+", label: "Bénéficiaires" },
      { value: "50+", label: "Formations" },
      { value: "85%", label: "Insertion professionnelle" },
    ],
    links: [{ label: "Voir le site", href: "https://afas-association.netlify.app" }],
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    glow: "#10b981",
    icon: "teach",
    featured: false,
  },
];

export const deployedSites = [
  { label: "KlausCV", url: "https://klauscv.netlify.app" },
  { label: "Univers Academy", url: "https://universe-academy.alwaysdata.net" },
  { label: "Estim For Santé", url: "https://estimforsante.onrender.com/accounts/login/?next=/" },
  { label: "ProjectBrief", url: "https://projectbrief.netlify.app" },
  { label: "ProjectBrief (démo)", url: "https://projectbrief-klaus.netlify.app/" },
  { label: "Ministère du Tourisme", url: "https://ministerculture.netlify.app" },
  { label: "Big Shop BZ", url: "https://bigshopbz.netlify.app/" },
  { label: "AFAS", url: "https://afas-association.netlify.app" },
];

export const education: Education[] = [
  {
    period: "2021 — 2024",
    title: "Licence en Génie Informatique",
    school: "ESTIM — Brazzaville",
    description: "Formation complète en génie logiciel, bases de données et développement d'applications.",
    icon: "graduation",
    kind: "diploma",
  },
  {
    period: "2020 — 2021",
    title: "Baccalauréat Informatique (H2)",
    school: "Lycée Technique Commercial 1er Mai",
    description: "Baccalauréat technique à option informatique.",
    icon: "award",
    kind: "diploma",
  },
  {
    period: "Certification",
    title: "Formation HTML & CSS (20h)",
    school: "Coursera — Certifiée",
    description: "Certification en développement front-end et mise en page web.",
    icon: "certificate",
    kind: "certificate",
  },
  {
    period: "Langues",
    title: "Français & Anglais (B2)",
    school: "Niveau professionnel et technique",
    description: "Communication technique, documentation et accompagnement pédagogique.",
    icon: "languages",
    kind: "language",
  },
];

export const capabilities = [
  {
    title: "Développement Full Stack",
    description: "Du modèle de données à l'interface, avec une attention particulière portée à la qualité du code et à l'expérience utilisateur.",
    icon: "layers",
    points: ["Django & Django REST", "React / Next.js", "API & bases de données", "Tests & maintenance"],
  },
  {
    title: "Ingénierie IA Agentique",
    description: "Conception de moteurs intelligents : agents outillés, mémoire, RAG et orchestration multi-agents pour automatiser des tâches complexes.",
    icon: "brain",
    points: ["LangChain / LangGraph", "RAG & embeddings", "MCP & appels d'outils", "Prompt engineering"],
  },
  {
    title: "Formation & Pédagogie",
    description: "Transmettre des compétences techniques avec clarté, du premier alphabet au déploiement d'un vrai projet.",
    icon: "teach",
    points: ["Robotique éducative", "Développement web", "Bureautique", "Accompagnement personnalisé"],
  },
  {
    title: "Architecture & Déploiement",
    description: "Des systèmes fiables, traçables et livrables : conteneurs, CI/CD, supervision et hébergement cloud.",
    icon: "cloud",
    points: ["Docker & CI/CD", "Journal d'audit", "PWA & mobile", "Vercel / Netlify / PythonAnywhere"],
  },
];

export const softSkills = [
  "Esprit d'analyse",
  "Résolution de problèmes",
  "Autonomie & Rigueur",
  "Pédagogie",
  "Travail en équipe",
];

export const techMarquee = [
  "Python",
  "Django",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "LangChain",
  "LangGraph",
  "RAG",
  "MCP",
  "Git",
  "Three.js",
];
