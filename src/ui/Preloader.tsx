import { useEffect, useRef, useState } from "react";
import { ui, useLang } from "../content/i18n";
import { gsap } from "../lib/anim";
import { prefersReducedMotion } from "../lib/device";
import { getUI, setUI } from "../lib/store";

const BOOT = [
  "mount evidence store (SHA-256 manifests)",
  "load sigma ruleset → SQL",
  "compile yara rules",
  "sync MITRE ATT&CK (offline)",
  "enroll endpoints: windows · linux · docker",
  "arm threat grid",
];

/** Terminal "boot" screen: boot log lines + counting percentage, then a curtain wipe. Waits for the WebGL scene. */
export function Preloader({ webgl }: { webgl: boolean }) {
  const { t } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const counter = { v: 0 };
    const minTime = reduced ? 0.4 : 2.4;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      const tl = gsap.timeline({ onComplete: () => { setGone(true); } });
      tl.to(counter, { v: 100, duration: 0.4, ease: "power2.out", onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)); } })
        .to(".pre-inner", { opacity: 0, y: -30, duration: 0.5, ease: "power3.in" })
        .call(() => setUI({ entered: true }))
        .to(".pre-curtain", { scaleY: 0, transformOrigin: "top", duration: 0.9, ease: "expo.inOut", stagger: 0.06 }, "<0.1")
        .to(root.current, { autoAlpha: 0, duration: 0.2 });
    };
    // count to 90% over minTime, then wait for the scene
    const tw = gsap.to(counter, {
      v: 90, duration: minTime, ease: "power1.inOut",
      onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)); },
      onComplete: () => {
        const wait = () => (getUI().sceneReady || !webgl ? finish() : window.setTimeout(wait, 100));
        wait();
      },
    });
    const safety = window.setTimeout(finish, 9000); // never block the site
    return () => { tw.kill(); window.clearTimeout(safety); };
  }, [webgl]);

  if (gone) return null;
  return (
    <div className="preloader" ref={root} aria-live="polite">
      <div className="pre-curtains">
        {Array.from({ length: 5 }, (_, i) => <div key={i} className="pre-curtain" />)}
      </div>
      <div className="pre-inner">
        <ol className="pre-term" aria-hidden="true">
          {BOOT.map((l, i) => (
            <li key={i} style={{ animationDelay: `${0.15 + i * 0.32}s` }}><span className="ok">[ OK ]</span> {l}</li>
          ))}
        </ol>
        <div className="pre-count"><span ref={num}>0</span><small>%</small></div>
        <div className="pre-label">{t(ui.loading)}<span className="dots" /></div>
        <div className="pre-name">YOUSSEF BOUAOUINA</div>
      </div>
    </div>
  );
}
