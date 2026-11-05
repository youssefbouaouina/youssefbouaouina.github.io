import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { sphereSkills } from "../content/data";
import { live } from "../lib/store";
import { Graph } from "./Graph";
import { CORE_POS, knnEdges, rng, SKILLS_POS, textSprite, TIMELINE_Z } from "./world";

const PALETTE = ["#2dffa6", "#9dffd6", "#00c2ff", "#b6ff3d", "#ffb020", "#d8fff0"];

/** Skills radar: tilted scope with range rings, a rotating sweep that lights up each skill as it passes,
 *  an expanding ping ring and certification blips on the outer ring. */
export function SkillSphere({ fontsReady, certCount }: { fontsReady: boolean; certCount: number }) {
  const scope = useRef<THREE.Group>(null);
  const sweep = useRef<THREE.Mesh>(null);
  const ping = useRef<THREE.Mesh>(null);
  const mats = useRef<(THREE.SpriteMaterial | null)[]>([]);
  const blips = useRef<THREE.Group>(null);
  const R = 6.4;
  const labels = useMemo(() => {
    if (!fontsReady) return [];
    const rings = [2.3, 3.9, 5.5];
    return sphereSkills.map((s, i) => {
      const ring = rings[i % rings.length];
      const a = (i / sphereSkills.length) * Math.PI * 2 * 3 + (i % 3) * 0.7;
      const ang = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const sp = textSprite(s, PALETTE[i % PALETTE.length], 56, 600);
      return { ang, pos: new THREE.Vector3(Math.cos(ang) * ring, Math.sin(ang) * ring, 0.35), ...sp };
    });
  }, [fontsReady]);
  useEffect(() => () => labels.forEach((l) => l.tex.dispose()), [labels]);

  const cross = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([-R, 0, 0, R, 0, 0, 0, -R, 0, 0, R, 0], 3));
    return g;
  }, []);
  useEffect(() => () => cross.dispose(), [cross]);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const t = state.clock.elapsedTime;
    const sweepAng = (t * 1.1) % (Math.PI * 2);
    if (sweep.current) sweep.current.rotation.z = sweepAng - 0.7;
    if (scope.current) scope.current.rotation.y += ((live.px * 0.25) - scope.current.rotation.y) * (1 - Math.exp(-d * 2));
    if (ping.current) {
      const k = (t * 0.45) % 1;
      ping.current.scale.setScalar(0.05 + k);
      (ping.current.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - k);
    }
    labels.forEach((l, i) => {
      const m = mats.current[i];
      if (!m) return;
      const behind = (((sweepAng - l.ang) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); // radians since the sweep passed
      m.opacity = 0.35 + 0.65 * Math.exp(-behind * 1.4);
    });
    if (blips.current) blips.current.children.forEach((c, i) => { c.rotation.y += d * 2; c.scale.setScalar(1 + Math.sin(t * 3 + i) * 0.25); });
  });

  return (
    <group position={SKILLS_POS}>
      <group ref={scope} rotation={[-0.55, 0, 0]} scale={0.78}>
        {[1.6, 3.2, 4.8, R].map((r, i) => (
          <mesh key={i}>
            <ringGeometry args={[r - 0.02, r + 0.02, 128]} />
            <meshBasicMaterial color="#2dffa6" transparent opacity={i === 3 ? 0.7 : 0.3} side={THREE.DoubleSide} toneMapped={false} />
          </mesh>
        ))}
        <lineSegments geometry={cross}>
          <lineBasicMaterial color="#2dffa6" transparent opacity={0.25} />
        </lineSegments>
        <mesh ref={sweep}>
          <circleGeometry args={[R, 48, 0, 0.7]} />
          <meshBasicMaterial color="#2dffa6" transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
        <mesh ref={ping}>
          <ringGeometry args={[R - 0.06, R, 128]} />
          <meshBasicMaterial color="#9dffd6" transparent opacity={0.6} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
        </mesh>
        {labels.map((l, i) => (
          <sprite key={i} position={l.pos} scale={[l.aspect * 0.42, 0.42, 1]}>
            <spriteMaterial ref={(m) => { mats.current[i] = m; }} map={l.tex} transparent depthWrite={false} />
          </sprite>
        ))}
        <group ref={blips}>
          {Array.from({ length: certCount }, (_, i) => {
            const a = (i / Math.max(1, certCount)) * Math.PI * 2 + 0.4;
            return (
              <mesh key={i} position={[Math.cos(a) * (R + 0.6), Math.sin(a) * (R + 0.6), 0]}>
                <octahedronGeometry args={[0.3, 0]} />
                <meshBasicMaterial color={PALETTE[(i + 2) % PALETTE.length]} wireframe toneMapped={false} />
              </mesh>
            );
          })}
        </group>
      </group>
    </group>
  );
}

