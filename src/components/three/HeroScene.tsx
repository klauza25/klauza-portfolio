"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, RoundedBox } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

const C = {
  bg: "#0d1117",
  chrome: "#151b24",
  panel: "#111820",
  sidebar: "#0f151d",
  border: "#202b38",
  text: "#d7dee8",
  dim: "#6b7b8f",
  keyword: "#c792ea",
  string: "#a5d6a7",
  number: "#f7b267",
  fn: "#82aaff",
  comment: "#546274",
  tag: "#ff8a65",
  green: "#4ade80",
};

const CHAR_W = 9.2;
const LINE_H = 24;
const CODE_X = 372;
const CODE_Y = 150;

type Glyph = { ch: string; color: string; row: number; col: number };

const snippets = [
  {
    file: "models.py",
    lang: "Python",
    lines: [
      "from django.db import models",
      "",
      "class Project(models.Model):",
      "    title = models.CharField(max_length=120)",
      "    slug = models.SlugField(unique=True)",
      "    description = models.TextField()",
      "    created_at = models.DateTimeField(",
      "        auto_now_add=True",
      "    )",
      "",
      "    def __str__(self):",
      "        return self.title",
    ],
  },
  {
    file: "Counter.tsx",
    lang: "React · TypeScript",
    lines: [
      '"use client";',
      "",
      'import { useState } from "react";',
      "",
      "export default function Counter() {",
      "  const [count, setCount] = useState(0);",
      "",
      "  return (",
      "    <button",
      "      onClick={() => setCount(count + 1)}",
      "      className='rounded-full bg-orange-500'",
      "    >",
      "      Clics : {count}",
      "    </button>",
      "  );",
      "}",
    ],
  },
  {
    file: "page.tsx",
    lang: "Next.js · App Router",
    lines: [
      'import Link from "next/link";',
      "",
      "export default function HomePage() {",
      "  return (",
      '    <main className="mx-auto max-w-5xl px-6">',
      '      <h1 className="text-5xl font-bold">',
      "        Klaus Samba",
      "      </h1>",
      "      <p>Développeur Full Stack & IA agentique</p>",
      '      <Link href="/projets">Mes projets</Link>',
      "    </main>",
      "  );",
      "}",
    ],
  },
  {
    file: "data.ts",
    lang: "TypeScript",
    lines: [
      "export type Project = {",
      "  slug: string;",
      "  title: string;",
      "  stack: string[];",
      "};",
      "",
      "export const projects: Project[] = [",
      '  { slug: "univers-academy",',
      '    title: "Univers Academy",',
      '    stack: ["Django", "Python"] },',
      '  { slug: "projectbrief",',
      '    title: "ProjectBrief",',
      '    stack: ["Next.js", "React"] },',
      "];",
    ],
  },
];

const KEYWORDS = new Set([
  "from", "import", "export", "default", "function", "return", "const", "let", "var",
  "class", "def", "new", "if", "else", "await", "async", "type", "interface", "extends",
  "True", "False", "None", "null", "undefined", "self",
]);

