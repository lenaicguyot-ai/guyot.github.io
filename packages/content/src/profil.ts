import type { EtapeParcours, GroupeCompetences } from './types';

export const profil = {
  prenom: 'Lénaïc',
  nom: 'Guyot',
  tag: 'BTS SIO · option SISR · alternance 2025-2027',
  accroche: 'Futur administrateur systèmes et réseaux qui gère un parc informatique en entreprise.',
  bulle: 'Bienvenue dans mon parc !',
  /** Case « Repères » à droite de l'accueil. `chiffre` s'affiche en grand (Michroma, turquoise). */
  reperes: [
    { chiffre: '2e', titre: 'Année BTS SIO SISR' },
    { titre: 'WAAT', texte: 'Alternance' },
    { titre: 'H3 Hitema', texte: 'École' },
  ] as Array<{ chiffre?: string; titre: string; texte?: string }>,
  presentation: [
    "Étudiant en 2e année de BTS SIO option SISR (Solutions d'Infrastructure, Systèmes et Réseaux), je me forme aux systèmes, aux réseaux et à la cybersécurité. Mon alternance m'apporte des compétences concrètes en administration, en support et en sécurité.",
    "J'aimerais poursuivre en Bachelor et évoluer vers un poste d'administrateur systèmes et réseaux.",
  ],
  email: 'lenaicguyot@gmail.com',
  linkedin: 'https://www.linkedin.com/in/l%C3%A9na%C3%AFc-guyot-9a80b9306',
  urlPortfolio: 'https://lenaicguyot-ai.github.io/guyot.github.io/',
};

export const formation: EtapeParcours[] = [
  { periode: '2025-2027', titre: 'BTS SIO SISR, en alternance · H3 Hitema' },
  { periode: '2021-2024', titre: 'Bac pro Systèmes numériques (obtenu) · Lycée Christophe Colomb, Sucy-en-Brie' },
];

export const experience: EtapeParcours[] = [
  {
    periode: '2025-2027',
    titre: 'Alternance · WAAT · support et gestion de parc',
    details: [
      "Support informatique utilisateurs de niveau 0 à 1, notamment la gestion des droits d'accès et des comptes SharePoint et Entra ID.",
      'Gestion du parc informatique : ordinateurs, téléphones mobiles et lignes téléphoniques.',
      "Automatisation des tâches de support à l'aide de scripts déployés via Intune.",
    ],
  },
  {
    periode: '2025',
    titre: 'Service civique · École maternelle (94) · janvier à juillet',
    details: ['Activités éducatives et pédagogiques, assistance aux enseignants, accompagnement des sorties scolaires.'],
  },
  {
    periode: '2024',
    titre: 'CDD · WAAT · juillet',
    details: ['Création de comptes Microsoft.', 'Gestion du parc informatique (Entra, Intune, Sellsy, GLPI).'],
  },
  {
    periode: '2023-2024',
    titre: 'Stage · WAAT · technicien support (2 mois)',
    details: [
      'Gestion du parc informatique, mise à jour des ordinateurs.',
      'Préparation de PC pour les nouveaux salariés : installation, configuration des logiciels, nouveaux codes.',
    ],
  },
  {
    periode: '2022-2023',
    titre: 'Stage · Equinix (2 mois)',
    details: ['Machine virtuelle : création d’une fenêtre pour interagir avec des sondes de température. Réseau et programmation.'],
  },
  {
    periode: '2021-2022',
    titre: 'Palais des Congrès de Paris',
    details: ['Accompagnement des techniciens sur site.'],
  },
];

