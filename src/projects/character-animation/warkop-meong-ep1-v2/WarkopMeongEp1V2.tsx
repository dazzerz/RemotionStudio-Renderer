// Warkop Meong — Episode 1 v2: "Warung Ini Mau Ditutup"
// REBUILD (Maya 4 Des 06:30 WIB menolak v1 foto-zoom: kucing harus BERGERAK + NGOMONG).
// v2 = kucing 3D prosedural ARTIKULASI (Profil A cinematic realistis) + DIALOG bersuara
// (Piper TTS lokal, tanpa AI Studio) + lip-sync dari envelope amplitudo MP3 asli.
// Naskah dialog: ~/workspace/video-warkop-meong-ep1-v2/RESEARCH-SCRIPT-V2.md (18 baris).
// Timeline audio asli: ./dialogue.ts (start/dur/words/env per baris, dari faster-whisper base).
// TANPA AI Studio (perintah Maya 4 Des 03:23 WIB). TANPA layanan eksternal ber-login.
// Profil: A cinematic — BUKAN Profil B toy. Kucing realistis (bukan kartun).
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  EDITORIAL_FONTS,
  useEditorialFonts,
} from "../../motion-graphics/editorial-kit/EditorialPrimitives";
import { DIALOGUE, TOTAL_SEC } from "./dialogue";

export const FPS = 30;
export const END_CARD_SEC = 5;
export const DURATION_SEC = Math.ceil(TOTAL_SEC) + END_CARD_SEC; // 47 + 5 = 52
export const TOTAL_FRAMES = DURATION_SEC * FPS;

const AUDIO_DIR = "audio/warkop-meong-ep1-v2";
const TEXT_SHADOW = "0 6px 18px rgba(0, 0, 0, 0.92)";
const ACCENT = "#FFC53D";
const ACCENT_HOT = "#FFE600";

// ---------- util deterministik ----------
const hash01 = (n: number): number => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};
const mulberry = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

