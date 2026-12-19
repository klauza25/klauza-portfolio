"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Float, Grid, Line, RoundedBox, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

const C = {
  keyword: "#c084fc",
  fn: "#67e8f9",
  string: "#6ee7b7",
  number: "#fbbf24",
  comment: "#475569",
  text: "#e2e8f0",
  property: "#93c5fd",
};

type Token = { text: string; color: string };
type Glyph = { ch: string; color: string; x: number; y: number };

const code: Token[][] = [
  [{ text: "// AI engine · agent orchestration", color: C.comment }],
  [
    { text: "const", color: C.keyword },
    { text: " agent ", color: C.text },
    { text: "=", color: C.keyword },
    { text: " ", color: C.text },
    { text: "new", color: C.keyword },
    { text: " ", color: C.text },
    { text: "AgentEngine", color: C.fn },
    { text: "({", color: C.text },
  ],
  [
    { text: "  model", color: C.property },
    { text: ': "', color: C.text },
    { text: "claude-sonnet-4", color: C.string },
    { text: '",', color: C.text },
  ],
  [
    { text: "  tools", color: C.property },
    { text: ": [", color: C.text },
    { text: "search", color: C.fn },
    { text: ", ", color: C.text },
    { text: "database", color: C.fn },
    { text: ", ", color: C.text },
    { text: "deploy", color: C.fn },
    { text: "],", color: C.text },
  ],
  [
    { text: "  memory", color: C.property },
    { text: ": ", color: C.text },
    { text: "new", color: C.keyword },
    { text: " ", color: C.text },
    { text: "VectorStore", color: C.fn },
    { text: '("folio"),', color: C.string },
  ],
  [{ text: "});", color: C.text }],
  [{ text: "", color: C.text }],
  [
    { text: "const", color: C.keyword },
    { text: " result ", color: C.text },
    { text: "=", color: C.keyword },
    { text: " ", color: C.text },
    { text: "await", color: C.keyword },
    { text: " agent.", color: C.text },
    { text: "run", color: C.fn },
    { text: "({", color: C.text },
  ],
  [
    { text: "  goal", color: C.property },
    { text: ': "', color: C.text },
    { text: "Ship the feature", color: C.string },
    { text: '",', color: C.text },
  ],
  [
    { text: "  maxSteps", color: C.property },
    { text: ": ", color: C.text },
    { text: "8", color: C.number },
    { text: ",", color: C.text },
  ],
  [{ text: "});", color: C.text }],
  [{ text: "", color: C.text }],
  [
    { text: "console", color: C.property },
    { text: ".", color: C.text },
    { text: "log", color: C.fn },
    { text: "(result.answer); ", color: C.text },
    { text: "// ✓ done", color: C.comment },
  ],
];

