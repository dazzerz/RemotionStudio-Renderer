// Ban Tubeless Kena Paku Kok Nggak Langsung Kempes — Profil B toy-explainer.
// Naskah: ~/workspace/video-ban-tubeless-kena-paku/RESEARCH-SCRIPT.md (16 baris narator).
// VO: Piper TTS lokal id_ID-news_tts-medium, TANPA AI Studio (perintah Maya 4 Des 03:23).
// Cek lafal 11 Des: tyubles / menyumbat / rembes / segelnya / oleng / menyembur
// SEMUA AMAN, tanpa respelling. "tubeless" tidak diucapkan (baris 6: "tanpa ban
// dalam"); TUBELESS / INNER LINER / BEAD HANYA teks layar.
// Timeline: ./dialogue.ts — kalimat dari durasi WAV asli; kata PROPOSIONAL
// (faster-whisper base tidak bisa di VM ini — model.bin tidak ada di cache,
// unduh HF 403; Aturan §4 membolehkan estimasi proporsional, ditandai).
// GLB motor: public/models/motorbike/motorcycle-cartoony.glb (CC0) — GLB dulu;
// ban/paku/cutaway prosedural (tidak ada GLB-nya).
// Target: slot 18:00 Jumat 11 Des 2026 (video kedua hari ini), profil pribadi +
// Story ON (standing auto-upload authorization 22 Nov 2026).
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
const AUDIO_DIR = "audio/ban-tubeless-kena-paku";

// Scene bounds (frame): S1 L1-3 | S2 L4-5 | S3 L6-9 | S4 L10-12 | S5 L13-15 | S6 L16+outro
const SCENE_BOUNDS = [0, 250, 442, 758, 1034, 1306, 1449];

// ---------- palette Profil B (terang; amber/oranye HANYA aksen objek/teks yang dijelaskan) ----------
const SKY = "#C9DEE9"; // langit siang kota, terang
const GRASS = "#A9B4A8";
const CREAM = "#EFE7D3";
const CONCRETE = "#9AA0A6";
const GREEN_SOFT = "#A8C3A0";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const INK = "#23272E";
const WHITE = "#F7F4EC";
const STEEL = "#B9BDC2";
const TIRE = "#2E3134";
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

// ---------- tekstur prosedural (CanvasTexture) ----------
function makeAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#5A5F64";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const x = hash01(i * 3.1) * 256;
    const y = hash01(i * 7.7) * 256;
    const v = hash01(i * 13.3);
    ctx.fillStyle = v > 0.5 ? "#6A6F75" : "#4C5156";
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
function makeBuildingTexture(base: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 128, 256);
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 4; col++) {
      const lit = hash01(row * 7.3 + col * 3.7 + base.length) > 0.35;
      ctx.fillStyle = lit ? "#E8EEF2" : "#6E7E8C";
      ctx.globalAlpha = 0.9;
      ctx.fillRect(10 + col * 30, 12 + row * 30, 18, 20);
    }
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeSignTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#23272E";
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = "#FFB300";
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.fillStyle = "#F7F4EC";
  ctx.font = "900 64px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("TAMBAL BAN", 256, 68);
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
      <meshStandardMaterial color="#E8EEF2" roughness={0.4} />
    </mesh>
  </group>
);

// paku: batang + kepala, aksen amber (objek yang dijelaskan)
const Nail: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <group scale={s}>
    <mesh position={[0, 0.3, 0]}>
      <cylinderGeometry args={[0.05, 0.015, 0.6, 8]} />
      <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.35} roughness={0.35} />
    </mesh>
    <mesh position={[0, 0.62, 0]}>
      <cylinderGeometry args={[0.13, 0.13, 0.07, 12]} />
      <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.3} roughness={0.35} />
    </mesh>
  </group>
);

