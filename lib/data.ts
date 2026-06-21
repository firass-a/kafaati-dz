// ─── Types ────────────────────────────────────────────────────────────────────

export type UserRole = "enterprise" | "job_seeker" | "project_holder" | "consultant" | "cadre";
export type BadgeLevel = "bronze" | "silver" | "or";
export type FormationLevel = "debutant" | "intermediaire" | "expert";
export type FormationType = "pratique_operationnelle" | "strategique" | "numerique";
export type FormationCategory = "entreprise" | "chercheur_emploi" | "porteur_projet" | "cadre";
export type EnrollmentStatus = "simulation" | "pre_inscription" | "inscrit" | "termine";

export interface Formation {
  id: string;
  title: string;
  description: string;
  shortDesc: string;
  category: FormationCategory;
  level: FormationLevel;
  type: FormationType;
  duration: string;
  price: number;
  hasSubscription: boolean;
  instructor: string;
  instructorTitle: string;
  prerequisites: string[];
  objectives: string[];
  activities: string[];
  badge: BadgeLevel;
  skills: string[];
  rating: number;
  enrolledCount: number;
  coverImage: string;
  featured: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization?: string;
  badges: { level: BadgeLevel; formation: string; date: string }[];
  enrollments: { formationId: string; status: EnrollmentStatus; progress: number }[];
  skills: { name: string; current: number; required: number }[];
  joinDate: string;
}

export interface Consultant {
  id: string;
  name: string;
  email: string;
  specialty: string[];
  bio: string;
  rating: number;
  formations: string[];
  available: boolean;
}

export interface Partner {
  id: string;
  name: string;
  shortName: string;
  role: string;
  description: string;
  logo: string;
  color: string;
  stats: { label: string; value: string }[];
}

export interface Client {
  id: string;
  name: string;
  sector: string;
  logo: string;
}

// ─── Formations ───────────────────────────────────────────────────────────────