const terminalLines: Token[][] = [
  [{ text: "$ ", color: C.fn }, { text: "git status --short", color: C.text }],
  [{ text: " M ", color: C.number }, { text: "agent/engine.ts", color: C.text }],
  [{ text: " M ", color: C.number }, { text: "api/brief.ts", color: C.text }],
  [{ text: "", color: C.text }],
  [{ text: "$ ", color: C.fn }, { text: "npm run build", color: C.text }],
  [{ text: "✓ ", color: C.string }, { text: "Compiled successfully", color: C.text }],
  [{ text: "✓ ", color: C.string }, { text: "21 static pages generated", color: C.text }],
  [{ text: "", color: C.text }],
  [{ text: "> ", color: C.keyword }, { text: "agent ready on :3000", color: C.property }],
  [{ text: "▍", color: C.string }],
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

function drawCode(ctx: CanvasRenderingContext2D, glyphs: Glyph[], visible: number, time: number, height: number) {
  ctx.fillStyle = "#060d16";
  ctx.fillRect(0, 0, 1100, height);
  ctx.fillStyle = "#0d1b26";
  ctx.fillRect(52, 0, 1, height);
  ctx.font = "15px 'JetBrains Mono', monospace";
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = "#3a4a5f";
    ctx.fillText(String(i + 1).padStart(2, "0"), 18, START_Y + i * LINE_H);
  }
  for (let i = 0; i < visible; i++) {
    const glyph = glyphs[i];
    ctx.fillStyle = glyph.color;
    ctx.fillText(glyph.ch, glyph.x, glyph.y);
  }
  if (visible > 0 && visible < glyphs.length && Math.floor(time * 2) % 2 === 0) {
    const glyph = glyphs[visible];
    ctx.fillStyle = "#a7f3d0";
    ctx.fillRect(glyph.x - 1, glyph.y - 15, CHAR_W, 19);
  }
  const scanY = (time * 65) % height;
  const gradient = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
  gradient.addColorStop(0, "rgba(103,232,249,0)");
  gradient.addColorStop(0.5, "rgba(103,232,249,0.07)");
  gradient.addColorStop(1, "rgba(103,232,249,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(52, scanY - 20, 1048, 40);
}

function CodeScreen() {
  const { ctx, texture } = useMemo(() => makeTexture(1100, 470), []);
  const glyphs = useMemo(() => buildGlyphs(code), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const visible = Math.min(glyphs.length, Math.floor((t * 26) % (glyphs.length + 180)));
    drawCode(ctx, glyphs, visible, t, 470);
    texture.needsUpdate = true;
  });

  return (
    <mesh position={[0, 0, 0.081]}>
      <planeGeometry args={[3.5, 1.5]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function TerminalScreen() {
  const { ctx, texture } = useMemo(() => makeTexture(820, 430), []);
  const glyphs = useMemo(() => buildGlyphs(terminalLines), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const visible = Math.min(glyphs.length, Math.floor((t * 14) % (glyphs.length + 120)));
    ctx.fillStyle = "#050c12";
    ctx.fillRect(0, 0, 820, 430);
    ctx.font = "14px 'JetBrains Mono', monospace";
    for (let i = 0; i < visible; i++) {
      const glyph = glyphs[i];
      ctx.fillStyle = glyph.color;
      ctx.fillText(glyph.ch, 40 + glyph.x - 76, 42 + glyph.y - 52);
    }
    texture.needsUpdate = true;
  });

  return (
    <mesh position={[0, 0, 0.071]}>
      <planeGeometry args={[2.25, 1.18]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function MainMonitor() {
  return (
    <group position={[0.55, 0.85, -0.75]} rotation={[-0.03, -0.12, 0]}>
      <RoundedBox args={[3.72, 2.12, 0.15]} radius={0.07} smoothness={5} castShadow>
        <meshStandardMaterial color="#0f151e" metalness={0.72} roughness={0.28} />
      </RoundedBox>
      <CodeScreen />
      <mesh position={[0, -1.17, 0]} castShadow>
        <boxGeometry args={[0.16, 0.44, 0.16]} />
        <meshStandardMaterial color="#18222d" metalness={0.75} roughness={0.35} />
      </mesh>
      <mesh position={[0, -1.42, 0.08]} castShadow>
        <boxGeometry args={[1, 0.07, 0.56]} />
        <meshStandardMaterial color="#18222d" metalness={0.75} roughness={0.35} />
      </mesh>
      <mesh position={[1.72, -0.95, 0.09]}>
        <sphereGeometry args={[0.018, 10, 10]} />
        <meshBasicMaterial color="#6ee7b7" toneMapped={false} />
      </mesh>
    </group>
  );
}

function TerminalMonitor() {
  return (
    <group position={[-2.6, 0.6, -0.1]} rotation={[-0.02, 0.42, 0]}>
      <RoundedBox args={[2.45, 1.4, 0.13]} radius={0.06} smoothness={5} castShadow>
        <meshStandardMaterial color="#111a24" metalness={0.7} roughness={0.3} />
      </RoundedBox>
      <TerminalScreen />
      <mesh position={[0, -0.85, 0]} castShadow>
        <boxGeometry args={[0.12, 0.36, 0.12]} />
        <meshStandardMaterial color="#18222d" metalness={0.75} roughness={0.35} />
      </mesh>
      <mesh position={[0, -1.04, 0.06]} castShadow>
        <boxGeometry args={[0.7, 0.06, 0.42]} />
        <meshStandardMaterial color="#18222d" metalness={0.75} roughness={0.35} />
      </mesh>
    </group>
  );
}

function Keyboard() {
  const keys = useRef<THREE.Group>(null);
  const layout = useMemo(() => {
    const result: { x: number; z: number; color: string }[] = [];
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 15; col++) {
        const accent = (row === 0 && col > 10) || (row === 4 && col === 4) || (row === 2 && col === 9) || (row === 1 && col === 14);
        result.push({
          x: -1.18 + col * 0.17,
          z: -0.4 + row * 0.2,
          color: accent ? "#177a8c" : "#1b2633",
        });
      }
    }
    return result;
  }, []);

  useFrame((state) => {
    if (!keys.current) return;
    keys.current.children.forEach((child, i) => {
      child.position.y = i % 13 === 0 ? Math.sin(state.clock.elapsedTime * 7 + i) * 0.014 : 0;
    });
  });

  return (
    <group position={[-0.05, -1.0, 1.05]} rotation={[-0.06, 0.05, 0]}>
      <RoundedBox args={[2.85, 0.12, 1.05]} radius={0.045} smoothness={4} castShadow>
        <meshStandardMaterial color="#131c27" metalness={0.6} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, -0.03, 0]}>
        <boxGeometry args={[2.8, 0.02, 1]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.32} toneMapped={false} />
      </mesh>
      <group ref={keys} position={[0, 0.08, 0]}>
        {layout.map((key, i) => (
          <mesh key={i} position={[key.x, 0, key.z]} castShadow>
            <boxGeometry args={[0.14, 0.05, 0.15]} />
            <meshStandardMaterial
              color={key.color}
              emissive={key.color === "#177a8c" ? "#0891b2" : "#000000"}
              emissiveIntensity={0.9}
              roughness={0.45}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Mouse() {
  return (
    <group position={[1.95, -0.98, 1.02]}>
      <mesh scale={[0.95, 0.48, 1.35]} castShadow>
        <sphereGeometry args={[0.2, 20, 16]} />
        <meshStandardMaterial color="#1f2c39" metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.09, -0.04]}>
        <boxGeometry args={[0.035, 0.02, 0.08]} />
        <meshBasicMaterial color="#67e8f9" toneMapped={false} />
      </mesh>
    </group>
  );
}

function CoffeeCup() {
  const steam = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(40 * 3);
    for (let i = 0; i < 40; i++) {
      array[i * 3] = (Math.random() - 0.5) * 0.18;
      array[i * 3 + 1] = Math.random() * 1;
      array[i * 3 + 2] = (Math.random() - 0.5) * 0.18;
    }
    return array;
  }, []);

  useFrame((_, delta) => {
    if (!steam.current) return;
    const attr = steam.current.geometry.getAttribute("position") as THREE.BufferAttribute;
    const array = attr.array as Float32Array;
    for (let i = 0; i < array.length; i += 3) {
      array[i + 1] += delta * 0.24;
      array[i] += Math.sin(array[i + 1] * 4 + i) * delta * 0.012;
      if (array[i + 1] > 1.05) array[i + 1] = 0;
    }
    attr.needsUpdate = true;
  });

  return (
    <group position={[-3.5, -1.0, 0.65]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.19, 0.16, 0.36, 24]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[0.12, 0.022, 10, 24]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.14, 24]} />
        <meshStandardMaterial color="#3b2417" roughness={0.2} />
      </mesh>
      <points ref={steam} position={[0, 0.2, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.04} color="#cbd5e1" transparent opacity={0.3} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  );
}

function AgentNode({ label, color, position }: { label: string; color: string; position: [number, number, number] }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 140;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D indisponible");
    ctx.fillStyle = "rgba(8, 13, 24, 0.9)";
    ctx.beginPath();
    ctx.roundRect(8, 8, 304, 124, 26);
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
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.55}>
      <group position={position}>
        <mesh>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
        <Billboard>
          <mesh position={[0, 0.34, 0]}>
            <planeGeometry args={[0.85, 0.37]} />
            <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
          </mesh>
        </Billboard>
      </group>
    </Float>
  );
}