// meja diorama + props bengkel (pola rem blong S2-S4)
const DioramaBase: React.FC = () => (
  <>
    <mesh position={[0, -0.2, 0]}>
      <boxGeometry args={[8.4, 0.4, 4.4]} />
      <meshStandardMaterial color={CREAM} roughness={0.9} />
    </mesh>
    <group position={[-1.7, 0.12, 1.0]} rotation={[0, 0.5, 0]}>
      <mesh>
        <boxGeometry args={[1.1, 0.1, 0.22]} />
        <meshStandardMaterial color="#5B6066" roughness={0.4} />
      </mesh>
      <mesh position={[0.65, 0, 0]}>
        <torusGeometry args={[0.2, 0.08, 8, 16]} />
        <meshStandardMaterial color="#5B6066" roughness={0.4} />
      </mesh>
    </group>
    <group position={[1.8, 0.1, 0.9]}>
      <mesh>
        <boxGeometry args={[0.9, 0.08, 0.7]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
      </mesh>
    </group>
    <ContactShadow x={0} z={0} r={3.0} o={0.18} />
  </>
);

// ---------- SCENE 3D ----------
interface SceneProps {
  frame: number;
  local: number;
  sceneLen: number;
  bike: THREE.Group | null;
  asphalt: THREE.CanvasTexture;
  buildings: THREE.CanvasTexture[];
  sign: THREE.CanvasTexture;
}

// kios tambal ban pinggir jalan (S5/S6)
const TambalStall: React.FC<{ sign: THREE.CanvasTexture }> = ({ sign }) => (
  <group position={[2.45, 0, -2.7]}>
    <mesh position={[0, 0.8, 0]}>
      <boxGeometry args={[2.4, 1.6, 1.3]} />
      <meshStandardMaterial color={CREAM} roughness={0.9} />
    </mesh>
    <mesh position={[0, 1.85, 0.15]} rotation={[0.18, 0, 0]}>
      <boxGeometry args={[2.9, 0.12, 1.9]} />
      <meshStandardMaterial color={GREEN_SOFT} roughness={0.85} />
    </mesh>
    <mesh position={[0, 2.35, 0.55]}>
      <boxGeometry args={[2.1, 0.55, 0.08]} />
      <meshStandardMaterial map={sign} roughness={0.7} />
    </mesh>
    {/* tumpukan ban bekas di samping kios */}
    {[0, 1].map((i) => (
      <mesh key={i} position={[-1.7, 0.28 + i * 0.5, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.17, 10, 20]} />
        <meshStandardMaterial color={TIRE} roughness={0.9} />
      </mesh>
    ))}
    {/* selang angin melingkar */}
    <mesh position={[1.6, 0.5, 0.6]} rotation={[0.3, 0.4, 0]}>
      <torusGeometry args={[0.4, 0.07, 8, 24]} />
      <meshStandardMaterial color={ORANGE} roughness={0.7} />
    </mesh>
  </group>
);

// S1/S5/S6: jalanan kota — motor GLB
// mode: "ride" (S1, kena paku) | "slow" (S5, jalan pelan + tanda silang) |
// "parked" (S6, berhenti di tambal ban)
const CityRoadScene: React.FC<SceneProps & { mode: "ride" | "slow" | "parked" }> = ({
  frame,
  local,
  bike,
  asphalt,
  buildings,
  sign,
  mode,
}) => {
  const groundSpeed = mode === "ride" ? 0.055 : mode === "slow" ? 0.02 : 0;
  const bob = mode === "parked" ? 0 : Math.sin(local * 0.14) * 0.02;
  const bikeX = mode === "parked" ? -0.2 : 0;
  // paku di jalan (S1): datang dari depan (+X), menancap di roda belakang
  // (x=-1.0) sekitar f150, lalu hilang (sudah masuk ban) + percikan amber
  const nailX = 4.85 - local * 0.039;
  const nailVisible = mode === "ride" && nailX > -1.0;
  const burst = mode === "ride" && local >= 150 && local < 185;
  const burstP = (local - 150) / 35;
  // tanda silang merah (S5 baris 13-14): jangan cabut paku
  const showX = mode === "slow" && frame < 1224;
  const xPulse = 1 + Math.sin(local * 0.3) * 0.08;
  return (
    <group>
      {/* tanah + jalan aspal + trotoar */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 26]} />
        <meshStandardMaterial color={GRASS} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 7]} />
        <meshStandardMaterial map={asphalt} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.04, -4.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 1.8]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.95} />
      </mesh>
      {/* garis putus-putus jalan (bergerak -X = motor maju ke +X) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 22 - ((i * 4 + local * groundSpeed) % 44);
        return (
          <mesh key={i} position={[x, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.6, 0.18]} />
            <meshStandardMaterial color="#E8E4D8" roughness={0.9} />
          </mesh>
        );
      })}
      {/* gedung latar (depth layer belakang) */}
      {[
        { x: -7.5, h: 6.5, t: 0 },
        { x: -3.4, h: 8.0, t: 1 },
        { x: 1.2, h: 5.5, t: 2 },
        { x: 5.6, h: 7.2, t: 0 },
        { x: 9.6, h: 6.0, t: 1 },
      ].map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, -9.5]}>
          <boxGeometry args={[3.6, b.h, 2.5]} />
          <meshStandardMaterial map={buildings[b.t]} roughness={0.95} />
        </mesh>
      ))}
      {/* lampu jalan + pohon pinggir jalan (parallax, wrap) */}
      {mode !== "parked" &&
        Array.from({ length: 4 }).map((_, i) => {
          const x = 14 - ((i * 7 + local * groundSpeed) % 28);
          return <LampPost key={`l${i}`} x={x} z={-3.4} />;
        })}
      {mode !== "parked" &&
        Array.from({ length: 5 }).map((_, i) => {
          const x = 14 - ((i * 5.6 + 2.5 + local * groundSpeed) % 28);
          return <Tree key={`t${i}`} x={x} z={-4.8} s={0.85} sway={local + i * 30} />;
        })}
      {mode === "parked" && (
        <>
          <LampPost x={-4.5} z={-3.4} />
          <Tree x={-6} z={-4.8} s={0.9} sway={local} />
          <Tree x={6.8} z={-4.8} s={0.85} sway={local + 50} />
        </>
      )}
      {/* kios tambal ban (S5/S6) */}
      {mode !== "ride" && <TambalStall sign={sign} />}
      {/* paku di jalan (S1) */}
      {nailVisible && (
        <group position={[nailX, 0.02, 0.4]}>
          <Nail s={1.15} />
          <ContactShadow x={0} z={0} r={0.3} o={0.3} />
        </group>
      )}
      {/* percikan saat paku menancap (S1) */}
      {burst &&
        Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[
                -1.0 + Math.cos(a) * burstP * 0.7,
                0.4 + Math.sin(a) * burstP * 0.7,
                0.75,
              ]}
            >
              <sphereGeometry args={[0.07, 8, 8]} />
              <meshBasicMaterial color={AMBER} transparent opacity={0.9 * (1 - burstP)} />
            </mesh>
          );
        })}
      {/* motor GLB — depan = +X dunia setelah rotasi -90° Y (lampu depan
          lokal z=-1.2 -> dunia +X; roda belakang di x~-1.0) */}
      {bike && (
        <group position={[bikeX, bob, 0.4]} rotation={[0, -Math.PI / 2, 0]}>
          <primitive object={bike} />
          <mesh position={[0, 0.55, -1.2]}>
            <sphereGeometry args={[0.14, 10, 8]} />
            <meshBasicMaterial color="#FFE9A8" />
          </mesh>
          <mesh position={[0, 0.75, 1.15]}>
            <sphereGeometry args={[0.12, 10, 8]} />
            <meshBasicMaterial color={mode === "slow" ? "#FF2D2D" : "#7A3A3A"} />
          </mesh>
        </group>
      )}
      {/* tanda silang "jangan cabut" di atas roda belakang (S5) */}
      {showX && (
        <group position={[-1.0, 1.55, 0.9]} scale={xPulse}>
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.95, 0.2, 0.1]} />
            <meshBasicMaterial color="#E53935" />
          </mesh>
          <mesh rotation={[0, 0, -Math.PI / 4]}>
            <boxGeometry args={[0.95, 0.2, 0.1]} />
            <meshBasicMaterial color="#E53935" />
          </mesh>
        </group>
      )}
      <ContactShadow x={bikeX} z={0.4} r={1.9} o={0.35} />
    </group>
  );
};

