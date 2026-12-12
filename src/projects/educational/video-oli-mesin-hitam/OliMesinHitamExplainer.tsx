// Oli Mesin Cepat Hitam — Profil B toy-explainer.
// Naskah: ~/workspace/video-oli-mesin-hitam/RESEARCH-SCRIPT.md (16 baris narator).
// VO: Piper TTS lokal id_ID-news_tts-medium, TANPA AI Studio (perintah Maya 4 Des 03:23).
// Cek lafal 12 Des: pembakaran / jelaga / melayang / kerak / patokan /
// patokannya SEMUA AMAN, tanpa respelling. DETERJEN / DISPERSAN HANYA teks layar.
// Timeline: ./dialogue.ts — kalimat dari durasi WAV asli; kata PROPOSIONAL
// (faster-whisper base tidak bisa di VM ini — model.bin tidak ada di cache,
// unduh HF 403; Aturan §4 membolehkan estimasi proporsional, ditandai).
// GLB motor: public/models/motorbike/motorcycle-cartoony.glb (CC0) — GLB dulu;
// mekanik/cutaway mesin/partikel prosedural (tidak ada GLB-nya).
// Target: Sabtu 12 Des 2026 18:00, profil pribadi + Story ON
// (standing auto-upload authorization 22 Nov 2026).
import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DIALOGUE, TOTAL_FRAMES } from "./dialogue";

export const FPS = 30;
const AUDIO_DIR = "audio/oli-mesin-hitam";

// Scene bounds (frame): S1 L1-4 | S2 L5-6 | S3 L7-9 | S4 L10-12 | S5 L13-15 | S6 L16+outro
const SCENE_BOUNDS = [0, 324, 507, 768, 1015, 1274, 1391];

// ---------- palette Profil B (terang; amber/oranye HANYA aksen oli/callout) ----------
const SKY = "#C7D8E4"; // langit siang, biru-abu terang
const GRASS = "#A8C3A0";
const CREAM = "#EFE7D3";
const CONCRETE = "#B4B8BC";
const GREEN_SOFT = "#A8C3A0";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const INK = "#23272E";
const WHITE = "#F7F4EC";
const STEEL = "#B9BDC2";
const OIL_FRESH = "#E8A020"; // oli baru amber
const OIL_BLACK = "#2A2320"; // oli hitam di dipstick/bak
const JELAGA = "#1E1A17";
const SKIN = "#E8B98F";
const FONT = "Inter, Arial, sans-serif";
const SHADOW = "0 4px 14px rgba(0,0,0,0.85)";
const TEXT_SHADOW = "0 6px 18px rgba(0, 0, 0, 0.92)";

// ---------- util deterministik ----------
const hash01 = (n: number): number => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};
const easeIO = (t: number) => Easing.inOut(Easing.ease)(t);
const lerp3 = (
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------- tekstur prosedural (CanvasTexture) ----------
function makeAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#565B61";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const x = hash01(i * 3.1) * 256;
    const y = hash01(i * 7.7) * 256;
    const v = hash01(i * 13.3);
    ctx.fillStyle = v > 0.5 ? "#666C72" : "#484D53";
    ctx.globalAlpha = 0.25 + v * 0.3;
    ctx.fillRect(x, y, 1 + v * 2, 1 + v * 2);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeSignTexture(text: string, bg: string, fg: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = fg;
  ctx.font = "900 72px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeCalendarTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 300;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#F7F4EC";
  ctx.fillRect(0, 0, 256, 300);
  ctx.fillStyle = "#C0392B";
  ctx.fillRect(0, 0, 256, 56);
  ctx.fillStyle = "#F7F4EC";
  ctx.font = "900 34px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("WAKTU", 128, 40);
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      const x = 18 + col * 32;
      const y = 76 + row * 42;
      ctx.fillStyle = "#D8DEE4";
      ctx.fillRect(x, y, 26, 34);
    }
  }
  // lingkaran merah di satu tanggal (jadwal ganti)
  ctx.strokeStyle = "#C0392B";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(18 + 4 * 32 + 13, 76 + 2 * 42 + 17, 20, 0, Math.PI * 2);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeClockTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#F7F4EC";
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#23272E";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = "#23272E";
    ctx.lineWidth = i % 3 === 0 ? 8 : 4;
    ctx.beginPath();
    ctx.moveTo(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92);
    ctx.lineTo(128 + Math.sin(a) * 108, 128 - Math.cos(a) * 108);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- GLB: normalisasi + FIX (frustumCulled=false, DoubleSide, metalness=0) ----------
const normalizeHeight = (scene: THREE.Group, targetH: number): THREE.Group => {
  const box = new THREE.Box3().setFromObject(scene);
  const size = new THREE.Vector3();
  box.getSize(size);
  const center = new THREE.Vector3();
  box.getCenter(center);
  const scale = targetH / Math.max(size.y, 0.001);
  scene.traverse((o: THREE.Object3D) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.frustumCulled = false;
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      mats.forEach((mat: THREE.Material) => {
        const std = mat as THREE.MeshStandardMaterial;
        std.side = THREE.DoubleSide;
        std.metalness = 0;
      });
    }
  });
  const outer = new THREE.Group();
  scene.position.set(-center.x, -box.min.y, -center.z);
  outer.add(scene);
  outer.scale.setScalar(scale);
  return outer;
};

// ---------- kamera ----------
const CameraRig: React.FC<{
  position: [number, number, number];
  target: [number, number, number];
}> = ({ position, target }) => {
  const camera = useThree((state) => state.camera);
  camera.position.set(position[0], position[1], position[2]);
  camera.lookAt(target[0], target[1], target[2]);
  return null;
};

