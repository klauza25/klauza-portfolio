"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Edges, Float, RoundedBox, Sparkles } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

const FLARE = "#ff6a2a";
const ICE = "#5ee7ff";
const MINT = "#6fffb0";
const VIOLET = "#a78bfa";
const GOLD = "#ffd166";

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const overshoot = 1.6;
  return 1 + (overshoot + 1) * Math.pow(t - 1, 3) + overshoot * Math.pow(t - 1, 2);
};
const reveal = (elapsed: number, delay: number, duration = 1.1) =>
  easeOutCubic(clamp01((elapsed - delay) / duration));

function useReveal(delay: number, distance = 0.55) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const progress = reveal(state.clock.elapsedTime, delay);
    ref.current.scale.setScalar(Math.max(0.001, easeOutBack(progress)));
    ref.current.position.y = (1 - progress) * distance;
  });
  return ref;
}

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

function scanlines(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = "rgba(255,255,255,0.018)";
  for (let y = 0; y < height; y += 4) ctx.fillRect(0, y, width, 1);
}

function drawPhone(ctx: CanvasRenderingContext2D, t: number) {
  const W = 360;
  const H = 720;
  const pulse = (Math.sin(t * 1.8) + 1) / 2;

  ctx.fillStyle = "#060a11";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#0c1420";
  ctx.fillRect(0, 0, W, 46);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "13px 'JetBrains Mono', monospace";
  ctx.fillText("09:41", 22, 30);
  ctx.fillStyle = ICE;
  ctx.beginPath();
  ctx.arc(318, 24, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = MINT;
  ctx.fillRect(288, 19, 20, 10);

  ctx.fillStyle = "#0b111b";
  ctx.fillRect(0, 46, W, 92);
  ctx.fillStyle = FLARE;
  roundRect(ctx, 22, 72, 26, 26, 7);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 21px sans-serif";
  ctx.fillText("Mon App", 60, 93);
  ctx.fillStyle = "#64748b";
  ctx.font = "12px 'JetBrains Mono', monospace";
  ctx.fillText("responsive · mobile", 60, 116);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "14px sans-serif";
  ctx.fillText("Bonjour Klaus 👋", 22, 176);
  ctx.fillStyle = "#475569";
  ctx.font = "12px sans-serif";
  ctx.fillText("Votre système est synchronisé.", 22, 198);

  const cards = [
    { title: "Tableau de bord", sub: "Vue d'ensemble", color: FLARE, value: "+18%" },
    { title: "Nouvelles demandes", sub: "12 à traiter", color: ICE, value: "12" },
    { title: "Statistiques", sub: "Temps réel", color: MINT, value: "72%" },
  ];
  cards.forEach((card, i) => {
    const y = 222 + i * 130;
    ctx.fillStyle = "#101927";
    roundRect(ctx, 20, y, 320, 110, 18);
    ctx.fill();
    ctx.strokeStyle = i === 0 ? card.color : "#233145";
    ctx.lineWidth = i === 0 ? 2 + pulse * 2 : 1;
    ctx.stroke();
    ctx.fillStyle = card.color;
    roundRect(ctx, 36, y + 20, 42, 42, 12);
    ctx.fill();
    ctx.fillStyle = "#e5e7eb";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText(card.title, 92, y + 39);
    ctx.fillStyle = "#8b98a8";
    ctx.font = "13px sans-serif";
    ctx.fillText(card.sub, 92, y + 62);
    ctx.fillStyle = card.color;
    ctx.font = "bold 16px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(card.value, 322, y + 40);
    ctx.textAlign = "left";
    if (i === 0) {
      ctx.fillStyle = "#1e2b3d";
      roundRect(ctx, 92, y + 78, 210, 6, 3);
      ctx.fill();
      ctx.fillStyle = card.color;
      roundRect(ctx, 92, y + 78, 60 + pulse * 130, 6, 3);
      ctx.fill();
    }
  });

  ctx.fillStyle = "#0b111b";
  ctx.fillRect(0, 660, W, 60);
  ["Accueil", "Données", "Profil"].forEach((label, i) => {
    ctx.fillStyle = i === 0 ? FLARE : "#64748b";
    ctx.beginPath();
    ctx.arc(60 + i * 120, 684, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, 60 + i * 120, 710);
    ctx.textAlign = "left";
  });
  scanlines(ctx, W, H);
}

function drawTablet(ctx: CanvasRenderingContext2D, t: number) {
  const W = 800;
  const H = 560;
  const pulse = (Math.sin(t * 1.6) + 1) / 2;

  ctx.fillStyle = "#070c14";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#0d1522";
  ctx.fillRect(0, 0, W, 70);
  ctx.fillStyle = FLARE;
  roundRect(ctx, 22, 22, 22, 22, 6);
  ctx.fill();
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 19px sans-serif";
  ctx.fillText("Mon App", 56, 41);
  ctx.fillStyle = "#64748b";
  ctx.font = "12px 'JetBrains Mono', monospace";
  ctx.fillText("render 02 · 2 columns", 58, 60);
  ctx.fillStyle = ICE;
  ctx.font = "12px 'JetBrains Mono', monospace";
  ctx.fillText("● LIVE", 700, 42);

  const cards = [
    { label: "Activité", value: "+18%", sub: "cette semaine", color: FLARE },
    { label: "Utilisateurs", value: "1 248", sub: "connectés", color: ICE },
    { label: "Revenus", value: "72%", sub: "de l'objectif", color: MINT },
    { label: "Objectifs", value: "4/6", sub: "atteints", color: GOLD },
  ];
  cards.forEach((card, i) => {
    const x = 28 + (i % 2) * 380;
    const y = 96 + Math.floor(i / 2) * 198;
    ctx.fillStyle = "#101927";
    roundRect(ctx, x, y, 356, 176, 16);
    ctx.fill();
    ctx.strokeStyle = i === 0 ? card.color : "#233145";
    ctx.lineWidth = i === 0 ? 2 + pulse * 2 : 1;
    ctx.stroke();
    ctx.fillStyle = card.color;
    roundRect(ctx, x + 20, y + 18, 32, 32, 9);
    ctx.fill();
    ctx.fillStyle = "#e5e7eb";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText(card.label, x + 64, y + 39);
    ctx.fillStyle = card.color;
    ctx.font = "bold 22px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(card.value, x + 334, y + 40);
    ctx.textAlign = "left";
    ctx.fillStyle = "#8b98a8";
    ctx.font = "12px sans-serif";
    ctx.fillText(card.sub, x + 20, y + 72);
    for (let b = 0; b < 8; b++) {
      const height = 22 + ((b * 13 + i * 7 + Math.floor(t * 2)) % 44);
      ctx.globalAlpha = 0.35 + (b / 8) * 0.5;
      ctx.fillStyle = card.color;
      ctx.fillRect(x + 20 + b * 41, y + 152 - height, 26, height);
    }
    ctx.globalAlpha = 1;
  });
  scanlines(ctx, W, H);
}

function drawDesktop(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1200;
  const H = 700;
  const pulse = (Math.sin(t * 1.7) + 1) / 2;

  ctx.fillStyle = "#060a11";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#0b111b";
  ctx.fillRect(0, 0, 210, H);
  ctx.fillStyle = FLARE;
  roundRect(ctx, 26, 26, 24, 24, 7);
  ctx.fill();
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("Mon App", 60, 45);
  ctx.fillStyle = "#64748b";
  ctx.font = "11px 'JetBrains Mono', monospace";
  ctx.fillText("responsive · web", 60, 64);
  ["Vue d'ensemble", "Projets", "Utilisateurs", "Rapports", "Réglages"].forEach((label, i) => {
    if (i === 0) {
      ctx.fillStyle = "rgba(255,106,42,0.12)";
      roundRect(ctx, 16, 104 + i * 52, 180, 40, 10);
      ctx.fill();
    }
    ctx.fillStyle = i === 0 ? FLARE : "#64748b";
    ctx.font = "14px sans-serif";
    ctx.fillText(label, 34, 130 + i * 52);
  });

  ctx.fillStyle = "#0d1522";
  ctx.fillRect(210, 0, W - 210, 70);
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 19px sans-serif";
  ctx.fillText("Tableau de bord", 240, 43);
  ctx.fillStyle = MINT;
  ctx.font = "12px 'JetBrains Mono', monospace";
  ctx.fillText("● system healthy", 1010, 42);

  const stats = [
    { label: "Utilisateurs", value: "12 480", color: FLARE },
    { label: "Sessions", value: "38 210", color: ICE },
    { label: "Conversion", value: "72,4 %", color: MINT },
    { label: "Latence", value: "42 ms", color: GOLD },
  ];
  stats.forEach((stat, i) => {
    const x = 240 + i * 232;
    ctx.fillStyle = "#101927";
    roundRect(ctx, x, 96, 212, 112, 14);
    ctx.fill();
    ctx.strokeStyle = i === 0 ? stat.color : "#233145";
    ctx.lineWidth = i === 0 ? 2 + pulse * 2 : 1;
    ctx.stroke();
    ctx.fillStyle = "#8b98a8";
    ctx.font = "12px sans-serif";
    ctx.fillText(stat.label, x + 18, 126);
    ctx.fillStyle = stat.color;
    ctx.font = "bold 28px 'JetBrains Mono', monospace";
    ctx.fillText(stat.value, x + 18, 174);
  });

  ctx.fillStyle = "#101927";
  roundRect(ctx, 240, 228, 690, 414, 16);
  ctx.fill();
  ctx.strokeStyle = "#233145";
  ctx.stroke();
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("Activité en temps réel", 264, 264);
  ctx.fillStyle = "#64748b";
  ctx.font = "11px 'JetBrains Mono', monospace";
  ctx.fillText("LAST 60s · SYNCED", 760, 264);

  ctx.beginPath();
  ctx.moveTo(264, 560);
  for (let i = 0; i <= 60; i++) {
    const x = 264 + i * 10.5;
    const y = 430 - (Math.sin(i * 0.28 + t) * 44 + Math.cos(i * 0.11) * 34);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(894, 560);
  ctx.closePath();
  const gradient = ctx.createLinearGradient(0, 360, 0, 560);
  gradient.addColorStop(0, "rgba(255,106,42,0.28)");
  gradient.addColorStop(1, "rgba(255,106,42,0)");
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const x = 264 + i * 10.5;
    const y = 430 - (Math.sin(i * 0.28 + t) * 44 + Math.cos(i * 0.11) * 34);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = FLARE;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#101927";
  roundRect(ctx, 954, 228, 224, 414, 16);
  ctx.fill();
  ctx.strokeStyle = "#233145";
  ctx.stroke();
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "bold 15px sans-serif";
  ctx.fillText("Détails", 976, 262);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = "#182334";
    roundRect(ctx, 976, 286 + i * 56, 180, 38, 8);
    ctx.fill();
    ctx.fillStyle = i % 2 ? ICE : MINT;
    ctx.fillRect(986, 299 + i * 56, 8, 12);
    ctx.fillStyle = "#475569";
    ctx.fillRect(1004, 300 + i * 56, 90, 6);
  }
  scanlines(ctx, W, H);
}

function makeGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D indisponible");
  const gradient = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  gradient.addColorStop(0, "rgba(255,255,255,0.95)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.32)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function Halo({ color, width, height }: { color: string; width: number; height: number }) {
  const texture = useMemo(() => makeGlowTexture(), []);
  return (
    <mesh position={[0, 0, -0.16]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={texture}
        color={color}
        transparent
        opacity={0.42}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function Screen({ texture, width, height }: { texture: THREE.Texture; width: number; height: number }) {
  return (
    <mesh position={[0, 0, 0.06]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} toneMapped={false} transparent />
    </mesh>
  );
}

function DeviceLabel({ label, position, color }: { label: string; position: [number, number, number]; color: string }) {
  const texture = useMemo(() => {
    const { ctx, texture: tex } = makeTexture(320, 100);
    ctx.fillStyle = "rgba(6,10,17,0.86)";
    roundRect(ctx, 4, 4, 312, 92, 22);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = "bold 40px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 160, 52);
    tex.needsUpdate = true;
    return tex;
  }, [label, color]);

  return (
    <mesh position={position}>
      <planeGeometry args={[1.08, 0.34]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

function Phone() {
  const { ctx, texture } = useMemo(() => makeTexture(360, 720), []);
  const revealRef = useReveal(0.2, 0.7);

  useFrame((state) => {
    drawPhone(ctx, state.clock.elapsedTime);
    texture.needsUpdate = true;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.05} floatIntensity={0.2}>
      <group position={[-2.9, -0.12, 1.05]} rotation={[0, 0.32, -0.045]}>
        <group ref={revealRef}>
          <Halo color={FLARE} width={2.5} height={3.6} />
          <RoundedBox args={[1.16, 2.32, 0.1]} radius={0.14} smoothness={5} castShadow>
            <meshPhysicalMaterial color="#111821" metalness={0.88} roughness={0.2} clearcoat={1} />
            <Edges color={FLARE} threshold={15} />
          </RoundedBox>
          <Screen texture={texture} width={1.04} height={2.18} />
          <mesh position={[0, 1.04, 0.07]}>
            <boxGeometry args={[0.26, 0.04, 0.012]} />
            <meshBasicMaterial color="#05070b" />
          </mesh>
          <pointLight position={[0, 0, 0.6]} color={FLARE} intensity={4} distance={3.2} />
          <DeviceLabel label="MOBILE" position={[0, -1.5, 0.1]} color={FLARE} />
        </group>
      </group>
    </Float>
  );
}

function Tablet() {
  const { ctx, texture } = useMemo(() => makeTexture(800, 560), []);
  const revealRef = useReveal(0.5, 0.6);

  useFrame((state) => {
    drawTablet(ctx, state.clock.elapsedTime);
    texture.needsUpdate = true;
  });

  return (
    <Float speed={0.9} rotationIntensity={0.04} floatIntensity={0.16}>
      <group position={[0, -0.08, 0]} rotation={[0, -0.06, 0]}>
        <group ref={revealRef}>
          <Halo color={ICE} width={4} height={3} />
          <RoundedBox args={[2.6, 1.85, 0.11]} radius={0.09} smoothness={5} castShadow>
            <meshPhysicalMaterial color="#111821" metalness={0.88} roughness={0.2} clearcoat={1} />
            <Edges color={ICE} threshold={15} />
          </RoundedBox>
          <Screen texture={texture} width={2.44} height={1.69} />
          <pointLight position={[0, 0, 0.6]} color={ICE} intensity={5} distance={4} />
          <DeviceLabel label="TABLETTE" position={[0, -1.2, 0.1]} color={ICE} />
        </group>
      </group>
    </Float>
  );
}

function Desktop() {
  const { ctx, texture } = useMemo(() => makeTexture(1200, 700), []);
  const revealRef = useReveal(0.8, 0.6);

  useFrame((state) => {
    drawDesktop(ctx, state.clock.elapsedTime);
    texture.needsUpdate = true;
  });

  return (
    <Float speed={0.8} rotationIntensity={0.035} floatIntensity={0.14}>
      <group position={[3.0, 0.08, -0.7]} rotation={[0, -0.3, 0]}>
        <group ref={revealRef}>
          <Halo color={MINT} width={5.2} height={3.4} />
          <RoundedBox args={[3.5, 2.12, 0.13]} radius={0.07} smoothness={5} castShadow>
            <meshPhysicalMaterial color="#0f1620" metalness={0.88} roughness={0.2} clearcoat={1} />
            <Edges color={MINT} threshold={15} />
          </RoundedBox>
          <Screen texture={texture} width={3.32} height={1.94} />
          <mesh position={[0, -1.18, -0.06]} castShadow>
            <boxGeometry args={[0.16, 0.42, 0.16]} />
            <meshStandardMaterial color="#182130" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, -1.43, -0.03]} castShadow>
            <boxGeometry args={[0.95, 0.07, 0.5]} />
            <meshStandardMaterial color="#182130" metalness={0.8} roughness={0.3} />
          </mesh>
          <pointLight position={[0, 0, 0.7]} color={MINT} intensity={6} distance={4.5} />
          <DeviceLabel label="WEB / PC" position={[0, -1.85, 0.1]} color={MINT} />
        </group>
      </group>
    </Float>
  );
}

const CORE_POSITION = new THREE.Vector3(0, 1.72, -0.85);

const coreVertexShader = `
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-viewPosition.xyz);
    vPosition = position;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const coreFragmentShader = `
  uniform float uTime;
  uniform vec3 uFlare;
  uniform vec3 uIce;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPosition;
  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.3);
    float bands = pow(max(sin(vPosition.y * 18.0 - uTime * 2.4), 0.0), 7.0);
    float scan = pow(max(sin((vPosition.y + uTime * 0.4) * 34.0), 0.0), 30.0);
    float pulse = 0.78 + 0.22 * sin(uTime * 1.5);
    vec3 color = mix(uFlare, uIce, clamp(fresnel * 0.85 + bands * 0.35, 0.0, 1.0));
    float alpha = (fresnel * 0.85 + bands * 0.3 + scan * 0.18) * pulse;
    gl_FragColor = vec4(color * (1.0 + fresnel * 1.6), alpha);
  }
`;

function OrbitRing({
  radius,
  color,
  tilt,
  speed,
  count,
}: {
  radius: number;
  color: string;
  tilt: [number, number, number];
  speed: number;
  count: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const nodes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0] as [number, number, number];
      }),
    [count, radius]
  );

  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * speed;
  });

  return (
    <group ref={ref} rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.006, 6, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.45} toneMapped={false} />
      </mesh>
      {nodes.map((position, i) => (
        <mesh key={i} position={position}>
          <sphereGeometry args={[i % 3 === 0 ? 0.045 : 0.024, 10, 10]} />
          <meshBasicMaterial color={i % 3 === 0 ? FLARE : color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function HoloCore() {
  const revealRef = useReveal(0.1, 0.5);
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFlare: { value: new THREE.Color(FLARE) },
      uIce: { value: new THREE.Color(ICE) },
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    uniforms.uTime.value = t;
    if (innerRef.current) {
      innerRef.current.rotation.y = t * 0.32;
      innerRef.current.rotation.x = Math.sin(t * 0.21) * 0.18;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.18;
      outerRef.current.rotation.z = t * 0.09;
    }
  });

  return (
    <group position={CORE_POSITION}>
      <group ref={revealRef}>
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.46, 2]} />
          <meshStandardMaterial
            color="#0b111c"
            metalness={0.92}
            roughness={0.18}
            emissive={FLARE}
            emissiveIntensity={0.18}
          />
        </mesh>
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[0.62, 4]} />
          <shaderMaterial
            uniforms={uniforms}
            vertexShader={coreVertexShader}
            fragmentShader={coreFragmentShader}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.7, 1]} />
          <meshBasicMaterial color={FLARE} wireframe transparent opacity={0.16} toneMapped={false} />
        </mesh>
        <OrbitRing radius={0.86} color={FLARE} tilt={[1.2, 0.2, 0]} speed={0.22} count={12} />
        <OrbitRing radius={1.08} color={ICE} tilt={[0.5, 0.9, 0.4]} speed={-0.17} count={10} />
        <OrbitRing radius={1.3} color={VIOLET} tilt={[0.15, 0.4, 1.1]} speed={0.13} count={14} />
        <pointLight color={FLARE} intensity={22} distance={7} />
      </group>
    </group>
  );
}

const floorVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const floorFragmentShader = `
  uniform float uTime;
  uniform vec3 uFlare;
  uniform vec3 uIce;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 30.0;
    float d = length(p);
    vec2 g = abs(fract(p) - 0.5);
    float grid = smoothstep(0.44, 0.5, max(g.x, g.y)) * 0.16;
    float rings = pow(max(sin(d * 1.35 - uTime * 1.5), 0.0), 20.0);
    float sweep = pow(max(sin(atan(p.y, p.x) * 2.0 + uTime * 0.45), 0.0), 26.0) * 0.2;
    float fade = 1.0 - smoothstep(4.0, 14.0, d);
    vec3 color = mix(uIce, uFlare, clamp(rings + sweep, 0.0, 1.0));
    float alpha = (grid + rings * 0.5 + sweep) * fade * 0.7;
    gl_FragColor = vec4(color * (1.0 + rings), alpha);
  }
`;

function FloorField() {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFlare: { value: new THREE.Color(FLARE) },
      uIce: { value: new THREE.Color(ICE) },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh position={[0, -2.55, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[30, 30]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={floorVertexShader}
        fragmentShader={floorFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

function Podium() {
  const sweepRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (sweepRef.current) sweepRef.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  return (
    <group position={[0, -2.48, -0.5]}>
      {[
        { radius: 2.1, color: FLARE, opacity: 0.35 },
        { radius: 3.05, color: ICE, opacity: 0.2 },
        { radius: 4.0, color: VIOLET, opacity: 0.12 },
      ].map((ring) => (
        <mesh key={ring.radius} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[ring.radius, 0.007, 6, 160]} />
          <meshBasicMaterial color={ring.color} transparent opacity={ring.opacity} toneMapped={false} />
        </mesh>
      ))}
      <group ref={sweepRef}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[8.4, 0.025]} />
          <meshBasicMaterial
            color={FLARE}
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

const streamVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const streamFragmentShader = `
  uniform float uTime;
  uniform float uOffset;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float flow = fract(vUv.x * 10.0 - uTime * 0.9 + uOffset);
    float dash = smoothstep(0.0, 0.08, flow) * (1.0 - smoothstep(0.46, 0.66, flow));
    float core = 0.12 + dash * 0.88;
    gl_FragColor = vec4(uColor * (1.0 + dash * 1.6), core * uOpacity);
  }
`;

function Stream({
  curve,
  color,
  speed,
  index,
}: {
  curve: THREE.CatmullRomCurve3;
  color: string;
  speed: number;
  index: number;
}) {
  const pulsesRef = useRef<THREE.Group>(null);
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.009, 6, false), [curve]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOffset: { value: index * 0.37 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color(color) },
    }),
    [color, index]
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    uniforms.uTime.value = t;
    uniforms.uOpacity.value = reveal(t, 1.0 + index * 0.18, 1.2);
    if (!pulsesRef.current) return;
    pulsesRef.current.children.forEach((child, i) => {
      const progress = (t * speed + i / 3 + index * 0.22) % 1;
      child.position.copy(curve.getPointAt(progress));
      child.scale.setScalar(0.5 + Math.sin(progress * Math.PI) * 0.9);
    });
  });

  return (
    <group>
      <mesh geometry={geometry}>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={streamVertexShader}
          fragmentShader={streamFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <group ref={pulsesRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function DataStreams() {
  const streams = useMemo(() => {
    const targets = [
      { point: new THREE.Vector3(-2.9, 0.42, 1.05), color: FLARE, speed: 0.26, lift: 0.7 },
      { point: new THREE.Vector3(0, 0.35, 0), color: ICE, speed: 0.23, lift: 0.55 },
      { point: new THREE.Vector3(3.0, 0.45, -0.7), color: MINT, speed: 0.2, lift: 0.75 },
    ];
    return targets.map((target, index) => {
      const middle = CORE_POSITION.clone()
        .add(target.point)
        .multiplyScalar(0.5)
        .add(new THREE.Vector3(0, target.lift, -0.2));
      return {
        curve: new THREE.CatmullRomCurve3([CORE_POSITION.clone(), middle, target.point]),
        color: target.color,
        speed: target.speed,
        index,
      };
    });
  }, []);

  return (
    <>
      {streams.map((stream) => (
        <Stream key={stream.index} {...stream} />
      ))}
    </>
  );
}

const shardLabels = [
  "</>",
  "{ }",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Django",
  "RAG",
  "MCP",
  "Docker",
  "@media",
  "REST API",
  "git push",
];

const shardPositions: [number, number, number][] = [
  [-4.15, 1.55, -1.1],
  [-3.65, -1.35, -0.6],
  [-1.85, 2.55, -1.4],
  [1.75, 2.65, -1.3],
  [4.2, 1.5, -1.2],
  [4.35, -1.15, -0.7],
  [2.0, -1.95, 0.1],
  [-2.05, -2.0, 0.2],
  [0.55, -1.6, -1.6],
  [-0.75, 1.1, -2.2],
  [3.3, 2.1, -1.8],
  [-3.4, 2.15, -1.7],
];

const shardColors = [FLARE, ICE, VIOLET, MINT, GOLD];

function CodeShard({
  label,
  position,
  color,
  index,
}: {
  label: string;
  position: [number, number, number];
  color: string;
  index: number;
}) {
  const revealRef = useReveal(0.9 + index * 0.07, 0.4);
  const texture = useMemo(() => {
    const { ctx, texture: tex } = makeTexture(320, 112);
    ctx.fillStyle = "rgba(7,11,18,0.82)";
    roundRect(ctx, 4, 4, 312, 104, 22);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.font = "bold 36px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 160, 58);
    tex.needsUpdate = true;
    return tex;
  }, [label, color]);

  return (
    <Float speed={0.7 + index * 0.04} rotationIntensity={0.08} floatIntensity={0.34}>
      <group position={position}>
        <group ref={revealRef}>
          <Billboard>
            <mesh>
              <planeGeometry args={[0.72, 0.25]} />
              <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
            </mesh>
          </Billboard>
        </group>
      </group>
    </Float>
  );
}

function CodeShards() {
  return (
    <>
      {shardLabels.map((label, i) => (
        <CodeShard
          key={label}
          label={label}
          position={shardPositions[i]}
          color={shardColors[i % shardColors.length]}
          index={i}
        />
      ))}
    </>
  );
}

function CameraRig() {
  const { camera } = useThree();

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const intro = easeOutCubic(clamp01(elapsed / 3.2));
    const scroll = typeof window !== "undefined" ? Math.min(window.scrollY / 800, 1) : 0;
    const angle = Math.sin(elapsed * 0.085) * 0.14 + state.pointer.x * 0.12 + (1 - intro) * -0.3;
    const radius = 9.7 - intro * 1.3 - scroll * 0.45;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(angle) * radius, 0.025);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      0.15 + Math.sin(elapsed * 0.07) * 0.22 - state.pointer.y * 0.2 + (1 - intro) * 0.9,
      0.025
    );
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, Math.cos(angle) * radius, 0.025);
    camera.lookAt(0, 0.05 + (1 - intro) * 0.3, 0);
    camera.rotation.z += Math.sin(elapsed * 0.05) * 0.006;
  });

  return null;
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const viewportWidth = useThree((state) => state.size.width);
  const scale = viewportWidth < 620 ? 0.6 : viewportWidth < 900 ? 0.74 : 1;

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.05, 0.025);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.025, 0.025);
  });

  return (
    <group ref={group} scale={scale}>
      <FloorField />
      <Podium />
      <HoloCore />
      <DataStreams />
      <CodeShards />
      <Phone />
      <Tablet />
      <Desktop />
      <Sparkles count={90} scale={[12, 7, 6]} size={1.5} speed={0.17} color={ICE} opacity={0.32} />
      <Sparkles count={42} scale={[8, 5, 4]} size={2.3} speed={0.11} color={FLARE} opacity={0.28} />
    </group>
  );
}

export function HeroScene() {
  const chromaticOffset = useMemo(() => new THREE.Vector2(0.00055, 0.00038), []);

  return (
    <Canvas
      camera={{ position: [0, 1.05, 10.8], fov: 42 }}
      shadows
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#d6dde6", "#080a10", 0.9]} />
      <directionalLight
        position={[3, 6, 7]}
        intensity={2.1}
        color="#e5e7eb"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />
      <pointLight position={[-4.5, 1.5, 4]} intensity={42} color={FLARE} distance={17} />
      <pointLight position={[4.5, -1, 3]} intensity={28} color={ICE} distance={15} />
      <pointLight position={[0, 3, -3]} intensity={18} color={VIOLET} distance={12} />
      <CameraRig />
      <Scene />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.9} luminanceThreshold={0.24} luminanceSmoothing={0.32} mipmapBlur radius={0.75} />
        <ChromaticAberration offset={chromaticOffset} radialModulation={false} modulationOffset={0} />
        <Vignette offset={0.28} darkness={0.72} eskil={false} />
      </EffectComposer>
    </Canvas>
  );
}