// ban prosedural menghadap kamera (S2/S4): torus + blok tapak + velg + jari-jari
const TireWheel: React.FC<{
  casingOpacity?: number;
  tubeScale?: number;
  showTube?: boolean;
}> = ({ casingOpacity = 1, tubeScale = 1, showTube = false }) => (
  <group>
    {/* casing ban */}
    <mesh>
      <torusGeometry args={[1.32, 0.42, 16, 40]} />
      <meshStandardMaterial
        color={TIRE}
        roughness={0.9}
        transparent={casingOpacity < 1}
        opacity={casingOpacity}
        depthWrite={casingOpacity >= 1}
      />
    </mesh>
    {/* blok tapak */}
    {Array.from({ length: 24 }).map((_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return (
        <mesh
          key={i}
          position={[Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0]}
          rotation={[0, 0, a - Math.PI / 2]}
        >
          <boxGeometry args={[0.3, 0.14, 0.6]} />
          <meshStandardMaterial
            color="#3A3F44"
            roughness={0.95}
            transparent={casingOpacity < 1}
            opacity={casingOpacity}
            depthWrite={casingOpacity >= 1}
          />
        </mesh>
      );
    })}
    {/* ban dalam (S4) — terlihat lewat casing transparan */}
    {showTube && (
      <mesh scale={tubeScale}>
        <torusGeometry args={[1.3, 0.3, 14, 36]} />
        <meshStandardMaterial color="#C46A5A" roughness={0.8} />
      </mesh>
    )}
    {/* velg + hub + jari-jari */}
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.92, 0.92, 0.34, 28]} />
      <meshStandardMaterial color={STEEL} roughness={0.45} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.3, 0.3, 0.5, 16]} />
      <meshStandardMaterial color={INK} roughness={0.5} />
    </mesh>
    {Array.from({ length: 5 }).map((_, i) => {
      const a = (i / 5) * Math.PI * 2 + 0.4;
      return (
        <mesh
          key={i}
          position={[Math.cos(a) * 0.58, Math.sin(a) * 0.58, 0.2]}
          rotation={[0, 0, a - Math.PI / 2]}
        >
          <boxGeometry args={[0.16, 0.72, 0.1]} />
          <meshStandardMaterial color="#8A8F94" roughness={0.5} />
        </mesh>
      );
    })}
  </group>
);