// ---------- pencahayaan Profil B (siang terang + bayangan kontak lembut) ----------
const Lights: React.FC = () => (
  <>
    <ambientLight intensity={0.6} />
    <hemisphereLight args={["#DCE8F0", "#8A7F6A", 0.65]} />
    <directionalLight position={[6, 10, 7]} intensity={1.1} color="#F2F6FA" />
    <directionalLight position={[-6, 4, -6]} intensity={0.45} color="#BFD4E6" />
    <fog attach="fog" args={[SKY, 16, 36]} />
  </>
);

// ---------- props prosedural bersama ----------
const ContactShadow: React.FC<{ x: number; z: number; r: number; o?: number }> = ({
  x,
  z,
  r,
  o = 0.28,
}) => (
  <mesh position={[x, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]}>
    <circleGeometry args={[r, 24]} />
    <meshBasicMaterial color="#1E242A" transparent opacity={o} />
  </mesh>
);

const Tree: React.FC<{ x: number; z: number; s?: number; sway?: number }> = ({
  x,
  z,
  s = 1,
  sway = 0,
}) => (
  <group position={[x, 0, z]} rotation={[0, 0, Math.sin(sway) * 0.02]}>
    <mesh position={[0, 0.7 * s, 0]}>
      <cylinderGeometry args={[0.09 * s, 0.13 * s, 1.4 * s, 8]} />
      <meshStandardMaterial color="#8A6F4D" roughness={0.9} />
    </mesh>
    <mesh position={[0, 1.85 * s, 0]}>
      <sphereGeometry args={[0.75 * s, 12, 10]} />
      <meshStandardMaterial color="#7FAE7A" roughness={0.85} />
    </mesh>
    <mesh position={[0.35 * s, 1.45 * s, 0.15 * s]}>
      <sphereGeometry args={[0.5 * s, 12, 10]} />
      <meshStandardMaterial color="#6B9E6B" roughness={0.85} />
    </mesh>
  </group>
);

const LampPost: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 1.6, 0]}>
      <cylinderGeometry args={[0.06, 0.08, 3.2, 8]} />
      <meshStandardMaterial color="#5B6066" roughness={0.6} />
    </mesh>
    <mesh position={[0.35, 3.25, 0]}>
      <boxGeometry args={[0.8, 0.1, 0.1]} />
      <meshStandardMaterial color="#5B6066" roughness={0.6} />
    </mesh>
    <mesh position={[0.7, 3.18, 0]}>
      <sphereGeometry args={[0.14, 10, 8]} />
      <meshStandardMaterial color="#FFE9A8" roughness={0.4} />
    </mesh>
  </group>
);

// meja diorama (pola video sebelumnya)
const DioramaBase: React.FC = () => (
  <>
    <mesh position={[0, -0.2, 0]}>
      <boxGeometry args={[8.4, 0.4, 4.4]} />
      <meshStandardMaterial color={CREAM} roughness={0.9} />
    </mesh>
    <group position={[-2.3, 0.12, 1.0]} rotation={[0, 0.5, 0]}>
      <mesh>
        <boxGeometry args={[1.1, 0.1, 0.22]} />
        <meshStandardMaterial color="#5B6066" roughness={0.4} />
      </mesh>
      <mesh position={[0.65, 0, 0]}>
        <torusGeometry args={[0.2, 0.08, 8, 16]} />
        <meshStandardMaterial color="#5B6066" roughness={0.4} />
      </mesh>
    </group>
    <group position={[2.4, 0.1, 0.9]}>
      <mesh>
        <boxGeometry args={[0.9, 0.08, 0.7]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
      </mesh>
    </group>
    <ContactShadow x={0} z={0} r={3.0} o={0.18} />
  </>
);

// ---------- MEKANIK toy prosedural (3/4 menghadap kamera-kiri) ----------
// Tangan kanan (sisi kamera) menuang botol oli ke mesin; tangan kiri
// mengangkat dipstick berujung hitam + ring penanda amber.
const Mechanic: React.FC<{ frame: number }> = ({ frame }) => {
  const pour = Math.sin(frame * 0.06) * 0.05; // botol miring berdenyut halus
  return (
    <group position={[1.45, 0, 1.05]} rotation={[0, -0.55, 0]}>
      {/* kaki direnggangkan + sepatu */}
      {[-0.2, 0.2].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.42, 0]}>
            <capsuleGeometry args={[0.13, 0.55, 6, 10]} />
            <meshStandardMaterial color="#4A5560" roughness={0.9} />
          </mesh>
          <mesh position={[x, 0.06, 0.1]}>
            <boxGeometry args={[0.2, 0.12, 0.38]} />
            <meshStandardMaterial color="#23272E" roughness={0.8} />
          </mesh>
        </group>
      ))}
      {/* torso baju bengkel */}
      <mesh position={[0, 1.12, 0]} rotation={[0.1, 0, 0]}>
        <capsuleGeometry args={[0.32, 0.5, 6, 12]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.85} />
      </mesh>
      {/* kepala + topi (brim ke depan +Z lokal) */}
      <mesh position={[0, 1.72, 0.04]}>
        <sphereGeometry args={[0.27, 16, 12]} />
        <meshStandardMaterial color={SKIN} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.86, 0.02]} scale={[1, 0.55, 1]}>
        <sphereGeometry args={[0.29, 16, 12]} />
        <meshStandardMaterial color="#C0392B" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.8, 0.32]}>
        <boxGeometry args={[0.4, 0.05, 0.3]} />
        <meshStandardMaterial color="#C0392B" roughness={0.7} />
      </mesh>
      {/* lengan kanan menjulur ke kiri-atas memegang botol miring */}
      <mesh position={[0.42, 1.35, 0.3]} rotation={[0.5, 0, -1.0]}>
        <capsuleGeometry args={[0.1, 0.5, 6, 10]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.85} />
      </mesh>
      {/* botol oli miring, label amber menghadap kamera (+Z lokal) */}
      <group position={[0.72, 1.62, 0.5]} rotation={[0.15, 0, 1.35 + pour]}>
        <mesh>
          <boxGeometry args={[0.34, 0.52, 0.2]} />
          <meshStandardMaterial color="#3A4148" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.02, 0.11]}>
          <boxGeometry args={[0.28, 0.34, 0.02]} />
          <meshStandardMaterial color={AMBER} roughness={0.5} />
        </mesh>
        <mesh position={[0.08, 0.34, 0]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.05, 0.07, 0.22, 8]} />
          <meshStandardMaterial color={AMBER} roughness={0.5} />
        </mesh>
      </group>
      {/* lengan kiri terangkat tinggi memegang dipstick */}
      <mesh position={[-0.42, 1.45, 0.25]} rotation={[0.4, 0, 0.95]}>
        <capsuleGeometry args={[0.1, 0.5, 6, 10]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.85} />
      </mesh>
      {/* dipstick vertikal: ring oranye di atas, ujung hitam di bawah +
          ring penanda amber melingkari ujung hitam */}
      <group position={[-0.68, 2.0, 0.42]} rotation={[0, 0, 0.12]}>
        <mesh position={[0, 0.3, 0]}>
          <torusGeometry args={[0.11, 0.035, 8, 16]} />
          <meshStandardMaterial color={ORANGE} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.5, 8]} />
          <meshStandardMaterial color={STEEL} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.36, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.26, 8]} />
          <meshStandardMaterial color={OIL_BLACK} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.36, 0]} scale={1 + Math.sin(frame * 0.25) * 0.08}>
          <torusGeometry args={[0.3, 0.035, 8, 32]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
        </mesh>
      </group>
    </group>
  );
};