/** Journey spine: five milestones connected by a light path; the last one (PFE 2027) pulses. */
export function TimelineSpine() {
  const nodes = useMemo(() => [-8, -4, 0, 4, 8].map((x, i) => new THREE.Vector3(x, Math.sin(i * 1.3) * 0.8, TIMELINE_Z)), []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(nodes), [nodes]);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 120, 0.035, 8, false), [curve]);
  const runner = useRef<THREE.Mesh>(null);
  const last = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (runner.current) runner.current.position.copy(curve.getPointAt((t * 0.12) % 1));
    if (last.current) last.current.scale.setScalar(1 + Math.sin(t * 3) * 0.25);
  });
  return (
    <group>
      <mesh geometry={tube}>
        <meshBasicMaterial color="#9dffd6" transparent opacity={0.6} toneMapped={false} />
      </mesh>
      {nodes.map((p, i) => (
        <mesh key={i} position={p} ref={i === nodes.length - 1 ? last : undefined}>
          <sphereGeometry args={[i === nodes.length - 1 ? 0.45 : 0.3, 24, 24]} />
          <meshBasicMaterial color={i === nodes.length - 1 ? "#ff3d6e" : "#2dffa6"} toneMapped={false} />
        </mesh>
      ))}
      <mesh ref={runner}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Final destination: a hexagonal shield core — rotating hex prism, nested hex rings and its own mini-network. */
export function Core({ nodes }: { nodes: number }) {
  const g = useRef<THREE.Group>(null);
  const heart = useRef<THREE.Mesh>(null);
  const prism = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const { points, edges } = useMemo(() => {
    const r = rng(77);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < nodes; i++) {
      const u = r() * 2 - 1, th = r() * Math.PI * 2, rad = 3.6 + r() * 3.4, s = Math.sqrt(1 - u * u);
      pts.push(new THREE.Vector3(Math.cos(th) * s * rad, u * rad, Math.sin(th) * s * rad));
    }
    return { points: pts, edges: knnEdges(pts, 3, 3.2) };
  }, [nodes]);
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(dt, 0.05);
    if (g.current) g.current.rotation.y += d * 0.1;
    if (heart.current) { heart.current.rotation.y += d * 1.2; heart.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.12); }
    if (prism.current) prism.current.rotation.y -= d * 0.35;
    if (rings.current) rings.current.children.forEach((c, i) => { c.rotation.z += d * (0.3 + i * 0.15) * (i % 2 ? -1 : 1); });
  });
  return (
    <group position={CORE_POS}>
      <group ref={g}>
        <Graph points={points} edges={edges} color="#1fbf86" nodeSize={0.35} lineOpacity={0.25} pulses={Math.round(nodes / 2)} pulseSpeed={0.8} pulseSize={0.35} pulseColor="#9dffd6" seed={5} />
      </group>
      <mesh ref={heart}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshBasicMaterial color="#2dffa6" transparent opacity={0.9} toneMapped={false} />
      </mesh>
      <mesh ref={prism}>
        <cylinderGeometry args={[2, 2, 3.2, 6, 2, true]} />
        <meshBasicMaterial color="#00c2ff" wireframe transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <group ref={rings}>
        {[2.9, 3.5, 4.1].map((R, i) => (
          <mesh key={i} rotation={[Math.PI / 2 + (i - 1) * 0.35, 0, 0]}>
            <torusGeometry args={[R, 0.025, 6, 6]} />
            <meshBasicMaterial color={["#2dffa6", "#ff3d6e", "#ffb020"][i]} transparent opacity={0.75} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