export const formations: Formation[] = [
  {
    id: "f1",
    title: "Management de Projet Agile",
    shortDesc: "Maîtrisez les méthodes agiles pour piloter vos projets avec succès.",
    description: "Cette formation approfondie vous permettra de maîtriser les méthodologies agiles (Scrum, Kanban, SAFe) pour gérer efficacement vos projets. À travers des ateliers pratiques et des simulations, vous développerez les compétences essentielles du chef de projet moderne.",
    category: "entreprise",
    level: "intermediaire",
    type: "pratique_operationnelle",
    duration: "40h",
    price: 25000,
    hasSubscription: true,
    instructor: "Dr. Karim Benali",
    instructorTitle: "Expert en Management & Coach Agile Certifié",
    prerequisites: ["Notions de gestion de projet", "Expérience professionnelle de 2 ans"],
    objectives: ["Comprendre et appliquer les frameworks agiles", "Animer des sprints et cérémonies agiles", "Gérer le backlog produit et prioriser les tâches", "Mesurer la vélocité et les indicateurs clés"],
    activities: ["Ateliers Scrum simulés", "Études de cas réels", "Projet supervisé", "Évaluation finale"],
    badge: "silver",
    skills: ["Scrum", "Kanban", "Leadership", "Planification", "Communication"],
    rating: 4.8,
    enrolledCount: 142,
    coverImage: "/images/formations/f1.jpg",
    featured: true,
  },
  {
    id: "f2",
    title: "Entrepreneuriat & Création de Startup",
    shortDesc: "De l'idée au prototype : construisez votre startup pas à pas.",
    description: "Un parcours complet pour transformer votre idée en projet d'entreprise viable. Vous apprendrez à valider votre concept, construire un business model, présenter à des investisseurs et naviguer l'écosystème startup algérien.",
    category: "porteur_projet",
    level: "debutant",
    type: "strategique",
    duration: "30h",
    price: 18000,
    hasSubscription: true,
    instructor: "Mme. Sarah Ouali",
    instructorTitle: "Fondatrice de startup & Mentore entrepreneuriale",
    prerequisites: ["Avoir une idée de projet", "Motivation entrepreneuriale"],
    objectives: ["Valider son idée avec le Lean Canvas", "Construire un MVP", "Pitcher devant des investisseurs", "Comprendre l'écosystème startup algérien"],
    activities: ["Atelier Business Model Canvas", "Session pitch", "Mentorat individuel", "Présentation finale"],
    badge: "bronze",
    skills: ["Lean Startup", "Business Model", "Pitch", "Financement", "Marketing"],
    rating: 4.9,
    enrolledCount: 98,
    coverImage: "/images/formations/f2.jpg",
    featured: true,
  },
  {
    id: "f3",
    title: "Développement Web Full-Stack",
    shortDesc: "Devenez développeur web complet, du front au back-end.",
    description: "Formation intensive en développement web moderne couvrant React, Node.js, et les bases de données. Idéale pour les chercheurs d'emploi souhaitant se reconvertir ou renforcer leurs compétences techniques.",
    category: "chercheur_emploi",
    level: "debutant",
    type: "numerique",
    duration: "80h",
    price: 45000,
    hasSubscription: false,
    instructor: "M. Yacine Hamadi",
    instructorTitle: "Senior Developer & Formateur Tech",
    prerequisites: ["Bases en informatique", "Logique algorithmique de base"],
    objectives: ["Maîtriser HTML, CSS et JavaScript", "Développer des interfaces avec React", "Créer des APIs REST avec Node.js", "Gérer des bases de données SQL et NoSQL"],
    activities: ["Mini-projets hebdomadaires", "Code reviews", "Projet fil rouge", "Certification finale"],
    badge: "or",
    skills: ["React", "Node.js", "MongoDB", "SQL", "Git", "REST APIs"],
    rating: 4.7,
    enrolledCount: 215,
    coverImage: "/images/formations/f3.jpg",
    featured: true,
  },
  {
    id: "f4",
    title: "Leadership & Intelligence Émotionnelle",
    shortDesc: "Développez votre leadership et gérez vos équipes avec empathie.",
    description: "Cette formation vous aidera à développer votre potentiel de leadership en intégrant les dimensions émotionnelles et relationnelles du management.",
    category: "cadre",
    level: "intermediaire",
    type: "strategique",
    duration: "20h",
    price: 15000,
    hasSubscription: true,
    instructor: "Dr. Amina Khelif",
    instructorTitle: "Psychologue du travail & Executive Coach",
    prerequisites: ["Poste de management ou aspirant manager"],
    objectives: ["Comprendre les styles de leadership", "Développer l'intelligence émotionnelle", "Gérer les conflits et la diversité", "Motiver et fédérer ses équipes"],
    activities: ["Auto-évaluations", "Jeux de rôle", "Études de cas", "Plan de développement personnel"],
    badge: "silver",
    skills: ["Leadership", "EQ", "Communication", "Gestion des conflits", "Coaching"],
    rating: 4.6,
    enrolledCount: 87,
    coverImage: "/images/formations/f4.jpg",
    featured: false,
  },
  {
    id: "f5",
    title: "Marketing Digital & Réseaux Sociaux",
    shortDesc: "Maîtrisez les outils du marketing digital pour booster votre visibilité.",
    description: "Formation pratique en marketing digital couvrant le SEO, les réseaux sociaux, le content marketing et les campagnes publicitaires en ligne.",
    category: "chercheur_emploi",
    level: "debutant",
    type: "numerique",
    duration: "35h",
    price: 20000,
    hasSubscription: true,
    instructor: "M. Redha Mansouri",
    instructorTitle: "Digital Marketing Manager & Consultant",
    prerequisites: ["Utilisation basique des réseaux sociaux"],
    objectives: ["Créer et gérer des campagnes publicitaires", "Optimiser le référencement naturel (SEO)", "Développer une stratégie de contenu", "Analyser les performances"],
    activities: ["Création de campagnes réelles", "Audit SEO", "Projet de community management"],
    badge: "bronze",
    skills: ["SEO", "Facebook Ads", "Google Ads", "Content Marketing", "Analytics"],
    rating: 4.5,
    enrolledCount: 176,
    coverImage: "/images/formations/f5.jpg",
    featured: false,
  },
  {
    id: "f6",
    title: "Gestion Financière & Comptabilité",
    shortDesc: "Comprenez les bases de la finance d'entreprise et la comptabilité.",
    description: "Une formation essentielle pour les porteurs de projets et dirigeants souhaitant maîtriser la gestion financière de leur entreprise.",
    category: "porteur_projet",
    level: "intermediaire",
    type: "strategique",
    duration: "25h",
    price: 22000,
    hasSubscription: false,
    instructor: "Mme. Fatima Zerrouk",
    instructorTitle: "Expert-comptable & Consultante financière",
    prerequisites: ["Notions de base en mathématiques"],
    objectives: ["Lire et interpréter un bilan comptable", "Gérer la trésorerie d'une entreprise", "Préparer un budget prévisionnel", "Comprendre la fiscalité algérienne"],
    activities: ["Exercices comptables", "Cas pratiques", "Simulation de budget"],
    badge: "silver",
    skills: ["Comptabilité", "Finance", "Budget", "Fiscalité", "Trésorerie"],
    rating: 4.4,
    enrolledCount: 63,
    coverImage: "/images/formations/f6.jpg",
    featured: false,
  },
  {
    id: "f7",
    title: "Intelligence Artificielle & Machine Learning",
    shortDesc: "Initiation à l'IA et au Machine Learning pour les professionnels.",
    description: "Parcours d'initiation à l'intelligence artificielle et au machine learning destiné aux professionnels souhaitant comprendre et utiliser ces technologies.",
    category: "cadre",
    level: "intermediaire",
    type: "numerique",
    duration: "50h",
    price: 50000,
    hasSubscription: false,
    instructor: "Dr. Mehdi Cherif",
    instructorTitle: "Data Scientist & Chercheur en IA",
    prerequisites: ["Bases en Python ou équivalent", "Mathématiques niveau lycée"],
    objectives: ["Comprendre les concepts fondamentaux de l'IA", "Implémenter des modèles de ML basiques", "Utiliser des bibliothèques (scikit-learn, TensorFlow)", "Appliquer l'IA à des cas métiers concrets"],
    activities: ["Labs Python", "Projets ML supervisés", "Hackathon interne"],
    badge: "or",
    skills: ["Python", "Machine Learning", "Data Analysis", "TensorFlow", "Statistics"],
    rating: 4.9,
    enrolledCount: 54,
    coverImage: "/images/formations/f7.jpg",
    featured: true,
  },
  {
    id: "f8",
    title: "Communication Professionnelle & Prise de Parole",
    shortDesc: "Gagnez en confiance pour communiquer efficacement en milieu professionnel.",
    description: "Formation axée sur le développement des compétences en communication orale et écrite pour les chercheurs d'emploi et jeunes professionnels.",
    category: "chercheur_emploi",
    level: "debutant",
    type: "pratique_operationnelle",
    duration: "15h",
    price: 12000,
    hasSubscription: true,
    instructor: "Mme. Nadia Belouizdad",
    instructorTitle: "Coach en communication & Formatrice soft skills",
    prerequisites: ["Aucun prérequis"],
    objectives: ["Préparer et réussir un entretien d'embauche", "Rédiger un CV et une lettre de motivation percutants", "Maîtriser la prise de parole en public", "Développer son personal branding"],
    activities: ["Simulations d'entretien", "Ateliers CV", "Exercices de présentation"],
    badge: "bronze",
    skills: ["Communication", "Prise de parole", "Personal Branding", "Rédaction"],
    rating: 4.7,
    enrolledCount: 289,
    coverImage: "/images/formations/f8.jpg",
    featured: false,
  },
  {
    id: "f9",
    title: "Power BI & Analyse de Données",
    shortDesc: "Transformez vos données en insights actionnables avec Power BI.",
    description: "Formation complète sur Power BI pour créer des tableaux de bord dynamiques, automatiser les rapports et prendre des décisions basées sur les données.",
    category: "cadre",
    level: "intermediaire",
    type: "numerique",
    duration: "30h",
    price: 35000,
    hasSubscription: false,
    instructor: "Dr. Mehdi Cherif",
    instructorTitle: "Data Scientist & Chercheur en IA",
    prerequisites: ["Maîtrise Excel", "Notions de base en statistiques"],
    objectives: ["Connecter des sources de données", "Créer des visualisations impactantes", "Publier des rapports interactifs", "Automatiser les dashboards"],
    activities: ["Labs pratiques", "Projet dashboard réel", "Certification finale"],
    badge: "or",
    skills: ["Power BI", "DAX", "Data Modeling", "SQL", "Reporting"],
    rating: 4.8,
    enrolledCount: 112,
    coverImage: "/images/formations/f9.jpg",
    featured: false,
  },
];