/** Section « Le BTS SIO » : présentation, option, école et épreuves. */
export const bts = {
  blocs: [
    {
      titre: 'Qu’est-ce que le BTS SIO ?',
      texte:
        "Le BTS Services Informatiques aux Organisations est une formation bac+2 en deux ans. Elle prépare aux métiers de l'administration des systèmes et des réseaux (option SISR) ou du développement d'applications (option SLAM). Le diplôme permet d'entrer directement dans la vie active ou de poursuivre ses études en informatique, en Bachelor par exemple.",
    },
    {
      titre: 'Option SISR',
      texte:
        "Solutions d'Infrastructure, Systèmes et Réseaux : l'option qui forme à concevoir, installer, maintenir et sécuriser les infrastructures réseau, les serveurs et les postes de travail d'une organisation. Les métiers visés :",
      liste: [
        'Technicien systèmes et réseaux',
        'Administrateur systèmes et réseaux',
        'Technicien infrastructure',
        'Support systèmes et réseaux',
        'Pilote d’exploitation',
        'Informaticien support et déploiement',
      ],
    },
    {
      titre: 'H3 Hitema — Paris 15e',
      texte:
        "École d'informatique créée en 2005, qui propose des formations en alternance du post-bac au bac+5 : BTS SIO, Bachelors et Mastères en développement, systèmes, réseaux, cloud et cybersécurité. Son campus se trouve près de Montparnasse. J'y suis en alternance avec un rythme de 2 jours à l'école et 3 jours en entreprise, et j'y réalise mes ateliers professionnels (GLPI, réseau et routage Cisco).",
    },
  ],
  epreuves: [
    {
      titre: 'Épreuve E5 — Portfolio professionnel',
      sousTitre: 'Présentation du portfolio numérique',
      texte:
        "L'épreuve E5 consiste en la constitution et la présentation d'un portfolio numérique retraçant le parcours de l'étudiant tout au long de sa formation. Il documente les compétences acquises, les projets réalisés en école et en alternance, les certifications obtenues ainsi que la démarche de veille technologique. Le jury évalue la capacité à valoriser son parcours, à structurer une présentation professionnelle et à justifier les choix techniques effectués.",
    },
    {
      titre: 'Épreuve E6 — Administration des systèmes et des réseaux',
      sousTitre: 'Situations professionnelles en infrastructure SISR',
      texte:
        "L'épreuve E6 évalue les compétences en administration des systèmes et des réseaux. L'étudiant présente à l'oral des situations professionnelles issues de son alternance ou de ses travaux en formation, formalisées sous forme de fiches projet. Sont évalués : l'installation et la configuration de serveurs et équipements réseau, la gestion des utilisateurs et des droits d'accès, la mise en place de services (DNS, DHCP, VPN, supervision), ainsi que la documentation technique produite.",
    },
    {
      titre: 'Épreuve E7 — Cybersécurité des services informatiques',
      sousTitre: 'Protection et sécurisation des infrastructures SI',
      texte:
        "Elle porte sur l'analyse des risques et des vulnérabilités, les politiques de sécurité (pare-feu, segmentation, chiffrement, sauvegardes), la réponse aux incidents, la conformité (ANSSI, RGPD) et la sensibilisation des utilisateurs.",
    },
  ],
};

export const entreprise = {
  nom: 'WAAT',
  description:
    'Opérateur français de bornes de recharge pour véhicules électriques (IRVE). Environnement Microsoft 365, Entra ID et Intune.',
  role: [
    "Je réalise du support informatique utilisateurs de niveau 0 à 1, notamment la gestion des droits d'accès et des comptes SharePoint et Entra ID.",
    "J'assure également la gestion du parc informatique (ordinateurs, téléphones mobiles et lignes téléphoniques).",
    "Je contribue à l'automatisation des tâches de support à l'aide de scripts, que je déploie via Intune.",
  ],
};

/** Bloc « // ALTERNANCE — WAAT | dates » : une carte par mission réalisée en entreprise. */
export const missionsAlternance = {
  intitule: 'Alternance 1re et 2e année',
  entreprise: 'WAAT',
  periode: '2025 → 2027',
  missions: [
    {
      titre: 'Comptes et droits d’accès',
      texte: 'Création et gestion des comptes utilisateurs et de leurs droits d’accès (Microsoft 365, Entra ID, SharePoint).',
      tags: ['Entra ID', 'Microsoft 365', 'SharePoint'],
    },
    {
      titre: 'Support utilisateurs',
      texte: 'Collecte, suivi et traitement des demandes d’assistance de niveau 0 à 1 sous forme de tickets.',
      tags: ['GLPI', 'Support N0-N1'],
    },
    {
      titre: 'Préparation de postes',
      texte: 'Préparation et déploiement des postes des nouveaux salariés via Intune.',
      tags: ['Intune', 'Windows'],
    },
    {
      titre: 'Gestion du parc',
      texte: 'Suivi des ordinateurs, des téléphones mobiles et des lignes téléphoniques de l’entreprise.',
      tags: ['Inventaire', 'Mobiles', 'Lignes'],
    },
    {
      titre: 'Script de nettoyage Intune',
      texte: 'Script PowerShell de nettoyage des dossiers temporaires, déployé chaque semaine sur tout le parc via Intune.',
      tags: ['PowerShell', 'Intune'],
    },
    {
      titre: 'Automatisation Power Automate',
      texte: 'Automatisation d’un processus interne avec Power Automate et Microsoft Forms.',
      tags: ['Power Automate', 'Microsoft Forms'],
    },
  ] satisfies Array<{ titre: string; texte: string; tags: string[] }>,
};

export const competences: GroupeCompetences[] = [
  {
    titre: 'Support',
    icone: 'terminal',
    items: ['Gestion de tickets', 'Comptes et droits', 'Microsoft 365', 'Teams', 'Sellsy', 'Préparation de postes'],
  },
  {
    titre: 'Systèmes',
    icone: 'baie',
    items: ['Entra ID', 'Intune', 'Power Automate', 'PowerShell', 'Microsoft Forms'],
  },
  {
    titre: 'Réseau',
    icone: 'reseau',
    items: ['Câblage RJ45'],
  },
  {
    titre: 'Sécurité',
    icone: 'bouclier',
    items: ['Accès conditionnel', 'Conformité Intune', 'EDR / XDR', 'Zscaler', 'RGPD', 'Veille cybersécurité'],
  },
];

