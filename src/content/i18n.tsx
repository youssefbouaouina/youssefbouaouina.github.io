import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { L, Lang } from "./data";

export const ui = {
  nav: { about: { en: "About", fr: "Profil" }, projects: { en: "Projects", fr: "Projets" }, journey: { en: "Journey", fr: "Parcours" }, skills: { en: "Skills", fr: "Compétences" }, contact: { en: "Contact", fr: "Contact" } },
  heroTitle: { en: "Cybersecurity Engineering Student", fr: "Élève ingénieur en cybersécurité" },
  heroRoles: { en: ["DFIR", "Detection Engineering", "Threat Hunting", "SOC", "DevSecOps"], fr: ["DFIR", "Ingénierie de détection", "Threat hunting", "SOC", "DevSecOps"] },
  availability: { en: "Seeking a 6-month end-of-studies internship (PFE) from Jan/Feb 2027 — open to relocation", fr: "Recherche un stage de fin d'études (PFE) de 6 mois dès janvier/février 2027 — mobilité internationale" },
  scroll: { en: "Scroll to walk the threat grid", fr: "Faites défiler pour parcourir la grille" },
  aboutKicker: { en: "01 — About", fr: "01 — Profil" },
  aboutTitle: { en: "I build the tools analysts use — from raw endpoint telemetry to a defensible report.", fr: "Je construis les outils des analystes — de la télémétrie brute d'un endpoint au rapport défendable." },
  aboutText: {
    en: "Engineering student at ESPRIT focused on defensive security. During my DFIR internship I built the core of ATOR, an endpoint investigation platform: forensic collection, ingestion API, Sigma/YARA/IOC detection, offline MITRE ATT&CK enrichment and STIX 2.1 reports. Three internships (Safran, NEXT STEP IT ×2) taught me to ship software that teams actually use.",
    fr: "Élève ingénieur à ESPRIT orienté cybersécurité défensive. En stage DFIR, j'ai développé le cœur d'ATOR, une plateforme d'investigation endpoint : collecte forensique, API d'ingestion, détection Sigma/YARA/IOC, enrichissement MITRE ATT&CK hors ligne et rapports STIX 2.1. Trois stages (Safran, NEXT STEP IT ×2) m'ont appris à livrer des logiciels réellement utilisés par les équipes.",
  },
  aboutFacts: [
    { k: { en: "Based in", fr: "Basé à" }, v: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" } },
    { k: { en: "Available", fr: "Disponible" }, v: { en: "Jan/Feb 2027 · 6 months", fr: "Janv./févr. 2027 · 6 mois" } },
    { k: { en: "Mobility", fr: "Mobilité" }, v: { en: "Open to relocation", fr: "Mobilité internationale" } },
    { k: { en: "Languages", fr: "Langues" }, v: { en: "AR · EN · FR · ES", fr: "AR · AN · FR · ES" } },
    { k: { en: "Target roles", fr: "Postes visés" }, v: { en: "Detection engineering · SOC/DFIR · DevSecOps", fr: "Ingénierie de détection · SOC/DFIR · DevSecOps" }, wide: true },
  ],
  projectsKicker: { en: "02 — Projects", fr: "02 — Projets" },
  projectsIntro: { en: "Each server rack on the grid is a project. Click one to inspect it.", fr: "Chaque baie de serveurs de la grille est un projet. Cliquez pour l'inspecter." },
  explore: { en: "Inspect project", fr: "Inspecter le projet" },
  close: { en: "Close", fr: "Fermer" },
  highlights: { en: "Highlights", fr: "Points clés" },
  stack: { en: "Stack", fr: "Stack" },
  results: { en: "Facts", fr: "Chiffres" },
  journeyKicker: { en: "03 — Journey", fr: "03 — Parcours" },
  journeyTitle: { en: "From prépa to the SOC", fr: "De la prépa au SOC" },
  skillsKicker: { en: "04 — Skills", fr: "04 — Compétences" },
  skillsTitle: { en: "Arsenal", fr: "Arsenal" },
  certsTitle: { en: "Certifications", fr: "Certifications" },
  contactKicker: { en: "05 — Contact", fr: "05 — Contact" },
  contactTitle: { en: "Let's harden your detection together.", fr: "Renforçons ensemble votre détection." },
  contactText: { en: "Looking for a 6-month PFE internship from Jan/Feb 2027 in detection engineering, SOC/DFIR or DevSecOps.", fr: "Je recherche un stage de fin d'études de 6 mois dès janvier/février 2027 en ingénierie de détection, SOC/DFIR ou DevSecOps." },
  copy: { en: "Copy", fr: "Copier" },
  copied: { en: "Copied!", fr: "Copié !" },
  downloadCv: { en: "Download CV", fr: "Télécharger le CV" },
  cvEn: { en: "CV (English)", fr: "CV (anglais)" },
  cvFr: { en: "CV (French)", fr: "CV (français)" },
  sound: { en: "Sound", fr: "Son" },
  loading: { en: "Booting threat grid", fr: "Démarrage de la grille" },
  enter: { en: "Enter", fr: "Entrer" },
  footer: { en: "Designed & built for Youssef Bouaouina · React · Three.js · GSAP", fr: "Conçu et développé pour Youssef Bouaouina · React · Three.js · GSAP" },
  noWebgl: { en: "3D is unavailable on this device — showing the lightweight version.", fr: "La 3D n'est pas disponible sur cet appareil — version allégée affichée." },
} as const;

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (s: L) => string }
const LangCtx = createContext<Ctx | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "fr") return saved;
  } catch { /* storage blocked */ }
  return typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* ignore */ }
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (s: L) => s[lang] }), [lang, setLang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang(): Ctx {
  const c = useContext(LangCtx);
  if (!c) throw new Error("useLang outside LangProvider");
  return c;
}