// ─── Users ────────────────────────────────────────────────────────────────────

export const users: User[] = [
  {
    id: "u1",
    name: "Ahmed Bensalem",
    email: "ahmed.bensalem@sonatrach.dz",
    role: "enterprise",
    organization: "Sonatrach",
    badges: [
      { level: "bronze", formation: "Communication Professionnelle", date: "2024-03-15" },
      { level: "silver", formation: "Management de Projet Agile", date: "2024-09-20" },
    ],
    enrollments: [
      { formationId: "f1", status: "termine", progress: 100 },
      { formationId: "f8", status: "termine", progress: 100 },
      { formationId: "f7", status: "inscrit", progress: 45 },
    ],
    skills: [
      { name: "Leadership", current: 3, required: 5 },
      { name: "Agile", current: 4, required: 5 },
      { name: "Communication", current: 4, required: 4 },
      { name: "Data Analysis", current: 1, required: 4 },
    ],
    joinDate: "2024-01-10",
  },
  {
    id: "u2",
    name: "Lina Meziane",
    email: "lina.meziane@gmail.com",
    role: "job_seeker",
    badges: [
      { level: "bronze", formation: "Marketing Digital", date: "2024-06-10" },
    ],
    enrollments: [
      { formationId: "f5", status: "termine", progress: 100 },
      { formationId: "f3", status: "inscrit", progress: 67 },
      { formationId: "f8", status: "simulation", progress: 0 },
    ],
    skills: [
      { name: "Marketing Digital", current: 3, required: 4 },
      { name: "SEO", current: 2, required: 4 },
      { name: "Développement Web", current: 1, required: 4 },
      { name: "Communication", current: 3, required: 4 },
    ],
    joinDate: "2024-04-22",
  },
  {
    id: "u3",
    name: "Tariq Ouzegane",
    email: "tariq.ouzegane@outlook.com",
    role: "project_holder",
    badges: [
      { level: "bronze", formation: "Entrepreneuriat", date: "2024-08-05" },
      { level: "silver", formation: "Gestion Financière", date: "2025-01-15" },
    ],
    enrollments: [
      { formationId: "f2", status: "termine", progress: 100 },
      { formationId: "f6", status: "termine", progress: 100 },
      { formationId: "f1", status: "pre_inscription", progress: 0 },
    ],
    skills: [
      { name: "Business Model", current: 4, required: 5 },
      { name: "Finance", current: 3, required: 4 },
      { name: "Marketing", current: 2, required: 4 },
      { name: "Management", current: 2, required: 5 },
    ],
    joinDate: "2024-07-01",
  },
  {
    id: "u4",
    name: "Dr. Karim Benali",
    email: "k.benali@kafaati.dz",
    role: "consultant",
    organization: "KAFAATI.DZ Academy",
    badges: [
      { level: "or", formation: "Formateur certifié CMSN", date: "2020-01-15" },
    ],
    enrollments: [],
    skills: [
      { name: "Management Agile", current: 5, required: 5 },
      { name: "Leadership", current: 5, required: 5 },
      { name: "Pédagogie", current: 5, required: 5 },
    ],
    joinDate: "2020-01-10",
  },
];