function AgentNetwork() {
  const links: [number, number, number][][] = [
    [[-2.1, 1.85, 0], [0.4, 2.25, -0.4]],
    [[0.4, 2.25, -0.4], [2.8, 1.8, 0]],
    [[-2.1, 1.85, 0], [0.4, 1.15, 0.6]],
    [[0.4, 1.15, 0.6], [2.8, 1.8, 0]],
  ];
  return (
    <group>
      {links.map((points, i) => (
        <Line key={i} points={points} color={i % 2 ? "#22d3ee" : "#a78bfa"} lineWidth={1} transparent opacity={0.32} />
      ))}
      <AgentNode label="RAG" color="#6ee7b7" position={[-2.1, 1.85, 0]} />
      <AgentNode label="LLM" color="#c084fc" position={[0.4, 2.25, -0.4]} />
      <AgentNode label="API" color="#67e8f9" position={[2.8, 1.8, 0]} />
      <AgentNode label="MCP" color="#fbbf24" position={[0.4, 1.15, 0.6]} />
    </group>
  );
}

function CodeRain() {
  const ref = useRef<THREE.Points>(null);
  const data = useMemo(() => {
    const count = 240;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color("#67e8f9"), new THREE.Color("#6ee7b7"), new THREE.Color("#a78bfa")];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = -1.8 - Math.random() * 3;
      const color = palette[i % palette.length];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return { positions, colors };
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const attr = ref.current.geometry.getAttribute("position") as THREE.BufferAttribute;
    const array = attr.array as Float32Array;
    for (let i = 0; i < array.length; i += 3) {
      array[i + 1] -= delta * (0.15 + (i % 7) * 0.025);
      if (array[i + 1] < -2.8) array[i + 1] = 3;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.026} vertexColors transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function CameraRig() {
  const { camera } = useThree();
  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const intro = 1 - Math.pow(1 - Math.min(1, elapsed / 2.6), 3);
    const scroll = typeof window !== "undefined" ? Math.min(window.scrollY / 700, 1) : 0;
    const targetZ = 11.5 - intro * 3.7 - scroll * 0.6;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.3, 0.025);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.35 - state.pointer.y * 0.18, 0.025);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.035);
    camera.lookAt(0, -0.35, 0);
  });
  return null;
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const viewportWidth = useThree((state) => state.size.width);
  const scale = viewportWidth < 900 ? 0.7 : 1;

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.07, 0.03);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.04, 0.03);
  });

  return (
    <group ref={group} scale={scale} position={[0, -0.15, 0]}>
      <RoundedBox args={[7.4, 0.2, 2.5]} radius={0.06} smoothness={4} position={[0, -1.28, 0]} receiveShadow castShadow>
        <meshStandardMaterial color="#18212e" metalness={0.4} roughness={0.5} />
      </RoundedBox>
      <mesh position={[-3.4, -2.25, -0.75]} castShadow>
        <boxGeometry args={[0.18, 2, 0.18]} />
        <meshStandardMaterial color="#111a24" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[3.4, -2.25, -0.75]} castShadow>
        <boxGeometry args={[0.18, 2, 0.18]} />
        <meshStandardMaterial color="#111a24" metalness={0.5} roughness={0.5} />
      </mesh>

      <mesh position={[-0.1, -1.16, 1.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.1, 1.5]} />
        <meshStandardMaterial color="#0c1420" roughness={0.85} />
      </mesh>

      <MainMonitor />
      <TerminalMonitor />
      <Keyboard />
      <Mouse />
      <CoffeeCup />
      <AgentNetwork />
      <CodeRain />
      <Sparkles count={60} scale={[9, 5, 5]} size={1.8} speed={0.3} color="#a5f3fc" opacity={0.4} />
      <Grid
        position={[0, -3.25, -1]}
        args={[26, 26]}
        cellSize={0.55}
        cellThickness={0.55}
        cellColor="#1b2740"
        sectionSize={2.2}
        sectionThickness={1}
        sectionColor="#2b3d63"
        fadeDistance={15}
        fadeStrength={1.6}
        infiniteGrid
      />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.35, 11.5], fov: 42 }}
      shadows
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.75} />
      <hemisphereLight args={["#bae6fd", "#0b1020", 1]} />
      <directionalLight
        position={[4, 7, 7]}
        intensity={2.4}
        color="#e0f2fe"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <pointLight position={[-4, 2, 4]} intensity={40} color="#22d3ee" distance={16} />
      <pointLight position={[4, -1, 3]} intensity={30} color="#8b5cf6" distance={14} />
      <CameraRig />
      <Scene />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.55} luminanceThreshold={0.35} luminanceSmoothing={0.3} mipmapBlur />
        <Vignette offset={0.28} darkness={0.65} eskil={false} />
      </EffectComposer>
    </Canvas>
  );
}
