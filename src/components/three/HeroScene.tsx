"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Edges, Float, Grid, Line, RoundedBox, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

const C = {
  keyword: "#fb923c",
  fn: "#67e8f9",
  string: "#6ee7b7",
  number: "#fbbf24",
  comment: "#4b5563",
  text: "#e2e8f0",
  property: "#cbd5e1",
};

type Token = { text: string; color: string };
type Glyph = { ch: string; color: string; x: number; y: number };

const code: Token[][] = [
  [{ text: "// agentic ecosystem · live", color: C.comment }],
  [
    { text: "const", color: C.keyword },
    { text: " ecosystem ", color: C.text },
    { text: "=", color: C.keyword },
    { text: " ", color: C.text },
    { text: "new", color: C.keyword },
    { text: " ", color: C.text },
    { text: "AgentNetwork", color: C.fn },
    { text: "({", color: C.text },
  ],
  [
    { text: "  layers", color: C.property },
    { text: ": [", color: C.text },
    { text: '"reason"', color: C.string },
    { text: ", ", color: C.text },
    { text: '"tools"', color: C.string },
    { text: ", ", color: C.text },
    { text: '"memory"', color: C.string },
    { text: "],", color: C.text },
  ],
  [
    { text: "  signal", color: C.property },
    { text: ": ", color: C.text },
    { text: "secure", color: C.keyword },
    { text: "(", color: C.text },
    { text: '"RAG"', color: C.string },
    { text: "),", color: C.text },
  ],
  [{ text: "});", color: C.text }],
  [{ text: "", color: C.text }],
  [
    { text: "await", color: C.keyword },
    { text: " ecosystem.", color: C.text },
    { text: "deploy", color: C.fn },
    { text: "({", color: C.text },
    { text: " target", color: C.property },
    { text: ': "prod"', color: C.string },
    { text: " });", color: C.text },
  ],
];

const terminalLines: Token[][] = [
  [{ text: "$ ", color: C.fn }, { text: "agents --status", color: C.text }],
  [{ text: "● ", color: C.string }, { text: "LLM    online", color: C.text }],
  [{ text: "● ", color: C.string }, { text: "RAG    indexed", color: C.text }],
  [{ text: "● ", color: C.string }, { text: "MCP    linked", color: C.text }],
  [{ text: "● ", color: C.string }, { text: "API    secured", color: C.text }],
  [{ text: "", color: C.text }],
  [{ text: "latency ", color: C.property }, { text: "42ms", color: C.number }],
  [{ text: "threats  ", color: C.property }, { text: "0", color: C.string }],
];

const CHAR_W = 9.1;
const LINE_H = 30;
const START_X = 76;
const START_Y = 52;

function buildGlyphs(source: Token[][]) {
  const glyphs: Glyph[] = [];
  source.forEach((line, row) => {
    let col = 0;
    line.forEach((token) => {
      for (const ch of token.text) {
        glyphs.push({ ch, color: token.color, x: START_X + col * CHAR_W, y: START_Y + row * LINE_H });
        col += 1;
      }
    });
  });
  return glyphs;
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

function drawTerminal(ctx: CanvasRenderingContext2D, glyphs: Glyph[], visible: number, time: number) {
  ctx.fillStyle = "rgba(6,10,15,0.94)";
  ctx.fillRect(0, 0, 820, 360);
  ctx.font = "15px 'JetBrains Mono', monospace";
  for (let i = 0; i < visible; i++) {
    const glyph = glyphs[i];
    ctx.fillStyle = glyph.color;
    ctx.fillText(glyph.ch, 40 + glyph.x - 76, 46 + glyph.y - 52);
  }
  if (visible > 0 && visible < glyphs.length && Math.floor(time * 2) % 2 === 0) {
    const glyph = glyphs[visible];
    ctx.fillStyle = "#fb923c";
    ctx.fillRect(40 + glyph.x - 76 - 1, 46 + glyph.y - 52 - 15, CHAR_W, 19);
  }
}

function CodePanel() {
  const { ctx, texture } = useMemo(() => makeTexture(1100, 360), []);
  const glyphs = useMemo(() => buildGlyphs(code), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const visible = Math.min(glyphs.length, Math.floor((t * 20) % (glyphs.length + 140)));
    ctx.fillStyle = "rgba(7,11,17,0.94)";
    ctx.fillRect(0, 0, 1100, 360);
    ctx.fillStyle = "#fb923c";
    ctx.fillRect(52, 0, 1, 360);
    ctx.font = "15px 'JetBrains Mono', monospace";
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = "#3f4a5a";
      ctx.fillText(String(i + 1).padStart(2, "0"), 18, START_Y + i * LINE_H);
    }
    for (let i = 0; i < visible; i++) {
      const glyph = glyphs[i];
      ctx.fillStyle = glyph.color;
      ctx.fillText(glyph.ch, glyph.x, glyph.y);
    }
    if (visible > 0 && visible < glyphs.length && Math.floor(t * 2) % 2 === 0) {
      const glyph = glyphs[visible];
      ctx.fillStyle = "#fb923c";
      ctx.fillRect(glyph.x - 1, glyph.y - 15, CHAR_W, 19);
    }
    texture.needsUpdate = true;
  });

  return (
    <group position={[-3.05, 0.15, 0.35]} rotation={[-0.02, 0.34, -0.02]}>
      <RoundedBox args={[3.1, 1.12, 0.06]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color="#0d1219" metalness={0.7} roughness={0.25} transparent opacity={0.92} />
        <Edges color="#fb6b35" threshold={15} />
      </RoundedBox>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[2.95, 0.98]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} opacity={0.95} />
      </mesh>
    </group>
  );
}