export const currentUser = users[1];

// ─── Consultants ──────────────────────────────────────────────────────────────

export const consultants: Consultant[] = [
  {
    id: "c1",
    name: "Dr. Karim Benali",
    email: "k.benali@kafaati.dz",
    specialty: ["Management", "Agile", "Leadership"],
    bio: "Expert en management agile avec 15 ans d'expérience en entreprise et en formation. Coach certifié PMP et Scrum Master.",
    rating: 4.8,
    formations: ["f1", "f4"],
    available: true,
  },
  {
    id: "c2",
    name: "Mme. Sarah Ouali",
    email: "s.ouali@kafaati.dz",
    specialty: ["Entrepreneuriat", "Startup", "Innovation"],
    bio: "Fondatrice de deux startups à succès, Sarah accompagne les porteurs de projets depuis 8 ans.",
    rating: 4.9,
    formations: ["f2"],
    available: true,
  },
  {
    id: "c3",
    name: "M. Yacine Hamadi",
    email: "y.hamadi@kafaati.dz",
    specialty: ["Développement Web", "JavaScript", "Cloud"],
    bio: "Développeur senior avec 12 ans d'expérience, spécialisé en React et Node.js.",
    rating: 4.7,
    formations: ["f3"],
    available: false,
  },
  {
    id: "c4",
    name: "Dr. Mehdi Cherif",
    email: "m.cherif@kafaati.dz",
    specialty: ["IA", "Machine Learning", "Data Science"],
    bio: "Chercheur et praticien en intelligence artificielle, docteur en informatique de l'USTHB.",
    rating: 4.9,
    formations: ["f7", "f9"],
    available: true,
  },
  {
    id: "c5",
    name: "Mme. Fatima Zerrouk",
    email: "f.zerrouk@kafaati.dz",
    specialty: ["Finance", "Comptabilité", "Fiscalité"],
    bio: "Expert-comptable avec 20 ans d'expérience, spécialisée dans l'accompagnement des PME et startups algériennes.",
    rating: 4.4,
    formations: ["f6"],
    available: true,
  },
];

