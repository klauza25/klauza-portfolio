"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Float, Grid, Line, RoundedBox, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

const ACCENT = "#fb6b35";
const CYAN = "#22d3ee";
const LIME = "#6ee7b7";

function makeTexture(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D indisponible");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { ctx, texture };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawPhone(ctx: CanvasRenderingContext2D, t: number) {
  const W = 360;
  const H = 720;
  ctx.fillStyle = "#070b12";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#0d1420";
  ctx.fillRect(0, 0, W, 108);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(24, 34, 28, 28);
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText("Mon App", 62, 56);
  ctx.fillStyle = "#64748b";
  ctx.font = "14px sans-serif";
  ctx.fillText("Bonjour 👋", 24, 148);

  const pulse = (Math.sin(t * 1.5) + 1) / 2;
  const cards = [
    { title: "Tableau de bord", sub: "Vue d'ensemble", color: ACCENT },
    { title: "Nouvelles demandes", sub: "12 à traiter", color: CYAN },
    { title: "Statistiques", sub: "Mise à jour temps réel", color: LIME },
  ];
  cards.forEach((card, i) => {
    const y = 178 + i * 128;
    ctx.fillStyle = "#111a27";
    roundRect(ctx, 20, y, 320, 108, 18);
    ctx.fill();
    ctx.strokeStyle = i === 0 ? card.color : "#1f2b3a";
    ctx.lineWidth = i === 0 ? 2 + pulse * 2 : 1;
    ctx.stroke();
    ctx.fillStyle = card.color;
    roundRect(ctx, 36, y + 20, 44, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#e5e7eb";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(card.title, 96, y + 40);
    ctx.fillStyle = "#8b98a8";
    ctx.font = "14px sans-serif";
    ctx.fillText(card.sub, 96, y + 66);
  });

  ctx.fillStyle = "#0d1420";
  ctx.fillRect(0, 662, W, 58);
  ["Accueil", "Données", "Profil"].forEach((label, i) => {
    ctx.fillStyle = i === 0 ? ACCENT : "#64748b";
    ctx.beginPath();
    ctx.arc(60 + i * 120, 690, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "11px sans-serif";
    ctx.fillText(label, 43 + i * 120, 714);
  });
}

function drawTablet(ctx: CanvasRenderingContext2D, t: number) {
  const W = 800;
  const H = 560;
  ctx.fillStyle = "#080d15";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#0e1622";
  ctx.fillRect(0, 0, W, 74);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(22, 24, 22, 22);
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("Mon App · Tablet", 56, 42);
  ctx.fillStyle = "#64748b";
  ctx.font = "13px sans-serif";
  ctx.fillText("Vue 2 colonnes", 640, 42);

  const pulse = (Math.sin(t * 1.5) + 1) / 2;
  for (let i = 0; i < 4; i++) {
    const x = 28 + (i % 2) * 380;
    const y = 102 + Math.floor(i / 2) * 190;
    ctx.fillStyle = "#111a27";
    roundRect(ctx, x, y, 356, 166, 16);
    ctx.fill();
    ctx.strokeStyle = i === 0 ? ACCENT : "#1f2b3a";
    ctx.lineWidth = i === 0 ? 2 + pulse * 2 : 1;
    ctx.stroke();
    ctx.fillStyle = [ACCENT, CYAN, LIME, "#fbbf24"][i];
    ctx.fillRect(x + 20, y + 20, 34, 34);
    ctx.fillStyle = "#e5e7eb";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText(["Activité", "Utilisateurs", "Revenus", "Objectifs"][i], x + 68, y + 40);
    ctx.fillStyle = "#8b98a8";
    ctx.font = "13px sans-serif";
    ctx.fillText(["+18% cette semaine", "1 248 connectés", "72% de l'objectif", "4 sur 6 atteints"][i], x + 20, y + 92);
    for (let b = 0; b < 8; b++) {
      const h = 20 + ((b * 13 + i * 7) % 46);
      ctx.fillStyle = [ACCENT, CYAN, LIME, "#fbbf24"][i];
      ctx.globalAlpha = 0.35 + (b / 8) * 0.5;
      ctx.fillRect(x + 20 + b * 40, y + 146 - h, 26, h);
    }
    ctx.globalAlpha = 1;
  }
}

function drawDesktop(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1200;
  const H = 700;
  ctx.fillStyle = "#070b12";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#0c131e";
  ctx.fillRect(0, 0, 210, H);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(26, 30, 26, 26);
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 19px sans-serif";
  ctx.fillText("Mon App", 62, 50);
  ["Vue d'ensemble", "Projets", "Utilisateurs", "Rapports", "Réglages"].forEach((label, i) => {
    ctx.fillStyle = i === 0 ? ACCENT : "#64748b";
    roundRect(ctx, 16, 110 + i * 52, 180, 40, 10);
    ctx.fill();
    ctx.fillStyle = i === 0 ? "#fff" : "#94a3b8";
    ctx.font = "15px sans-serif";
    ctx.fillText(label, 34, 136 + i * 52);
  });

  ctx.fillStyle = "#0e1622";
  ctx.fillRect(210, 0, W - 210, 72);
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("Tableau de bord", 242, 44);
  ctx.fillStyle = "#64748b";
  ctx.font = "13px sans-serif";
  ctx.fillText("Responsive · Web", 1030, 44);

  const pulse = (Math.sin(t * 1.5) + 1) / 2;
  const stats = [
    { label: "Utilisateurs", value: "12 480", color: ACCENT },
    { label: "Sessions", value: "38 210", color: CYAN },
    { label: "Conversion", value: "72,4 %", color: LIME },
    { label: "Latence", value: "42 ms", color: "#fbbf24" },
  ];
  stats.forEach((stat, i) => {
    const x = 240 + i * 232;
    ctx.fillStyle = "#111a27";
    roundRect(ctx, x, 100, 212, 118, 14);
    ctx.fill();
    ctx.strokeStyle = i === 0 ? stat.color : "#1f2b3a";
    ctx.lineWidth = i === 0 ? 2 + pulse * 2 : 1;
    ctx.stroke();
    ctx.fillStyle = "#8b98a8";
    ctx.font = "13px sans-serif";
    ctx.fillText(stat.label, x + 18, 132);
    ctx.fillStyle = stat.color;
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(stat.value, x + 18, 180);
  });

  ctx.fillStyle = "#111a27";
  roundRect(ctx, 240, 240, 690, 400, 16);
  ctx.fill();
  ctx.strokeStyle = "#1f2b3a";
  ctx.stroke();
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 17px sans-serif";
  ctx.fillText("Activité en temps réel", 264, 278);

  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const x = 264 + i * 10.5;
    const y = 560 - (Math.sin(i * 0.28 + t * 0.9) * 60 + Math.cos(i * 0.11) * 45 + 90);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = ACCENT;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#111a27";
  roundRect(ctx, 954, 240, 224, 400, 16);
  ctx.fill();
  ctx.strokeStyle = "#1f2b3a";
  ctx.stroke();
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("Détails", 976, 274);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = "#1a2534";
    roundRect(ctx, 976, 300 + i * 52, 180, 36, 8);
    ctx.fill();
    ctx.fillStyle = i % 2 ? CYAN : LIME;
    ctx.fillRect(986, 312 + i * 52, 10, 12);
  }
}

function Screen({ texture, width, height, z = 0.04 }: { texture: THREE.Texture; width: number; height: number; z?: number }) {
  return (
    <mesh position={[0, 0, z]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} toneMapped={false} transparent />
    </mesh>
  );
}

function DeviceLabel({ label, position, color }: { label: string; position: [number, number, number]; color: string }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 300;
    canvas.height = 100;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D indisponible");
    ctx.fillStyle = "rgba(7,11,17,0.85)";
    roundRect(ctx, 4, 4, 292, 92, 20);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = "bold 42px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 150, 52);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [label, color]);

  return (
    <mesh position={position}>
      <planeGeometry args={[1.05, 0.35]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

function Phone() {
  const { ctx, texture } = useMemo(() => makeTexture(360, 720), []);
  useFrame((state) => {
    drawPhone(ctx, state.clock.elapsedTime);
    texture.needsUpdate = true;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.06} floatIntensity={0.22}>
      <group position={[-2.85, -0.15, 1.1]} rotation={[0, 0.3, -0.05]}>
        <RoundedBox args={[1.16, 2.32, 0.1]} radius={0.14} smoothness={5} castShadow>
          <meshPhysicalMaterial color="#121820" metalness={0.85} roughness={0.22} clearcoat={1} />
          <Edges color="#2a3442" threshold={15} />
        </RoundedBox>
        <Screen texture={texture} width={1.04} height={2.18} z={0.055} />
        <mesh position={[0, 1.04, 0.058]}>
          <boxGeometry args={[0.28, 0.045, 0.01]} />
          <meshBasicMaterial color="#05070b" />
        </mesh>
        <DeviceLabel label="MOBILE" position={[0, -1.5, 0.1]} color={ACCENT} />
      </group>
    </Float>
  );
}

function Tablet() {
  const { ctx, texture } = useMemo(() => makeTexture(800, 560), []);
  useFrame((state) => {
    drawTablet(ctx, state.clock.elapsedTime);
    texture.needsUpdate = true;
  });

  return (
    <Float speed={0.9} rotationIntensity={0.05} floatIntensity={0.18}>
      <group position={[0, -0.05, 0]} rotation={[0, -0.08, 0]}>
        <RoundedBox args={[2.6, 1.85, 0.11]} radius={0.09} smoothness={5} castShadow>
          <meshPhysicalMaterial color="#121820" metalness={0.85} roughness={0.22} clearcoat={1} />
          <Edges color="#2a3442" threshold={15} />
        </RoundedBox>
        <Screen texture={texture} width={2.44} height={1.69} z={0.06} />
        <DeviceLabel label="TABLETTE" position={[0, -1.2, 0.1]} color={CYAN} />
      </group>
    </Float>
  );
}

function Desktop() {
  const { ctx, texture } = useMemo(() => makeTexture(1200, 700), []);
  useFrame((state) => {
    drawDesktop(ctx, state.clock.elapsedTime);
    texture.needsUpdate = true;
  });

  return (
    <Float speed={0.8} rotationIntensity={0.04} floatIntensity={0.16}>
      <group position={[2.95, 0.05, -0.7]} rotation={[0, -0.28, 0]}>
        <RoundedBox args={[3.5, 2.12, 0.13]} radius={0.07} smoothness={5} castShadow>
          <meshPhysicalMaterial color="#10161e" metalness={0.85} roughness={0.22} clearcoat={1} />
          <Edges color="#2a3442" threshold={15} />
        </RoundedBox>
        <Screen texture={texture} width={3.32} height={1.94} z={0.07} />
        <mesh position={[0, -1.2, -0.05]} castShadow>
          <boxGeometry args={[0.16, 0.42, 0.16]} />
          <meshStandardMaterial color="#1a222c" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, -1.44, -0.02]} castShadow>
          <boxGeometry args={[0.95, 0.07, 0.5]} />
          <meshStandardMaterial color="#1a222c" metalness={0.8} roughness={0.3} />
        </mesh>
        <DeviceLabel label="WEB / PC" position={[0, -1.85, 0.1]} color={LIME} />
      </group>
    </Float>
  );
}

const devicePoints: [number, number, number][] = [
  [-2.85, 0.15, 1.1],
  [0, 0.15, 0],
  [2.95, 0.25, -0.7],
];

function SyncPulses() {
  const pulses = useRef<THREE.Group>(null);
  const paths = useMemo(
    () => [
      { from: new THREE.Vector3(...devicePoints[0]), to: new THREE.Vector3(...devicePoints[1]), color: ACCENT, speed: 0.28 },
      { from: new THREE.Vector3(...devicePoints[1]), to: new THREE.Vector3(...devicePoints[2]), color: CYAN, speed: 0.24 },
    ],
    []
  );

  useFrame((state) => {
    if (!pulses.current) return;
    pulses.current.children.forEach((child, i) => {
      const path = paths[i];
      const t = (state.clock.elapsedTime * path.speed + i * 0.4) % 1;
      child.position.lerpVectors(path.from, path.to, t);
      child.scale.setScalar(0.6 + Math.sin(t * Math.PI) * 0.8);
    });
  });

  return (
    <group>
      {paths.map((path, i) => (
        <Line
          key={i}
          points={[path.from, path.to]}
          color={path.color}
          lineWidth={1}
          transparent
          opacity={0.28}
        />
      ))}
      <group ref={pulses}>
        {paths.map((path, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshBasicMaterial color={path.color} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();
  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const intro = 1 - Math.pow(1 - Math.min(1, elapsed / 2.8), 3);
    const scroll = typeof window !== "undefined" ? Math.min(window.scrollY / 700, 1) : 0;
    const angle = Math.sin(elapsed * 0.09) * 0.1 + state.pointer.x * 0.1;
    const radius = 9.2 - intro * 1.1 - scroll * 0.4;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(angle) * radius, 0.02);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.1 - state.pointer.y * 0.16, 0.02);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, Math.cos(angle) * radius, 0.02);
    camera.lookAt(0, -0.1, 0);
  });
  return null;
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const viewportWidth = useThree((state) => state.size.width);
  const scale = viewportWidth < 900 ? 0.66 : 1;

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.04, 0.025);
  });

  return (
    <group ref={group} scale={scale}>
      <SyncPulses />
      <Phone />
      <Tablet />
      <Desktop />
      <Sparkles count={55} scale={[9, 5, 5]} size={1.8} speed={0.2} color={ACCENT} opacity={0.3} />
      <Grid
        position={[0, -2.6, -1]}
        args={[26, 26]}
        cellSize={0.6}
        cellThickness={0.5}
        cellColor="#1a1f27"
        sectionSize={2.4}
        sectionThickness={0.9}
        sectionColor="#3b231b"
        fadeDistance={14}
        fadeStrength={1.6}
        infiniteGrid
      />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.1, 9.2], fov: 42 }}
      shadows
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.75} />
      <hemisphereLight args={["#d6dde6", "#0a0b0e", 1]} />
      <directionalLight
        position={[3, 6, 7]}
        intensity={2.1}
        color="#e5e7eb"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <pointLight position={[-4, 1, 4]} intensity={40} color={ACCENT} distance={16} />
      <pointLight position={[4, -1, 3]} intensity={25} color={CYAN} distance={14} />
      <CameraRig />
      <Scene />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.6} luminanceThreshold={0.35} luminanceSmoothing={0.3} mipmapBlur />
        <Vignette offset={0.3} darkness={0.65} eskil={false} />
      </EffectComposer>
    </Canvas>
  );
}
