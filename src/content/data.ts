// All content comes from Youssef Bouaouina's CV and from his public repositories (github.com/youssefbouaouina);
// counts are measured on his own commits (see ../../cv/FACTS.md). Bilingual: every user-facing string is { en, fr }.

export type Lang = "en" | "fr";
export type L = { en: string; fr: string };

export const profile = {
  name: "Youssef Bouaouina",
  email: "youssefbouaouina82@gmail.com",
  phone: "+216 53 313 011",
  phoneHref: "tel:+21653313011",
  linkedin: "https://www.linkedin.com/in/youssef-bouaouina-93150330a",
  github: "https://github.com/youssefbouaouina",
  location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" } as L,
  cv: { en: "cv/Youssef_Bouaouina_CV_PFE_Cybersecurity_EN.pdf", fr: "cv/Youssef_Bouaouina_CV_PFE_Cybersecurite_FR.pdf" },
};

export interface Metric {
  value: number;
  from?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: L;
}

export interface Project {
  id: string;
  color: string;
  title: string;
  kicker: L;
  period: L;
  role: L;
  summary: L;
  bullets: L[];
  metrics: Metric[];
  stack: string[];
  links?: { label: L; url: string }[];
}

export const projects: Project[] = [
  {
    id: "ator",
    color: "#2dffa6",
    title: "ATOR DFIR",
    kicker: { en: "NEXT STEP IT · Cybersecurity intern (DFIR)", fr: "NEXT STEP IT · Stagiaire en cybersécurité (DFIR)" },
    period: { en: "Jul – Sep 2026", fr: "Juil. – Sept. 2026" },
    role: { en: "Core platform: collection, ingestion, detection, ATT&CK, reports", fr: "Cœur de la plateforme : collecte, ingestion, détection, ATT&CK, rapports" },
    summary: {
      en: "Endpoint investigation and threat-hunting platform for Windows, Linux and Docker hosts: forensic collection, Sigma/YARA/IOC detection, offline MITRE ATT&CK enrichment, attack-chain reconstruction and investigator-ready reports.",
      fr: "Plateforme d'investigation endpoint et de threat hunting pour hôtes Windows, Linux et Docker : collecte forensique, détection Sigma/YARA/IOC, enrichissement MITRE ATT&CK hors ligne, reconstruction de la chaîne d'attaque et rapports prêts pour l'investigateur.",
    },
    bullets: [
      { en: "Portable collection agent with 9 modules (processes, network, persistence, logs, files, containers, resources, Velociraptor…), volatility-first order and SHA-256 evidence manifests.", fr: "Agent de collecte portable à 9 modules (processus, réseau, persistance, journaux, fichiers, conteneurs, ressources, Velociraptor…), ordre de volatilité et manifestes de preuves SHA-256." },
      { en: "FastAPI ingestion API (58 routes: Windows/Linux endpoint enrollment, token authentication, audit log, asynchronous queue) on SQLite, and the analyst dashboard (Jinja2, Bootstrap, Chart.js).", fr: "API d'ingestion FastAPI (58 routes : enrôlement des endpoints Windows/Linux, authentification par jeton, journal d'audit, file asynchrone) sur SQLite, et tableau de bord analyste (Jinja2, Bootstrap, Chart.js)." },
      { en: "Detection engine: 16 Sigma rules compiled to SQL with pySigma, 6 YARA rules and IOC correlation, enriched offline with MITRE ATT&CK to rebuild the timeline and attack chain.", fr: "Moteur de détection : 16 règles Sigma compilées en SQL avec pySigma, 6 règles YARA et corrélation d'IOC, enrichis hors ligne avec MITRE ATT&CK pour reconstruire chronologie et chaîne d'attaque." },
      { en: "Reports in PDF, JSON, STIX 2.1 and ATT&CK Navigator layer; on-demand forensic collection with Velociraptor and an approval-based containment workflow (dry-run mode).", fr: "Rapports PDF, JSON, STIX 2.1 et calque ATT&CK Navigator ; collecte forensique à la demande avec Velociraptor et workflow de confinement avec approbation (mode dry-run)." },
      { en: "122 automated tests on his modules and a 20/20 end-to-end simulation; validated on Windows, Ubuntu and Docker-host endpoints.", fr: "122 tests automatisés sur ses modules et simulation de bout en bout 20/20 ; validé sur Windows, Ubuntu et hôte Docker." },
      { en: "Version 1 (Jul–Aug): 19 Sigma rules, containerized backend and a GitHub Actions CI/CD pipeline (ruff, Sigma/YARA rule validation, Docker image publishing).", fr: "Version 1 (juil.–août) : 19 règles Sigma, backend conteneurisé et pipeline CI/CD GitHub Actions (ruff, validation des règles Sigma/YARA, publication de l'image Docker)." },
    ],
    metrics: [
      { value: 16, label: { en: "Sigma rules compiled to SQL (pySigma)", fr: "règles Sigma compilées en SQL (pySigma)" } },
      { value: 122, label: { en: "automated tests on his modules", fr: "tests automatisés sur ses modules" } },
      { value: 20, suffix: "/20", label: { en: "end-to-end simulation checks passed", fr: "contrôles de la simulation de bout en bout réussis" } },
      { value: 4, label: { en: "report formats: PDF, JSON, STIX 2.1, ATT&CK Navigator", fr: "formats de rapport : PDF, JSON, STIX 2.1, ATT&CK Navigator" } },
    ],
    stack: ["Python", "FastAPI", "SQLite", "pySigma", "YARA", "MITRE ATT&CK", "STIX 2.1", "Velociraptor", "Docker", "pytest"],
    links: [
      { label: { en: "Interactive demo", fr: "Démo interactive" }, url: "https://youssefbouaouina.github.io/portfolio/#ator" },
      { label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/ATOR" },
      { label: { en: "Version 1", fr: "Version 1" }, url: "https://github.com/youssefbouaouina/dfir-threat-hunting-framework" },
    ],
  },
  {
    id: "adlab",
    color: "#00c2ff",
    title: "AD Detection Lab",
    kicker: { en: "Personal project · Detection-as-code", fr: "Projet personnel · Detection-as-code" },
    period: { en: "2026", fr: "2026" },
    role: { en: "Rules, evaluation engine, CI and demo", fr: "Règles, moteur d'évaluation, CI et démo" },
    summary: {
      en: "19 Sigma rules for Active Directory attacks, compiled to SQL with pySigma and measured on 699,320 Windows events from 100 public attack recordings, with ground truth fixed before the first run.",
      fr: "19 règles Sigma pour les attaques Active Directory, compilées en SQL avec pySigma et mesurées sur 699 320 événements Windows de 100 enregistrements d'attaques publics, avec une vérité terrain figée avant le premier essai.",
    },
    bullets: [
      { en: "Rules for DCSync, LSASS / SAM / NTDS credential theft, Kerberoasting, pass-the-hash, PsExec-style services, remote WMI, scheduled tasks, event-log tampering and ZeroLogon.", fr: "Règles pour DCSync, vol d'identifiants LSASS / SAM / NTDS, Kerberoasting, pass-the-hash, services type PsExec, WMI à distance, tâches planifiées, désactivation des journaux et ZeroLogon." },
      { en: "Custom pySigma pipeline maps log sources to Windows channels and event IDs; events stream from the OTRF recordings into a SQLite store queried by the compiled rules.", fr: "Pipeline pySigma personnalisé qui associe les sources de logs aux canaux et identifiants d'événements Windows ; les événements des enregistrements OTRF alimentent une base SQLite interrogée par les règles compilées." },
      { en: "Honest evaluation: expected detections committed before the first run, deterministic dev/test split (tuning on dev only), blind v1 published next to tuned v2, telemetry gaps separated from logic misses.", fr: "Évaluation honnête : détections attendues committées avant le premier essai, découpage dev/test déterministe (réglage sur dev uniquement), v1 à l'aveugle publiée à côté de la v2, lacunes de télémétrie séparées des vrais ratés." },
      { en: "Every alert on a recording a rule was not written for is reviewed by hand: 21 attack activity, 1 ambiguous, 0 benign (lab data; not a production false-positive rate).", fr: "Chaque alerte sur un enregistrement non ciblé est revue à la main : 21 activités d'attaque, 1 ambiguë, 0 bénigne (données de labo ; ce n'est pas un taux de faux positifs en production)." },
      { en: "GitHub Actions: ruff, 30 tests including match / no-match unit tests for every rule, full re-evaluation, quality gate, ATT&CK Navigator layer and a published demo.", fr: "GitHub Actions : ruff, 30 tests dont des tests unitaires de détection par règle, réévaluation complète, quality gate, calque ATT&CK Navigator et démo publiée." },
    ],
    metrics: [
      { value: 73, suffix: "%", label: { en: "of expected detections caught (43/59)", fr: "des détections attendues (43/59)" } },
      { value: 86, suffix: "%", label: { en: "when the recording has the rule's log source", fr: "quand l'enregistrement contient la source de logs de la règle" } },
      { value: 0, suffix: "/22", label: { en: "off-target alerts judged benign after manual review", fr: "alertes hors cible jugées bénignes après revue manuelle" } },
      { value: 19, label: { en: "Sigma rules, each with unit tests", fr: "règles Sigma, chacune avec tests unitaires" } },
    ],
    stack: ["Sigma", "pySigma", "SQLite", "Python", "MITRE ATT&CK", "Sysmon", "GitHub Actions", "pytest"],
    links: [
      { label: { en: "Live demo", fr: "Démo en ligne" }, url: "https://youssefbouaouina.github.io/ad-detection-lab/" },
      { label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/ad-detection-lab" },
    ],
  },
  {
    id: "securify",
    color: "#00c2ff",
    title: "Securify",
    kicker: { en: "Academic project · Zone-based security & SOC", fr: "Projet académique · Sécurité par zones & SOC" },
    period: { en: "ESPRIT", fr: "ESPRIT" },
    role: { en: "Network design, firewalls and SOC stack", fr: "Conception réseau, pare-feux et chaîne SOC" },
    summary: {
      en: "Segmented network with dedicated security zones and a complete open-source SOC, used to simulate attacks and study detection and response end to end.",
      fr: "Réseau segmenté en zones de sécurité et SOC open source complet, utilisé pour simuler des attaques et étudier la détection et la réponse de bout en bout.",
    },
    bullets: [
      { en: "Segmented architecture with DMZ, honeypot, SOC and LAN zones.", fr: "Architecture segmentée en zones DMZ, honeypot, SOC et LAN." },
      { en: "pfSense and OPNsense firewalls for traffic control and isolation.", fr: "Pare-feux pfSense et OPNsense pour le contrôle du trafic et l'isolation." },
      { en: "SOC stack: Wazuh (SIEM), Shuffle (SOAR), MISP (threat intelligence), TheHive and Cortex (incident response).", fr: "Chaîne SOC : Wazuh (SIEM), Shuffle (SOAR), MISP (threat intelligence), TheHive et Cortex (réponse à incident)." },
      { en: "Simulated attacks and analysed the detection and response processes.", fr: "Attaques simulées et analyse des processus de détection et de réponse." },
    ],
    metrics: [
      { value: 4, label: { en: "security zones (DMZ, honeypot, SOC, LAN)", fr: "zones de sécurité (DMZ, honeypot, SOC, LAN)" } },
      { value: 5, label: { en: "SOC components: SIEM, SOAR, CTI, case management, analysers", fr: "briques SOC : SIEM, SOAR, CTI, gestion de cas, analyseurs" } },
    ],
    stack: ["Wazuh", "Shuffle", "MISP", "TheHive", "Cortex", "pfSense", "OPNsense"],
  },
  {
    id: "devsecops",
    color: "#b6ff3d",
    title: "devopsNIDS",
    kicker: { en: "Academic project · End-to-end DevOps toolchain", fr: "Projet académique · Chaîne DevOps de bout en bout" },
    period: { en: "ESPRIT", fr: "ESPRIT" },
    role: { en: "Infrastructure, CI/CD, containers, Kubernetes and monitoring", fr: "Infrastructure, CI/CD, conteneurs, Kubernetes et supervision" },
    summary: {
      en: "Complete DevOps toolchain that takes a Spring Boot service from commit to a verified Kubernetes deployment: Vagrant-provisioned environment, Jenkins CI/CD, SonarQube quality analysis, Docker images, Minikube cluster and monitoring.",
      fr: "Chaîne DevOps complète qui mène un service Spring Boot du commit à un déploiement Kubernetes vérifié : environnement provisionné avec Vagrant, CI/CD Jenkins, analyse qualité SonarQube, images Docker, cluster Minikube et supervision.",
    },
    bullets: [
      { en: "8-stage Jenkinsfile: clean, compile, package, SonarQube analysis, Docker build, image push, Kubernetes deploy and verify.", fr: "Jenkinsfile en 8 étapes : nettoyage, compilation, packaging, analyse SonarQube, build Docker, publication de l'image, déploiement et vérification Kubernetes." },
      { en: "Infrastructure as code with Vagrant; Jenkins integrated with GitHub; containerised with Docker and deployed on a Minikube Kubernetes cluster.", fr: "Infrastructure as code avec Vagrant ; Jenkins intégré à GitHub ; conteneurisation Docker et déploiement sur un cluster Kubernetes Minikube." },
      { en: "Monitoring with Prometheus and Grafana.", fr: "Supervision avec Prometheus et Grafana." },
    ],
    metrics: [{ value: 8, label: { en: "pipeline stages, commit → verified deployment", fr: "étapes de pipeline, du commit au déploiement vérifié" } }],
    stack: ["Jenkins", "SonarQube", "Docker", "Kubernetes", "Minikube", "Vagrant", "Prometheus", "Grafana", "Spring Boot"],
    links: [
      { label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/devopsNIDS" },
      { label: { en: "Pipeline demo", fr: "Démo du pipeline" }, url: "https://youssefbouaouina.github.io/portfolio/#devops" },
    ],
  },
  {
    id: "meditrack",
    color: "#ffb020",
    title: "MediTrack",
    kicker: { en: "Personal project · Full-stack web app", fr: "Projet personnel · Application web full-stack" },
    period: { en: "2026", fr: "2026" },
    role: { en: "Django REST backend + React/TypeScript frontend", fr: "Backend Django REST + frontend React/TypeScript" },
    summary: {
      en: "Medication management platform: inventory, adherence tracking and drug-interaction checks.",
      fr: "Plateforme de gestion des médicaments : inventaire, suivi de l'observance et contrôle des interactions.",
    },
    bullets: [
      { en: "Django REST backend with JWT authentication; React + TypeScript frontend (Vite, Tailwind).", fr: "Backend Django REST avec authentification JWT ; frontend React + TypeScript (Vite, Tailwind)." },
      { en: "Inventory with barcode lookup through the OpenFDA API, weekly adherence calendar, interaction checks and low-stock alerts.", fr: "Inventaire avec scan de codes-barres via l'API OpenFDA, calendrier hebdomadaire d'observance, contrôle des interactions et alertes de stock bas." },
    ],
    metrics: [],
    stack: ["Django", "DRF", "JWT", "React", "TypeScript", "Vite", "Tailwind"],
    links: [
      { label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/meditrack" },
      { label: { en: "Demo", fr: "Démo" }, url: "https://youssefbouaouina.github.io/portfolio/#meditrack" },
    ],
  },
  {
    id: "safran",
    color: "#ff3d6e",
    title: "Safran Industrial App",
    kicker: { en: "Safran Electrical & Power Tunisia · Developer intern", fr: "Safran Electrical & Power Tunisie · Stagiaire développeur" },
    period: { en: "Jul – Sep 2024", fr: "Juil. – Sept. 2024" },
    role: { en: "Full-stack developer", fr: "Développeur full-stack" },
    summary: {
      en: "Industrial web application managing tests, stock and workflows, used daily by production teams.",
      fr: "Application web industrielle de gestion des tests, du stock et des workflows, utilisée au quotidien par les équipes de production.",
    },
    bullets: [
      { en: "Built with AngularJS, Spring Boot and SQL Server.", fr: "Développée avec AngularJS, Spring Boot et SQL Server." },
      { en: "Ergonomic, responsive interface for day-to-day use on the production floor.", fr: "Interface ergonomique et adaptative pour l'usage quotidien en production." },
    ],
    metrics: [],
    stack: ["AngularJS", "Spring Boot", "SQL Server"],
  },
  {
    id: "reports",
    color: "#9dffd6",
    title: "Report Automation",
    kicker: { en: "NEXT STEP IT · Developer intern", fr: "NEXT STEP IT · Stagiaire développeur" },
    period: { en: "Jul – Aug 2025", fr: "Juil. – Août 2025" },
    role: { en: "Django developer", fr: "Développeur Django" },
    summary: {
      en: "Django web application that generates reports automatically from internal templates, replacing manual writing.",
      fr: "Application web Django qui génère automatiquement les rapports à partir des modèles internes, en remplacement de la rédaction manuelle.",
    },
    bullets: [
      { en: "Report generation from the company's internal templates.", fr: "Génération de rapports à partir des modèles internes de l'entreprise." },
      { en: "Custom features tailored to business needs.", fr: "Fonctionnalités sur mesure adaptées aux besoins métier." },
    ],
    metrics: [],
    stack: ["Python", "Django"],
  },
];

export interface TimelineItem { period: L; title: L; place: L; text: L; current?: boolean }

export const timeline: TimelineItem[] = [
  { period: { en: "2020 – 2023", fr: "2020 – 2023" }, title: { en: "Preparatory classes", fr: "Classes préparatoires" }, place: { en: "IPEIT — Tunis", fr: "IPEIT — Tunis" }, text: { en: "Intensive maths and physics for the engineering-school entrance exams.", fr: "Mathématiques et physique intensives pour les concours d'entrée aux écoles d'ingénieurs." } },
  { period: { en: "2023 – 2027", fr: "2023 – 2027" }, title: { en: "Engineering degree in computer science", fr: "Cycle ingénieur en informatique" }, place: { en: "ESPRIT — Ariana", fr: "ESPRIT — Ariana" }, text: { en: "Cybersecurity & DevOps track; graduation expected 2027.", fr: "Orientation cybersécurité & DevOps ; diplôme prévu en 2027." } },
  { period: { en: "Jul – Sep 2024", fr: "Juil. – Sept. 2024" }, title: { en: "Developer intern", fr: "Stagiaire développeur" }, place: { en: "Safran Electrical & Power Tunisia", fr: "Safran Electrical & Power Tunisie" }, text: { en: "Industrial web app for production teams (AngularJS, Spring Boot, SQL Server).", fr: "Application web industrielle pour les équipes de production (AngularJS, Spring Boot, SQL Server)." } },
  { period: { en: "Jul – Aug 2025", fr: "Juil. – Août 2025" }, title: { en: "Developer intern", fr: "Stagiaire développeur" }, place: { en: "NEXT STEP IT", fr: "NEXT STEP IT" }, text: { en: "Django application automating report generation.", fr: "Application Django automatisant la génération de rapports." } },
  { period: { en: "Jul – Sep 2026", fr: "Juil. – Sept. 2026" }, title: { en: "Cybersecurity intern (DFIR)", fr: "Stagiaire en cybersécurité (DFIR)" }, place: { en: "NEXT STEP IT — Charguia 1", fr: "NEXT STEP IT — Charguia 1" }, text: { en: "Built the core of ATOR DFIR: collection, ingestion, Sigma/YARA/IOC detection, ATT&CK, STIX reports.", fr: "Développement du cœur d'ATOR DFIR : collecte, ingestion, détection Sigma/YARA/IOC, ATT&CK, rapports STIX." } },
  { period: { en: "Nov 2026", fr: "Nov. 2026" }, title: { en: "AD Detection Lab", fr: "AD Detection Lab" }, place: { en: "github.com/youssefbouaouina/ad-detection-lab", fr: "github.com/youssefbouaouina/ad-detection-lab" }, text: { en: "19 Sigma rules for AD attacks measured on 100 public attack recordings, with CI and a live demo.", fr: "19 règles Sigma pour les attaques AD, mesurées sur 100 enregistrements d'attaques publics, avec CI et démo en ligne." } },
  { period: { en: "From Jan/Feb 2027", fr: "Dès janv./févr. 2027" }, title: { en: "6-month end-of-studies internship (PFE)", fr: "Stage de fin d'études (PFE) de 6 mois" }, place: { en: "Your SOC / security team?", fr: "Votre SOC / équipe sécurité ?" }, text: { en: "Detection engineering, SOC/DFIR or DevSecOps.", fr: "Ingénierie de détection, SOC/DFIR ou DevSecOps." }, current: true },
];

export const skillGroups: { name: L; items: string[] }[] = [
  { name: { en: "Defensive security", fr: "Sécurité défensive" }, items: ["DFIR", "Threat hunting", "Detection-as-code", "Sigma / pySigma", "YARA", "IOC correlation", "MITRE ATT&CK", "STIX 2.1", "Velociraptor"] },
  { name: { en: "SOC", fr: "SOC" }, items: ["Wazuh (SIEM)", "Shuffle (SOAR)", "MISP", "TheHive", "Cortex", "Honeypots"] },
  { name: { en: "Network", fr: "Réseau" }, items: ["pfSense", "OPNsense", "Fortinet", "Segmentation", "DMZ design"] },
  { name: { en: "DevSecOps", fr: "DevSecOps" }, items: ["GitHub Actions", "Jenkins", "SonarQube", "Docker", "Kubernetes", "Minikube", "Vagrant", "Prometheus", "Grafana"] },
  { name: { en: "Development", fr: "Développement" }, items: ["Python", "FastAPI", "Django", "Java", "Spring Boot", "JavaScript / TypeScript", "Angular", "React", "SQL", "PHP / Symfony", "C++"] },
];

// Words placed on the radar.
export const sphereSkills = [
  "DFIR", "Sigma", "YARA", "MITRE ATT&CK", "STIX 2.1", "Velociraptor", "Threat hunting", "IOC", "Wazuh", "Shuffle",
  "MISP", "TheHive", "pfSense", "OPNsense", "Fortinet", "FastAPI", "Python", "Docker", "Kubernetes", "Jenkins",
  "SonarQube", "GitHub Actions", "Grafana", "SQL",
];

export interface Cert { title: string; issuer: string; year: string; show: boolean; url?: string }
const FORTINET_VERIFY = "https://training.fortinet.com/admin/tool/certificate/index.php";
export const certs: Cert[] = [
  { title: "CCNA 2: Switching, Routing and Wireless Essentials (SRWE)", issuer: "Cisco Networking Academy", year: "", show: true },
  { title: "NSE 1 — Network Security Associate · ID 5116367382YB", issuer: "Fortinet", year: "", show: true, url: FORTINET_VERIFY },
  { title: "NSE 2 — Network Security Associate · ID 5048210791YB", issuer: "Fortinet", year: "", show: true, url: FORTINET_VERIFY },
  { title: "NSE 3 — Network Security Associate · ID 2083836175YB", issuer: "Fortinet", year: "", show: true, url: FORTINET_VERIFY },
];

export const languages: L = {
  en: "Arabic — native · English — advanced · French — intermediate · Spanish — beginner",
  fr: "Arabe — langue maternelle · Anglais — avancé · Français — intermédiaire · Espagnol — débutant",
};
