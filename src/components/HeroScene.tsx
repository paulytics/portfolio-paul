import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "./site/theme";

const SIGNAL = new THREE.Color("#e2622f");
const PAPER = new THREE.Color("#f6f2ea");
const INK = new THREE.Color("#3a352f");

/** A rolling field of points: a "data terrain" that ripples under the pointer. */
function Terrain({ cols, rows, light }: { cols: number; rows: number; light: boolean }) {
  const ref = useRef<THREE.Points>(null!);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const sep = 0.2;
  const count = cols * rows;

  const [positions, colors, base] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const b = new Float32Array(count * 2);
    const c = new THREE.Color();
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        const x = (i - cols / 2) * sep;
        const z = (j - rows / 2) * sep;
        pos[k * 3] = x;
        pos[k * 3 + 2] = z;
        b[k * 2] = x;
        b[k * 2 + 1] = z;
        // far rows fade toward paper, near rows glow signal
        const depth = j / rows;
        c.copy(light ? INK : PAPER).lerp(SIGNAL, Math.pow(depth, 1.4));
        // additive glow fades with depth on dark; on light, colours stay solid
        const fade = light ? 1 : 0.25 + depth * 0.75;
        col[k * 3] = c.r * fade;
        col[k * 3 + 1] = c.g * fade;
        col[k * 3 + 2] = c.b * fade;
      }
    }
    return [pos, col, b];
  }, [cols, rows, count, light]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const p = pointer.current;
    p.x += (p.tx - p.x) * 0.05;
    p.y += (p.ty - p.y) * 0.05;
    const mx = p.x * (cols * sep) * 0.45;
    const mz = p.y * (rows * sep) * 0.5;
    const attr = ref.current.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let k = 0; k < count; k++) {
      const x = base[k * 2]!;
      const z = base[k * 2 + 1]!;
      const dx = x - mx;
      const dz = z - mz;
      const d2 = dx * dx + dz * dz;
      const ripple = Math.sin(Math.sqrt(d2) * 3 - t * 3) * Math.exp(-d2 * 0.25) * 0.35;
      arr[k * 3 + 1] =
        Math.sin(x * 0.55 + t * 0.6) * 0.32 +
        Math.cos(z * 0.8 + t * 0.45) * 0.24 +
        Math.sin((x + z) * 0.3 + t * 0.3) * 0.2 +
        ripple;
    }
    attr.needsUpdate = true;
    ref.current.rotation.y = p.x * 0.08;
  });

  return (
    <points ref={ref} position={[0, -1.2, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        vertexColors
        transparent
        opacity={light ? 0.75 : 0.9}
        sizeAttenuation
        depthWrite={false}
        blending={light ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  const light = useTheme().theme === "light";
  const [dims, setDims] = useState<{ cols: number; rows: number } | null>(null);

  useEffect(() => {
    const small = window.innerWidth < 768;
    setDims(small ? { cols: 60, rows: 36 } : { cols: 96, rows: 46 });
  }, []);

  if (!dims) return null;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 1.4, 6], fov: 50 }}
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => camera.lookAt(0, -0.6, 0)}
      >
        <fog attach="fog" args={[light ? "#fcfaf6" : "#1d1b18", 4, 13]} />
        <Terrain key={light ? "l" : "d"} cols={dims.cols} rows={dims.rows} light={light} />
      </Canvas>
    </div>
  );
}