function tokenize(line: string) {
  const parts = line.split(
    /(\/\/.*|#.*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*\b)/g
  );
  return parts.map((part) => {
    let color = C.text;
    if (/^(\/\/|#)/.test(part)) color = C.comment;
    else if (/^["'`]/.test(part)) color = C.string;
    else if (/^\d/.test(part)) color = C.number;
    else if (KEYWORDS.has(part)) color = C.keyword;
    else if (/^[A-Za-z_$][\w$]*$/.test(part)) color = /^[A-Z]/.test(part) ? C.tag : C.fn;
    return { text: part, color };
  });
}

function buildGlyphs(snippet: (typeof snippets)[number]) {
  const glyphs: Glyph[] = [];
  snippet.lines.forEach((line, row) => {
    let col = 0;
    tokenize(line).forEach((token) => {
      for (const ch of token.text) {
        if (ch === "\t") {
          col += 2;
          continue;
        }
        glyphs.push({ ch, color: token.color, row, col });
        col += 1;
      }
    });
  });
  return glyphs;
}

const prepared = snippets.map((snippet) => ({ ...snippet, glyphs: buildGlyphs(snippet) }));
const TYPE_SPEED = 26;
const ERASE_SPEED = 58;
const HOLD = 2.4;
const GAP = 0.8;

const timings = prepared.map((snippet) => {
  const typing = snippet.glyphs.length / TYPE_SPEED;
  const erasing = snippet.glyphs.length / ERASE_SPEED;
  return { typing, erasing, total: typing + HOLD + erasing + GAP };
});
const CYCLE = timings.reduce((sum, timing) => sum + timing.total, 0);

function typingState(elapsed: number) {
  let time = (elapsed + 2.2) % CYCLE;
  for (let i = 0; i < prepared.length; i++) {
    const timing = timings[i];
    if (time < timing.total) {
      if (time < timing.typing) return { index: i, visible: Math.floor(time * TYPE_SPEED) };
      time -= timing.typing;
      if (time < HOLD) return { index: i, visible: prepared[i].glyphs.length };
      time -= HOLD;
      if (time < timing.erasing) {
        return { index: i, visible: prepared[i].glyphs.length - Math.floor(time * ERASE_SPEED) };
      }
      return { index: i, visible: 0 };
    }
    time -= timing.total;
  }
  return { index: 0, visible: 0 };
}

function makeCanvas(width: number, height: number) {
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

const explorer = [
  { label: "folio", depth: 0, folder: true },
  { label: "src", depth: 1, folder: true },
  { label: "app", depth: 2, folder: true },
  { label: "page.tsx", depth: 3, file: "page.tsx" },
  { label: "components", depth: 2, folder: true },
  { label: "Counter.tsx", depth: 3, file: "Counter.tsx" },
  { label: "lib", depth: 2, folder: true },
  { label: "data.ts", depth: 3, file: "data.ts" },
  { label: "models.py", depth: 1, file: "models.py" },
  { label: "package.json", depth: 1, file: "package.json" },
];

function drawEditor(ctx: CanvasRenderingContext2D, elapsed: number) {
  const W = 1600;
  const H = 900;
  const state = typingState(elapsed);
  const snippet = prepared[state.index];

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  // Barre de titre et onglets
  ctx.fillStyle = C.chrome;
  ctx.fillRect(0, 0, W, 42);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(22 + i * 20, 21, 6, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = C.dim;
  ctx.font = "14px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.fillText("folio — Visual Studio Code", W / 2, 26);
  ctx.textAlign = "left";

  prepared.forEach((item, i) => {
    const x = 330 + i * 190;
    const active = i === state.index;
    ctx.fillStyle = active ? C.bg : C.chrome;
    ctx.fillRect(x, 42, 188, 38);
    if (active) {
      ctx.fillStyle = C.fn;
      ctx.fillRect(x, 42, 188, 2);
    }
    ctx.fillStyle = active ? C.text : C.dim;
    ctx.font = "14px 'JetBrains Mono', monospace";
    ctx.fillText(item.file, x + 14, 66);
    ctx.fillStyle = active ? C.dim : "transparent";
    ctx.fillText("×", x + 166, 66);
  });

  // Barre d'activité
  ctx.fillStyle = C.sidebar;
  ctx.fillRect(0, 42, 56, 808);
  for (let i = 0; i < 5; i++) {
    const y = 76 + i * 52;
    ctx.strokeStyle = i === 0 ? C.text : "#455366";
    ctx.lineWidth = 2;
    ctx.strokeRect(17, y, 20, 20);
    if (i === 0) {
      ctx.fillStyle = C.fn;
      ctx.fillRect(17, y, 2, 20);
    }
  }

  // Explorateur de fichiers
  ctx.fillStyle = C.sidebar;
  ctx.fillRect(56, 42, 244, 808);
  ctx.fillStyle = C.dim;
  ctx.font = "12px 'JetBrains Mono', monospace";
  ctx.fillText("EXPLORATEUR", 74, 68);
  explorer.forEach((entry, i) => {
    const y = 100 + i * 28;
    const active = entry.file === snippet.file;
    if (active) {
      ctx.fillStyle = "rgba(130,170,255,0.12)";
      ctx.fillRect(56, y - 18, 244, 26);
    }
    ctx.fillStyle = active ? C.text : entry.folder ? "#9aa8ba" : C.dim;
    ctx.fillText(entry.folder ? "▾ " : "  ", 70 + entry.depth * 14, y);
    ctx.fillText(entry.label, 86 + entry.depth * 14, y);
  });

  // Fil d'Ariane
  ctx.fillStyle = C.panel;
  ctx.fillRect(300, 80, 1120, 52);
  ctx.fillStyle = C.dim;
  ctx.font = "14px 'JetBrains Mono', monospace";
  ctx.fillText(`folio  ›  ${snippet.file}  ›  ${snippet.lang}`, 326, 112);

  // Numéros de ligne
  ctx.font = "15px 'JetBrains Mono', monospace";
  snippet.lines.forEach((_, i) => {
    ctx.fillStyle = "#3d4a5c";
    ctx.textAlign = "right";
    ctx.fillText(String(i + 1).padStart(2, "0"), CODE_X - 22, CODE_Y + i * LINE_H);
  });
  ctx.textAlign = "left";

  // Code saisi
  ctx.font = "15px 'JetBrains Mono', monospace";
  const visible = Math.max(0, Math.min(state.visible, snippet.glyphs.length));
  for (let i = 0; i < visible; i++) {
    const glyph = snippet.glyphs[i];
    ctx.fillStyle = glyph.color;
    ctx.fillText(glyph.ch, CODE_X + glyph.col * CHAR_W, CODE_Y + glyph.row * LINE_H);
  }

  // Curseur clignotant
  if (Math.floor(elapsed * 2) % 2 === 0) {
    let caretX = CODE_X;
    let caretY = CODE_Y;
    if (visible > 0) {
      const glyph = snippet.glyphs[visible - 1];
      caretX = CODE_X + (glyph.col + 1) * CHAR_W;
      caretY = CODE_Y + glyph.row * LINE_H;
    }
    ctx.fillStyle = C.green;
    ctx.fillRect(caretX, caretY - 15, 2, 19);
  }

  // Minimap
  ctx.fillStyle = "#0b1016";
  ctx.fillRect(1420, 80, 180, 770);
  for (let i = 0; i < snippet.lines.length; i++) {
    const width = 30 + ((i * 37 + state.index * 19) % 110);
    ctx.fillStyle = i % 4 === 0 ? C.keyword : i % 3 === 0 ? C.string : "#334155";
    ctx.globalAlpha = 0.55;
    ctx.fillRect(1434, 92 + i * 12, width, 3);
  }
  ctx.globalAlpha = 1;

  // Terminal intégré
  ctx.fillStyle = "#0a0f15";
  ctx.fillRect(300, 640, 1120, 210);
  ctx.fillStyle = C.border;
  ctx.fillRect(300, 640, 1120, 2);
  ctx.fillStyle = C.dim;
  ctx.font = "13px 'JetBrains Mono', monospace";
  ctx.fillText("TERMINAL", 322, 664);
  const terminalLines = [
    { text: "$ npm run dev", color: C.green },
    { text: "> klaus-samba-portfolio@1.0.0 dev", color: C.dim },
    { text: "▲ Next.js 15.5.31", color: C.text },
    { text: "   Local: http://localhost:3000", color: C.fn },
    { text: `✓ Ready in ${(1.1 + Math.sin(elapsed * 0.4) * 0.1).toFixed(1)}s`, color: C.string },
    { text: `✓ Compiled ${snippet.file} in ${Math.round(80 + Math.sin(elapsed * 2) * 20)}ms`, color: C.string },
  ];
  terminalLines.forEach((line, i) => {
    ctx.fillStyle = line.color;
    ctx.fillText(line.text, 322, 696 + i * 24);
  });
  ctx.fillStyle = C.green;
  ctx.fillRect(322, 832, 8, 14);

  // Barre d'état
  ctx.fillStyle = "#1e3a5f";
  ctx.fillRect(0, 858, 140, 42);
  ctx.fillStyle = "#0f151d";
  ctx.fillRect(140, 858, W - 140, 42);
  ctx.fillStyle = "#e5e7eb";
  ctx.font = "14px 'JetBrains Mono', monospace";
  ctx.fillText("⎇ main*", 18, 884);
  ctx.fillStyle = C.dim;
  ctx.fillText("0  ⚠ 0", 164, 884);
  ctx.textAlign = "right";
  ctx.fillText(`Ln ${snippet.lines.length}, Col 8   Spaces: 2   UTF-8   ${snippet.lang}`, W - 18, 884);
  ctx.textAlign = "left";
}

function makeDeskTexture() {
  const { ctx, texture } = makeCanvas(1024, 512);
  ctx.fillStyle = "#2b1f18";
  ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 220; i++) {
    const y = (i * 37) % 512;
    const alpha = 0.02 + ((i * 13) % 9) * 0.006;
    ctx.fillStyle = `rgba(180,120,75,${alpha})`;
    ctx.fillRect(0, y, 1024, 1 + (i % 3));
  }
  ctx.fillStyle = "rgba(10,6,4,0.28)";
  ctx.fillRect(0, 0, 1024, 40);
  ctx.fillRect(0, 472, 1024, 40);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1);
  return texture;
}

function makeKeyboardTexture() {
  const { ctx, texture } = makeCanvas(1024, 320);
  ctx.fillStyle = "#161b22";
  ctx.fillRect(0, 0, 1024, 320);
  const rows = ["1234567890-=⌫", "qwertyuiop[]\\", "asdfghjkl;'↵", "zxcvbnm,./⇧"];
  rows.forEach((row, r) => {
    let x = 30;
    for (const ch of row) {
      ctx.fillStyle = "#222a35";
      roundRect(ctx, x, 28 + r * 56, 34, 44, 7);
      ctx.fill();
      ctx.fillStyle = "#3a4655";
      roundRect(ctx, x + 2, 30 + r * 56, 30, 38, 6);
      ctx.fill();
      ctx.fillStyle = "#8b9aab";
      ctx.font = "16px 'JetBrains Mono', monospace";
      ctx.fillText(ch, x + 10, 58 + r * 56);
      x += 40;
    }
  });
  ["Ctrl", "Alt", "Cmd"].forEach((label, i) => {
    const x = 30 + i * 60;
    ctx.fillStyle = "#3a4655";
    roundRect(ctx, x, 252, 54, 44, 7);
    ctx.fill();
    ctx.fillStyle = "#8b9aab";
    ctx.font = "14px 'JetBrains Mono', monospace";
    ctx.fillText(label, x + 7, 280);
  });
  ctx.fillStyle = "#3a4655";
  roundRect(ctx, 220, 252, 340, 44, 7);
  ctx.fill();
  ctx.fillStyle = "#8b9aab";
  ctx.fillText("espace", 360, 280);
  return texture;
}

function makeGlowTexture() {
  const { ctx, texture } = makeCanvas(256, 256);
  const gradient = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  gradient.addColorStop(0, "rgba(255,255,255,0.9)");
  gradient.addColorStop(0.4, "rgba(255,255,255,0.25)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  return texture;
}

function Keyboard() {
  const texture = useMemo(() => makeKeyboardTexture(), []);
  return (
    <group position={[0, -1.88, 1.95]} rotation={[-0.16, 0, 0]}>
      <RoundedBox args={[3.5, 0.1, 1.15]} radius={0.05} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#10151c" metalness={0.35} roughness={0.55} />
        <Edges color="#2a3442" threshold={15} />
      </RoundedBox>
      <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.36, 1.02]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Mouse() {
  return (
    <group position={[2.1, -1.86, 2.05]} rotation={[-0.1, 0.12, 0]}>
      <RoundedBox args={[0.32, 0.14, 0.5]} radius={0.14} smoothness={5} castShadow>
        <meshStandardMaterial color="#1a212b" metalness={0.3} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.075, -0.08]}>
        <boxGeometry args={[0.025, 0.02, 0.1]} />
        <meshBasicMaterial color="#3d4a5c" />
      </mesh>
    </group>
  );
}

function CoffeeCup() {
  const steam = useRef<THREE.Group>(null);
  const glow = useMemo(() => makeGlowTexture(), []);
  const puffs = useMemo(
    () => Array.from({ length: 5 }, (_, i) => ({ x: Math.sin(i * 2.1) * 0.07, offset: i * 0.23 })),
    []
  );

  useFrame((state) => {
    if (!steam.current) return;
    steam.current.children.forEach((child, i) => {
      const progress = (state.clock.elapsedTime * 0.35 + puffs[i].offset) % 1;
      child.position.y = progress * 0.9;
      child.position.x = puffs[i].x + Math.sin(state.clock.elapsedTime * 0.8 + i) * 0.05;
      child.scale.setScalar(0.12 + progress * 0.22);
      const material = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      material.opacity = (1 - progress) * 0.18;
    });
  });

  return (
    <group position={[-3.0, -1.68, 1.5]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.24, 0.2, 0.46, 32]} />
        <meshStandardMaterial color="#d8d2c8" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.235, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.21, 32]} />
        <meshStandardMaterial color="#3a2113" roughness={0.25} />
      </mesh>
      <mesh position={[0.27, 0.02, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.13, 0.035, 10, 24]} />
        <meshStandardMaterial color="#d8d2c8" roughness={0.45} />
      </mesh>
      <group ref={steam} position={[0, 0.3, 0]}>
        {puffs.map((_, i) => (
          <mesh key={i}>
            <planeGeometry args={[0.5, 0.5]} />
            <meshBasicMaterial
              map={glow}
              color="#e8e2d8"
              transparent
              opacity={0.15}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Notebook() {
  const texture = useMemo(() => {
    const { ctx, texture: tex } = makeCanvas(512, 512);
    ctx.fillStyle = "#e8e2d4";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "rgba(90,110,140,0.35)";
    ctx.lineWidth = 2;
    for (let y = 40; y < 512; y += 34) {
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(492, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(40,70,120,0.55)";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (let row = 0; row < 6; row++) {
      ctx.beginPath();
      let x = 36;
      const y = 62 + row * 34;
      while (x < 420) {
        const step = 18 + ((row * 11 + x) % 16);
        ctx.lineTo(x, y + Math.sin(x * 0.05 + row) * 3);
        x += step;
      }
      ctx.stroke();
    }
    return tex;
  }, []);

  return (
    <group position={[3.15, -1.87, 0.9]} rotation={[-1.28, -0.2, 0.05]}>
      <mesh receiveShadow>
        <boxGeometry args={[1.1, 0.04, 1.4]} />
        <meshStandardMaterial color="#c9c2b2" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.06, 1.36]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0.62, 0.06, 0]} rotation={[0, 0, 0.2]}>
        <cylinderGeometry args={[0.025, 0.025, 1.3, 12]} />
        <meshStandardMaterial color="#2b3a55" metalness={0.5} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Plant() {
  return (
    <group position={[4.05, -1.7, -0.8]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.26, 0.2, 0.42, 20]} />
        <meshStandardMaterial color="#9b6b52" roughness={0.85} />
      </mesh>
      {[
        [-0.22, 0.55, 0.1],
        [0.2, 0.62, -0.1],
        [0, 0.78, 0.05],
        [-0.1, 0.68, -0.25],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0.3 * (i % 2 ? 1 : -1), 0, 0.25 * (i - 1.5)]}>
          <coneGeometry args={[0.16, 0.55, 8]} />
          <meshStandardMaterial color={i % 2 ? "#3f7d4e" : "#2f6b42"} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function Monitor() {
  const { ctx, texture } = useMemo(() => makeCanvas(1600, 900), []);
  const glow = useMemo(() => makeGlowTexture(), []);

  useFrame((state) => {
    drawEditor(ctx, state.clock.elapsedTime);
    texture.needsUpdate = true;
  });

  return (
    <group position={[0, 0.12, -0.25]} rotation={[-0.015, -0.04, 0]}>
      <mesh position={[0, 0, -0.12]}>
        <planeGeometry args={[7.4, 4.6]} />
        <meshBasicMaterial
          map={glow}
          color="#6ea8ff"
          transparent
          opacity={0.13}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <RoundedBox args={[5.05, 3.0, 0.14]} radius={0.05} smoothness={4} castShadow>
        <meshStandardMaterial color="#141a22" metalness={0.55} roughness={0.42} />
        <Edges color="#2b3542" threshold={15} />
      </RoundedBox>
      <mesh position={[0, 0, 0.076]}>
        <planeGeometry args={[4.78, 2.73]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, -1.72, -0.02]} castShadow>
        <boxGeometry args={[0.16, 0.5, 0.16]} />
        <meshStandardMaterial color="#1b222c" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, -1.97, -0.02]} castShadow>
        <boxGeometry args={[1.3, 0.06, 0.8]} />
        <meshStandardMaterial color="#1b222c" metalness={0.6} roughness={0.35} />
      </mesh>
      <pointLight position={[0, 0.2, 1.1]} color="#7db4ff" intensity={11} distance={6} />
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const intro = 1 - Math.pow(1 - Math.min(1, elapsed / 2.6), 3);
    const scroll = typeof window !== "undefined" ? Math.min(window.scrollY / 800, 1) : 0;
    const radius = 9.5 - intro * 0.9 - scroll * 0.3;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.24, 0.02);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      0.12 - state.pointer.y * 0.14 + Math.sin(elapsed * 0.09) * 0.05 + (1 - intro) * 0.6,
      0.02
    );
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, radius, 0.02);
    camera.lookAt(0, -0.05 + (1 - intro) * 0.2, 0);
  });

  return null;
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const viewportWidth = useThree((state) => state.size.width);
  const scale = viewportWidth < 620 ? 0.62 : viewportWidth < 900 ? 0.78 : 1;
  const deskTexture = useMemo(() => makeDeskTexture(), []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.028, 0.025);
  });

  return (
    <group ref={group} scale={scale}>
      <mesh position={[0, -2.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 16]} />
        <meshStandardMaterial map={deskTexture} roughness={0.86} metalness={0.04} color="#8a6a54" />
      </mesh>
      <Monitor />
      <Keyboard />
      <Mouse />
      <CoffeeCup />
      <Notebook />
      <Plant />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.72, 9.5], fov: 40 }}
      shadows
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#dbe6f5", "#120d09", 0.75]} />
      <directionalLight
        position={[3, 6, 6]}
        intensity={1.7}
        color="#ffe6cf"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />
      <pointLight position={[-4, 2, 3]} intensity={22} color="#ffb27a" distance={12} />
      <pointLight position={[4, -0.5, 2]} intensity={12} color="#7db4ff" distance={10} />
      <CameraRig />
      <Scene />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.32} luminanceThreshold={0.62} luminanceSmoothing={0.3} mipmapBlur />
        <Vignette offset={0.3} darkness={0.45} eskil={false} />
      </EffectComposer>
    </Canvas>
  );
}