// ─── Partners ─────────────────────────────────────────────────────────────────

export const partners: Partner[] = [
  {
    id: "anem",
    name: "Agence Nationale de l'Emploi",
    shortName: "ANEM",
    role: "Réseau de chercheurs d'emploi & coaching initial",
    description: "L'ANEM fournit son réseau de chercheurs d'emploi et permet le coaching initial.",
    logo: "🏛️",
    color: "#1d4ed8",
    stats: [
      { label: "Utilisateurs inscrits", value: "1,247" },
      { label: "Badges Bronze attribués", value: "384" },
      { label: "Badges Argent attribués", value: "156" },
      { label: "En formation", value: "423" },
    ],
  },
  {
    id: "startups",
    name: "Ministère des Startups",
    shortName: "Min. Startups",
    role: "Validation des projets & Badge entrepreneurial",
    description: "Le Ministère des Startups valide les projets de startup et attribue le badge entrepreneurial.",
    logo: "🚀",
    color: "#7c3aed",
    stats: [
      { label: "Projets soumis", value: "89" },
      { label: "Projets validés", value: "42" },
      { label: "Badges entrepreneuriaux", value: "38" },
      { label: "En mentorat", value: "24" },
    ],
  },
  {
    id: "cerist",
    name: "Centre de Recherche sur l'Information Scientifique",
    shortName: "CERIST",
    role: "Évaluation des prototypes & validation compétences techniques",
    description: "CERIST fournit un espace d'évaluation des prototypes et valide les compétences techniques.",
    logo: "🔬",
    color: "#065f46",
    stats: [
      { label: "Prototypes soumis", value: "34" },
      { label: "Prototypes évalués", value: "28" },
      { label: "Validations techniques", value: "19" },
      { label: "En cours d'évaluation", value: "9" },
    ],
  },
  {
    id: "incubateurs",
    name: "Incubateurs Universitaires",
    shortName: "Incubateurs",
    role: "Accompagnement & maturation des prototypes",
    description: "Les incubateurs universitaires accompagnent les porteurs de projets dans la maturation de leurs prototypes.",
    logo: "🎓",
    color: "#d97706",
    stats: [
      { label: "Projets accompagnés", value: "67" },
      { label: "Mentors actifs", value: "23" },
      { label: "Projets en incubation", value: "31" },
      { label: "Projets lancés", value: "18" },
    ],
  },
  {
    id: "mes",
    name: "Ministère de l'Enseignement Supérieur",
    shortName: "M.E.S.",
    role: "Parcours Master certifiés & partenariats universitaires",
    description: "Intervient au niveau académique pour proposer des parcours Master certifiés.",
    logo: "📚",
    color: "#047857",
    stats: [
      { label: "Candidats Master", value: "156" },
      { label: "Partenariats universitaires", value: "4" },
      { label: "Parcours certifiés", value: "8" },
      { label: "Diplômés 2024", value: "43" },
    ],
  },
];