// S2: close-up ban tubeless — paku menancap, angin rembes pelan (baris 4-5)
const TireCloseupScene: React.FC<SceneProps> = ({ local }) => {
  // paku di tapak sudut 50° (kanan atas), menunjuk radial ke dalam
  const nailA = (50 * Math.PI) / 180;
  const nailPos: [number, number, number] = [
    Math.cos(nailA) * 1.12,
    1.75 + Math.sin(nailA) * 1.12,
    0.25,
  ];
  const rock = Math.sin(local * 0.05) * 0.015;
  return (
    <group scale={0.88}>
      <DioramaBase />
      {/* blok penyangga belakang (depth layer) */}
      <mesh position={[0, 0.55, -1.15]}>
        <boxGeometry args={[3.8, 1.1, 1.2]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      <group position={[0, 1.75, 0]} rotation={[0, 0, rock]}>
        <TireWheel />
      </group>
      {/* paku menancap di tapak (aksen amber) */}
      <group position={nailPos} rotation={[0, 0, nailA - Math.PI / 2]}>
        <Nail s={1.25} />
      </group>
      {/* ring penanda di pangkal paku */}
      <mesh
        position={[Math.cos(nailA) * 1.62, 1.75 + Math.sin(nailA) * 1.62, 0.55]}
        scale={1 + Math.sin(local * 0.25) * 0.1}
      >
        <torusGeometry args={[0.3, 0.045, 8, 24]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.85} />
      </mesh>
      {/* gelembung rembesan PELAN mengelilingi paku (sedikit, kecil, lambat) */}
      {Array.from({ length: 6 }).map((_, i) => {
        const p = (local * 0.011 + i * 0.17) % 1;
        const drift = (hash01(i * 4.7) - 0.5) * 0.35;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(nailA) * 1.7 + drift + p * 0.25,
              1.75 + Math.sin(nailA) * 1.7 + p * 0.85,
              0.6,
            ]}
          >
            <sphereGeometry args={[0.05 + p * 0.045, 8, 8]} />
            <meshStandardMaterial color={WHITE} transparent opacity={0.75 * (1 - p)} roughness={0.2} />
          </mesh>
        );
      })}
    </group>
  );
};