function TerminalPanel() {
  const { ctx, texture } = useMemo(() => makeTexture(820, 360), []);
  const glyphs = useMemo(() => buildGlyphs(terminalLines), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const visible = Math.min(glyphs.length, Math.floor((t * 16) % (glyphs.length + 110)));
    drawTerminal(ctx, glyphs, visible, t);
    texture.needsUpdate = true;
  });

  return (
    <group position={[3.1, -0.2, 0.3]} rotation={[-0.02, -0.34, 0.02]}>
      <RoundedBox args={[2.45, 1.05, 0.06]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color="#0d1219" metalness={0.7} roughness={0.25} transparent opacity={0.92} />
        <Edges color="#22d3ee" threshold={15} />
      </RoundedBox>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[2.3, 0.92]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} opacity={0.95} />
      </mesh>
    </group>
  );
}

const layers = [
  { y: -1.45, z: 0.3, w: 5.2, d: 2.2, rot: -0.05, color: "#1b2129", edge: "#7f1d1d" },
  { y: -0.45, z: -0.15, w: 4.6, d: 2, rot: 0.06, color: "#20262f", edge: "#fb6b35" },
  { y: 0.62, z: -0.45, w: 3.9, d: 1.75, rot: -0.08, color: "#242b34", edge: "#cbd5e1" },
];

function ArchitectureLayer({ layer, index }: { layer: (typeof layers)[number]; index: number }) {
  const modules = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        x: -layer.w / 2 + 0.55 + (i % 3) * (layer.w / 3.2),
        z: -layer.d / 2 + 0.5 + Math.floor(i / 3) * (layer.d / 2.2),
        h: 0.12 + ((i + index) % 3) * 0.06,
      })),
    [layer, index]
  );

  return (
    <Float speed={0.7 + index * 0.15} rotationIntensity={0.03} floatIntensity={0.16}>
      <group position={[0, layer.y, layer.z]} rotation={[layer.rot, 0, layer.rot * 0.4]}>
        <RoundedBox args={[layer.w, 0.09, layer.d]} radius={0.03} smoothness={4} castShadow>
          <meshPhysicalMaterial
            color={layer.color}
            metalness={0.82}
            roughness={0.22}
            transparent
            opacity={0.42}
            clearcoat={1}
            clearcoatRoughness={0.18}
          />
          <Edges color={layer.edge} threshold={15} />
        </RoundedBox>
        {modules.map((module, i) => (
          <mesh key={i} position={[module.x, 0.1 + module.h / 2, module.z]} castShadow>
            <boxGeometry args={[0.38, module.h, 0.34]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? "#2a3340" : "#161c24"}
              metalness={0.8}
              roughness={0.3}
              emissive={i % 3 === 0 ? "#7c2d12" : "#0b1220"}
              emissiveIntensity={0.7}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

const nodes: { label: string; color: string; position: [number, number, number] }[] = [
  { label: "LLM", color: "#fb923c", position: [-1.9, 1.85, 0] },
  { label: "RAG", color: "#6ee7b7", position: [0.2, 2.1, -0.4] },
  { label: "MCP", color: "#67e8f9", position: [2.1, 1.6, 0] },
  { label: "API", color: "#cbd5e1", position: [0.1, 0.75, 0.9] },
];

const links: { from: number; to: number }[] = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 0, to: 3 },
  { from: 3, to: 2 },
  { from: 1, to: 3 },
];

function NodeLabel({ label, color, position }: { label: string; color: string; position: [number, number, number] }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 140;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D indisponible");
    ctx.fillStyle = "rgba(8,10,14,0.88)";
    ctx.beginPath();
    ctx.roundRect(8, 8, 304, 124, 24);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = "bold 60px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 160, 72);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [label, color]);

  return (
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.4}>
      <group position={position}>
        <mesh>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.12} depthWrite={false} />
        </mesh>
        <Billboard>
          <mesh position={[0, 0.38, 0]}>
            <planeGeometry args={[0.82, 0.36]} />
            <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
          </mesh>
        </Billboard>
      </group>
    </Float>
  );
}