// ─── Clients ──────────────────────────────────────────────────────────────────

export const clients: Client[] = [
  { id: "sonatrach", name: "Sonatrach", sector: "Énergie & Hydrocarbures", logo: "/images/clients/sonatrach.png" },
  { id: "sonelgaz", name: "Sonelgaz", sector: "Énergie Électrique", logo: "/images/clients/sonelgaz.png" },
  { id: "cevital", name: "Cevital", sector: "Agroalimentaire & Industrie", logo: "/images/clients/cevital.svg" },
  { id: "algerie-telecom", name: "Algérie Télécom", sector: "Télécommunications", logo: "/images/clients/algerie-telecom.svg" },
  { id: "enafor", name: "ENAFOR", sector: "Forage Pétrolier", logo: "/images/clients/enafor.jpg" },
  { id: "air-algerie", name: "Air Algérie", sector: "Transport Aérien", logo: "/images/clients/air-algerie.svg" },
];

// ─── Admin Stats ──────────────────────────────────────────────────────────────

export const adminStats = {
  totalUsers: 1842,
  totalFormations: 24,
  totalConsultants: 18,
  activeEnrollments: 634,
  revenue: "8,450,000 DA",
  badgesAwarded: 723,
  newUsersThisMonth: 147,
  completionRate: "72%",
};

// ─── Subscription Plans ───────────────────────────────────────────────────────

export const subscriptionPlans = [
  {
    id: "bronze",
    name: "Bronze",
    price: 0,
    period: "",
    priceLabel: "Gratuit",
    description: "Certification initiale pour chercheurs d'emploi",
    features: [
      "Dépôt de CV en ligne",
      "Évaluation par nos formateurs",
      "Badge Bronze certifié KAFAATI.DZ",
      "CV transmis à l'ANEM",
      "Test présentiel à l'Academy",
    ],
    highlighted: false,
    cta: "Commencer gratuitement",
  },
  {
    id: "passeport",
    name: "Passeport Digital",
    price: 1000,
    period: "an",
    priceLabel: "1 000 DA",
    description: "Débloquez votre passeport partageable",
    features: [
      "Passeport digital partageable (URL publique)",
      "Partage LinkedIn, WhatsApp, Email",
      "Alertes emploi (ANEM + privé)",
      "Mise à jour CV illimitée (12 mois)",
      "Projet Portfolio avec validation formateur",
      "Badge Bronze attaché à vie",
    ],
    highlighted: true,
    cta: "Souscrire — 1 000 DA/an",
  },
  {
    id: "enterprise",
    name: "Entreprise",
    price: 35000,
    period: "an HT",
    priceLabel: "35 000 DA HT",
    description: "Accès Club RH & développement des équipes",
    features: [
      "Accès illimité au Club RH",
      "Vidéothèque de formation complète",
      "Packs RH téléchargeables (contrats, procédures, modèles)",
      "Invitations prioritaires aux événements RH",
      "Accès à la CVthèque certifiée KAFAATI.DZ",
      "Veille réglementaire mensuelle",
    ],
    highlighted: false,
    cta: "S'abonner maintenant",
  },
];