// S3: cutaway ban tubeless — inner liner + bead menekan velg, panah tekanan
// angin dari dalam (baris 6-9). Diagram DI DALAM dunia 3D (meja diorama).
const CutawayScene: React.FC<SceneProps> = ({ frame, local }) => {
  // pressT: tekanan naik baris 8-9 (f595-758) -> panah makin keluar, bead rapat
  const pressT = interpolate(frame, [595, 758], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  const arc = Math.PI * 0.96;
  const arcRot = (Math.PI - arc) / 2;
  const cy = 1.5; // pusat lengkung casing
  return (
    <group scale={0.85}>
      <DioramaBase />
      {/* velg: kanal U (dasar + dinding samping) */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3.7, 0.4, 0.85]} />
        <meshStandardMaterial color={STEEL} roughness={0.45} />
      </mesh>
      {[-1.62, 1.62].map((x) => (
        <mesh key={x} position={[x, 1.0, 0]}>
          <boxGeometry args={[0.42, 1.15, 0.85]} />
          <meshStandardMaterial color="#8A8F94" roughness={0.5} />
        </mesh>
      ))}
      {/* rongga angin (biru muda transparan, di belakang velg depan) */}
      <mesh position={[0, cy, -0.25]}>
        <circleGeometry args={[1.28, 32]} />
        <meshBasicMaterial color="#A8CFE8" transparent opacity={0.4} depthWrite={false} />
      </mesh>
      {/* casing ban (lengkung atas) */}
      <mesh position={[0, cy, 0]} rotation={[0, 0, arcRot]}>
        <torusGeometry args={[1.55, 0.34, 14, 44, arc]} />
        <meshStandardMaterial color={TIRE} roughness={0.9} />
      </mesh>
      {/* inner liner (pita amber di dinding dalam casing) */}
      <mesh position={[0, cy, 0.18]} rotation={[0, 0, arcRot]}>
        <torusGeometry args={[1.26, 0.07, 8, 44, arc]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.35} roughness={0.5} />
      </mesh>
      {/* bead kiri/kanan menekan dinding velg */}
      {[-1.55, 1.55].map((x) => (
        <mesh key={x} position={[x, 1.32, 0]}>
          <boxGeometry args={[0.46, 0.85, 0.8]} />
          <meshStandardMaterial color={INK} roughness={0.85} />
        </mesh>
      ))}
      {/* panah tekanan angin dari dalam, mendorong casing + bead */}
      {[90, 50, 130, 15, 165].map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        const pulse = 0.78 + pressT * 0.3 + Math.sin(local * 0.18 + i * 1.3) * 0.05;
        return (
          <group
            key={deg}
            position={[Math.cos(a) * pulse, cy + Math.sin(a) * pulse, 0.35]}
            rotation={[0, 0, a - Math.PI / 2]}
          >
            <mesh position={[0, 0.18, 0]}>
              <coneGeometry args={[0.14, 0.36, 10]} />
              <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.4} roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.12, 0]}>
              <cylinderGeometry args={[0.055, 0.055, 0.3, 8]} />
              <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.4} roughness={0.4} />
            </mesh>
          </group>
        );
      })}
      {/* paku kecil di casing kanan atas (kontinuitas cerita) */}
      <group position={[0.95, cy + 0.92, 0.3]} rotation={[0, 0, -0.8]}>
        <Nail s={0.95} />
      </group>
    </group>
  );
};

