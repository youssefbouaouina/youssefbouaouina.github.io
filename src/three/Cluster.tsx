import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Project } from "../content/data";
import { sound } from "../lib/sound";
import { getUI, setUI, useUI } from "../lib/store";
import { glowTexture, rng, textSprite } from "./world";

interface Props { project: Project; index: number; position: THREE.Vector3; nodes: number; fontsReady: boolean }

const UNITS = 6; // rack units
const UNIT_H = 0.42;
const GAP = 0.12;
const W = 2.0, D = 1.3;
const ALERT = new THREE.Color("#ff3d6e");

/** One project = one server rack on the threat grid: wireframe units with blinking LEDs, a scanning beam,
 *  a rotating hexagonal shield and a label. Hover/focus switches the LEDs to "alert" and speeds the scan. */
export function Cluster({ project, index, position, nodes, fontsReady }: Props) {
  const group = useRef<THREE.Group>(null);
  const scan = useRef<THREE.Mesh>(null);
  const hex = useRef<THREE.Group>(null);
  const hovered = useUI((s) => s.hover === project.id);
  const focused = useUI((s) => s.focus === project.id);
  const color = useMemo(() => new THREE.Color(project.color), [project.color]);
  const totalH = UNITS * UNIT_H + (UNITS - 1) * GAP;

  const unitEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(W, UNIT_H, D)), []);
  const unitFill = useMemo(() => new THREE.BoxGeometry(W, UNIT_H, D), []);
  useEffect(() => () => { unitEdges.dispose(); unitFill.dispose(); }, [unitEdges, unitFill]);

  // LEDs on the front face of every unit
  const leds = useMemo(() => {
    const perUnit = Math.max(4, Math.min(10, Math.round(nodes / 8)));
    const r = rng(300 + index);
    const n = perUnit * UNITS;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const phase = new Float32Array(n);
    const rate = new Float32Array(n);
    for (let u = 0; u < UNITS; u++) {
      const y = -totalH / 2 + UNIT_H / 2 + u * (UNIT_H + GAP);
      for (let k = 0; k < perUnit; k++) {
        const i = u * perUnit + k;
        pos[i * 3] = -W / 2 + 0.25 + (k / (perUnit - 1)) * (W * 0.55);
        pos[i * 3 + 1] = y + (r() - 0.5) * 0.08;
        pos[i * 3 + 2] = D / 2 + 0.01;
        phase[i] = r() * Math.PI * 2;
        rate[i] = 1.5 + r() * 6;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return { geo, phase, rate, n };
  }, [nodes, index, totalH]);
  useEffect(() => () => leds.geo.dispose(), [leds]);

  const label = useMemo(() => (fontsReady ? textSprite(project.title, "#ffffff", 72, 700) : null), [project.title, fontsReady]);
  useEffect(() => () => label?.tex.dispose(), [label]);

  const tmp = useMemo(() => new THREE.Color(), []);
  const scale = useRef(1);
  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    const t = state.clock.elapsedTime;
    const active = hovered || focused;
    g.rotation.y += d * (active ? 0.45 : 0.15);
    const target = focused ? 1.2 : hovered ? 1.1 : 1;
    scale.current += (target - scale.current) * (1 - Math.exp(-d * 6));
    g.scale.setScalar(scale.current);
    if (scan.current) {
      const s = (Math.sin(t * (active ? 2.6 : 1.1) + index) + 1) / 2;
      scan.current.position.y = -totalH / 2 + s * totalH;
    }
    if (hex.current) hex.current.rotation.y -= d * (active ? 0.9 : 0.3);
    const col = leds.geo.attributes.color as THREE.BufferAttribute;
    for (let i = 0; i < leds.n; i++) {
      const on = Math.sin(t * leds.rate[i] + leds.phase[i]) > (active ? -0.2 : 0.35);
      tmp.copy(active && i % 3 === 0 ? ALERT : color).multiplyScalar(on ? 1.4 : 0.12);
      col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }
    col.needsUpdate = true;
  });

  const blocked = (e: ThreeEvent<PointerEvent | MouseEvent>) => !!(e.nativeEvent.target as Element | null)?.closest?.("[data-ui]");
  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (blocked(e)) return;
    if (getUI().hover !== project.id) { setUI({ hover: project.id }); sound.blip(520 + index * 60, 0.08, 0.05); }
    document.body.classList.add("hovering-3d");
  };
  const out = () => {
    if (getUI().hover === project.id) setUI({ hover: null });
    document.body.classList.remove("hovering-3d");
  };
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (blocked(e) || getUI().focus) return;
    sound.whoosh();
    setUI({ focus: project.id });
  };

  const active = hovered || focused;
  return (
    <group position={position}>
      <group ref={group}>
        {Array.from({ length: UNITS }, (_, u) => {
          const y = -totalH / 2 + UNIT_H / 2 + u * (UNIT_H + GAP);
          return (
            <group key={u} position={[0, y, 0]}>
              <lineSegments geometry={unitEdges}>
                <lineBasicMaterial color={color} transparent opacity={active ? 0.95 : 0.7} toneMapped={false} />
              </lineSegments>
              <mesh geometry={unitFill}>
                <meshBasicMaterial color={color} transparent opacity={active ? 0.12 : 0.06} depthWrite={false} toneMapped={false} />
              </mesh>
            </group>
          );
        })}
        <points geometry={leds.geo}>
          <pointsMaterial map={glowTexture()} vertexColors size={0.22} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </points>
        {/* scanning beam */}
        <mesh ref={scan} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[W * 1.5, D * 1.6]} />
          <meshBasicMaterial color={color} transparent opacity={0.22} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
        {/* hexagonal shield */}
        <group ref={hex}>
          {[-totalH / 2 - 0.25, totalH / 2 + 0.25].map((y, i) => (
            <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2.3, 0.02, 6, 6]} />
              <meshBasicMaterial color={color} transparent opacity={0.8} toneMapped={false} />
            </mesh>
          ))}
          <mesh>
            <cylinderGeometry args={[2.3, 2.3, totalH + 0.5, 6, 1, true]} />
            <meshBasicMaterial color={color} wireframe transparent opacity={active ? 0.35 : 0.14} toneMapped={false} />
          </mesh>
        </group>
      </group>
      {label && (
        <sprite position={[0, totalH / 2 + 1.1, 0]} scale={[label.aspect * 0.55, 0.55, 1]}>
          <spriteMaterial map={label.tex} transparent depthWrite={false} opacity={active ? 1 : 0.85} />
        </sprite>
      )}
      <mesh onPointerOver={over} onPointerOut={out} onClick={click}>
        <cylinderGeometry args={[2.6, 2.6, totalH + 1.4, 12]} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  );
}
