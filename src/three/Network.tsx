import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Graph } from "./Graph";
import { clusterPos, CORE_POS, glowTexture, knnEdges, rng, SKILLS_POS, TIMELINE_Z, WORLD_Z_MAX, WORLD_Z_MIN } from "./world";

export const FLOOR_Y = -5;

/** The threat grid: glowing floor grid with a travelling sweep, network links between the racks carrying
 *  green traffic and red "attack" packets, light pylons under each rack, and data rain on both sides. */
export function Network({ count, pulses }: { count: number; pulses: number }) {
  // ---- floor grid ----
  const grid = useMemo(() => {
    const lines: number[] = [];
    const X = 48, step = 3;
    for (let x = -X; x <= X; x += step) lines.push(x, FLOOR_Y, WORLD_Z_MAX, x, FLOOR_Y, WORLD_Z_MIN);
    for (let z = WORLD_Z_MAX; z >= WORLD_Z_MIN; z -= step) lines.push(-X, FLOOR_Y, z, X, FLOOR_Y, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3));
    return g;
  }, []);
  useEffect(() => () => grid.dispose(), [grid]);

  // ---- network topology: rack anchors + relays down the corridor + scattered floor nodes ----
  const { points, edges, pylons } = useMemo(() => {
    const r = rng(7);
    const pts: THREE.Vector3[] = [];
    const anchors = clusterPos.map((c) => new THREE.Vector3(c.x, FLOOR_Y, c.z));
    pts.push(...anchors);
    for (let z = WORLD_Z_MAX - 4; z > WORLD_Z_MIN; z -= 7) pts.push(new THREE.Vector3((r() - 0.5) * 3, FLOOR_Y, z));
    for (const p of [new THREE.Vector3(0, FLOOR_Y, TIMELINE_Z), new THREE.Vector3(-5, FLOOR_Y, SKILLS_POS.z), new THREE.Vector3(0, FLOOR_Y, CORE_POS.z)]) pts.push(p);
    const extra = Math.max(20, Math.round(count / 4));
    for (let i = 0; i < extra; i++) {
      const side = r() > 0.5 ? 1 : -1;
      pts.push(new THREE.Vector3(side * (8 + r() * 30), FLOOR_Y, WORLD_Z_MAX - r() * (WORLD_Z_MAX - WORLD_Z_MIN)));
    }
    const e = knnEdges(pts, 3, 16);
    const py: number[] = [];
    clusterPos.forEach((c) => py.push(c.x, FLOOR_Y, c.z, c.x, c.y - 1.8, c.z));
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.Float32BufferAttribute(py, 3));
    return { points: pts, edges: e, pylons: pg };
  }, [count]);
  useEffect(() => () => pylons.dispose(), [pylons]);

  const sweep = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (sweep.current) {
      const span = WORLD_Z_MAX - WORLD_Z_MIN;
      sweep.current.position.z = WORLD_Z_MAX - ((state.clock.elapsedTime * 9) % span);
    }
  });

  return (
    <group>
      <lineSegments geometry={grid}>
        <lineBasicMaterial color="#0f6b4c" transparent opacity={0.32} depthWrite={false} />
      </lineSegments>
      <mesh ref={sweep} position={[0, FLOOR_Y + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[96, 1.6]} />
        <meshBasicMaterial color="#2dffa6" transparent opacity={0.16} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <lineSegments geometry={pylons}>
        <lineBasicMaterial color="#2dffa6" transparent opacity={0.45} toneMapped={false} />
      </lineSegments>
      <Graph points={points} edges={edges} color="#1fbf86" nodeSize={0.5} lineOpacity={0.3} pulses={pulses} pulseSpeed={0.6} pulseSize={0.45} pulseColor="#9dffd6" seed={11} />
      {/* attack traffic: few, fast, red */}
      <Graph points={points} edges={edges} color="#000000" nodeSize={0.001} lineOpacity={0} pulses={Math.max(6, Math.round(pulses / 6))} pulseSpeed={1.4} pulseSize={0.6} pulseColor="#ff3d6e" seed={29} />
      <DataRain count={Math.round(count * 2.5)} />
    </group>
  );
}

/** Falling glyph-like particles in columns on both sides of the corridor. */
function DataRain({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const data = useMemo(() => {
    const r = rng(17);
    const cols = Math.max(30, Math.round(count / 12));
    const colPos: [number, number][] = [];
    for (let c = 0; c < cols; c++) {
      const side = c % 2 ? 1 : -1;
      colPos.push([side * (13 + r() * 26), WORLD_Z_MAX - r() * (WORLD_Z_MAX - WORLD_Z_MIN)]);
    }
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    const a = new THREE.Color("#2dffa6"), b = new THREE.Color("#00c2ff"), tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const [x, z] = colPos[i % cols];
      pos[i * 3] = x; pos[i * 3 + 1] = FLOOR_Y + r() * 26; pos[i * 3 + 2] = z;
      speed[i] = 2 + r() * 5;
      tmp.copy(a).lerp(b, r() * 0.6).multiplyScalar(0.35 + r() * 0.65);
      tmp.toArray(col, i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return { geo, speed };
  }, [count]);
  useEffect(() => () => data.geo.dispose(), [data]);
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const p = data.geo.attributes.position as THREE.BufferAttribute;
    const arr = p.array as Float32Array;
    for (let i = 0; i < data.speed.length; i++) {
      let y = arr[i * 3 + 1] - data.speed[i] * d;
      if (y < FLOOR_Y) y += 26;
      arr[i * 3 + 1] = y;
    }
    p.needsUpdate = true;
  });
  return (
    <points ref={ref} geometry={data.geo} frustumCulled={false}>
      <pointsMaterial map={glowTexture()} vertexColors size={0.22} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/** Distant dust, slowly rotating. */
export function Starfield({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const r = rng(3);
    const arr = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color("#3dffb0"), c2 = new THREE.Color("#1fa8ff"), c3 = new THREE.Color("#d8fff0"), tmp = new THREE.Color();
    const midZ = (WORLD_Z_MAX + WORLD_Z_MIN) / 2;
    for (let i = 0; i < count; i++) {
      const u = r() * 2 - 1, th = r() * Math.PI * 2, rad = 60 + r() * 160;
      const s = Math.sqrt(1 - u * u);
      arr[i * 3] = Math.cos(th) * s * rad;
      arr[i * 3 + 1] = Math.abs(u) * rad * 0.7; // keep dust above the floor
      arr[i * 3 + 2] = midZ + Math.sin(th) * s * rad * 1.4;
      const k = r();
      tmp.copy(k < 0.33 ? c1 : k < 0.66 ? c2 : c3).multiplyScalar(0.7);
      tmp.toArray(col, i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.003; });
  return (
    <points ref={ref} geometry={geo} frustumCulled={false}>
      <pointsMaterial map={glowTexture()} vertexColors size={0.7} sizeAttenuation transparent depthWrite={false} fog={false} blending={THREE.AdditiveBlending} opacity={0.8} />
    </points>
  );
}