function DataPulses() {
  const pulses = useRef<THREE.Group>(null);
  const configs = useMemo(
    () =>
      links.map((link, i) => ({
        from: new THREE.Vector3(...nodes[link.from].position),
        to: new THREE.Vector3(...nodes[link.to].position),
        color: nodes[link.to].color,
        speed: 0.24 + i * 0.03,
        offset: i * 0.17,
      })),
    []
  );

  useFrame((state) => {
    if (!pulses.current) return;
    pulses.current.children.forEach((child, i) => {
      const config = configs[i];
      const t = (state.clock.elapsedTime * config.speed + config.offset) % 1;
      child.position.lerpVectors(config.from, config.to, t);
      const pulse = Math.sin(t * Math.PI);
      child.scale.setScalar(0.6 + pulse * 0.7);
    });
  });

  return (
    <group ref={pulses}>
      {configs.map((config, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshBasicMaterial color={config.color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Ecosystem() {
  const linksRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (linksRef.current) linksRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.06;
  });

  return (
    <group>
      <group ref={linksRef}>
        {links.map((link, i) => (
          <Line
            key={i}
            points={[nodes[link.from].position, nodes[link.to].position]}
            color={i % 2 ? "#22d3ee" : "#fb923c"}
            lineWidth={1}
            transparent
            opacity={0.3}
          />
        ))}
        {nodes.map((node) => (
          <NodeLabel key={node.label} {...node} />
        ))}
        <DataPulses />
      </group>
      {layers.map((layer, i) => (
        <ArchitectureLayer key={i} layer={layer} index={i} />
      ))}
      <CodePanel />
      <TerminalPanel />
      <Sparkles count={70} scale={[9, 5, 5]} size={2} speed={0.22} color="#fb923c" opacity={0.35} />
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();
  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const intro = 1 - Math.pow(1 - Math.min(1, elapsed / 2.8), 3);
    const scroll = typeof window !== "undefined" ? Math.min(window.scrollY / 700, 1) : 0;
    const angle = Math.sin(elapsed * 0.12) * 0.16 + state.pointer.x * 0.12;
    const radius = 9.8 - intro * 1.6 - scroll * 0.5;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(angle) * radius, 0.02);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.5 - state.pointer.y * 0.18 + Math.sin(elapsed * 0.09) * 0.12, 0.02);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, Math.cos(angle) * radius, 0.02);
    camera.lookAt(0, 0.15, 0);
  });
  return null;
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const viewportWidth = useThree((state) => state.size.width);
  const scale = viewportWidth < 900 ? 0.7 : 1;

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.05, 0.025);
  });

  return (
    <group ref={group} scale={scale}>
      <Ecosystem />
      <Grid
        position={[0, -2.9, -1]}
        args={[26, 26]}
        cellSize={0.6}
        cellThickness={0.5}
        cellColor="#1a1f27"
        sectionSize={2.4}
        sectionThickness={0.9}
        sectionColor="#3b231b"
        fadeDistance={14}
        fadeStrength={1.7}
        infiniteGrid
      />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 9.8], fov: 42 }}
      shadows
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.6} />
      <hemisphereLight args={["#d6dde6", "#0a0b0e", 0.9]} />
      <directionalLight
        position={[3, 6, 6]}
        intensity={2}
        color="#e5e7eb"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <pointLight position={[-4, 1, 4]} intensity={45} color="#fb6b35" distance={16} />
      <pointLight position={[4, -1, 3]} intensity={25} color="#22d3ee" distance={14} />
      <CameraRig />
      <Scene />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.75} luminanceThreshold={0.3} luminanceSmoothing={0.3} mipmapBlur />
        <Vignette offset={0.3} darkness={0.7} eskil={false} />
      </EffectComposer>
    </Canvas>
  );
}