// rider toy prosedural di atas motor GLB (menghadap +X dunia)
const Rider: React.FC<{ frame: number }> = ({ frame }) => (
  <group position={[-0.15, 0, 0.4]}>
    <mesh position={[-0.12, 1.32, 0]} rotation={[0, 0, -0.42]}>
      <capsuleGeometry args={[0.3, 0.55, 6, 12]} />
      <meshStandardMaterial color={GREEN_SOFT} roughness={0.85} />
    </mesh>
    {[-0.3, 0.3].map((z) => (
      <mesh key={z} position={[0.32, 1.28, z]} rotation={[0, 0, 1.15]}>
        <capsuleGeometry args={[0.11, 0.62, 6, 10]} />
        <meshStandardMaterial color={GREEN_SOFT} roughness={0.85} />
      </mesh>
    ))}
    {[-0.3, 0.3].map((z) => (
      <group key={z}>
        <mesh position={[0.05, 0.92, z]} rotation={[0, 0, 1.25]}>
          <capsuleGeometry args={[0.14, 0.42, 6, 10]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
        </mesh>
        <mesh position={[0.32, 0.55, z]} rotation={[0, 0, 0.25]}>
          <capsuleGeometry args={[0.11, 0.42, 6, 10]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
        </mesh>
      </group>
    ))}
    {/* helm sederhana */}
    <group position={[0.08, 1.86, 0]}>
      <mesh scale={[1, 1.04, 0.92]}>
        <sphereGeometry args={[0.42, 20, 16]} />
        <meshStandardMaterial color="#E8E2D2" roughness={0.55} />
      </mesh>
      <mesh position={[0.3, -0.02, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.22, 0.3, 0.6]} />
        <meshStandardMaterial color="#BFD9E8" transparent opacity={0.5} roughness={0.15} depthWrite={false} />
      </mesh>
    </group>
  </group>
);

// ---------- SCENE 3D ----------
interface SceneProps {
  frame: number;
  local: number;
  sceneLen: number;
  bike: THREE.Group | null;
  asphalt: THREE.CanvasTexture;
  sign: THREE.CanvasTexture;
  calendar: THREE.CanvasTexture;
  clock: THREE.CanvasTexture;
}

// S1/S6: bengkel pinggir jalan — motor GLB
// mode: "service" (S1, mekanik menuang oli + dipstick hitam)
// | "rideout" (S6, rider jalan keluar bengkel)
const BengkelScene: React.FC<SceneProps & { mode: "service" | "rideout" }> = ({
  frame,
  local,
  bike,
  asphalt,
  sign,
  mode,
}) => {
  const groundSpeed = mode === "rideout" ? 0.055 : 0;
  const bob = mode === "rideout" ? Math.sin(local * 0.14) * 0.02 : 0;
  // aliran oli amber dari botol ke mesin (S1): silinder tipis berdenyut
  const streamO = mode === "service" ? 0.75 + Math.sin(frame * 0.3) * 0.2 : 0;
  return (
    <group>
      {/* tanah + jalan aspal + trotoar */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 26]} />
        <meshStandardMaterial color={GRASS} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 1.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 6.4]} />
        <meshStandardMaterial map={asphalt} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.03, -2.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 2.2]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.95} />
      </mesh>
      {/* garis putus-putus jalan */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 22 - ((i * 4 + local * groundSpeed) % 44);
        return (
          <mesh key={i} position={[x, 0.03, 1.6]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.6, 0.18]} />
            <meshStandardMaterial color="#E8E4D8" roughness={0.9} />
          </mesh>
        );
      })}
      {/* bangunan bengkel (depth layer belakang) */}
      <group position={[-0.6, 0, -5.2]}>
        <mesh position={[0, 2.1, 0]}>
          <boxGeometry args={[8.6, 4.2, 2.6]} />
          <meshStandardMaterial color="#D9CDB4" roughness={0.95} />
        </mesh>
        {/* atap */}
        <mesh position={[0, 4.45, 0.3]} rotation={[0.18, 0, 0]}>
          <boxGeometry args={[9.2, 0.22, 3.4]} />
          <meshStandardMaterial color="#8A5A44" roughness={0.9} />
        </mesh>
        {/* papan nama BENGKEL */}
        <mesh position={[0, 3.55, 1.36]}>
          <boxGeometry args={[4.6, 1.05, 0.12]} />
          <meshStandardMaterial map={sign} roughness={0.7} />
        </mesh>
        {/* pintu rolling + jendela */}
        <mesh position={[-2.2, 1.25, 1.32]}>
          <boxGeometry args={[2.6, 2.5, 0.08]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.6} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[-2.2, 0.35 + i * 0.45, 1.38]}>
            <boxGeometry args={[2.6, 0.07, 0.04]} />
            <meshStandardMaterial color="#66727C" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[1.6, 1.7, 1.32]}>
          <boxGeometry args={[2.2, 1.5, 0.08]} />
          <meshStandardMaterial color="#A8CFE8" roughness={0.25} />
        </mesh>
        {/* tumpukan ban bekas di samping bengkel */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[3.6, 0.28 + i * 0.42, 1.5]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.34, 0.17, 10, 20]} />
            <meshStandardMaterial color="#2E3134" roughness={0.9} />
          </mesh>
        ))}
        {/* drum oli */}
        <mesh position={[-4.1, 0.55, 1.4]}>
          <cylinderGeometry args={[0.42, 0.42, 1.1, 14]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.6} />
        </mesh>
      </group>
      {/* pohon + lampu pinggir jalan */}
      {mode === "service" ? (
        <>
          <Tree x={-5.6} z={-3.4} s={0.95} sway={local} />
          <Tree x={5.4} z={-3.2} s={0.85} sway={local + 40} />
          <LampPost x={-4.6} z={-1.6} />
        </>
      ) : (
        <>
          {Array.from({ length: 5 }).map((_, i) => {
            const x = 14 - ((i * 5.6 + 2.5 + local * groundSpeed) % 28);
            return <Tree key={`t${i}`} x={x} z={-3.4} s={0.85} sway={local + i * 30} />;
          })}
          {Array.from({ length: 4 }).map((_, i) => {
            const x = 14 - ((i * 7 + local * groundSpeed) % 28);
            return <LampPost key={`l${i}`} x={x} z={-1.8} />;
          })}
        </>
      )}
      {/* motor GLB — depan = +X dunia setelah rotasi -90° Y */}
      {bike && (
        <group position={[-0.3, bob, 0.4]} rotation={[0, -Math.PI / 2, 0]}>
          <primitive object={bike} />
          <mesh position={[0, 0.55, -1.2]}>
            <sphereGeometry args={[0.14, 10, 8]} />
            <meshBasicMaterial color="#FFE9A8" />
          </mesh>
          <mesh position={[0, 0.75, 1.15]}>
            <sphereGeometry args={[0.12, 10, 8]} />
            <meshBasicMaterial color="#7A3A3A" />
          </mesh>
        </group>
      )}
      {mode === "service" && (
        <>
          <Mechanic frame={frame} />
          {/* aliran oli amber botol -> mesin */}
          <mesh position={[0.85, 1.2, 1.12]} rotation={[0.25, 0, 0.78]}>
            <cylinderGeometry args={[0.04, 0.055, 1.15, 8]} />
            <meshStandardMaterial
              color={OIL_FRESH}
              emissive={AMBER}
              emissiveIntensity={0.35}
              transparent
              opacity={streamO}
              roughness={0.2}
            />
          </mesh>
          {/* corong di mesin */}
          <mesh position={[0.32, 0.82, 0.72]} rotation={[0.2, 0, 0.15]}>
            <coneGeometry args={[0.17, 0.26, 12, 1, true]} />
            <meshStandardMaterial color={STEEL} roughness={0.4} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}
      {mode === "rideout" && (
        <group position={[-0.3, bob, 0]}>
          <Rider frame={frame} />
        </group>
      )}
      <ContactShadow x={-0.3} z={0.4} r={1.9} o={0.35} />
      {mode === "service" && <ContactShadow x={1.55} z={0.75} r={0.85} o={0.3} />}
    </group>
  );
};