// ─── Catalogue Métiers ────────────────────────────────────────────────────────

export const catalogueMetiers = [
  {
    id: "support",
    title: "Métiers Support",
    objectifEmploi: "Assistant RH, Achat, Data Entry",
    partieNumerique: "Excel Avancé, SAP HR",
    prix: 45000,
    badge: "silver" as BadgeLevel,
  },
  {
    id: "hse",
    title: "Métiers HSE Terrain",
    objectifEmploi: "Agent HSE, Préventeur HSE-Manager",
    partieNumerique: "Kizeo Forms",
    prix: 48000,
    badge: "silver" as BadgeLevel,
  },
  {
    id: "digital",
    title: "Digital & Reporting",
    objectifEmploi: "Data Analyst Junior",
    partieNumerique: "Power BI, Python, SQL",
    prix: 50000,
    badge: "or" as BadgeLevel,
  },
  {
    id: "maintenance",
    title: "Maintenance Technique",
    objectifEmploi: "Technicien, Dessinateur",
    partieNumerique: "AutoCAD, GMAO Coswin",
    prix: 50000,
    badge: "silver" as BadgeLevel,
  },
];

export const bronzeCompetences = [
  { id: "excel", label: "Saisie de données Excel", test: "Saisir 50 factures sans erreur + envoi email", duree: "30 min" },
  { id: "email", label: "Rédaction Email Pro", test: "Écrire 1 email client avec objet + PJ", duree: "15 min" },
  { id: "google", label: "Recherche Google efficace", test: "Trouver 3 fournisseurs algériens en 10 min", duree: "15 min" },
  { id: "commande", label: "Préparation commande", test: "Préparer 1 commande de 10 articles", duree: "20 min" },
  { id: "stock", label: "Pointage stock Excel", test: "Pointer 30 références sur Excel", duree: "30 min" },
  { id: "classement", label: "Classement documents", test: "Classer 20 documents par date/type", duree: "20 min" },
  { id: "accueil", label: "Accueil téléphonique", test: "Simulation 2 appels clients avec script", duree: "10 min" },
  { id: "caisse", label: "Encaissement caisse", test: "Encaisser 3 clients + rendre monnaie", duree: "15 min" },
  { id: "plan", label: "Lecture plan simple", test: "Identifier 5 éléments sur un plan", duree: "20 min" },
  { id: "secours", label: "Gestes 1er secours", test: "Mettre en PLS + appel urgences", duree: "15 min" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const categoryLabels: Record<FormationCategory, string> = {
  entreprise: "Entreprise",
  chercheur_emploi: "Chercheur d'emploi",
  porteur_projet: "Porteur de projet",
  cadre: "Cadre professionnel",
};

export const levelLabels: Record<FormationLevel, string> = {
  debutant: "Débutant",
  intermediaire: "Intermédiaire",
  expert: "Expert",
};

export const typeLabels: Record<FormationType, string> = {
  pratique_operationnelle: "Pratique Opérationnelle",
  strategique: "Stratégique",
  numerique: "Numérique",
};

export const badgeLabels: Record<BadgeLevel, string> = {
  bronze: "Bronze",
  silver: "Argent",
  or: "Or",
};

export const badgeColors: Record<BadgeLevel, string> = {
  bronze: "#cd7f32",
  silver: "#9ca3af",
  or: "#f59e0b",
};

export const roleLabels: Record<UserRole, string> = {
  enterprise: "Entreprise",
  job_seeker: "Chercheur d'emploi",
  project_holder: "Porteur de projet",
  consultant: "Consultant",
  cadre: "Cadre professionnel",
};

export const statusLabels: Record<EnrollmentStatus, string> = {
  simulation: "Simulation",
  pre_inscription: "Pré-inscription",
  inscrit: "Inscrit",
  termine: "Terminé",
};
