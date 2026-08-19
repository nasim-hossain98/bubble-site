"use client";

import { useRef, useMemo, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ── Detect mobile + WebGL support ── */
function isMobileDevice() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 768px)").matches;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/* ── Torus Knot (central hero object) ── */
function HeroTorusKnot() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.15;
    ref.current.rotation.y = t * 0.25;
    const pulse = 1 + Math.sin(t * 0.8) * 0.04;
    ref.current.scale.setScalar(pulse);
    // Gentle floating
    ref.current.position.y = Math.sin(t * 0.6) * 0.3;
  });

  const segments = isMobileDevice() ? 64 : 128;
  const radialSegments = isMobileDevice() ? 16 : 32;

  return (
    <mesh ref={ref} scale={1.6}>
      <torusKnotGeometry args={[1, 0.35, segments, radialSegments, 2, 3]} />
      <meshStandardMaterial
        color="#8b5cf6"
        emissive="#8b5cf6"
        emissiveIntensity={0.6}
        roughness={0.15}
        metalness={0.8}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
}

/* ── Orbiting particles ── */
function ParticleField({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const data = useMemo(() => {
    const positions: THREE.Vector3[] = [];
    const speeds: number[] = [];
    const radii: number[] = [];
    const phases: number[] = [];

    for (let i = 0; i < count; i++) {
      const theta = Math.acos(2 * Math.random() - 1);
      const phi = Math.random() * Math.PI * 2;
      const radius = 3 + Math.random() * 4;
      positions.push(
        new THREE.Vector3(
          Math.sin(theta) * Math.cos(phi) * radius,
          Math.sin(theta) * Math.sin(phi) * radius,
          Math.cos(theta) * radius
        )
      );
      speeds.push(0.3 + Math.random() * 0.7);
      radii.push(radius);
      phases.push(Math.random() * Math.PI * 2);
    }
    return { positions, speeds, radii, phases };
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colors = useMemo(
    () => [
      new THREE.Color("#06b6d4"), // cyan
      new THREE.Color("#f59e0b"), // gold
      new THREE.Color("#8b5cf6"), // purple
    ],
    []
  );

  // Mouse tracking
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const mx = mouseRef.current.x * 0.5;
    const my = mouseRef.current.y * 0.5;

    for (let i = 0; i < count; i++) {
      const angle = t * data.speeds[i] * 0.3 + data.phases[i];
      const r = data.radii[i];

      dummy.position.set(
        data.positions[i].x * Math.cos(angle) -
          data.positions[i].z * Math.sin(angle) +
          mx,
        data.positions[i].y + my + Math.sin(t * 0.5 + data.phases[i]) * 0.3,
        data.positions[i].x * Math.sin(angle) +
          data.positions[i].z * Math.cos(angle)
      );

      const s = 0.03 + Math.sin(t + i) * 0.015;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, colors[i % 3]);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor)
      meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial toneMapped={false} />
    </instancedMesh>
  );
}

/* ── Mouse-reactive camera ── */
function CameraRig() {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    camera.position.x +=
      (mouseRef.current.x * 0.6 - camera.position.x) * 0.02;
    camera.position.y +=
      (mouseRef.current.y * 0.4 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ── CSS animated fallback (always renders as base layer) ── */
function CSSFallback() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#050508]">
      <div className="absolute" style={{ top: "20%", left: "50%", transform: "translateX(-50%)" }}>
        <div
          className="w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 70%)",
            animation: "float 6s ease-in-out infinite",
          }}
        />
      </div>
      <div className="absolute" style={{ top: "55%", left: "30%" }}>
        <div
          className="w-[350px] h-[350px] rounded-full blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.25) 0%, transparent 70%)",
            animation: "float 8s ease-in-out infinite 1s",
          }}
        />
      </div>
      <div className="absolute" style={{ top: "35%", right: "20%" }}>
        <div
          className="w-[250px] h-[250px] rounded-full blur-[80px]"
          style={{
            background: "radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)",
            animation: "float 7s ease-in-out infinite 0.5s",
          }}
        />
      </div>
    </div>
  );
}

/* ── Three.js scene (inside Canvas) ── */
function Scene() {
  const mobile = isMobileDevice();
  const particleCount = mobile ? 40 : 80;

  return (
    <>
      {/* Lighting — no external HDR needed */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-4, 2, 4]} intensity={1.5} color="#8b5cf6" distance={15} />
      <pointLight position={[4, -2, -4]} intensity={0.8} color="#06b6d4" distance={15} />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#f59e0b" distance={12} />

      <CameraRig />
      <HeroTorusKnot />
      <ParticleField count={particleCount} />
    </>
  );
}

/* ── Main export ── */
export default function BubbleScene() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(detectWebGL());
  }, []);

  return (
    <div className="absolute inset-0 z-0">
      {/* CSS fallback — always visible as base layer */}
      <CSSFallback />

      {/* 3D Canvas — only mounts if WebGL is available */}
      {ready && (
        <div className="absolute inset-0 z-[1]">
          <Canvas
            camera={{ position: [0, 0, 6], fov: 45 }}
            dpr={isMobileDevice() ? [1, 1] : [1, 1.5]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              failIfMajorPerformanceCaveat: false,
            }}
            style={{ background: "transparent" }}
          >
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