// Blok mesin cutaway di meja diorama (S2 jelaga lolos / S4 kerak).
// mode: "leak" (S2) | "crust" (S4)
const EngineBlockScene: React.FC<SceneProps & { mode: "leak" | "crust" }> = ({
  frame,
  local,
  mode,
}) => {
  const speed = mode === "leak" ? 0.32 : 0.16; // piston S4 lebih berat
  const pistonY = 2.15 + Math.sin(local * speed) * 0.38;
  const crankA = local * speed;
  // ring pelindung amber muncul di L12 (f924) pada mode crust
  const shield =
    mode === "crust"
      ? clamp01((frame - 924) / 40)
      : 0;
  return (
    <group scale={0.92}>
      <DioramaBase />
      {/* blok penyangga belakang (depth layer) */}
      <mesh position={[0, 0.55, -1.35]}>
        <boxGeometry args={[4.2, 1.1, 1.2]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      {/* dinding silinder kiri-kanan (cutaway terbuka di depan) */}
      {[-0.78, 0.78].map((x) => (
        <mesh key={x} position={[x, 2.2, 0]}>
          <boxGeometry args={[0.42, 2.5, 1.15]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.55} />
        </mesh>
      ))}
      {/* kepala silinder + busi */}
      <mesh position={[0, 3.62, 0]}>
        <boxGeometry args={[2.0, 0.42, 1.15]} />
        <meshStandardMaterial color="#66727C" roughness={0.55} />
      </mesh>
      <mesh position={[0, 3.98, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.34, 8]} />
        <meshStandardMaterial color={WHITE} roughness={0.4} />
      </mesh>
      {/* api pembakaran di ruang bakar (berkedip mengikuti piston) */}
      <mesh
        position={[0, 3.28, 0]}
        scale={0.8 + Math.max(0, Math.sin(local * speed + 1.2)) * 0.45}
      >
        <sphereGeometry args={[0.42, 14, 10]} />
        <meshStandardMaterial
          color={ORANGE}
          emissive={ORANGE}
          emissiveIntensity={0.9}
          transparent
          opacity={0.85}
          roughness={0.3}
        />
      </mesh>
      {/* piston + ring */}
      <group position={[0, pistonY, 0]}>
        <mesh>
          <cylinderGeometry args={[0.56, 0.56, 0.52, 20]} />
          <meshStandardMaterial color={STEEL} roughness={0.35} />
        </mesh>
        {[0.14, 0.02].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.57, 0.045, 8, 28]} />
            <meshStandardMaterial color="#3A4148" roughness={0.5} />
          </mesh>
        ))}
        {/* stang piston ke kruk as */}
        <mesh position={[Math.sin(crankA) * 0.18, -0.75, 0]} rotation={[0, 0, Math.sin(crankA) * 0.22]}>
          <boxGeometry args={[0.2, 1.1, 0.24]} />
          <meshStandardMaterial color="#98A0A8" roughness={0.4} />
        </mesh>
      </group>
      {/* kruk as berputar */}
      <group position={[0, 1.05, 0]} rotation={[0, 0, -crankA]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.13, 10, 24]} />
          <meshStandardMaterial color="#5B6066" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <sphereGeometry args={[0.15, 10, 8]} />
          <meshStandardMaterial color={STEEL} roughness={0.35} />
        </mesh>
      </group>
      {/* bak oli di bawah: amber (S2) / lumpur hitam pekat (S4) */}
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[2.0, 0.72, 1.15]} />
        <meshStandardMaterial
          color={mode === "leak" ? OIL_FRESH : "#241D18"}
          transparent={mode === "leak"}
          opacity={mode === "leak" ? 0.8 : 1}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[2.15, 0.18, 1.3]} />
        <meshStandardMaterial color="#66727C" roughness={0.55} />
      </mesh>
      {mode === "leak" && (
        <>
          {/* partikel jelaga lolos melewati ring piston ke bak oli (loop) */}
          {Array.from({ length: 26 }).map((_, i) => {
            const side = i % 2 === 0 ? -1 : 1;
            const p = (local * 0.014 + hash01(i * 7.3)) % 1;
            const x = side * (0.5 + hash01(i * 3.1) * 0.14);
            const y = 3.15 - p * 2.55;
            const z = (hash01(i * 5.7) - 0.5) * 0.7;
            return (
              <mesh key={i} position={[x, y, z]}>
                <sphereGeometry args={[0.055 + hash01(i * 9.1) * 0.04, 8, 8]} />
                <meshStandardMaterial color={JELAGA} roughness={0.9} />
              </mesh>
            );
          })}
          {/* jelaga mengambang di bak oli */}
          {Array.from({ length: 18 }).map((_, i) => {
            const x = (hash01(i * 4.3) - 0.5) * 1.7;
            const y = 0.3 + hash01(i * 6.9) * 0.4 + Math.sin(local * 0.06 + i) * 0.03;
            const z = (hash01(i * 8.1) - 0.5) * 0.85;
            return (
              <mesh key={`s${i}`} position={[x, y, z]}>
                <sphereGeometry args={[0.06, 8, 8]} />
                <meshStandardMaterial color={JELAGA} roughness={0.9} />
              </mesh>
            );
          })}
          {/* ring penanda bak oli (objek dijelaskan) */}
          <mesh position={[0, 0.45, 0.85]} scale={1 + Math.sin(local * 0.25) * 0.06}>
            <torusGeometry args={[0.85, 0.04, 8, 36]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.85} />
          </mesh>
        </>
      )}
      {mode === "crust" && (
        <>
          {/* kerak: gumpalan gelap menempel di dinding silinder + kepala */}
          {Array.from({ length: 44 }).map((_, i) => {
            const side = i % 2 === 0 ? -1 : 1;
            const x = side * (0.52 + hash01(i * 3.3) * 0.1);
            const y = 1.25 + hash01(i * 7.7) * 2.1;
            const z = (hash01(i * 5.1) - 0.5) * 0.9;
            const r = 0.09 + hash01(i * 9.7) * 0.13;
            return (
              <mesh key={i} position={[x, y, z]} scale={[1, 0.75, 1]}>
                <sphereGeometry args={[r, 8, 8]} />
                <meshStandardMaterial color={i % 3 === 0 ? "#3A2A1E" : JELAGA} roughness={1} />
              </mesh>
            );
          })}
          {/* lumpur bergumpal di permukaan bak */}
          {Array.from({ length: 16 }).map((_, i) => {
            const x = (hash01(i * 4.9) - 0.5) * 1.8;
            const z = (hash01(i * 6.3) - 0.5) * 0.9;
            const r = 0.13 + hash01(i * 8.7) * 0.14;
            return (
              <mesh key={`l${i}`} position={[x, 0.8, z]} scale={[1, 0.55, 1]}>
                <sphereGeometry args={[r, 8, 8]} />
                <meshStandardMaterial color="#241D18" roughness={1} />
              </mesh>
            );
          })}
          {/* asap tipis dari ruang bakar */}
          {Array.from({ length: 5 }).map((_, i) => {
            const p = (local * 0.016 + i * 0.2) % 1;
            return (
              <mesh
                key={`a${i}`}
                position={[(hash01(i * 4.3) - 0.5) * 0.7 * p, 3.5 + p * 0.9, 0.3]}
              >
                <sphereGeometry args={[0.14 + p * 0.2, 10, 8]} />
                <meshStandardMaterial
                  color="#6E7E8C"
                  transparent
                  opacity={0.45 * (1 - p)}
                  roughness={0.95}
                  depthWrite={false}
                />
              </mesh>
            );
          })}
          {/* ring pelindung amber (L12: oli hitam melindungi mesin) */}
          {shield > 0 && (
            <mesh
              position={[0, 2.1, 0.95]}
              scale={(0.7 + shield * 0.3) * (1 + Math.sin(local * 0.2) * 0.03)}
            >
              <torusGeometry args={[1.85, 0.06, 8, 44]} />
              <meshBasicMaterial color={AMBER} transparent opacity={0.9 * shield} />
            </mesh>
          )}
        </>
      )}
    </group>
  );
};