// S4: pembanding ban tube-type — ban dalam sobek, angin menyembur, kempes
// mendadak + oleng (baris 10-12)
const TubeScene: React.FC<SceneProps> = ({ frame, local }) => {
  // burstT: 0 sampai baris 11 (f841) -> 1 akhir baris 12 (f1034)
  const burstT = interpolate(frame, [841, 1000], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  const squashY = 1 - burstT * 0.15;
  const tilt = -burstT * 0.07;
  const nailA = (55 * Math.PI) / 180;
  const holePos: [number, number, number] = [
    Math.cos(nailA) * 1.72,
    1.75 * squashY + Math.sin(nailA) * 1.72 * squashY,
    0.55,
  ];
  return (
    <group scale={0.88}>
      <DioramaBase />
      <mesh position={[0, 0.55, -1.15]}>
        <boxGeometry args={[3.8, 1.1, 1.2]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      <group position={[0, 1.75 * squashY, 0]} rotation={[0, 0, tilt]} scale={[1, squashY, 1]}>
        <TireWheel casingOpacity={0.32} showTube tubeScale={1 - burstT * 0.16} />
      </group>
      {/* paku menancap (penyebab sobek) */}
      <group
        position={[Math.cos(nailA) * 1.12, 1.75 * squashY + Math.sin(nailA) * 1.12 * squashY, 0.3]}
        rotation={[0, 0, nailA - Math.PI / 2]}
      >
        <Nail s={1.25} />
      </group>
      {/* semburan angin CEPAT dari lubang (kontras rembesan pelan S2) */}
      {burstT > 0.05 &&
        Array.from({ length: 26 }).map((_, i) => {
          const p = (local * 0.045 + hash01(i * 3.9)) % 1;
          const spread = (hash01(i * 7.1) - 0.5) * 0.9;
          const dirA = nailA + spread;
          return (
            <mesh
              key={i}
              position={[
                holePos[0] + Math.cos(dirA) * p * 1.5,
                holePos[1] + Math.sin(dirA) * p * 1.5,
                holePos[2],
              ]}
            >
              <sphereGeometry args={[0.06 + p * 0.1, 8, 8]} />
              <meshBasicMaterial color={WHITE} transparent opacity={0.85 * (1 - p)} />
            </mesh>
          );
        })}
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
        KENA PAKU
      </div>
      <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>
        NGGAK KEMPES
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
  if (frame < 1330) return null;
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
        Pernah kena paku
        <br />
        tapi tetap jalan?
      </div>
      {frame >= 1385 && (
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
export const BanTubelessKenaPakuExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor ban-tubeless"));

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
    camPos = lerp3([4.7, 2.9, 9.4], [3.7, 2.4, 8.2], p);
    camTarget = [0, 1.0, 0.2];
  } else if (scene === 1) {
    camPos = lerp3([0, 2.7, 9.9], [1.1, 2.3, 8.7], p);
    camTarget = [0.2, 1.35, 0];
  } else if (scene === 2) {
    camPos = lerp3([2.0, 2.7, 9.8], [-2.0, 2.5, 9.2], p);
    camTarget = [0, 1.25, 0];
  } else if (scene === 3) {
    camPos = lerp3([0, 2.7, 10.0], [2.0, 2.3, 9.0], p);
    camTarget = [0, 1.3, 0];
  } else if (scene === 4) {
    camPos = lerp3([5.0, 2.7, 8.6], [-3.5, 2.5, 8.8], p);
    camTarget = [0.4, 1.0, 0];
  } else {
    camPos = lerp3([3.0, 2.7, 11.4], [2.5, 2.4, 10.6], p);
    camTarget = [0.4, 1.0, 0];
  }
  // micro-handheld: napas kamera kecil
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const buildings = React.useMemo(
    () => [makeBuildingTexture("#8FA6B8"), makeBuildingTexture("#B8C4CE"), makeBuildingTexture("#A8C3A0")],
    []
  );
  const sign = React.useMemo(() => makeSignTexture(), []);
  const sp = { frame, local, sceneLen, bike, asphalt, buildings, sign };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <CityRoadScene {...sp} mode="ride" />}
        {scene === 1 && <TireCloseupScene {...sp} />}
        {scene === 2 && <CutawayScene {...sp} />}
        {scene === 3 && <TubeScene {...sp} />}
        {scene === 4 && <CityRoadScene {...sp} mode="slow" />}
        {scene === 5 && <CityRoadScene {...sp} mode="parked" />}
      </ThreeCanvas>

      {/* overlay */}
      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 250 && frame < 442} text="PAKU MENYUMBAT LUBANG" bg={AMBER} big />
      <Chip show={frame >= 442 && frame < 673} text="TANPA BAN DALAM" bg={AMBER} big />
      <Chip show={frame >= 518 && frame < 758} text="INNER LINER + BEAD" bg={WHITE} color={INK} top={440} />
      <Chip show={frame >= 673 && frame < 758} text="SEGEL MAKIN RAPAT" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 758 && frame < 939} text="BAN DALAM BISA SOBEK" bg={AMBER} big />
      <Chip show={frame >= 939 && frame < 1034} text="ANGIN HABIS MENDADAK" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 1034 && frame < 1224} text="JANGAN CABUT PAKUNYA" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 1224 && frame < 1306} text="JALAN PELAN KE TAMBAL" bg={AMBER} big />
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
