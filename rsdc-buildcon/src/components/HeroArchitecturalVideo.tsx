"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Play, Pause, RotateCcw, Film, Box, Upload, Maximize2, Columns2 } from "lucide-react";

export type HeroLayoutMode = "split" | "fullbleed";

interface HeroArchitecturalVideoProps {
  layoutMode?: HeroLayoutMode;
  onToggleLayoutMode?: () => void;
}

interface AnimatedFloor {
  mesh: THREE.Mesh;
  start: number;
  end: number;
}

interface AnimatedWall {
  group: THREE.Group;
  start: number;
  end: number;
}

interface AnimatedProp {
  obj: THREE.Object3D;
  start: number;
  end: number;
  baseY: number;
}

const PHASES = [
  { id: 0, label: "01. 2D Plan", t: 0.04, desc: "2D blueprint slab" },
  { id: 1, label: "02. Living & Kitchen Glide", t: 0.30, desc: "Low Steadicam pass-through" },
  { id: 2, label: "03. Room Pop-In", t: 0.62, desc: "Crane rise & room assembly" },
  { id: 3, label: "04. 45° Isometric Cutaway", t: 0.88, desc: "Full open-top overview" },
];

const LOOP_SECONDS = 16;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(x: number): number {
  const t = clamp01(x);
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(x: number): number {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function backOut(x: number): number {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#b98a58";
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 32;
  for (let y = 0; y < 512; y += plankH) {
    const shade = (Math.sin(y * 0.45) * 10) | 0;
    ctx.fillStyle = `rgb(${180 + shade}, ${133 + shade}, ${84 + shade})`;
    ctx.fillRect(0, y, 512, plankH - 1);
    ctx.fillStyle = "rgba(85, 52, 24, 0.25)";
    ctx.fillRect(0, y + plankH - 1, 512, 1);

    const offset = ((y / plankH) % 2) * 128;
    for (let x = offset; x < 512; x += 256) {
      ctx.fillRect(x, y, 1.5, plankH);
    }
    ctx.strokeStyle = "rgba(110, 70, 32, 0.14)";
    ctx.lineWidth = 1;
    for (let g = 4; g < plankH - 2; g += 7) {
      ctx.beginPath();
      ctx.moveTo(0, y + g);
      ctx.bezierCurveTo(170, y + g + 2, 340, y + g - 2, 512, y + g);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTileTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ebe6dc";
  ctx.fillRect(0, 0, 512, 512);

  const size = 128;
  for (let y = 0; y < 512; y += size) {
    for (let x = 0; x < 512; x += size) {
      const tint = ((x + y) / size) % 2 === 0 ? 4 : -4;
      ctx.fillStyle = `rgb(${236 + tint}, ${231 + tint}, ${221 + tint})`;
      ctx.fillRect(x + 2, y + 2, size - 4, size - 4);
      ctx.strokeStyle = "rgba(180, 172, 158, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 28);
      ctx.quadraticCurveTo(x + 64, y + 54, x + 114, y + 98);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.5, 2.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBlueprintTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f4f1ea";
  ctx.fillRect(0, 0, 1024, 1024);

  // Drafting grid
  for (let i = 0; i <= 1024; i += 32) {
    ctx.strokeStyle = i % 128 === 0 ? "#d9d3c6" : "#eae5da";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  // World bounds mapped from [-6..6] x [-6..6] -> [0..1024]
  const toPx = (v: number) => ((v + 6) / 12) * 1024;

  // Perimeter blueprint footprint (-4.8..4.8, -4.2..4.2)
  ctx.strokeStyle = "#22262e";
  ctx.lineWidth = 8;
  ctx.strokeRect(
    toPx(-4.8),
    toPx(-4.2),
    toPx(4.8) - toPx(-4.8),
    toPx(4.2) - toPx(-4.2)
  );

  // Room boundary blueprint lines
  ctx.lineWidth = 5;
  // Spine wall x = 0.2
  ctx.beginPath();
  ctx.moveTo(toPx(0.2), toPx(-4.2));
  ctx.lineTo(toPx(0.2), toPx(4.2));
  ctx.stroke();

  // Living / Kitchen threshold z = 0.2
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = "#b88a44";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(toPx(-4.8), toPx(0.2));
  ctx.lineTo(toPx(0.2), toPx(0.2));
  ctx.stroke();
  ctx.setLineDash([]);

  // Bedroom 2 / Master wall z = 0.2 (right side) and Bath wall z = -2.0
  ctx.strokeStyle = "#22262e";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(toPx(0.2), toPx(0.2));
  ctx.lineTo(toPx(4.8), toPx(0.2));
  ctx.moveTo(toPx(0.2), toPx(-2.0));
  ctx.lineTo(toPx(4.8), toPx(-2.0));
  ctx.stroke();

  // Drafting callout lines along exterior margin
  ctx.strokeStyle = "#9b8c76";
  ctx.lineWidth = 2;
  ctx.strokeRect(toPx(-5.25), toPx(-4.65), toPx(5.25) - toPx(-5.25), toPx(4.65) - toPx(-4.65));

  // Brass furniture outlines on 2D plan
  ctx.strokeStyle = "#b88a44";
  ctx.lineWidth = 3;
  // Sectional outline
  ctx.strokeRect(toPx(-4.1), toPx(1.3), toPx(-1.5) - toPx(-4.1), toPx(2.3) - toPx(1.3));
  // Kitchen island outline
  ctx.strokeRect(toPx(-3.1), toPx(-2.5), toPx(-1.1) - toPx(-3.1), toPx(-1.4) - toPx(-2.5));
  // Master bed outline
  ctx.strokeRect(toPx(1.6), toPx(1.4), toPx(3.6) - toPx(1.6), toPx(3.5) - toPx(1.4));

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroArchitecturalVideo({
  layoutMode = "split",
  onToggleLayoutMode,
}: HeroArchitecturalVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<"3d" | "video">("video");
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  const playingRef = useRef(true);
  const progressRef = useRef(0);
  const customUrlRef = useRef<string | null>(null);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (customUrlRef.current) {
        URL.revokeObjectURL(customUrlRef.current);
      }
    };
  }, []);

  const jumpToProgress = (t: number) => {
    const clamped = clamp01(t);
    progressRef.current = clamped;
    setProgress(clamped);
  };

  const handleRestart = () => {
    progressRef.current = 0;
    setProgress(0);
    setIsPlaying(true);
    playingRef.current = true;
  };

  const handleUploadVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customUrlRef.current) {
      URL.revokeObjectURL(customUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    customUrlRef.current = url;
    setCustomVideoUrl(url);
    setMode("video");
  };

  useEffect(() => {
    if (mode !== "3d") return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      const failRaf = requestAnimationFrame(() => setWebglFailed(true));
      return () => cancelAnimationFrame(failRaf);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xebe5da);
    scene.fog = new THREE.Fog(0xebe5da, 22, 46);

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 100);
    renderer.setSize(width, height, false);

    // Warm Natural Daylight & Soft Interior Fill
    const hemiLight = new THREE.HemisphereLight(0xfff8ed, 0xc8bfb0, 0.92);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff0d4, 2.8);
    sunLight.position.set(14, 18, 12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 45;
    sunLight.shadow.camera.left = -10;
    sunLight.shadow.camera.right = 10;
    sunLight.shadow.camera.top = 10;
    sunLight.shadow.camera.bottom = -10;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const warmFillLiving = new THREE.PointLight(0xffdfb0, 1.1, 10);
    warmFillLiving.position.set(-2.3, 2.4, 2.2);
    scene.add(warmFillLiving);

    const warmFillKitchen = new THREE.PointLight(0xffe6c2, 1.2, 10);
    warmFillKitchen.position.set(-2.3, 2.4, -2.0);
    scene.add(warmFillKitchen);

    // Procedural Textures
    const woodTex = createWoodTexture();
    const tileTex = createTileTexture();
    const blueprintTex = createBlueprintTexture();

    // Shared Materials (tracked for cleanup)
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [woodTex, tileTex, blueprintTex];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const wallMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.78 }));
    const wallTopMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x262a33, roughness: 0.55 }));
    const glassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xb7d5e8,
        transparent: true,
        opacity: 0.34,
        roughness: 0.1,
        metalness: 0.08,
      })
    );
    const frameMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x2a2d34, roughness: 0.45, metalness: 0.35 }));
    const woodMat = trackMat(new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.58 }));
    const tileMat = trackMat(new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.36 }));
    const oakMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x9b6b41, roughness: 0.6 }));
    const darkWalnutMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x4b382c, roughness: 0.62 }));
    const sofaFabricMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd8cfc2, roughness: 0.85 }));
    const cushionMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xb88a44, roughness: 0.78 }));
    const rugMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe3dccf, roughness: 0.92 }));
    const quartzMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xfaf8f5, roughness: 0.25 }));
    const cabinetMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x3b3f47, roughness: 0.52 }));
    const steelMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xc5cbd2, roughness: 0.28, metalness: 0.75 }));
    const brassMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xc29349, roughness: 0.3, metalness: 0.7 }));
    const foliageMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x387454, roughness: 0.75 }));
    const potMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xc97b52, roughness: 0.75 }));
    const bedLinenMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xede8df, roughness: 0.86 }));
    const blanketMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x736b60, roughness: 0.85 }));
    const ceramicMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }));

    // 1. 2D Floor Plan Architectural Slab Base (y = 0)
    const groundMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe4ddd0, roughness: 0.95 }));
    const outerGround = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(42, 42)), groundMat);
    outerGround.rotation.x = -Math.PI / 2;
    outerGround.position.y = -0.08;
    outerGround.receiveShadow = true;
    scene.add(outerGround);

    const slabMat = trackMat(new THREE.MeshStandardMaterial({ map: blueprintTex, roughness: 0.82 }));
    const slab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(12, 0.14, 12)), slabMat);
    slab.position.set(0, -0.06, 0);
    slab.receiveShadow = true;
    scene.add(slab);

    // 2. Room Floor Panels (Snap into place t = 0.05..0.32)
    const animatedFloors: AnimatedFloor[] = [];
    const addFloorZone = (
      x1: number,
      z1: number,
      x2: number,
      z2: number,
      mat: THREE.Material,
      start: number,
      end: number
    ) => {
      const w = x2 - x1;
      const d = z2 - z1;
      const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, 0.035, d)), mat);
      mesh.position.set((x1 + x2) / 2, 0.02, (z1 + z2) / 2);
      mesh.receiveShadow = true;
      mesh.scale.set(0.001, 1, 0.001);
      scene.add(mesh);
      animatedFloors.push({ mesh, start, end });
    };

    // Living Room (-4.8..0.2, 0.2..4.2) -> Hardwood
    addFloorZone(-4.72, 0.2, 0.12, 4.12, woodMat, 0.06, 0.18);
    // Kitchen & Dining (-4.8..0.2, -4.2..0.2) -> Cream Porcelain Tile
    addFloorZone(-4.72, -4.12, 0.12, 0.2, tileMat, 0.12, 0.24);
    // Master Bedroom (0.2..4.8, 0.2..4.2) -> Hardwood
    addFloorZone(0.28, 0.28, 4.72, 4.12, woodMat, 0.16, 0.28);
    // Bedroom 2 (0.2..4.8, -2.0..0.2) -> Hardwood
    addFloorZone(0.28, -1.92, 4.72, 0.12, woodMat, 0.20, 0.30);
    // Bathroom (0.2..4.8, -4.2..-2.0) -> Porcelain Tile
    addFloorZone(0.28, -4.12, 4.72, -2.08, tileMat, 0.22, 0.32);

    // 3. Extruding Cutaway Walls along exact 2D Floor Plan Lines (t = 0.12..0.48)
    const animatedWalls: AnimatedWall[] = [];
    const WALL_H = 2.55;
    const WALL_T = 0.16;

    const addWallSegment = (
      x1: number,
      z1: number,
      x2: number,
      z2: number,
      height: number,
      start: number,
      end: number,
      opts?: { yOffset?: number; withGlass?: boolean }
    ) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const angle = Math.atan2(dz, dx);

      const g = new THREE.Group();
      g.position.set((x1 + x2) / 2, opts?.yOffset || 0.02, (z1 + z2) / 2);
      g.rotation.y = -angle;

      const body = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(len, height, WALL_T)), wallMat);
      body.position.y = height / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const cap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(len + 0.01, 0.04, WALL_T + 0.01)), wallTopMat);
      cap.position.y = height + 0.01;
      g.add(cap);

      if (opts?.withGlass) {
        const winH = 1.45;
        const winFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(len, 0.06, WALL_T + 0.02)), frameMat);
        winFrame.position.y = height + 0.04;
        g.add(winFrame);

        const glass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(len - 0.06, winH, 0.03)), glassMat);
        glass.position.y = height + winH / 2;
        g.add(glass);

        const header = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(len, 0.25, WALL_T)), wallMat);
        header.position.y = height + winH + 0.12;
        header.castShadow = true;
        g.add(header);

        const topCap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(len + 0.01, 0.04, WALL_T + 0.01)), wallTopMat);
        topCap.position.y = WALL_H;
        g.add(topCap);
      }

      g.scale.y = 0.001;
      scene.add(g);
      animatedWalls.push({ group: g, start, end });
    };

    // Living Room Perimeter (Left wall x = -4.8 with large daylight window opening)
    addWallSegment(-4.8, 4.2, -4.8, 3.1, WALL_H, 0.12, 0.30);
    addWallSegment(-4.8, 3.1, -4.8, 1.1, 0.75, 0.12, 0.30, { withGlass: true });
    addWallSegment(-4.8, 1.1, -4.8, 0.2, WALL_H, 0.14, 0.32);

    // Kitchen Left Wall (x = -4.8) with window above counter
    addWallSegment(-4.8, 0.2, -4.8, -1.2, WALL_H, 0.18, 0.36);
    addWallSegment(-4.8, -1.2, -4.8, -3.2, 0.95, 0.18, 0.36, { withGlass: true });
    addWallSegment(-4.8, -3.2, -4.8, -4.2, WALL_H, 0.20, 0.38);

    // Back Kitchen & Bath Wall (z = -4.2)
    addWallSegment(-4.8, -4.2, -2.8, -4.2, WALL_H, 0.22, 0.40);
    addWallSegment(-2.8, -4.2, -1.0, -4.2, 0.95, 0.22, 0.40, { withGlass: true });
    addWallSegment(-1.0, -4.2, 4.8, -4.2, WALL_H, 0.24, 0.42);

    // Front South Cutaway Perimeter (z = 4.2, kept at knee/sill height for clear close-up & isometric sightlines)
    addWallSegment(-4.8, 4.2, 0.2, 4.2, 0.55, 0.12, 0.28);
    addWallSegment(0.2, 4.2, 4.8, 4.2, 0.75, 0.20, 0.38, { withGlass: true });

    // Right East Wall (x = 4.8)
    addWallSegment(4.8, 4.2, 4.8, 2.4, WALL_H, 0.24, 0.44);
    addWallSegment(4.8, 2.4, 4.8, 0.6, 0.85, 0.26, 0.44, { withGlass: true });
    addWallSegment(4.8, 0.6, 4.8, -4.2, WALL_H, 0.26, 0.46);

    // Interior Spine Wall (x = 0.2, with doorway corridor to bedrooms & living)
    addWallSegment(0.2, -4.2, 0.2, -1.6, WALL_H, 0.22, 0.42);
    addWallSegment(0.2, -0.5, 0.2, 1.3, WALL_H, 0.22, 0.42);
    addWallSegment(0.2, 2.3, 0.2, 4.2, WALL_H, 0.22, 0.42);

    // Bedroom / Bath Interior Partition Walls
    addWallSegment(0.2, 0.2, 4.8, 0.2, WALL_H, 0.28, 0.46);
    addWallSegment(0.2, -2.0, 4.8, -2.0, WALL_H, 0.30, 0.48);

    // 4. Room-by-Room Furniture, Appliances & Plants (Pop-In t = 0.22..0.76)
    const animatedProps: AnimatedProp[] = [];
    const registerProp = (obj: THREE.Object3D, start: number, end: number) => {
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      const baseY = obj.position.y;
      obj.scale.set(0.001, 0.001, 0.001);
      scene.add(obj);
      animatedProps.push({ obj, start, end, baseY });
    };

    const makePlant = (x: number, z: number, heightScale = 1): THREE.Group => {
      const g = new THREE.Group();
      g.position.set(x, 0.04, z);
      const pot = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.14, 0.34, 14)), potMat);
      pot.position.y = 0.17;
      g.add(pot);

      const leaf1 = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.26 * heightScale, 12, 10)), foliageMat);
      leaf1.position.set(0, 0.52 * heightScale, 0);
      g.add(leaf1);
      const leaf2 = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.19 * heightScale, 10, 8)), foliageMat);
      leaf2.position.set(0.12, 0.64 * heightScale, 0.08);
      g.add(leaf2);
      return g;
    };

    // --- LIVING ROOM (t = 0.22..0.42) ---
    // Area Rug
    const rug = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.8, 0.02, 2.3)), rugMat);
    rug.position.set(-2.5, 0.045, 2.25);
    registerProp(rug, 0.22, 0.30);

    // L-Shaped Modern Sectional Sofa
    const sofa = new THREE.Group();
    sofa.position.set(-3.3, 0.05, 2.1);
    const sofaBase1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.1, 0.36, 0.85)), sofaFabricMat);
    sofaBase1.position.set(0.45, 0.18, 0);
    sofa.add(sofaBase1);
    const sofaBack1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.1, 0.45, 0.18)), sofaFabricMat);
    sofaBack1.position.set(0.45, 0.45, -0.34);
    sofa.add(sofaBack1);
    const sofaChaise = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.85, 0.36, 1.55)), sofaFabricMat);
    sofaChaise.position.set(-0.2, 0.18, 0.35);
    sofa.add(sofaChaise);
    for (let c = 0; c < 3; c++) {
      const cushion = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.28, 0.12)), cushionMat);
      cushion.position.set(-0.1 + c * 0.55, 0.45, -0.18);
      sofa.add(cushion);
    }
    registerProp(sofa, 0.25, 0.35);

    // Coffee Table
    const coffeeTable = new THREE.Group();
    coffeeTable.position.set(-2.35, 0.05, 2.75);
    const ctTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.05, 0.06, 0.62)), quartzMat);
    ctTop.position.y = 0.34;
    coffeeTable.add(ctTop);
    const ctBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.22, 0.26, 0.32, 16)), brassMat);
    ctBase.position.y = 0.16;
    coffeeTable.add(ctBase);
    registerProp(coffeeTable, 0.29, 0.38);

    // Oak TV Console + Flat Screen (against spine wall x = -0.15)
    const tvUnit = new THREE.Group();
    tvUnit.position.set(-0.35, 0.05, 2.4);
    const mediaCredenza = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.45, 0.42, 1.9)), oakMat);
    mediaCredenza.position.y = 0.21;
    tvUnit.add(mediaCredenza);
    const tvScreen = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.72, 1.35)), frameMat);
    tvScreen.position.set(0.12, 0.92, 0);
    tvUnit.add(tvScreen);
    registerProp(tvUnit, 0.33, 0.41);

    // Living Plants
    registerProp(makePlant(-4.25, 3.65, 1.25), 0.35, 0.43);
    registerProp(makePlant(-0.4, 3.7, 0.9), 0.37, 0.44);

    // --- KITCHEN & DINING (t = 0.34..0.56) ---
    // Back Kitchen Cabinetry + Quartz Counter (z = -3.75)
    const kitchenBack = new THREE.Group();
    kitchenBack.position.set(-2.5, 0.04, -3.72);
    const cabLower = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.5, 0.85, 0.68)), cabinetMat);
    cabLower.position.y = 0.425;
    kitchenBack.add(cabLower);
    const counterTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.54, 0.06, 0.72)), quartzMat);
    counterTop.position.y = 0.88;
    kitchenBack.add(counterTop);
    const cabUpper = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 0.68, 0.38)), oakMat);
    cabUpper.position.set(-0.35, 1.85, -0.14);
    kitchenBack.add(cabUpper);
    const rangeHood = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.35, 0.55, 4)), steelMat);
    rangeHood.rotation.y = Math.PI / 4;
    rangeHood.position.set(0.1, 1.82, 0.02);
    kitchenBack.add(rangeHood);
    const cooktop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.65, 0.03, 0.48)), frameMat);
    cooktop.position.set(0.1, 0.92, 0);
    kitchenBack.add(cooktop);
    registerProp(kitchenBack, 0.34, 0.46);

    // Left Return Counter + Sink (x = -4.35, z = -2.4)
    const kitchenLeft = new THREE.Group();
    kitchenLeft.position.set(-4.35, 0.04, -2.3);
    const klCab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.85, 2.2)), cabinetMat);
    klCab.position.y = 0.425;
    kitchenLeft.add(klCab);
    const klTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.72, 0.06, 2.22)), quartzMat);
    klTop.position.y = 0.88;
    kitchenLeft.add(klTop);
    const sinkBasin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.03, 0.6)), steelMat);
    sinkBasin.position.set(0.02, 0.915, 0);
    kitchenLeft.add(sinkBasin);
    registerProp(kitchenLeft, 0.38, 0.49);

    // Stainless Steel Refrigerator
    const fridge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.78, 1.88, 0.72)), steelMat);
    fridge.position.set(-0.38, 0.98, -3.72);
    registerProp(fridge, 0.40, 0.50);

    // Central Kitchen Island + Barstools
    const island = new THREE.Group();
    island.position.set(-2.1, 0.04, -1.95);
    const islBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.0, 0.86, 0.95)), darkWalnutMat);
    islBase.position.y = 0.43;
    island.add(islBase);
    const islTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.14, 0.07, 1.08)), quartzMat);
    islTop.position.y = 0.895;
    island.add(islTop);
    for (let s = -1; s <= 1; s++) {
      const stool = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.17, 0.15, 0.62, 12)), oakMat);
      stool.position.set(s * 0.62, 0.31, 0.72);
      island.add(stool);
    }
    registerProp(island, 0.42, 0.54);

    // Dining Table & Chairs
    const dining = new THREE.Group();
    dining.position.set(-2.1, 0.04, -0.35);
    const dTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.7, 0.06, 0.95)), oakMat);
    dTop.position.y = 0.74;
    dining.add(dTop);
    const dLeg = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.8, 0.72, 0.35)), darkWalnutMat);
    dLeg.position.y = 0.36;
    dining.add(dLeg);
    for (let c = -1; c <= 1; c += 2) {
      const ch1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.38, 0.44, 0.38)), sofaFabricMat);
      ch1.position.set(c * 0.42, 0.22, -0.62);
      dining.add(ch1);
      const ch2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.38, 0.44, 0.38)), sofaFabricMat);
      ch2.position.set(c * 0.42, 0.22, 0.62);
      dining.add(ch2);
    }
    registerProp(dining, 0.46, 0.56);
    registerProp(makePlant(-4.3, -0.45, 1.05), 0.48, 0.56);

    // --- MASTER BEDROOM & BEDROOM 2 (t = 0.50..0.68) ---
    const makeBed = (x: number, z: number, width: number) => {
      const g = new THREE.Group();
      g.position.set(x, 0.04, z);
      const frame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width + 0.14, 0.28, 2.05)), darkWalnutMat);
      frame.position.y = 0.14;
      g.add(frame);
      const mattress = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width, 0.22, 1.95)), bedLinenMat);
      mattress.position.y = 0.38;
      g.add(mattress);
      const throwBlanket = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width + 0.02, 0.06, 0.9)), blanketMat);
      throwBlanket.position.set(0, 0.49, 0.45);
      g.add(throwBlanket);
      const headboard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width + 0.22, 0.95, 0.12)), oakMat);
      headboard.position.set(0, 0.48, -0.98);
      g.add(headboard);
      for (const px of [-width * 0.24, width * 0.24]) {
        const pillow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width * 0.36, 0.12, 0.34)), ceramicMat);
        pillow.position.set(px, 0.53, -0.72);
        g.add(pillow);
      }
      return g;
    };

    registerProp(makeBed(2.6, 1.55, 1.75), 0.50, 0.62);
    const wardrobeMaster = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.6, 2.1, 2.1)), oakMat);
    wardrobeMaster.position.set(4.35, 1.09, 2.8);
    registerProp(wardrobeMaster, 0.54, 0.64);
    registerProp(makePlant(0.8, 3.6, 1.1), 0.56, 0.66);

    // Bedroom 2
    registerProp(makeBed(2.6, -1.0, 1.35), 0.56, 0.67);
    const studyDesk = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.55, 0.74, 1.3)), oakMat);
    studyDesk.position.set(4.35, 0.41, -0.95);
    registerProp(studyDesk, 0.59, 0.68);

    // --- BATHROOM FIXTURES (t = 0.60..0.76) ---
    // Freestanding Tub
    const tub = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.36, 0.95, 6, 14)), ceramicMat);
    tub.rotation.z = Math.PI / 2;
    tub.position.set(3.65, 0.36, -3.55);
    registerProp(tub, 0.60, 0.71);

    // Vanity Counter & Mirror
    const vanity = new THREE.Group();
    vanity.position.set(1.55, 0.04, -3.72);
    const vCab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.4, 0.76, 0.54)), oakMat);
    vCab.position.y = 0.38;
    vanity.add(vCab);
    const vTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.44, 0.05, 0.58)), quartzMat);
    vTop.position.y = 0.78;
    vanity.add(vTop);
    const vMirror = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.2, 0.78, 0.03)), steelMat);
    vMirror.position.set(0, 1.48, -0.25);
    vanity.add(vMirror);
    registerProp(vanity, 0.63, 0.74);

    // Glass Shower Enclosure + WC
    const showerGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 1.95, 1.25)), glassMat);
    showerGlass.position.set(3.35, 1.0, -2.65);
    registerProp(showerGlass, 0.66, 0.75);

    const wc = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.42, 0.58)), ceramicMat);
    wc.position.set(1.15, 0.25, -2.55);
    registerProp(wc, 0.67, 0.76);

    // Camera Helpers
    const camPos = new THREE.Vector3();
    const camTarget = new THREE.Vector3();

    const applyAnimationAt = (t: number) => {
      // Floors snap in
      for (const f of animatedFloors) {
        const p = easeOutCubic((t - f.start) / (f.end - f.start));
        const s = Math.max(0.001, p);
        f.mesh.scale.set(s, 1, s);
      }

      // Walls extrude upward along exact 2D floor plan lines
      for (const w of animatedWalls) {
        const p = easeOutCubic((t - w.start) / (w.end - w.start));
        w.group.scale.y = Math.max(0.001, p);
      }

      // Furniture & fixtures pop in room-by-room
      for (const prop of animatedProps) {
        const raw = (t - prop.start) / (prop.end - prop.start);
        if (raw <= 0) {
          prop.obj.scale.set(0.001, 0.001, 0.001);
        } else {
          const s = Math.max(0.001, backOut(raw));
          prop.obj.scale.set(s, s, s);
          prop.obj.position.y = prop.baseY + (1 - clamp01(raw)) * 0.18;
        }
      }

      // Camera Choreography:
      // 0.00..0.15: Low close-up just inches above the 2D floor plan
      // 0.15..0.52: Smooth Steadicam glide forward through living room into kitchen
      // 0.52..0.82: Continuous pullback & upward crane arc into 45-degree isometric cutaway
      // 0.82..1.00: Wide 45-degree isometric cutaway hold & gentle orbit
      if (t < 0.15) {
        const p = easeInOutCubic(t / 0.15);
        camPos.set(-2.3, 0.36 + p * 0.12, 4.75 - p * 0.45);
        camTarget.set(-2.3, 0.28 + p * 0.16, 0.5);
        camera.fov = 54;
      } else if (t < 0.52) {
        const p = easeInOutCubic((t - 0.15) / 0.37);
        camPos.lerpVectors(
          new THREE.Vector3(-2.3, 0.48, 4.3),
          new THREE.Vector3(-1.95, 1.15, -1.1),
          p
        );
        // Add gentle Steadicam micro-arc through living-kitchen threshold
        camPos.x -= Math.sin(p * Math.PI) * 0.35;
        camTarget.lerpVectors(
          new THREE.Vector3(-2.3, 0.44, 0.5),
          new THREE.Vector3(-2.0, 0.92, -3.6),
          p
        );
        camera.fov = 54 - p * 4;
      } else if (t < 0.82) {
        const p = easeInOutCubic((t - 0.52) / 0.30);
        camPos.lerpVectors(
          new THREE.Vector3(-1.95, 1.15, -1.1),
          new THREE.Vector3(11.2, 12.2, 11.2),
          p
        );
        // Smooth upward crane arc lift
        camPos.y += Math.sin(p * Math.PI) * 1.4;
        camTarget.lerpVectors(
          new THREE.Vector3(-2.0, 0.92, -3.6),
          new THREE.Vector3(0, 0.6, 0),
          p
        );
        camera.fov = 50 - p * 14;
      } else {
        const p = easeInOutCubic((t - 0.82) / 0.18);
        camPos.lerpVectors(
          new THREE.Vector3(11.2, 12.2, 11.2),
          new THREE.Vector3(12.6, 12.6, 9.2),
          p
        );
        camTarget.set(0, 0.6, 0);
        camera.fov = 36;
      }

      camera.position.copy(camPos);
      camera.lookAt(camTarget);
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime: number | null = null;
    let lastUiSync = 0;

    const animate = (now: number) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      if (playingRef.current) {
        progressRef.current = (progressRef.current + dt / LOOP_SECONDS) % 1;
        if (now - lastUiSync > 90) {
          setProgress(progressRef.current);
          lastUiSync = now;
        }
      }

      applyAnimationAt(progressRef.current);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    applyAnimationAt(progressRef.current);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [mode]);

  const activePhaseIndex =
    progress < 0.15 ? 0 : progress < 0.52 ? 1 : progress < 0.82 ? 2 : 3;

  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[430px] overflow-hidden bg-charcoal select-none">
      {/* Main Media Viewport: Live 3D WebGL OR MP4 Video */}
      {mode === "3d" && !webglFailed ? (
        <div ref={containerRef} className="absolute inset-0 w-full h-full" />
      ) : (
        <video
          key={customVideoUrl || "/videos/hero-timelapse.mp4"}
          src={customVideoUrl || "/videos/hero-timelapse.mp4"}
          poster="/images/hero-isometric-cutaway.jpg"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Subtle vignette for control legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/55" />

      {/* Top HUD Bar: Mode Switcher + Upload + Layout Toggle */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-charcoal/80 backdrop-blur-md border border-white/15 p-1">
          <button
            type="button"
            onClick={() => setMode("3d")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
              mode === "3d" && !webglFailed
                ? "bg-brass text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            <span>3D Live Choreography</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("video")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
              mode === "video" || webglFailed
                ? "bg-brass text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>MP4 Video</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-white/75 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Upload className="h-3.5 w-3.5 text-brass" />
            <span>Upload .MP4</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/webm"
            onChange={handleUploadVideo}
            className="hidden"
          />
        </div>

        {onToggleLayoutMode && (
          <button
            type="button"
            onClick={onToggleLayoutMode}
            className="inline-flex items-center gap-1.5 rounded-xl bg-charcoal/80 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white/85 hover:text-white hover:border-brass transition-colors"
            title="Switch between Split Stage and Full-Bleed Hero Background"
          >
            {layoutMode === "split" ? (
              <>
                <Maximize2 className="h-3.5 w-3.5 text-brass" />
                <span>Full-Bleed Mode</span>
              </>
            ) : (
              <>
                <Columns2 className="h-3.5 w-3.5 text-brass" />
                <span>Split Stage Mode</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Bottom HUD Bar: Phase Timeline Pills & Playback Controls */}
      {mode === "3d" && !webglFailed && (
        <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-4 space-y-2.5">
          {/* Phase Scrubber Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {PHASES.map((phase, idx) => {
              const active = idx === activePhaseIndex;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => jumpToProgress(phase.t)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all backdrop-blur-md border ${
                    active
                      ? "bg-brass border-brass text-white shadow-sm"
                      : "bg-charcoal/75 border-white/15 text-white/75 hover:text-white hover:border-white/35"
                  }`}
                >
                  {phase.label}
                </button>
              );
            })}
          </div>

          {/* Scrubber Bar + Play/Pause/Restart */}
          <div className="flex items-center gap-2.5 rounded-xl bg-charcoal/80 backdrop-blur-md border border-white/15 px-3 py-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause 3D time-lapse" : "Play 3D time-lapse"}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-brass transition-colors shrink-0"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart time-lapse"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(progress * 1000)}
              onChange={(e) => jumpToProgress(Number(e.target.value) / 1000)}
              aria-label="Scrub architectural time-lapse timeline"
              className="arch-range flex-1"
            />

            <span className="text-[11px] font-medium text-white/75 tabular-nums shrink-0 hidden sm:inline">
              {PHASES[activePhaseIndex].desc}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
