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
    id: "k8s",
    color: "#7c5cff",
    title: "K8s Threat Detection Lab",
    kicker: { en: "Personal project · Kubernetes runtime detection", fr: "Projet personnel · Détection runtime Kubernetes" },
    period: { en: "2026", fr: "2026" },
    role: { en: "Scenarios, Falco rules, evaluation and CI", fr: "Scénarios, règles Falco, évaluation et CI" },
    summary: {
      en: "15 scripted attacks against a one-node Minikube cluster, detected by Falco with a 15-minute benign window, measuring scenario recall and alerts per hour.",
      fr: "15 attaques scriptées contre un cluster Minikube à un nœud, détectées par Falco avec une fenêtre bénigne de 15 minutes, mesurant le rappel par scénario et les alertes par heure.",
    },
    bullets: [
      { en: "Scenarios cover shell access, credential files, writes to /etc and /usr/bin, privileged pods, hostPath mounts, service-account tokens, reverse shells, mining pools, log clearing, binary drops and API-server contact.", fr: "Les scénarios couvrent l'accès au shell, les fichiers d'identifiants, l'écriture dans /etc et /usr/bin, les pods privilégiés, les montages hostPath, les jetons de compte de service, les reverse shells, les pools de minage, l'effacement de journaux, le dépôt de binaires et le contact avec l'API server." },
      { en: "Ground truth committed before the first run; each alert is attributed to its scenario window plus a 12-second settle time, and v1 (default rules) and v2 (default + 5 custom rules) are computed from the same run.", fr: "Vérité terrain committée avant le premier essai ; chaque alerte est attribuée à sa fenêtre de scénario plus 12 secondes de stabilisation, et v1 (règles par défaut) et v2 (défaut + 5 règles custom) sont calculées sur la même exécution." },
      { en: "CI runs the full lab on Minikube in GitHub Actions and gates on v2 detecting at least as many scenarios as v1; missing upstream rules are documented instead of hidden.", fr: "La CI exécute tout le labo sur Minikube dans GitHub Actions et vérifie que la v2 détecte au moins autant de scénarios que la v1 ; les règles amont manquantes sont documentées plutôt que masquées." },
    ],
    metrics: [
      { value: 15, label: { en: "scripted attack scenarios", fr: "scénarios d'attaque scriptés" } },
      { value: 5, suffix: "/15", label: { en: "scenarios detected by v2 (v1: 3/15)", fr: "scénarios détectés par la v2 (v1 : 3/15)" } },
      { value: 202.6, decimals: 1, label: { en: "benign alerts per hour over 15.4 min", fr: "alertes bénignes par heure sur 15,4 min" } },
      { value: 66, label: { en: "Falco alerts collected", fr: "alertes Falco collectées" } },
    ],
    stack: ["Falco", "Kubernetes", "Minikube", "Helm", "eBPF", "Python", "Bash", "GitHub Actions"],
    links: [{ label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/k8s-threat-detection-lab" }],
  },
  {
    id: "supply",
    color: "#22c55e",
    title: "Secure Supply Chain Pipeline",
    kicker: { en: "Personal project · Software supply-chain security", fr: "Projet personnel · Sécurité de la chaîne logicielle" },
    period: { en: "2026", fr: "2026" },
    role: { en: "Hardening experiment, SBOM, signing and policy gates", fr: "Expérience de durcissement, SBOM, signature et politiques" },
    summary: {
      en: "A Spring Boot delivery pipeline with Syft SBOM, Grype vulnerability gate, keyless cosign signature, SLSA provenance, Conftest and kube-linter — with the before/after hardening measured.",
      fr: "Une chaîne de livraison Spring Boot avec SBOM Syft, gate de vulnérabilités Grype, signature keyless cosign, provenance SLSA, Conftest et kube-linter — avec le durcissement avant/après mesuré.",
    },
    bullets: [
      { en: "Two images built in CI: v1 single-stage JDK running as root, v2 multi-stage JRE Alpine with a dedicated user and a digest-pinned base.", fr: "Deux images construites en CI : v1 mono-étage JDK en root, v2 multi-étages JRE Alpine avec utilisateur dédié et base épinglée par digest." },
      { en: "Syft SBOM (SPDX + CycloneDX), Grype gate on fixable Criticals, keyless cosign signature, SLSA provenance and gh attestation verify, with the real outputs committed under results/.", fr: "SBOM Syft (SPDX + CycloneDX), gate Grype sur les Critical corrigeables, signature keyless cosign, provenance SLSA et gh attestation verify, avec les sorties réelles committées sous results/." },
      { en: "Conftest and kube-linter policy-as-code on the Kubernetes manifests; the 16 failures in v1 become zero in v2.", fr: "Politiques Conftest et kube-linter sur les manifestes Kubernetes ; les 16 échecs de la v1 passent à zéro en v2." },
    ],
    metrics: [
      { value: 221, from: 477.2, decimals: 1, suffix: " MiB", label: { en: "image size, down from 477.2 MiB", fr: "taille de l'image, contre 477,2 Mio" } },
      { value: 86, from: 430, label: { en: "Grype findings, down from 430", fr: "constats Grype, contre 430" } },
      { value: 0, from: 16, label: { en: "Conftest + kube-linter failures, down from 16", fr: "échecs Conftest + kube-linter, contre 16" } },
    ],
    stack: ["Java 21", "Spring Boot", "Docker", "Syft", "Grype", "cosign", "SLSA", "Conftest", "kube-linter", "GitHub Actions"],
    links: [{ label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/secure-supply-chain-pipeline" }],
  },
  {
    id: "iac",
    color: "#f59e0b",
    title: "IaC Misconfiguration Hunter",
    kicker: { en: "Personal project · IaC scanner evaluation", fr: "Projet personnel · Évaluation de scanners IaC" },
    period: { en: "2026", fr: "2026" },
    role: { en: "Ground truth, scanner comparison and CI gate", fr: "Vérité terrain, comparaison de scanners et gate CI" },
    summary: {
      en: "How well do Checkov, Trivy, KICS and kube-linter find 35 known misconfigurations in vulnerable Terraform and Kubernetes code? Measured, then fixed and gated.",
      fr: "Quelle est l'efficacité de Checkov, Trivy, KICS et kube-linter sur 35 misconfigurations connues dans du Terraform et du Kubernetes vulnérables ? Mesuré, puis corrigé et gaté.",
    },
    bullets: [
      { en: "Ground truth (20 Terraform, 15 Kubernetes items) committed before the first scanner run; a match requires the expected file, resource and category keywords, and every match is exported to matches.csv.", fr: "Vérité terrain (20 éléments Terraform, 15 Kubernetes) committée avant le premier passage ; un match exige le fichier, la ressource et les mots-clés de catégorie attendus, et chaque match est exporté dans matches.csv." },
      { en: "Checkov, Trivy, KICS and kube-linter evaluated on TerraGoat pinned at commit 729f8da, with per-scanner recall and overlap reported.", fr: "Checkov, Trivy, KICS et kube-linter évalués sur TerraGoat épinglé au commit 729f8da, avec rappel et recouvrement par scanner." },
      { en: "A fixed Terraform module removes 14 targeted findings and drops Checkov's total from 215 to 188; CI fails if a fixed item returns or the total rises.", fr: "Un module Terraform corrigé supprime 14 constats ciblés et fait passer le total Checkov de 215 à 188 ; la CI échoue si un constat corrigé revient ou si le total augmente." },
    ],
    metrics: [
      { value: 35, label: { en: "known misconfigurations in the ground truth", fr: "misconfigurations connues dans la vérité terrain" } },
      { value: 34, suffix: "/35", label: { en: "items found by at least one scanner", fr: "éléments trouvés par au moins un scanner" } },
      { value: 14, suffix: "/14", label: { en: "targeted findings removed in the fixed module", fr: "constats ciblés supprimés dans le module corrigé" } },
      { value: 188, from: 215, label: { en: "Checkov findings after the fix, down from 215", fr: "constats Checkov après correction, contre 215" } },
    ],
    stack: ["Terraform", "Kubernetes", "Checkov", "Trivy", "KICS", "kube-linter", "Python", "GitHub Actions"],
    links: [{ label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/iac-misconfig-hunter" }],
  },
  {
    id: "kev",
    color: "#ef4444",
    title: "KEV → STIX 2.1",
    kicker: { en: "Personal project · Threat-intelligence pipeline", fr: "Projet personnel · Pipeline de threat intelligence" },
    period: { en: "2026", fr: "2026" },
    role: { en: "Mapping, validation, daily workflow and dashboard", fr: "Mapping, validation, workflow quotidien et tableau de bord" },
    summary: {
      en: "Daily conversion of the CISA Known Exploited Vulnerabilities catalog into a validated STIX 2.1 bundle, with deterministic IDs and a static dashboard.",
      fr: "Conversion quotidienne du catalogue CISA Known Exploited Vulnerabilities en bundle STIX 2.1 validé, avec identifiants déterministes et tableau de bord statique.",
    },
    bullets: [
      { en: "Deterministic UUIDv5 object IDs: two runs over the same catalog produce byte-identical output, so the daily diff is reviewable.", fr: "Identifiants d'objets UUIDv5 déterministes : deux exécutions sur le même catalogue produisent une sortie identique, donc le diff quotidien est relisible." },
      { en: "The feed's declared count is checked against the parsed entries; the official stix2-validator runs in CI and its output is committed next to the bundle.", fr: "Le nombre déclaré par le flux est vérifié contre les entrées parsées ; le validateur officiel stix2-validator tourne en CI et sa sortie est committée à côté du bundle." },
      { en: "A scheduled GitHub Actions workflow refreshes the data and publishes a static dashboard on GitHub Pages.", fr: "Un workflow GitHub Actions planifié rafraîchit les données et publie un tableau de bord statique sur GitHub Pages." },
    ],
    metrics: [
      { value: 1768, label: { en: "KEV entries in catalog 2026.11.04", fr: "entrées KEV du catalogue 2026.11.04" } },
      { value: 3538, label: { en: "validated STIX 2.1 objects", fr: "objets STIX 2.1 validés" } },
      { value: 361, label: { en: "entries linked to known ransomware use", fr: "entrées liées à un usage ransomware connu" } },
      { value: 97, label: { en: "entries flagged for forensic triage", fr: "entrées signalées pour triage forensique" } },
    ],
    stack: ["Python", "STIX 2.1", "CISA KEV", "GitHub Actions", "GitHub Pages"],
    links: [
      { label: { en: "Live dashboard", fr: "Tableau de bord" }, url: "https://youssefbouaouina.github.io/kev-to-stix/" },
      { label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/kev-to-stix" },
    ],
  },
  {
    id: "network",
    color: "#06b6d4",
    title: "Network Detection Lab",
    kicker: { en: "Personal project · Network detection engineering", fr: "Projet personnel · Ingénierie de détection réseau" },
    period: { en: "2026", fr: "2026" },
    role: { en: "PCAP generation, Suricata rules, Zeek parsing and evaluation", fr: "Génération de PCAP, règles Suricata, parsing Zeek et évaluation" },
    summary: {
      en: "Six network attack scenarios and one benign capture generated locally as PCAPs, detected by a hand-written Suricata ruleset and parsed by Zeek.",
      fr: "Six scénarios d'attaque réseau et une capture bénigne générés localement en PCAP, détectés par un ruleset Suricata écrit à la main et parsés par Zeek.",
    },
    bullets: [
      { en: "Scapy generates six attack captures and one benign capture on 10.10.0.0/24, so the ground truth is exact and the data is licence-free.", fr: "Scapy génère six captures d'attaque et une capture bénigne sur 10.10.0.0/24 : la vérité terrain est exacte et les données sont libres de licence." },
      { en: "Hand-written Suricata rules and Zeek conn/http/dns logs are evaluated together; evaluate.py counts every detection and every benign alert.", fr: "Des règles Suricata écrites à la main et les logs Zeek conn/http/dns sont évalués ensemble ; evaluate.py compte chaque détection et chaque alerte bénigne." },
      { en: "The realism trade-off is stated: synthetic traffic is clean and reproducible but less realistic than a public PCAP corpus.", fr: "Le compromis de réalisme est explicite : le trafic synthétique est propre et reproductible mais moins réaliste qu'un corpus PCAP public." },
    ],
    metrics: [
      { value: 6, suffix: "/6", label: { en: "attack scenarios detected", fr: "scénarios d'attaque détectés" } },
      { value: 6, label: { en: "malicious alerts, one per scenario", fr: "alertes malveillantes, une par scénario" } },
      { value: 0, label: { en: "alerts on the benign capture", fr: "alertes sur la capture bénigne" } },
      { value: 3, label: { en: "Zeek log types parsed (conn, http, dns)", fr: "types de logs Zeek parsés (conn, http, dns)" } },
    ],
    stack: ["Scapy", "Suricata", "Zeek", "Python", "GitHub Actions"],
    links: [{ label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/network-detection-lab" }],
  },
  {
    id: "hardening",
    color: "#e879f9",
    title: "Windows Hardening Audit",
    kicker: { en: "Personal project · GRC-adjacent Windows hardening", fr: "Projet personnel · Durcissement Windows (GRC)" },
    period: { en: "2026", fr: "2026" },
    role: { en: "Control catalog, check engine, reports and CI comparison", fr: "Catalogue de contrôles, moteur, rapports et comparaison CI" },
    summary: {
      en: "A strictly read-only Windows audit with 40 CIS/ATT&CK-mapped controls, a severity-weighted score, JSON/Markdown/HTML reports, and a measured v1 → v2 comparison on a disposable runner.",
      fr: "Un audit Windows strictement lecture seule avec 40 contrôles CIS/ATT&CK, un score pondéré par sévérité, des rapports JSON/Markdown/HTML et une comparaison v1 → v2 mesurée sur un runner jetable.",
    },
    bullets: [
      { en: "The collector (registry, CIM, SMB, Defender, auditpol, event log) is separated from the check engine, so facts are injected and tested without a domain or a lab.", fr: "Le collecteur (registre, CIM, SMB, Defender, auditpol, journal d'événements) est séparé du moteur de contrôles : les faits sont injectés et testés sans domaine ni labo." },
      { en: "Skipped checks are excluded from the score and coverage is reported separately; every failure carries a rationale, an ATT&CK ID, the observed value and a remediation command.", fr: "Les contrôles ignorés sont exclus du score et la couverture est publiée séparément ; chaque échec porte une justification, un identifiant ATT&CK, la valeur observée et une commande de remédiation." },
      { en: "A guarded demo script applies the reversible subset on a disposable runner, and Compare-Posture fails the build if the score drops.", fr: "Un script de démonstration protégé applique le sous-ensemble réversible sur un runner jetable, et Compare-Posture fait échouer le build si le score baisse." },
    ],
    metrics: [
      { value: 40, label: { en: "CIS/ATT&CK-mapped controls", fr: "contrôles mappés CIS/ATT&CK" } },
      { value: 75.7, from: 37.5, decimals: 1, label: { en: "CI score after demo remediations, up from 37.5", fr: "score CI après remédiations, contre 37,5" } },
      { value: 18, label: { en: "checks moved from Fail to Pass", fr: "contrôles passés de Fail à Pass" } },
      { value: 24, label: { en: "Pester tests", fr: "tests Pester" } },
    ],
    stack: ["PowerShell 5.1/7", "Pester", "CIS Benchmark", "MITRE ATT&CK", "GitHub Actions"],
    links: [
      { label: { en: "Live report", fr: "Rapport en ligne" }, url: "https://youssefbouaouina.github.io/windows-hardening-audit/" },
      { label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/windows-hardening-audit" },
    ],
  },
  {
    id: "velo",
    color: "#14b8a6",
    title: "Velociraptor Triage Pack",
    kicker: { en: "Personal project · DFIR artifact engineering", fr: "Projet personnel · Ingénierie d'artifacts DFIR" },
    period: { en: "2026", fr: "2026" },
    role: { en: "VQL artifacts, fixtures, test harness and CI", fr: "Artifacts VQL, fixtures, harnais de test et CI" },
    summary: {
      en: "12 read-only Velociraptor artifacts for Windows and Linux triage, each with a harmless positive test and a clean-host baseline running on GitHub Actions.",
      fr: "12 artifacts Velociraptor en lecture seule pour le triage Windows et Linux, chacun avec un test positif inoffensif et une baseline d'hôte propre dans GitHub Actions.",
    },
    bullets: [
      { en: "Seven Windows artifacts (Run/RunOnce and Winlogon persistence, logon scripts, user-writable services, encoded scheduled tasks, Prefetch LOLBins, Defender exclusions, PowerShell history) and five Linux artifacts (cron, systemd timers, authorized_keys, SUID binaries, sudoers).", fr: "Sept artifacts Windows (persistance Run/RunOnce et Winlogon, scripts d'ouverture de session, services inscriptibles, tâches planifiées encodées, LOLBins Prefetch, exclusions Defender, historique PowerShell) et cinq Linux (cron, timers systemd, authorized_keys, binaires SUID, sudoers)." },
      { en: "Each test plants a harmless marker, patches one parameter default in a temporary copy, runs the real Velociraptor 0.77.3 binary and fails if the marker is missing; the shipped YAML is never modified.", fr: "Chaque test plante un marqueur inoffensif, modifie un paramètre par défaut dans une copie temporaire, exécute le vrai binaire Velociraptor 0.77.3 et échoue si le marqueur manque ; le YAML livré n'est jamais modifié." },
      { en: "A CI matrix on windows-latest and ubuntu-latest uploads the JSON report for both platforms.", fr: "Une matrice CI sur windows-latest et ubuntu-latest publie le rapport JSON des deux plateformes." },
    ],
    metrics: [
      { value: 12, label: { en: "read-only VQL artifacts", fr: "artifacts VQL en lecture seule" } },
      { value: 7, suffix: "/7", label: { en: "Windows positive tests passed", fr: "tests positifs Windows réussis" } },
      { value: 5, suffix: "/5", label: { en: "Linux positive tests passed", fr: "tests positifs Linux réussis" } },
      { value: 2, label: { en: "operating systems in the CI matrix", fr: "systèmes dans la matrice CI" } },
    ],
    stack: ["Velociraptor", "VQL", "YAML", "Python", "GitHub Actions"],
    links: [{ label: { en: "Code", fr: "Code" }, url: "https://github.com/youssefbouaouina/velociraptor-triage-artifacts" }],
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
  { period: { en: "Nov 2026", fr: "Nov. 2026" }, title: { en: "Detection & DFIR labs", fr: "Labos détection & DFIR" }, place: { en: "github.com/youssefbouaouina", fr: "github.com/youssefbouaouina" }, text: { en: "Kubernetes/Falco runtime detection, Suricata/Zeek network detection, CISA KEV → STIX 2.1 and a Velociraptor triage pack — each with CI and measured results.", fr: "Détection runtime Kubernetes/Falco, détection réseau Suricata/Zeek, CISA KEV → STIX 2.1 et un pack de triage Velociraptor — chacun avec CI et résultats mesurés." } },
  { period: { en: "Nov 2026", fr: "Nov. 2026" }, title: { en: "DevSecOps & hardening labs", fr: "Labos DevSecOps & durcissement" }, place: { en: "github.com/youssefbouaouina", fr: "github.com/youssefbouaouina" }, text: { en: "A measured supply-chain pipeline, a four-scanner IaC comparison and a 40-control Windows hardening audit with a v1 → v2 score.", fr: "Une chaîne de supply-chain mesurée, une comparaison de quatre scanners IaC et un audit de durcissement Windows de 40 contrôles avec score v1 → v2." } },
  { period: { en: "From Jan/Feb 2027", fr: "Dès janv./févr. 2027" }, title: { en: "6-month end-of-studies internship (PFE)", fr: "Stage de fin d'études (PFE) de 6 mois" }, place: { en: "Your SOC / security team?", fr: "Votre SOC / équipe sécurité ?" }, text: { en: "Detection engineering, SOC/DFIR or DevSecOps.", fr: "Ingénierie de détection, SOC/DFIR ou DevSecOps." }, current: true },
];

export const skillGroups: { name: L; items: string[] }[] = [
  { name: { en: "Defensive security", fr: "Sécurité défensive" }, items: ["DFIR", "Threat hunting", "Detection-as-code", "Sigma / pySigma", "YARA", "IOC correlation", "MITRE ATT&CK", "STIX 2.1", "Velociraptor (VQL)", "Falco"] },
  { name: { en: "SOC", fr: "SOC" }, items: ["Wazuh (SIEM)", "Shuffle (SOAR)", "MISP", "TheHive", "Cortex", "Honeypots"] },
  { name: { en: "Network", fr: "Réseau" }, items: ["pfSense", "OPNsense", "Fortinet", "Segmentation", "DMZ design", "Suricata", "Zeek"] },
  { name: { en: "DevSecOps", fr: "DevSecOps" }, items: ["GitHub Actions", "Jenkins", "SonarQube", "Docker", "Kubernetes", "Minikube", "Trivy / Grype", "Syft SBOM", "cosign", "SLSA", "Checkov / KICS", "Prometheus", "Grafana"] },
  { name: { en: "Windows & GRC", fr: "Windows & GRC" }, items: ["PowerShell", "Pester", "CIS Benchmark", "Windows hardening", "Attack-surface reduction"] },
  { name: { en: "Development", fr: "Développement" }, items: ["Python", "FastAPI", "Django", "Java", "Spring Boot", "JavaScript / TypeScript", "Angular", "React", "SQL", "PHP / Symfony", "C++"] },
];

// Words placed on the radar.
export const sphereSkills = [
  "DFIR", "Sigma", "YARA", "MITRE ATT&CK", "STIX 2.1", "Velociraptor", "Threat hunting", "IOC", "Wazuh", "Shuffle",
  "MISP", "TheHive", "pfSense", "OPNsense", "Fortinet", "FastAPI", "Python", "Docker", "Kubernetes", "Jenkins",
  "SonarQube", "GitHub Actions", "Grafana", "SQL", "Falco", "Suricata", "Zeek", "Trivy", "Grype", "cosign",
  "Checkov", "KICS", "Pester",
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