// ---------- tekstur prosedural (CanvasTexture, useMemo) ----------
function makeFurTexture(
  base: string,
  speckDark: string,
  speckLight: string,
  stripes: string | null,
  seed: number,
  patches: string[] | null
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  const rnd = mulberry(seed);
  // bintik bulu halus
  for (let i = 0; i < 2200; i++) {
    const x = rnd() * 256;
    const y = rnd() * 256;
    ctx.fillStyle = rnd() > 0.5 ? speckDark : speckLight;
    ctx.globalAlpha = 0.12 + rnd() * 0.22;
    ctx.fillRect(x, y, 1 + rnd() * 2, 1 + rnd() * 3);
  }
  ctx.globalAlpha = 1;
  // belang tabby vertikal
  if (stripes) {
    ctx.strokeStyle = stripes;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 7;
    for (let x = 14; x < 256; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, -10);
      ctx.bezierCurveTo(x + 8, 80, x - 8, 170, x + 4, 266);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  // bercak calico
  if (patches) {
    patches.forEach((col, pi) => {
      ctx.fillStyle = col;
      for (let b = 0; b < 5; b++) {
        const x = 30 + rnd() * 200;
        const y = 20 + rnd() * 210;
        const r = 18 + rnd() * 30;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * (0.6 + rnd() * 0.5), rnd() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      void pi;
    });
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWoodTexture(base: string, plank: string, seed: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  const rnd = mulberry(seed);
  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = plank;
    ctx.globalAlpha = 0.35 + rnd() * 0.3;
    ctx.fillRect(0, y, 256, 3);
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = rnd() > 0.5 ? "#00000022" : "#FFFFFF18";
      ctx.fillRect(rnd() * 256, y + 4 + rnd() * 24, 20 + rnd() * 60, 1.5);
    }
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBambooTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#B98D54";
  ctx.fillRect(0, 0, 256, 256);
  // anyaman horizontal + vertikal
  for (let y = 0; y < 256; y += 16) {
    ctx.fillStyle = y % 32 === 0 ? "#C89A5E" : "#A87B44";
    ctx.fillRect(0, y, 256, 14);
    ctx.fillStyle = "#00000018";
    ctx.fillRect(0, y + 14, 256, 2);
  }
  for (let x = 0; x < 256; x += 32) {
    ctx.fillStyle = "#00000010";
    ctx.fillRect(x, 0, 2, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRadialShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, "rgba(0,0,0,0.55)");
  g.addColorStop(0.6, "rgba(0,0,0,0.28)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function makeSkyTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#7FB2E5");
  g.addColorStop(0.45, "#F6C98A");
  g.addColorStop(0.62, "#F9A85C");
  g.addColorStop(0.75, "#7FA96B");
  g.addColorStop(1, "#4E7A45");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- konfigurasi karakter (dari kartu karakter) ----------
export type CharId = "KOPI" | "SUSU" | "GULA" | "ROTI" | "PAHIT" | "MOKA";

interface CharCfg {
  fur: string;
  belly: string;
  speckDark: string;
  speckLight: string;
  stripes: string | null;
  patches: string[] | null;
  eye: string;
  scale: number;
  accessory: "apron" | "kerudung" | "jambul" | "syal" | "none";
  accessoryColor: string;
  seed: number;
}

export const CHARS: Record<CharId, CharCfg> = {
  KOPI: {
    fur: "#D97B2B", belly: "#F2D3A0", speckDark: "#8A4A12", speckLight: "#F0A85A",
    stripes: "#7A3E0E", patches: null, eye: "#3A2410", scale: 1.0,
    accessory: "apron", accessoryColor: "#6B4226", seed: 11,
  },
  SUSU: {
    fur: "#F5F2EA", belly: "#FFFFFF", speckDark: "#CFC8B8", speckLight: "#FFFFFF",
    stripes: null, patches: null, eye: "#4A3220", scale: 0.95,
    accessory: "kerudung", accessoryColor: "#7A9B76", seed: 22,
  },
  GULA: {
    fur: "#E8D9B0", belly: "#FBF3DC", speckDark: "#B99F68", speckLight: "#FFF6DA",
    stripes: null, patches: null, eye: "#2E1F0E", scale: 0.82,
    accessory: "jambul", accessoryColor: "#D9B96A", seed: 33,
  },
  ROTI: {
    fur: "#8A8D94", belly: "#C9CBD2", speckDark: "#55585F", speckLight: "#B9BCC4",
    stripes: "#5A5D64", patches: null, eye: "#241F1A", scale: 1.28,
    accessory: "none", accessoryColor: "#000000", seed: 44,
  },
  PAHIT: {
    fur: "#23232A", belly: "#34343E", speckDark: "#000000", speckLight: "#4A4A58",
    stripes: null, patches: null, eye: "#FFD23D", scale: 1.05,
    accessory: "none", accessoryColor: "#000000", seed: 55,
  },
  MOKA: {
    fur: "#EFE3C8", belly: "#FFF8E6", speckDark: "#B99F68", speckLight: "#FFFFFF",
    stripes: null, patches: ["#C96A22", "#2A2A30"], eye: "#3A2A12", scale: 0.95,
    accessory: "syal", accessoryColor: "#E8722A", seed: 66,
  },
};

const SPEAKER_COLOR: Record<string, string> = {
  KOPI: "#FF9A3D",
  SUSU: "#FFFFFF",
  GULA: "#FFE9A8",
  ROTI: "#B9BCC4",
  PAHIT: "#8A8D94",
  MOKA: "#FFB37A",
};

// ---------- kucing 3D artikulasi ----------
interface CatAnim {
  mouth: number; // 0..1 dari envelope audio
  headYaw: number; // rad, menoleh kiri/kanan
  headPitch: number; // rad, angguk/tunduk
  walk: number | null; // 0..1 progress langkah, null = diam
  legLift: number; // 0..1 angkat kaki depan (gestur janji/dll)
  lie: number; // 0..1 berbaring (Roti tidur) -> 0 duduk
  stretch: number; // 0..1 regang bangun tidur
}

interface CatProps {
  id: CharId;
  pos: [number, number, number];
  rotY: number;
  anim: CatAnim;
  seed: number;
}

const Cat3D: React.FC<CatProps> = ({ id, pos, rotY, anim, seed }) => {
  const frame = useCurrentFrame();
  const cfg = CHARS[id];
  const furTex = useMemo(
    () =>
      makeFurTexture(
        cfg.fur,
        cfg.speckDark,
        cfg.speckLight,
        cfg.stripes,
        cfg.seed,
        cfg.patches
      ),
    [cfg]
  );
  const shadowTex = useMemo(() => makeRadialShadowTexture(), []);
  const shadowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      }),
    [shadowTex]
  );
  const furMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: furTex,
        roughness: 0.92,
        metalness: 0,
      }),
    [furTex]
  );
  const bellyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: cfg.belly,
        roughness: 0.95,
        metalness: 0,
      }),
    [cfg]
  );
  const darkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1E150C", roughness: 0.4 }),
    []
  );
  const eyeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: cfg.eye,
        roughness: 0.25,
        emissive: id === "PAHIT" ? "#A67C00" : "#000000",
        emissiveIntensity: id === "PAHIT" ? 0.55 : 0,
      }),
    [cfg, id]
  );
  const pinkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#D98A8A", roughness: 0.7 }),
    []
  );
  const accMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: cfg.accessoryColor,
        roughness: 0.9,
      }),
    [cfg]
  );
  const whiskerMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#F5EFE0", roughness: 0.6 }),
    []
  );
  const mouthMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4A1410", roughness: 0.9 }),
    []
  );

  // napas: badan naik-turun pelan (Roti tidur = napas lambat dalam)
  const breathRate = id === "ROTI" && anim.lie > 0.5 ? 0.045 : 0.085;
  const breath =
    1 + 0.028 * Math.sin(frame * breathRate + seed * 1.7) * (1 + anim.lie * 0.6);
  // kedip berkala (seeded, tiap ~3-4 detik, 6 frame)
  const blinkPhase = (frame + seed * 97) % 118;
  const blink =
    blinkPhase < 6
      ? 1 - Math.sin((Math.PI * blinkPhase) / 6) * 0.92
      : 1;
  // kedut telinga sesekali (seeded)
  const earPhase = (frame + seed * 53) % 173;
  const earTwitch =
    earPhase < 8 ? Math.sin((Math.PI * earPhase) / 8) * 0.35 : 0;
  // ayun ekor: tidak pernah diam (dipakai di segmen ekor di bawah)
  // langkah jalan
  const walkPh = anim.walk === null ? 0 : anim.walk * Math.PI * 2;
  const legSwing = anim.walk === null ? 0 : Math.sin(walkPh) * 0.55;
  const bob =
    anim.walk === null ? 0 : Math.abs(Math.sin(walkPh)) * 0.07;
  // berbaring: badan rebah (rotasi grup), mata menutup — hampir datar (-1.45)
  const lieRot = -1.45 * anim.lie;
  const eyeScaleY = blink * (1 - anim.lie * 0.95);
  const headRest = anim.lie; // kepala menempel lantai saat tidur
  // regang: kaki depan lurus ke depan
  const stretchRot = -0.9 * anim.stretch;

  return (
    <group
      position={[pos[0], pos[1] + bob, pos[2]]}
      rotation={[0, rotY, 0]}
      scale={[cfg.scale, cfg.scale, cfg.scale]}
    >
      {/* bayangan kontak (fake AO) */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} material={shadowMat}>
        <planeGeometry args={[2.4, 2.4]} />
      </mesh>

      <group rotation={[lieRot, 0, 0]} position={[0, 0, 0]}>
        {/* badan */}
        <mesh
          position={[0, 0.78, 0]}
          scale={[1, 1.22 * breath, 0.88]}
          material={furMat}
        >
          <sphereGeometry args={[0.55, 28, 22]} />
        </mesh>
        {/* dada/perut terang */}
        <mesh
          position={[0, 0.72, 0.22]}
          scale={[0.72, 1.0 * breath, 0.55]}
          material={bellyMat}
        >
          <sphereGeometry args={[0.42, 24, 18]} />
        </mesh>
        {/* paha belakang — mengecil sedikit saat berbaring (terselip) */}
        <mesh position={[-0.42, 0.34, -0.08]} scale={[0.72 * (1 - anim.lie * 0.25), 0.95 * (1 - anim.lie * 0.25), 1.15 * (1 - anim.lie * 0.25)]} material={furMat}>
          <sphereGeometry args={[0.3, 20, 16]} />
        </mesh>
        <mesh position={[0.42, 0.34, -0.08]} scale={[0.72 * (1 - anim.lie * 0.25), 0.95 * (1 - anim.lie * 0.25), 1.15 * (1 - anim.lie * 0.25)]} material={furMat}>
          <sphereGeometry args={[0.3, 20, 16]} />
        </mesh>
        {/* kaki depan kiri (ayun jalan / angkat gestur / TERLIPAT saat berbaring) */}
        <group
          position={[-0.23, 0.62, 0.34]}
          rotation={[legSwing + stretchRot - anim.legLift * 1.1 + anim.lie * 0.9, 0, 0]}
        >
          <mesh position={[0, -0.28, 0]} material={furMat}>
            <cylinderGeometry args={[0.085, 0.1, 0.56, 12]} />
          </mesh>
          <mesh position={[0, -0.56, 0.03]} scale={[1, 0.7, 1.2]} material={bellyMat}>
            <sphereGeometry args={[0.11, 14, 12]} />
          </mesh>
        </group>
        {/* kaki depan kanan */}
        <group
          position={[0.23, 0.62, 0.34]}
          rotation={[-legSwing + stretchRot + anim.lie * 0.9, 0, 0]}
        >
          <mesh position={[0, -0.28, 0]} material={furMat}>
            <cylinderGeometry args={[0.085, 0.1, 0.56, 12]} />
          </mesh>
          <mesh position={[0, -0.56, 0.03]} scale={[1, 0.7, 1.2]} material={bellyMat}>
            <sphereGeometry args={[0.11, 14, 12]} />
          </mesh>
        </group>

        {/* ekor: 5 ruas sepanjang busur ke atas, ayun terus.
            Saat berbaring, ekor terselip (scale -> 0) supaya tidak menjuntai di depan lensa. */}
        <group position={[0, 0.42, -0.48]} scale={[1 - anim.lie * 0.95, 1 - anim.lie * 0.95, 1 - anim.lie * 0.95]}>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh
              key={i}
              position={[
                Math.sin(frame * 0.055 + i * 0.7 + seed) * (0.04 + i * 0.04),
                0.13 + i * 0.14,
                -0.07 - i * 0.1,
              ]}
              rotation={[
                -0.3 - i * 0.08,
                0,
                Math.sin(frame * 0.055 + i * 0.7 + seed) * 0.15,
              ]}
              material={furMat}
            >
              <sphereGeometry args={[0.135 - i * 0.01, 12, 10]} />
            </mesh>
          ))}
        </group>

        {/* KEPALA */}
        <group
          position={[0, 1.58 - headRest * 0.55, 0.08]}
          rotation={[anim.headPitch, anim.headYaw, 0]}
        >
          <mesh material={furMat}>
            <sphereGeometry args={[0.42, 28, 22]} />
          </mesh>
          {/* moncong */}
          <mesh
            position={[0, -0.13, 0.3]}
            scale={[1.25, 0.72, 0.9]}
            material={bellyMat}
          >
            <sphereGeometry args={[0.2, 18, 14]} />
          </mesh>
          {/* hidung */}
          <mesh position={[0, -0.05, 0.46]} material={pinkMat}>
            <sphereGeometry args={[0.06, 12, 10]} />
          </mesh>
          {/* RAHANG BAWAH — lip-sync: buka-tutup dari envelope audio */}
          <group
            position={[0, -0.24, 0.18]}
            rotation={[anim.mouth * 0.7, 0, 0]}
          >
            <mesh position={[0, -0.02, 0.12]} scale={[1.05, 0.45, 0.85]} material={bellyMat}>
              <sphereGeometry args={[0.16, 16, 12]} />
            </mesh>
          </group>
          {/* rongga mulut gelap — terlihat saat rahang terbuka (lip-sync jelas) */}
          <mesh
            position={[0, -0.21, 0.34]}
            scale={[0.85, Math.max(0.05, anim.mouth * 0.55), 0.5]}
            material={mouthMat}
          >
            <sphereGeometry args={[0.09, 12, 10]} />
          </mesh>
          {/* mata (kedip = scaleY) */}
          <group scale={[1, eyeScaleY, 1]}>
            <mesh position={[-0.16, 0.09, 0.36]} material={eyeMat}>
              <sphereGeometry args={[0.075, 14, 12]} />
            </mesh>
            <mesh position={[0.16, 0.09, 0.36]} material={eyeMat}>
              <sphereGeometry args={[0.075, 14, 12]} />
            </mesh>
          </group>
          {/* kilau mata */}
          <mesh position={[-0.14, 0.12, 0.42]} material={darkMat}>
            <sphereGeometry args={[0.018, 8, 8]} />
          </mesh>
          <mesh position={[0.18, 0.12, 0.42]} material={darkMat}>
            <sphereGeometry args={[0.018, 8, 8]} />
          </mesh>
          {/* telinga (kedut sesekali) */}
          <group
            position={[-0.27, 0.36, 0]}
            rotation={[0, 0, 0.28 + earTwitch]}
          >
            <mesh material={furMat}>
              <coneGeometry args={[0.15, 0.3, 12]} />
            </mesh>
            <mesh position={[0, -0.02, 0.06]} scale={[0.6, 0.6, 0.4]} material={pinkMat}>
              <coneGeometry args={[0.12, 0.22, 10]} />
            </mesh>
          </group>
          <group position={[0.27, 0.36, 0]} rotation={[0, 0, -0.28]}>
            <mesh material={furMat}>
              <coneGeometry args={[0.15, 0.3, 12]} />
            </mesh>
            <mesh position={[0, -0.02, 0.06]} scale={[0.6, 0.6, 0.4]} material={pinkMat}>
              <coneGeometry args={[0.12, 0.22, 10]} />
            </mesh>
          </group>
          {/* kumis: silinder Y diputar ke horizontal (rotation.z ~90deg), menunjuk ke samping */}
          {[-1, 1].map((side) => (
            <group key={side}>
              {[-0.1, 0, 0.1].map((dy, wi) => (
                <mesh
                  key={wi}
                  position={[side * 0.36, -0.14 + dy, 0.4]}
                  rotation={[0.15, 0, side * (Math.PI / 2 - 0.18 + dy * 0.9)]}
                  material={whiskerMat}
                >
                  <cylinderGeometry args={[0.006, 0.006, 0.42, 6]} />
                </mesh>
              ))}
            </group>
          ))}
          {/* aksesori kepala */}
          {cfg.accessory === "kerudung" && (
            <group>
              {/* tudung: hanya menutupi ubun-ubun (thetaLength kecil) supaya wajah
                  + telinga tetap terlihat — bukan helm hijau */}
              <mesh position={[0, 0.14, -0.1]} scale={[1.06, 0.92, 1.04]} material={accMat}>
                <sphereGeometry args={[0.44, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
              </mesh>
              {/* drape belakang */}
              <mesh position={[0, -0.05, -0.34]} scale={[0.9, 1.15, 0.45]} material={accMat}>
                <sphereGeometry args={[0.3, 16, 12]} />
              </mesh>
              <mesh position={[0, 0.4, -0.04]} scale={[1.25, 0.45, 1.05]} material={accMat}>
                <sphereGeometry args={[0.2, 14, 10]} />
              </mesh>
            </group>
          )}
          {cfg.accessory === "jambul" && (
            <mesh position={[0, 0.42, 0.05]} rotation={[0, 0, 0.15]} material={accMat}>
              <coneGeometry args={[0.09, 0.26, 10]} />
            </mesh>
          )}
        </group>

        {/* aksesori badan (tidak ikut menoleh) */}
        {cfg.accessory === "apron" && (
          <group position={[0, 0.72, 0.42]}>
            <mesh material={accMat}>
              <boxGeometry args={[0.62, 0.72, 0.06]} />
            </mesh>
            <mesh position={[-0.2, 0.55, 0.05]} rotation={[0, 0, 0.15]} material={accMat}>
              <boxGeometry args={[0.08, 0.4, 0.05]} />
            </mesh>
            <mesh position={[0.2, 0.55, 0.05]} rotation={[0, 0, -0.15]} material={accMat}>
              <boxGeometry args={[0.08, 0.4, 0.05]} />
            </mesh>
          </group>
        )}
        {cfg.accessory === "syal" && (
          <mesh
            position={[0, 1.14, 0.06]}
            rotation={[Math.PI / 2.4, 0, 0]}
            material={accMat}
          >
            <torusGeometry args={[0.32, 0.1, 10, 20]} />
          </mesh>
        )}
      </group>
    </group>
  );
};

