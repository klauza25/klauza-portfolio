"use client";

import { Suspense, useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { GLTFLoader, KTX2Loader } from "three-stdlib";
import * as THREE from "three";

/** Modèle 3D réel — laptop CC0 1.0 (tevy.dev), URL épinglée, CORS ouvert. */
const LAPTOP_MODEL = "https://tevy.dev/models/laptop/v1/lod1.glb";

const C = {
  bg: "#0d1117",
  chrome: "#151b24",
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

function makeEditorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 900;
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
    if (active) {
      ctx.fillStyle = C.dim;
      ctx.fillText("×", x + 166, 66);
    }
  });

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

  ctx.fillStyle = "#111820";
  ctx.fillRect(300, 80, 1120, 52);
  ctx.fillStyle = C.dim;
  ctx.font = "14px 'JetBrains Mono', monospace";
  ctx.fillText(`folio  ›  ${snippet.file}  ›  ${snippet.lang}`, 326, 112);

  ctx.font = "15px 'JetBrains Mono', monospace";
  snippet.lines.forEach((_, i) => {
    ctx.fillStyle = "#3d4a5c";
    ctx.textAlign = "right";
    ctx.fillText(String(i + 1).padStart(2, "0"), CODE_X - 22, CODE_Y + i * LINE_H);
  });
  ctx.textAlign = "left";

  const visible = Math.max(0, Math.min(state.visible, snippet.glyphs.length));
  for (let i = 0; i < visible; i++) {
    const glyph = snippet.glyphs[i];
    ctx.fillStyle = glyph.color;
    ctx.fillText(glyph.ch, CODE_X + glyph.col * CHAR_W, CODE_Y + glyph.row * LINE_H);
  }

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

  ctx.fillStyle = "#0b1016";
  ctx.fillRect(1420, 80, 180, 770);
  for (let i = 0; i < snippet.lines.length; i++) {
    const width = 30 + ((i * 37 + state.index * 19) % 110);
    ctx.fillStyle = i % 4 === 0 ? C.keyword : i % 3 === 0 ? C.string : "#334155";
    ctx.globalAlpha = 0.55;
    ctx.fillRect(1434, 92 + i * 12, width, 3);
  }
  ctx.globalAlpha = 1;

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

  ctx.fillStyle = "#1e3a5f";
  ctx.fillRect(0, 858, 140, 42);
  ctx.fillStyle = C.sidebar;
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

type Overlay = {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  width: number;
  height: number;
};

function RealLaptop({ editorTexture }: { editorTexture: THREE.Texture }) {
  const { camera, gl, size } = useThree();
  const extendLoader = useCallback(
    (loader: GLTFLoader) => {
      const ktx2 = new KTX2Loader()
        .setTranscoderPath("/basis/")
        .detectSupport(gl);
      loader.setKTX2Loader(ktx2);
    },
    [gl]
  );
  const { scene } = useGLTF(LAPTOP_MODEL, true, true, extendLoader);
  const [overlay, setOverlay] = useState<Overlay | null>(null);

  const model = useMemo(() => {
    const cloned = scene.clone(true);
    const modelScale = size.width < 620 ? 10.5 : size.width < 900 ? 10 : 9;
    cloned.scale.setScalar(modelScale);
    cloned.rotation.set(0.06, -0.16, 0);
    cloned.position.set(0, -1.35, 0.35);
    cloned.updateMatrixWorld(true);
    return cloned;
  }, [scene, size.width]);

  useLayoutEffect(() => {
    let screenMesh: THREE.Mesh | undefined;
    model.traverse((object) => {
      if ((object as THREE.Mesh).isMesh && object.name === "screen") {
        screenMesh = object as THREE.Mesh;
      }
    });
    if (!screenMesh) return;

    const geometry = screenMesh.geometry;
    geometry.computeBoundingBox();
    const box = geometry.boundingBox;
    if (!box) return;

    const matrix = screenMesh.matrixWorld.elements;
    const xAxis = new THREE.Vector3(matrix[0], matrix[1], matrix[2]);
    const zAxis = new THREE.Vector3(matrix[8], matrix[9], matrix[10]);
    const width = (box.max.x - box.min.x) * xAxis.length();
    const height = (box.max.z - box.min.z) * zAxis.length();
    xAxis.normalize();
    zAxis.normalize();

    const center = box.getCenter(new THREE.Vector3()).applyMatrix4(screenMesh.matrixWorld);
    const normal = xAxis.clone().cross(zAxis).normalize();
    const toCamera = camera.position.clone().sub(center).normalize();
    if (normal.dot(toCamera) < 0) {
      zAxis.negate();
      normal.negate();
    }

    const quaternion = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(xAxis, zAxis, normal)
    );
    const position = center.clone().add(normal.clone().multiplyScalar(0.01));
    setOverlay({ position, quaternion, width: width * 0.97, height: height * 0.97 });
  }, [model, camera]);

  return (
    <group>
      <primitive object={model} />
      {overlay && (
        <mesh position={overlay.position} quaternion={overlay.quaternion}>
          <planeGeometry args={[overlay.width, overlay.height]} />
          <meshBasicMaterial map={editorTexture} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const intro = 1 - Math.pow(1 - Math.min(1, elapsed / 2.6), 3);
    const scroll = typeof window !== "undefined" ? Math.min(window.scrollY / 800, 1) : 0;
    const radius = 8.7 - intro * 0.7 - scroll * 0.25;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.2, 0.02);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      0.05 - state.pointer.y * 0.12 + Math.sin(elapsed * 0.08) * 0.04 + (1 - intro) * 0.5,
      0.02
    );
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, radius, 0.02);
    camera.lookAt(0, -0.1 + (1 - intro) * 0.2, 0);
  });

  return null;
}

function Scene() {
  const { ctx, texture } = useMemo(() => makeEditorTexture(), []);
  const viewportWidth = useThree((state) => state.size.width);
  const scale = viewportWidth < 620 ? 0.68 : viewportWidth < 900 ? 0.84 : 1;
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    drawEditor(ctx, state.clock.elapsedTime);
    texture.needsUpdate = true;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.02, 0.025);
    }
  });

  return (
    <group ref={group} scale={scale}>
      <Suspense fallback={null}>
        <RealLaptop editorTexture={texture} />
      </Suspense>
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.55, 8.7], fov: 40 }}
      shadows
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.85} />
      <hemisphereLight args={["#e6edf7", "#1a1410", 0.9]} />
      <directionalLight
        position={[3, 6, 6]}
        intensity={1.9}
        color="#fff1e2"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <pointLight position={[-3.5, 1.5, 3]} intensity={20} color="#ffb27a" distance={12} />
      <CameraRig />
      <Scene />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.3} luminanceThreshold={0.65} luminanceSmoothing={0.3} mipmapBlur />
        <Vignette offset={0.3} darkness={0.4} eskil={false} />
      </EffectComposer>
    </Canvas>
  );
}