// S3: zoom partikel — jelaga dibungkus zat pembersih, melayang di oli amber
const ParticleScene: React.FC<SceneProps> = ({ local }) => {
  return (
    <group scale={0.92}>
      <DioramaBase />
      {/* tangki oli amber transparan */}
      <mesh position={[0, 2.0, -0.15]}>
        <boxGeometry args={[4.6, 3.4, 1.7]} />
        <meshStandardMaterial
          color="#C77F02"
          transparent
          opacity={0.5}
          roughness={0.15}
          depthWrite={false}
        />
      </mesh>
      {/* rangka tangki */}
      {[-2.3, 2.3].map((x) => (
        <mesh key={x} position={[x, 2.0, -0.15]}>
          <boxGeometry args={[0.18, 3.6, 1.9]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 3.78, -0.15]}>
        <boxGeometry args={[4.8, 0.18, 1.9]} />
        <meshStandardMaterial color="#5B6066" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.24, -0.15]}>
        <boxGeometry args={[4.8, 0.18, 1.9]} />
        <meshStandardMaterial color="#5B6066" roughness={0.5} />
      </mesh>
      {/* partikel jelaga terbungkus gelembung zat pembersih, melayang */}
      {Array.from({ length: 15 }).map((_, i) => {
        const hero = i === 0;
        const bx = hero ? 0 : (hash01(i * 3.7) - 0.5) * 3.5;
        const by = hero ? 2.05 : 0.85 + hash01(i * 6.1) * 2.4;
        const bz = hero ? 0.45 : (hash01(i * 8.3) - 0.5) * 0.9;
        const bobY = Math.sin(local * 0.045 + i * 1.7) * 0.14;
        const driftX = Math.sin(local * 0.03 + i * 2.3) * 0.1;
        const coreR = hero ? 0.3 : 0.13 + hash01(i * 5.3) * 0.07;
        return (
          <group key={i} position={[bx + driftX, by + bobY, bz]}>
            {/* inti jelaga hitam */}
            <mesh>
              <sphereGeometry args={[coreR, 14, 12]} />
              <meshStandardMaterial color={JELAGA} roughness={0.9} />
            </mesh>
            {/* selubung zat pembersih amber transparan */}
            <mesh>
              <sphereGeometry args={[coreR * 1.85, 16, 12]} />
              <meshStandardMaterial
                color={AMBER}
                transparent
                opacity={0.3}
                roughness={0.15}
                depthWrite={false}
              />
            </mesh>
            {/* titik deterjen di permukaan selubung */}
            {Array.from({ length: 6 }).map((_, j) => {
              const th = (j / 6) * Math.PI * 2 + i;
              const ph = 0.6 + hash01(i * 10 + j) * 1.4;
              const r = coreR * 1.85;
              return (
                <mesh
                  key={j}
                  position={[
                    Math.sin(ph) * Math.cos(th) * r,
                    Math.cos(ph) * r,
                    Math.sin(ph) * Math.sin(th) * r,
                  ]}
                >
                  <sphereGeometry args={[coreR * 0.32, 8, 8]} />
                  <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.35} roughness={0.4} />
                </mesh>
              );
            })}
            {hero && (
              <mesh scale={1 + Math.sin(local * 0.25) * 0.07}>
                <torusGeometry args={[0.78, 0.045, 8, 36]} />
                <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
              </mesh>
            )}
          </group>
        );
      })}
      {/* gelembung kecil naik perlahan */}
      {Array.from({ length: 10 }).map((_, i) => {
        const p = (local * 0.008 + hash01(i * 7.9)) % 1;
        const x = (hash01(i * 4.1) - 0.5) * 4.0;
        return (
          <mesh key={`b${i}`} position={[x, 0.6 + p * 2.9, 0.2]}>
            <sphereGeometry args={[0.05 + hash01(i * 6.7) * 0.05, 8, 8]} />
            <meshStandardMaterial
              color="#FFF3D6"
              transparent
              opacity={0.55 * (1 - p * 0.5)}
              roughness={0.2}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// S5: patokan jarak + waktu — kalender + jam; oli putih susu = bahaya (L15)
const PatokanScene: React.FC<SceneProps> = ({ frame, local, calendar, clock }) => {
  const jarIn = clamp01((frame - 1183) / 36); // toples susu masuk di L15
  const jarScale = easeIO(jarIn);
  const handA = -local * 0.05; // jarum jam berputar
  return (
    <group scale={0.92}>
      <DioramaBase />
      <mesh position={[0, 0.55, -1.35]}>
        <boxGeometry args={[4.2, 1.1, 1.2]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      {/* kalender (WAKTU) */}
      <group position={[-1.4, 1.95, 0]} rotation={[0, 0.18, 0]}>
        <mesh>
          <boxGeometry args={[1.7, 2.0, 0.12]} />
          <meshStandardMaterial map={calendar} roughness={0.85} />
        </mesh>
        <mesh position={[0, -1.25, -0.1]}>
          <cylinderGeometry args={[0.09, 0.14, 0.55, 8]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
      </group>
      {/* jam dinding (WAKTU) + jarum berputar */}
      <group position={[0.1, 2.35, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.95, 0.95, 0.14, 32]} />
          <meshStandardMaterial color="#3A4148" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.09]}>
          <circleGeometry args={[0.9, 32]} />
          <meshStandardMaterial map={clock} roughness={0.85} />
        </mesh>
        <group position={[0, 0, 0.14]} rotation={[0, 0, handA]}>
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[0.07, 0.62, 0.03]} />
            <meshStandardMaterial color={INK} roughness={0.5} />
          </mesh>
        </group>
        <group position={[0, 0, 0.15]} rotation={[0, 0, handA * 6 + 1.2]}>
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[0.05, 0.85, 0.03]} />
            <meshStandardMaterial color={ORANGE} roughness={0.5} />
          </mesh>
        </group>
        <mesh position={[0, 0, 0.16]}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshStandardMaterial color={INK} roughness={0.5} />
        </mesh>
        <mesh position={[0, -1.35, -0.1]}>
          <cylinderGeometry args={[0.09, 0.14, 0.8, 8]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
      </group>
      {/* dipstick hitam + centang hijau (hitam itu normal) */}
      <group position={[-0.55, 0.75, 0.85]} rotation={[0.1, 0.3, 0.5]}>
        <mesh position={[0, 0.45, 0]}>
          <torusGeometry args={[0.16, 0.05, 8, 16]} />
          <meshStandardMaterial color={ORANGE} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.8, 8]} />
          <meshStandardMaterial color={STEEL} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.32, 8]} />
          <meshStandardMaterial color={OIL_BLACK} roughness={0.25} />
        </mesh>
      </group>
      <group position={[-0.1, 1.05, 0.95]} scale={1.15 + Math.sin(local * 0.2) * 0.05}>
        <mesh position={[-0.15, 0.14, 0]} rotation={[0, 0, 0.75]}>
          <boxGeometry args={[0.13, 0.45, 0.06]} />
          <meshStandardMaterial color="#2ECC71" emissive="#2ECC71" emissiveIntensity={0.3} roughness={0.4} />
        </mesh>
        <mesh position={[0.22, 0.34, 0]} rotation={[0, 0, -0.6]}>
          <boxGeometry args={[0.13, 0.78, 0.06]} />
          <meshStandardMaterial color="#2ECC71" emissive="#2ECC71" emissiveIntensity={0.3} roughness={0.4} />
        </mesh>
      </group>
      {/* toples oli putih susu + silang merah (L15: bahaya) */}
      {jarIn > 0 && (
        <group position={[1.65, 1.35, 0.35]} scale={Math.max(jarScale, 0.001)}>
          <mesh>
            <cylinderGeometry args={[0.62, 0.62, 1.5, 20]} />
            <meshStandardMaterial color="#F2EDE0" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.82, 0]}>
            <cylinderGeometry args={[0.5, 0.56, 0.18, 20]} />
            <meshStandardMaterial color="#5B6066" roughness={0.5} />
          </mesh>
          {/* silang merah */}
          {[0.7, -0.7].map((rz) => (
            <mesh key={rz} position={[0, 0, 0.66]} rotation={[0, 0, rz]}>
              <boxGeometry args={[0.16, 1.55, 0.06]} />
              <meshStandardMaterial color="#E03131" emissive="#E03131" emissiveIntensity={0.35} roughness={0.4} />
            </mesh>
          ))}
          <mesh position={[0, -1.05, -0.1]}>
            <cylinderGeometry args={[0.12, 0.2, 0.6, 8]} />
            <meshStandardMaterial color="#5B6066" roughness={0.5} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// ---------- overlay 2D ----------
const HookTitle: React.FC<{ frame: number }> = ({ frame }) => {
  const pop = spring({ frame, fps: FPS, config: { damping: 12 } });
  const fade = interpolate(frame, [150, 168], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (frame > 168) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 180,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity: fade,
        transform: `scale(${0.85 + pop * 0.15})`,
      }}
    >
      <div style={{ fontFamily: FONT, fontSize: 66, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>
        OLI HITAM
      </div>
      <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>
        BUKAN RUSAK
      </div>
    </div>
  );
};

const Subtitle: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / FPS;
  const line = DIALOGUE.find((l) => t >= l.start && t < l.end + 0.4);
  if (!line) return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 430,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "rgba(20, 24, 28, 0.72)",
          borderRadius: 18,
          padding: "14px 26px",
          fontFamily: FONT,
          fontSize: 44,
          fontWeight: 700,
          color: WHITE,
          textAlign: "center",
          lineHeight: 1.25,
          maxWidth: 960,
        }}
      >
        {line.words.map((w, i) => {
          const active = t >= line.start + w.s && t < line.start + w.e;
          return (
            <React.Fragment key={i}>
              <span
                style={{
                  color: active ? AMBER : WHITE,
                  transform: active ? "scale(1.06)" : "scale(1)",
                  display: "inline-block",
                  marginRight: 18,
                }}
              >
                {w.w}
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const Chip: React.FC<{
  show: boolean;
  text: string;
  bg: string;
  color?: string;
  big?: boolean;
  top?: number;
}> = ({ show, text, bg, color = INK, big = false, top = 330 }) => {
  if (!show) return null;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: bg,
          color,
          fontFamily: FONT,
          fontSize: big ? 52 : 40,
          fontWeight: 900,
          padding: big ? "14px 34px" : "10px 26px",
          borderRadius: 16,
          boxShadow: SHADOW,
          transform: "rotate(-2deg)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const ClosingQuestion: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1288) return null;
  return (
    <div style={{ position: "absolute", top: 590, left: 60, right: 60, textAlign: "center" }}>
      <div
        style={{
          display: "inline-block",
          background: "rgba(20, 24, 28, 0.78)",
          borderRadius: 20,
          padding: "20px 30px",
          fontFamily: FONT,
          fontSize: 54,
          fontWeight: 900,
          color: WHITE,
          textShadow: TEXT_SHADOW,
          lineHeight: 1.2,
        }}
      >
        Oli lo hitam
        <br />
        juga?
      </div>
      {frame >= 1336 && (
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT,
            fontSize: 36,
            fontWeight: 700,
            color: AMBER,
            textShadow: TEXT_SHADOW,
          }}
        >
          Ceritain di komen
        </div>
      )}
    </div>
  );
};

// ---------- komponen utama ----------
export const OliMesinHitamExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor oli-mesin-hitam"));

  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader();
    loader.load(
      staticFile("models/motorbike/motorcycle-cartoony.glb"),
      (g: { scene: THREE.Group }) => {
        if (cancelled) return;
        setBike(normalizeHeight(g.scene, 1.7));
        setTimeout(() => continueRender(handle), 3000);
      },
      undefined,
      () => {
        if (cancelled) return;
        setTimeout(() => continueRender(handle), 3000);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [handle]);

  let scene = 0;
  for (let i = 0; i < 6; i++) {
    if (frame >= SCENE_BOUNDS[i] && frame < SCENE_BOUNDS[i + 1]) {
      scene = i;
      break;
    }
  }
  const local = frame - SCENE_BOUNDS[scene];
  const sceneLen = SCENE_BOUNDS[scene + 1] - SCENE_BOUNDS[scene];
  const p = easeIO(Math.min(local / Math.max(sceneLen - 1, 1), 1));

  let camPos: [number, number, number];
  let camTarget: [number, number, number];
  if (scene === 0) {
    camPos = lerp3([4.8, 2.6, 7.8], [3.4, 2.3, 7.2], p);
    camTarget = [0.2, 1.15, 0];
  } else if (scene === 1) {
    camPos = lerp3([1.6, 2.7, 9.0], [-1.4, 2.4, 8.6], p);
    camTarget = [0, 1.75, 0];
  } else if (scene === 2) {
    camPos = lerp3([0, 2.6, 9.4], [0.9, 2.3, 8.6], p);
    camTarget = [0, 1.75, 0];
  } else if (scene === 3) {
    camPos = lerp3([-1.6, 2.7, 9.0], [1.4, 2.4, 8.6], p);
    camTarget = [0, 1.75, 0];
  } else if (scene === 4) {
    camPos = lerp3([0, 2.6, 10.2], [-0.9, 2.3, 9.4], p);
    camTarget = [0, 1.6, 0];
  } else {
    camPos = lerp3([3.2, 2.7, 10.4], [2.6, 2.4, 9.8], p);
    camTarget = [0.2, 1.15, 0];
  }
  // micro-handheld: napas kamera kecil
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const sign = React.useMemo(() => makeSignTexture("BENGKEL", "#23272E", "#FFB300"), []);
  const calendar = React.useMemo(() => makeCalendarTexture(), []);
  const clock = React.useMemo(() => makeClockTexture(), []);
  const sp = { frame, local, sceneLen, bike, asphalt, sign, calendar, clock };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <BengkelScene {...sp} mode="service" />}
        {scene === 1 && <EngineBlockScene {...sp} mode="leak" />}
        {scene === 2 && <ParticleScene {...sp} />}
        {scene === 3 && <EngineBlockScene {...sp} mode="crust" />}
        {scene === 4 && <PatokanScene {...sp} />}
        {scene === 5 && <BengkelScene {...sp} mode="rideout" />}
      </ThreeCanvas>

      {/* overlay */}
      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 248 && frame < 324} text="HITAM = OLI BEKERJA" bg={AMBER} big />
      <Chip show={frame >= 324 && frame < 426} text="JELAGA DARI PEMBAKARAN" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 426 && frame < 507} text="JELAGA LOLOS KE OLI" bg={AMBER} big />
      <Chip show={frame >= 507 && frame < 602} text="DETERJEN + DISPERSAN" bg={AMBER} big />
      <Chip show={frame >= 602 && frame < 690} text="DITAHAN MELAYANG" bg={AMBER} big />
      <Chip show={frame >= 690 && frame < 768} text="OLI JADI HITAM" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 768 && frame < 846} text="KALAU NEMPEL DI MESIN" bg={WHITE} color={INK} big />
      <Chip show={frame >= 846 && frame < 924} text="JADI KERAK + LUMPUR" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 924 && frame < 1015} text="OLI HITAM MELINDUNGI" bg={AMBER} big />
      <Chip show={frame >= 1015 && frame < 1095} text="WARNA BUKAN PATOKAN" bg={WHITE} color={INK} big />
      <Chip show={frame >= 1095 && frame < 1183} text="PATOKAN: JARAK + WAKTU" bg={AMBER} big />
      <Chip show={frame >= 1183 && frame < 1274} text="PUTIH SUSU = BAHAYA" bg={ORANGE} color={WHITE} big />
      {scene === 5 && <ClosingQuestion frame={frame} />}

      {/* audio: 1 Audio per baris, mulai di timestamp ASLI */}
      {DIALOGUE.map((l) => (
        <Sequence
          key={l.id}
          from={Math.round(l.start * FPS)}
          durationInFrames={Math.ceil(l.dur * FPS) + 6}
        >
          <Audio src={staticFile(`${AUDIO_DIR}/line-${String(l.id).padStart(2, "0")}.wav`)} />
        </Sequence>
      ))}
      {/* BGM lokal + SFX */}
      <Audio src={staticFile("audio/sudut-ganjil/bgm_chill.mp3")} volume={0.12} />
      {SCENE_BOUNDS.slice(0, 6).map((f) => (
        <Sequence key={`w-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.22} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export { TOTAL_FRAMES };