// ---------- kamera (pola TolMiring: set per frame, deterministik) ----------
const CameraRig: React.FC<{
  position: [number, number, number];
  target: [number, number, number];
}> = ({ position, target }) => {
  const camera = useThree((state) => state.camera);
  camera.position.set(position[0], position[1], position[2]);
  camera.lookAt(target[0], target[1], target[2]);
  return null;
};

// ---------- warung 3D (3 depth layer: depan / tengah / latar) ----------
// Statis (tidak pakai frame) -> React.memo supaya material dibuat SEKALI saja,
// bukan ulang tiap frame (render 1560 frame).
const Warung3DInner: React.FC = () => {
  const woodTex = useMemo(() => makeWoodTexture("#8A5A33", "#5F3D20", 7), []);
  const bambooTex = useMemo(() => makeBambooTexture(), []);
  const skyTex = useMemo(() => makeSkyTexture(), []);
  return (
    <group>
      {/* LATAR: kubah langit + sawah */}
      <mesh material={new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide })}>
        <sphereGeometry args={[48, 24, 16]} />
      </mesh>
      {/* sawah: bidang hijau berlapis di kejauhan */}
      <mesh position={[-6, 0.4, -14]} rotation={[0, 0.2, 0]} material={new THREE.MeshStandardMaterial({ color: "#5E8A44", roughness: 1 })}>
        <planeGeometry args={[14, 2.2]} />
      </mesh>
      <mesh position={[5, 0.2, -15]} rotation={[0, -0.15, 0]} material={new THREE.MeshStandardMaterial({ color: "#4E7A38", roughness: 1 })}>
        <planeGeometry args={[12, 1.8]} />
      </mesh>
      {/* TENGAH: lantai kayu */}
      <mesh
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.9 })}
      >
        <planeGeometry args={[30, 30]} />
      </mesh>
      {/* dinding bambu belakang + samping */}
      <mesh position={[0, 2.5, -4.5]} material={new THREE.MeshStandardMaterial({ map: bambooTex, roughness: 0.95 })}>
        <planeGeometry args={[16, 5]} />
      </mesh>
      <mesh position={[-8, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} material={new THREE.MeshStandardMaterial({ color: "#7A5A38", roughness: 0.95 })}>
        <planeGeometry args={[10, 5]} />
      </mesh>
      <mesh position={[8, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]} material={new THREE.MeshStandardMaterial({ color: "#7A5A38", roughness: 0.95 })}>
        <planeGeometry args={[10, 5]} />
      </mesh>
      {/* jendela sawah di dinding belakang */}
      <mesh position={[0, 2.6, -4.45]} material={new THREE.MeshBasicMaterial({ map: skyTex })}>
        <planeGeometry args={[6.5, 2.4]} />
      </mesh>
      <mesh position={[0, 1.35, -4.44]} material={new THREE.MeshStandardMaterial({ color: "#6B4226", roughness: 0.9 })}>
        <boxGeometry args={[6.7, 0.12, 0.08]} />
      </mesh>
      {/* meja panjang (counter) */}
      <mesh position={[0, 0.45, -1.2]} material={new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.85 })}>
        <boxGeometry args={[7, 0.9, 1.2]} />
      </mesh>
      <mesh position={[0, 0.94, -1.2]} material={new THREE.MeshStandardMaterial({ color: "#A9743F", roughness: 0.7 })}>
        <boxGeometry args={[7.3, 0.08, 1.4]} />
      </mesh>
      {/* etalase kaca di atas meja */}
      <mesh
        position={[3.2, 1.45, -1.2]}
        material={new THREE.MeshStandardMaterial({ color: "#CFE8F5", transparent: true, opacity: 0.16, roughness: 0.1, metalness: 0.4 })}
      >
        <boxGeometry args={[2.2, 1.0, 0.8]} />
      </mesh>
      {/* isi etalase: roti & donat */}
      <mesh position={[2.7, 1.05, -1.2]} material={new THREE.MeshStandardMaterial({ color: "#D9A85A", roughness: 0.8 })}>
        <cylinderGeometry args={[0.16, 0.16, 0.12, 14]} />
      </mesh>
      <mesh position={[3.2, 1.05, -1.1]} material={new THREE.MeshStandardMaterial({ color: "#E8B96A", roughness: 0.8 })}>
        <torusGeometry args={[0.14, 0.06, 10, 18]} />
      </mesh>
      <mesh position={[3.7, 1.05, -1.3]} material={new THREE.MeshStandardMaterial({ color: "#C98A4A", roughness: 0.8 })}>
        <cylinderGeometry args={[0.15, 0.15, 0.12, 14]} />
      </mesh>
      {/* karung kopi kiri-kanan */}
      {[-5.5, 5.5].map((x) => (
        <group key={x} position={[x, 0.45, -2.8]}>
          <mesh material={new THREE.MeshStandardMaterial({ color: "#B08D57", roughness: 1 })}>
            <cylinderGeometry args={[0.5, 0.58, 0.9, 14]} />
          </mesh>
          <mesh position={[0, 0.48, 0]} material={new THREE.MeshStandardMaterial({ color: "#8A6A3A", roughness: 1 })}>
            <torusGeometry args={[0.42, 0.07, 8, 16]} />
          </mesh>
        </group>
      ))}
      {/* celengan kaleng di bawah meja (benang merah Musim 1 — muncul tiap episode) */}
      <group position={[0.9, 0.16, -0.35]}>
        <mesh material={new THREE.MeshStandardMaterial({ color: "#C8CCD2", roughness: 0.35, metalness: 0.4 })}>
          <cylinderGeometry args={[0.22, 0.22, 0.32, 16]} />
        </mesh>
        <mesh position={[0, 0.17, 0]} material={new THREE.MeshStandardMaterial({ color: "#2A2A2E", roughness: 0.5 })}>
          <boxGeometry args={[0.2, 0.02, 0.05]} />
        </mesh>
      </group>
      {/* lampu Edison gantung */}
      {[-2.5, 0, 2.5].map((x) => (
        <group key={x} position={[x, 3.6, -0.4]}>
          <mesh position={[0, 0.4, 0]} material={new THREE.MeshStandardMaterial({ color: "#2A2A2E", roughness: 0.6 })}>
            <cylinderGeometry args={[0.02, 0.02, 0.8, 6]} />
          </mesh>
          <mesh
            material={new THREE.MeshStandardMaterial({
              color: "#FFD9A0",
              emissive: "#FFB84D",
              emissiveIntensity: 1.6,
              roughness: 0.3,
            })}
          >
            <sphereGeometry args={[0.14, 14, 12]} />
          </mesh>
        </group>
      ))}
      {/* DEPAN: tanaman di sudut frame */}
      <group position={[-6.6, 0, 3.6]}>
        <mesh position={[0, 0.25, 0]} material={new THREE.MeshStandardMaterial({ color: "#8A5A33", roughness: 0.9 })}>
          <cylinderGeometry args={[0.35, 0.28, 0.5, 12]} />
        </mesh>
        {[-0.3, 0, 0.3].map((dx, i) => (
          <mesh key={i} position={[dx, 1.0 + i * 0.15, 0]} rotation={[0, 0, dx * 0.5]} material={new THREE.MeshStandardMaterial({ color: "#3E7A34", roughness: 0.9 })}>
            <coneGeometry args={[0.22, 1.3, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const Warung3D = React.memo(Warung3DInner);

// ---------- props per scene ----------
const Props3D: React.FC<{ sceneId: number; frame: number; lineStart: number; lineFrames: number }> = ({
  sceneId,
  frame,
  lineStart,
  lineFrames,
}) => {
  const p = lineFrames > 1 ? (frame - lineStart) / (lineFrames - 1) : 0;
  return (
    <group>
      {/* 1: surat di tangan Kopi — di samping dada, JANGAN menutupi mulut (lip-sync harus terlihat) */}
      {sceneId === 1 && (
        <group position={[0.62, 0.85, 0.85]} rotation={[0.1, -0.5, -0.12]}>
          <mesh material={new THREE.MeshStandardMaterial({ color: "#F5EFE0", roughness: 0.8 })}>
            <planeGeometry args={[0.38, 0.52]} />
          </mesh>
          {[0.11, 0.01, -0.09].map((dy, i) => (
            <mesh key={i} position={[0, dy, 0.01]} material={new THREE.MeshStandardMaterial({ color: "#3A3A3A", roughness: 0.8 })}>
              <planeGeometry args={[0.28, 0.025]} />
            </mesh>
          ))}
        </group>
      )}
      {/* 3: koin di meja */}
      {sceneId === 3 && (
        <group>
          {[-0.4, -0.2, 0, 0.2, 0.4, 0.55].map((dx, i) => (
            <mesh
              key={i}
              position={[dx, 1.0, -1.0]}
              material={new THREE.MeshStandardMaterial({ color: "#E8B93A", roughness: 0.3, metalness: 0.8 })}
            >
              <cylinderGeometry args={[0.09, 0.09, 0.025, 14]} />
            </mesh>
          ))}
        </group>
      )}
      {/* 4 & 7: cangkir kopi + uap */}
      {(sceneId === 4 || sceneId === 7) && (
        <group position={[-1.6, 0.98, -1.0]}>
          <mesh material={new THREE.MeshStandardMaterial({ color: "#F5F2EA", roughness: 0.5 })}>
            <cylinderGeometry args={[0.14, 0.11, 0.22, 16]} />
          </mesh>
          <mesh position={[0, 0.1, 0]} material={new THREE.MeshStandardMaterial({ color: "#4A2E14", roughness: 0.4 })}>
            <cylinderGeometry args={[0.12, 0.12, 0.02, 16]} />
          </mesh>
          {[0, 1, 2].map((i) => {
            const t = ((frame * 0.02 + i * 0.33) % 1);
            return (
              <mesh
                key={i}
                position={[Math.sin(i * 2 + frame * 0.03) * 0.05, 0.18 + t * 0.45, 0]}
                material={new THREE.MeshStandardMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.22 * (1 - t), roughness: 1 })}
              >
                <sphereGeometry args={[0.04 + t * 0.03, 10, 8]} />
              </mesh>
            );
          })}
        </group>
      )}
      {/* 8: cangkir tumpah + cairan menyebar */}
      {sceneId === 8 && (
        <group position={[1.8, 0.98, -1.0]}>
          <mesh
            rotation={[0, 0, 1.35]}
            material={new THREE.MeshStandardMaterial({ color: "#F5F2EA", roughness: 0.5 })}
          >
            <cylinderGeometry args={[0.14, 0.11, 0.22, 16]} />
          </mesh>
          <mesh
            position={[0.35, 0.005, 0.15]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[0.3 + p * 0.9, 0.25 + p * 0.6, 1]}
            material={new THREE.MeshStandardMaterial({ color: "#4A2E14", roughness: 0.25 })}
          >
            <circleGeometry args={[0.5, 20]} />
          </mesh>
        </group>
      )}
      {/* 17: laci kasir terbuka di SAMPING Kopi (bukan di belakangnya) + surat di dalam */}
      {sceneId === 17 && (
        <group position={[1.35, 0.5, -0.25]} rotation={[0, -0.25, 0]}>
          <mesh material={new THREE.MeshStandardMaterial({ color: "#6B4226", roughness: 0.85 })}>
            <boxGeometry args={[0.9, 0.35, 0.5]} />
          </mesh>
          <mesh position={[0, 0.12, 0.1]} rotation={[-0.35, 0, 0]} material={new THREE.MeshStandardMaterial({ color: "#F5EFE0", roughness: 0.8 })}>
            <planeGeometry args={[0.4, 0.55]} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// ---------- koreografi per baris dialog ----------
// pos = posisi dunia; rotY 0 = menghadap kamera (+Z). walkFrom/walkTo = jalan selama baris itu.
interface CatPlacement {
  char: CharId;
  pos: [number, number, number];
  rotY: number;
  walkFrom?: [number, number, number];
  walkTo?: [number, number, number];
  headYaw?: number;
  headPitch?: number;
  legLift?: number;
  lie?: number;
  lieFromTo?: [number, number];
  stretch?: number;
}

interface Scene {
  cam: [number, number, number];
  target: [number, number, number];
  cats: CatPlacement[];
}

const SCENES: Record<number, Scene> = {
  1: {
    cam: [0, 2.0, 5.2], target: [0, 1.3, 0],
    cats: [{ char: "KOPI", pos: [0, 0, 0.2], rotY: 0, headPitch: 0.2 }],
  },
  2: {
    cam: [0, 2.6, 8], target: [1, 1.2, 0.5],
    cats: [
      { char: "KOPI", pos: [0, 0, 0.2], rotY: 0.3, headYaw: 0.55 },
      { char: "MOKA", pos: [2.6, 0, 1.2], rotY: -Math.PI / 2, walkFrom: [6, 0, 1.2], walkTo: [2.6, 0, 1.2] },
    ],
  },
  3: {
    cam: [1.2, 2.2, 4.8], target: [0, 1.0, -0.5],
    cats: [{ char: "KOPI", pos: [0, 0, 0.2], rotY: 0, headPitch: 0.4 }],
  },
  4: {
    cam: [-2, 2.1, 5], target: [-2.2, 1.3, 0],
    cats: [{ char: "SUSU", pos: [-2.2, 0, 0.3], rotY: 0.3, headPitch: 0.15 }],
  },
  5: {
    cam: [2.4, 1.9, 4.6], target: [2.4, 1.2, 0.4],
    cats: [{ char: "GULA", pos: [2.4, 0, 0.6], rotY: -0.2, headYaw: -0.35, headPitch: 0.1 }],
  },
  6: {
    cam: [0, 1.1, 5.2], target: [0, 1.7, 0],
    cats: [{ char: "KOPI", pos: [0, 0, 0.2], rotY: 0, headPitch: -0.18 }],
  },
  7: {
    cam: [-2.2, 2.3, 4.4], target: [-2.2, 1.2, -0.6],
    cats: [{ char: "SUSU", pos: [-2.2, 0, 0.3], rotY: 0.3, headPitch: 0.3 }],
  },
  8: {
    cam: [2.2, 2.0, 4.6], target: [2.2, 1.0, -0.6],
    cats: [{ char: "GULA", pos: [2.4, 0, 0.6], rotY: -0.2, headPitch: 0.35, legLift: 0.4 }],
  },
  9: {
    cam: [3.8, 2.6, 4.8], target: [1.2, 1.15, -1.2],
    cats: [{ char: "ROTI", pos: [1.6, 0.98, -1.2], rotY: Math.PI / 2, lie: 1 }],
  },
  10: {
    cam: [1.8, 2.4, 6.8], target: [0.8, 1.2, -0.6],
    cats: [
      { char: "KOPI", pos: [-0.6, 0, 0.6], rotY: 0.7, headYaw: 0.3 },
      { char: "ROTI", pos: [1.6, 0.98, -1.2], rotY: Math.PI / 2, lie: 1, headPitch: -0.2 },
    ],
  },
  11: {
    cam: [3.2, 2.4, 5.2], target: [1.6, 1.2, -1.2],
    cats: [{ char: "ROTI", pos: [1.6, 0.98, -1.2], rotY: Math.PI / 2, lieFromTo: [1, 0], stretch: 0.7 }],
  },
  12: {
    cam: [0, 2.6, 9.5], target: [0, 1.2, 0.5],
    cats: [
      { char: "SUSU", pos: [-2.0, 0, 0.4], rotY: 0.5, headYaw: 0.45 },
      { char: "GULA", pos: [1.7, 0, 0.9], rotY: -0.4, headYaw: -0.3 },
    ],
  },
  13: {
    cam: [2.0, 1.9, 4.6], target: [2.0, 1.2, 0.6],
    cats: [{ char: "GULA", pos: [2.0, 0, 0.8], rotY: -0.2, legLift: 0.85, headPitch: 0.1 }],
  },
  14: {
    cam: [0, 3.4, 12.5], target: [0, 1.0, 0],
    cats: [
      { char: "KOPI", pos: [0, 0, 0.2], rotY: 0 },
      { char: "SUSU", pos: [-2.0, 0, 0.6], rotY: 0.3 },
      { char: "GULA", pos: [2.0, 0, 0.8], rotY: -0.3 },
      { char: "ROTI", pos: [3.0, 0, -0.4], rotY: -0.5 },
      { char: "PAHIT", pos: [-3.0, 0, -0.8], rotY: 0.5 },
      { char: "MOKA", pos: [-1.0, 0, 1.6], rotY: -0.4 },
    ],
  },
  15: {
    cam: [0, 2.6, 8], target: [-1, 1.2, 0.5],
    cats: [
      { char: "KOPI", pos: [0, 0, 0.2], rotY: -0.3, headYaw: -0.55 },
      { char: "MOKA", pos: [-6, 0, 1.2], rotY: -Math.PI / 2, walkFrom: [2.6, 0, 1.2], walkTo: [-6, 0, 1.2] },
    ],
  },
  16: {
    cam: [-4.6, 1.9, 3.8], target: [-4.8, 1.3, -2.0],
    cats: [{ char: "PAHIT", pos: [-4.8, 0, -2.0], rotY: 0.4, headYaw: -0.2, headPitch: 0.1 }],
  },
  17: {
    cam: [0, 2.0, 5.0], target: [0, 0.8, -0.8],
    cats: [{ char: "KOPI", pos: [0, 0, 0.2], rotY: 0, headPitch: 0.5, headYaw: 0.4 }],
  },
  18: {
    cam: [0, 1.7, 3.4], target: [0, 1.45, 0],
    cats: [{ char: "KOPI", pos: [0, 0, 0.2], rotY: 0, headPitch: -0.05 }],
  },
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ---------- scene 3D aktif ----------
const Scene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // baris dialog aktif (atau baris terakhir sebelum jeda)
  let line = DIALOGUE.find((l) => t >= l.start && t < l.end);
  if (!line) {
    const prev = [...DIALOGUE].reverse().find((l) => t >= l.end);
    line = prev ?? DIALOGUE[0];
  }
  const scene = SCENES[line.id];
  const lineStart = Math.round(line.start * FPS);
  const lineFrames = Math.max(1, Math.round(line.dur * FPS));
  const p = clamp01((frame - lineStart) / (lineFrames - 1));
  const pe = Easing.inOut(Easing.ease)(p);

  // kamera: push-in halus + micro-handheld
  let camPos: [number, number, number] = [
    scene.cam[0] + Math.sin(frame * 0.45) * 0.03 - scene.cam[0] * 0.03 * pe,
    scene.cam[1] + Math.sin(frame * 0.55 + 1) * 0.02,
    scene.cam[2] - scene.cam[2] * 0.04 * pe,
  ];
  let camTarget: [number, number, number] = [
    scene.target[0],
    scene.target[1] + Math.sin(frame * 0.5 + 2) * 0.015,
    scene.target[2],
  ];
  // tracking camera: ikuti Moka saat jalan (baris 2 masuk, baris 15 keluar)
  const mokaWalk = scene.cats.find((c) => c.char === "MOKA" && c.walkFrom && c.walkTo);
  if (mokaWalk && mokaWalk.walkFrom && mokaWalk.walkTo) {
    const mx =
      mokaWalk.walkFrom[0] + (mokaWalk.walkTo[0] - mokaWalk.walkFrom[0]) * pe;
    const side = line.id === 2 ? 1.2 : -1.2;
    camPos = [mx + side, 2.6, 8.5];
    camTarget = [mx, 1.2, 0.8];
  }

  return (
    <>
      <CameraRig position={camPos} target={camTarget} />
      {/* pencahayaan Profil A (Antigravity): ambient rendah + matahari hangat + rim dingin */}
      <ambientLight intensity={0.28} />
      <hemisphereLight args={["#DCEEFF", "#5A4E41", 0.55]} />
      <directionalLight position={[6, 10, 5]} intensity={1.45} color="#FFE3B3" />
      <directionalLight position={[-6, 5, -7]} intensity={0.45} color="#BFD9FF" />
      <pointLight position={[0, 3.2, 0.5]} intensity={0.5} color="#FFC98A" distance={9} />
      <fog attach="fog" args={["#E8C9A0", 16, 42]} />
      <Warung3D />
      <Props3D sceneId={line.id} frame={frame} lineStart={lineStart} lineFrames={lineFrames} />
      {scene.cats.map((cp, i) => {
        // mulut: envelope dari MP3 asli, hanya untuk kucing yang sedang bicara
        let mouth = 0;
        if (cp.char === line.speaker) {
          const envIdx = Math.min(line.env.length - 1, Math.max(0, frame - lineStart));
          mouth = line.env[envIdx] ?? 0;
        }
        // jalan: interpolasi posisi + fase langkah
        let pos = cp.pos;
        let walk: number | null = null;
        if (cp.walkFrom && cp.walkTo) {
          pos = [
            cp.walkFrom[0] + (cp.walkTo[0] - cp.walkFrom[0]) * pe,
            cp.walkFrom[1] + (cp.walkTo[1] - cp.walkFrom[1]) * pe,
            cp.walkFrom[2] + (cp.walkTo[2] - cp.walkFrom[2]) * pe,
          ];
          walk = pe;
        }
        // bangun tidur: lie 1->0 CEPAT di awal baris (selesai ~60% baris) supaya
        // pose tengah transisi yang canggung tidak lama terlihat
        const lie = cp.lieFromTo
          ? cp.lieFromTo[0] +
            (cp.lieFromTo[1] - cp.lieFromTo[0]) *
              Easing.inOut(Easing.ease)(clamp01(p * 1.6))
          : cp.lie ?? 0;
        // angguk Gula (baris 12): kepala mengangguk pelan
        let headPitch = cp.headPitch ?? 0;
        if (line.id === 12 && cp.char === "GULA") {
          headPitch += Math.sin(frame * 0.16) * 0.12;
        }
        // ketuk kaki Kopi (baris 3): kaki depan mengetuk koin
        let legLift = cp.legLift ?? 0;
        if (line.id === 3 && cp.char === "KOPI") {
          legLift = 0.25 + 0.25 * Math.sin(frame * 0.3);
        }
        return (
          <Cat3D
            key={`${line.id}-${cp.char}-${i}`}
            id={cp.char}
            pos={pos}
            rotY={cp.rotY}
            seed={CHARS[cp.char].seed}
            anim={{
              mouth,
              headYaw: cp.headYaw ?? 0,
              headPitch,
              walk,
              legLift,
              lie,
              stretch: cp.stretch ?? 0,
            }}
          />
        );
      })}
    </>
  );
};

// ---------- subtitle kata-per-kata (timestamp asli whisper) ----------
const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const line = DIALOGUE.find((l) => t >= l.start && t < l.end);
  if (!line) return null;
  const color = SPEAKER_COLOR[line.speaker] ?? "#FFFFFF";
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 400,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: 3,
          color,
          backgroundColor: "rgba(10,10,12,0.72)",
          padding: "6px 18px",
          borderRadius: 999,
          textTransform: "uppercase",
        }}
      >
        {line.speaker}
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.15,
          textAlign: "center",
          textShadow: TEXT_SHADOW,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0 18px",
        }}
      >
        {line.words.map((w, i) => {
          const active = t >= line.start + w.s && t < line.start + w.e;
          const revealed = t >= line.start + w.s;
          return (
            <span
              key={i}
              style={{
                color: active ? ACCENT_HOT : revealed ? "#FFFFFF" : "rgba(255,255,255,0.35)",
                transform: active ? "scale(1.12)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- overlay hook + kartu akhir ----------
const HookOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const show = frame < 105;
  if (!show) return null;
  const s = spring({ frame, fps: FPS, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 12, 93, 105], [0, 1, 1, 0]);
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 170,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: op,
        transform: `translateY(${(1 - s) * -30}px)`,
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 92,
          fontWeight: 900,
          lineHeight: 0.95,
          textAlign: "center",
          color: "#FFFFFF",
          textShadow: TEXT_SHADOW,
          letterSpacing: 1,
        }}
      >
        WARUNG INI
        <br />
        <span style={{ color: ACCENT_HOT }}>MAU DITUTUP</span>
      </div>
      <div
        style={{
          marginTop: 22,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 32,
          color: "#FFE9C2",
          textShadow: TEXT_SHADOW,
          letterSpacing: 2,
        }}
      >
        Sewa naik. Duitnya cuma cukup seminggu.
      </div>
    </div>
  );
};

const EndCard: React.FC = () => {
  // Di dalam <Sequence>, useCurrentFrame() = frame LOKAL (0 = awal sequence),
  // jadi jangan kurangi startF lagi.
  const lf = useCurrentFrame();
  const s = spring({ frame: lf, fps: FPS, config: { damping: 13, stiffness: 140 } });
  const op = interpolate(lf, [0, 10], [0, 1]);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(180deg, rgba(8,8,10,0.25) 0%, rgba(8,8,10,0.72) 55%, rgba(8,8,10,0.88) 100%)",
        opacity: op,
        transform: `scale(${interpolate(s, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 84,
          fontWeight: 900,
          lineHeight: 1,
          textAlign: "center",
          color: "#FFFFFF",
          textShadow: TEXT_SHADOW,
        }}
      >
        LANJUT
        <br />
        <span style={{ color: ACCENT_HOT }}>EPISODE 2</span>
      </div>
      <div
        style={{
          marginTop: 26,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 36,
          color: "#FFE9C2",
          textShadow: TEXT_SHADOW,
        }}
      >
        Apa isi surat itu?
      </div>
      <div
        style={{
          marginTop: 40,
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: 4,
          color: "#FFFFFF",
          backgroundColor: "#D94616",
          padding: "12px 28px",
          borderRadius: 999,
        }}
      >
        WARKOP MEONG
      </div>
    </div>
  );
};

// ---------- komposisi utama ----------
export const WarkopMeongEp1V2: React.FC = () => {
  const { width, height } = useVideoConfig();
  useEditorialFonts();
  const endStart = Math.round(TOTAL_SEC * FPS);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1A140E" }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <Scene3D />
      </ThreeCanvas>

      {/* dialog: 1 Audio per baris, mulai di timestamp ASLI */}
      {DIALOGUE.map((l) => (
        <Sequence key={l.id} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil(l.dur * FPS) + 6}>
          <Audio src={staticFile(`${AUDIO_DIR}/line_${String(l.id).padStart(2, "0")}_${l.speaker.toLowerCase()}.wav`)} />
        </Sequence>
      ))}
      {/* BGM lokal + SFX */}
      <Audio src={staticFile("audio/sudut-ganjil/bgm_chill.mp3")} volume={0.12} />
      {DIALOGUE.map((l) => (
        <Sequence key={`w-${l.id}`} from={Math.round(l.start * FPS)} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.22} />
        </Sequence>
      ))}
      <Sequence from={Math.round(DIALOGUE[15].start * FPS)} durationInFrames={36}>
        <Audio src={staticFile("audio/sfx_chime.mp3")} volume={0.3} />
      </Sequence>

      <HookOverlay />
      <Subtitles />
      <Sequence from={endStart} durationInFrames={TOTAL_FRAMES - endStart}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
