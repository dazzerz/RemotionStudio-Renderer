// Rem Blong di Turunan — Profil B toy-explainer.
// Naskah: ~/workspace/video-rem-blong-turunan/RESEARCH-SCRIPT.md (16 baris narator).
// VO: Piper TTS lokal id_ID-news_tts-medium, TANPA AI Studio (perintah Maya 4 Des 03:23).
// Cek lafal 11 Des: sentrifugal / mendidih / melompong / kempis / membara SEMUA AMAN,
// tanpa respelling. Istilah Inggris (brake fade, vapor lock, DOT) + angka titik didih
// HANYA teks layar, tidak diucapkan.
// Timeline: ./dialogue.ts — kalimat dari durasi WAV asli; kata PROPOSIONAL
// (faster-whisper base tidak bisa di VM ini — model.bin tidak ada di cache,
// unduh HF 403; Aturan §4 membolehkan estimasi proporsional, ditandai).
// GLB motor: public/models/motorbike/motorcycle-cartoony.glb (CC0) — GLB dulu.
// CATATAN NAMA: "RemBlongExplainer" SUDAH dipakai Muse-1 (explainer-reels, 1608f,
// Riko VO, image-based) — komposisi ini beda video, namanya RemBlongTurunanExplainer.
// Target: slot 18:00 Jumat 11 Des 2026, profil pribadi + Story ON (standing auto-upload).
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
const AUDIO_DIR = "audio/rem-blong-turunan";

// Scene bounds (frame): S1 L1-3 | S2 L4-6 | S3 L7-9 | S4 L10-12 | S5 L13-15 | S6 L16+outro
const SCENE_BOUNDS = [0, 288, 615, 904, 1184, 1504, 1650];

// ---------- palette Profil B (terang; amber/oranye HANYA aksen objek/teks yang dijelaskan) ----------
const SKY = "#C8DCE8"; // langit siang pegunungan, terang
const GRASS = "#A9B4A8";
const CREAM = "#EFE7D3";
const CONCRETE = "#9AA0A6";
const GREEN_SOFT = "#A8C3A0";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const RED_HOT = "#FF3D00";
const INK = "#23272E";
const WHITE = "#F7F4EC";
const STEEL = "#B9BDC2";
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
// warna cakram: baja -> membara (oranye-merah) seiring heatT 0..1
const heatColor = (t: number): string => {
  const r = Math.round(185 + (255 - 185) * t);
  const g = Math.round(189 + (90 - 189) * t);
  const b = Math.round(194 + (0 - 194) * t);
  return `rgb(${r},${g},${b})`;
};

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
function makeConcreteTexture(base: string, speck: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = speck;
    ctx.globalAlpha = 0.08 + hash01(i * 5.3) * 0.16;
    ctx.fillRect(hash01(i * 2.9) * 128, hash01(i * 9.1) * 128, 2, 2);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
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

// ---------- pencahayaan Profil B (siang terang pegunungan + bayangan kontak lembut) ----------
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

// gunung latar (kerucut + topi salju) — depth layer belakang
const Mountain: React.FC<{ x: number; z: number; r: number; h: number; color: string }> = ({
  x,
  z,
  r,
  h,
  color,
}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, h / 2, 0]}>
      <coneGeometry args={[r, h, 8]} />
      <meshStandardMaterial color={color} roughness={1} />
    </mesh>
    <mesh position={[0, h - 1.1, 0]}>
      <coneGeometry args={[r * 0.32, h * 0.28, 8]} />
      <meshStandardMaterial color={WHITE} roughness={1} />
    </mesh>
  </group>
);

// ---------- SCENE 3D ----------
interface SceneProps {
  frame: number;
  local: number;
  sceneLen: number;
  bike: THREE.Group | null;
  asphalt: THREE.CanvasTexture;
  concrete: THREE.CanvasTexture;
}

// S1/S5/S6: jalan turunan pegunungan — motor GLB
// mode: "fast" (S1, rem ditahan, lampu rem menyala) | "calm" (S5, gas tipis +
// rem putus-putus bergantian) | "parked" (S6, motor berhenti di dataran)
const MountainRoadScene: React.FC<SceneProps & { mode: "fast" | "calm" | "parked" }> = ({
  frame,
  local,
  bike,
  asphalt,
  mode,
}) => {
  const speed = mode === "fast" ? 0.22 : mode === "calm" ? 0.05 : 0;
  const scroll = (local * speed) % 2;
  const bob = mode === "parked" ? 0 : Math.sin(local * 0.14) * 0.02;
  // lampu: S1 rem ditahan terus (merah menyala); S5 bergantian depan/belakang
  // tiap 30 frame; S6 parkir (mati)
  const frontOn = mode === "fast" ? true : mode === "calm" ? frame % 60 < 30 : false;
  const rearOn = mode === "fast" ? true : mode === "calm" ? frame % 60 >= 30 : false;
  const rearPulse = rearOn ? 2.2 + Math.sin(local * 0.6) * 0.5 : 0.15;
  return (
    <group>
      {/* tanah rumput + jalan aspal */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 26]} />
        <meshStandardMaterial color={GRASS} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 7]} />
        <meshStandardMaterial map={asphalt} roughness={0.55} />
      </mesh>
      {/* garis putus-putus jalan (bergerak = motor meluncur) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = -22 + ((i * 4 + scroll * 4) % 44);
        return (
          <mesh key={i} position={[x, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.6, 0.18]} />
            <meshStandardMaterial color="#E8E4D8" roughness={0.9} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.02, -4.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 1.6]} />
        <meshStandardMaterial color={CREAM} roughness={0.95} />
      </mesh>
      {/* gunung latar + pinus (depth layer) */}
      <Mountain x={-6} z={-11} r={6} h={8.5} color="#8FA6B8" />
      <Mountain x={4.5} z={-12} r={7} h={9.5} color="#7C93A8" />
      <Mountain x={10} z={-11} r={5.5} h={7.5} color="#8FA6B8" />
      <Tree x={-7} z={-5} s={1.1} sway={local} />
      <Tree x={8.2} z={-5} s={0.9} sway={local + 40} />
      <Tree x={-3.5} z={-5.5} s={0.8} sway={local + 80} />
      {/* rambu turunan (S1 saja) — diamond kuning di pinggir jalan */}
      {mode === "fast" && (
        <group position={[1.4, 0, -3.0]}>
          <mesh position={[0, 1.0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 2.0, 8]} />
            <meshStandardMaterial color="#5B6066" roughness={0.6} />
          </mesh>
          <mesh position={[0, 2.2, 0]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.9, 0.9, 0.06]} />
            <meshStandardMaterial color="#FFD23F" roughness={0.7} />
          </mesh>
        </group>
      )}
      {/* garis kecepatan (S1 saja) — streak putih di tepi jalan */}
      {mode === "fast" &&
        Array.from({ length: 5 }).map((_, i) => {
          const x = -11 + ((local * 0.5 + i * 2.2) % 22);
          return (
            <mesh key={i} position={[x, 0.5, -2.2]}>
              <boxGeometry args={[0.9, 0.04, 0.04]} />
              <meshBasicMaterial color={WHITE} transparent opacity={0.5} />
            </mesh>
          );
        })}
      {/* motor GLB — depan = -Z lokal setelah rotasi -90° Y (pola brebet:
          lampu depan di z=-1.2, lampu rem belakang di z=+1.15) */}
      {bike && (
        <group
          position={[0, bob, 0.4]}
          rotation={[0, -Math.PI / 2, mode === "fast" ? -0.05 : 0]}
        >
          <primitive object={bike} />
          {/* lampu depan */}
          <mesh position={[0, 0.55, -1.2]}>
            <sphereGeometry args={[0.14, 10, 8]} />
            <meshBasicMaterial color={frontOn ? "#FFE9A8" : "#8A8F94"} />
          </mesh>
          <pointLight
            position={[0, 0.6, -1.7]}
            intensity={frontOn ? 1.6 : 0.25}
            distance={5}
            color="#FFE9A8"
          />
          {/* lampu rem belakang — merah menyala saat rem ditahan */}
          <mesh position={[0, 0.75, 1.15]}>
            <sphereGeometry args={[0.12, 10, 8]} />
            <meshBasicMaterial color={rearOn ? "#FF2D2D" : "#7A3A3A"} />
          </mesh>
          <pointLight
            position={[0, 0.8, 1.7]}
            intensity={rearPulse}
            distance={4}
            color="#FF2D2D"
          />
        </group>
      )}
      <ContactShadow x={0} z={0.4} r={1.9} o={0.35} />
    </group>
  );
};

// S2: close-up cakram + kampas — cakram memanas sampai membara (baris 4-6)
const DiscScene: React.FC<SceneProps> = ({ frame, local }) => {
  // heatT: 0 di awal S2 (f288) -> 1 di akhir baris 6 (f603)
  const heatT = interpolate(frame, [288, 603], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  const pressIn = heatT * 0.08;
  return (
    <group scale={0.9}>
      {/* meja diorama */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* blok mesin latar (depth layer belakang) */}
      <mesh position={[0, 0.5, -1.2]}>
        <boxGeometry args={[4.2, 1.0, 1.4]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      {/* cakram: menghadap kamera, memerah seiring panas */}
      <group position={[0, 1.5, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 0.28, 32]} />
          <meshStandardMaterial
            color={heatColor(heatT)}
            emissive={heatT > 0.15 ? ORANGE : "#000000"}
            emissiveIntensity={heatT * 0.9}
            roughness={0.35}
          />
        </mesh>
        {/* hub tengah */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.4, 16]} />
          <meshStandardMaterial color={INK} roughness={0.5} />
        </mesh>
        {/* baut hub */}
        {Array.from({ length: 5 }).map((_, i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.6, Math.sin(a) * 0.6, 0.18]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.08, 0.08, 0.1, 8]} />
              <meshStandardMaterial color="#5B6066" roughness={0.4} />
            </mesh>
          );
        })}
      </group>
      {/* kampas kiri + kanan — menjepit tepi cakram, makin menekan saat panas */}
      <mesh position={[-1.5 + pressIn, 1.5, 0]}>
        <boxGeometry args={[0.4, 1.0, 0.55]} />
        <meshStandardMaterial color="#2E3134" roughness={0.85} />
      </mesh>
      <mesh position={[1.5 - pressIn, 1.5, 0]}>
        <boxGeometry args={[0.4, 1.0, 0.55]} />
        <meshStandardMaterial color="#2E3134" roughness={0.85} />
      </mesh>
      {/* kaliper di atas cakram */}
      <mesh position={[0, 3.15, 0]}>
        <boxGeometry args={[1.6, 0.6, 0.6]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      {/* selang rem dari kaliper ke atas */}
      <mesh position={[0.3, 3.7, 0]} rotation={[0, 0, 0.15]}>
        <cylinderGeometry args={[0.09, 0.09, 1.1, 10]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      {/* partikel panas naik (muncul saat cakram mulai membara) */}
      {heatT > 0.25 &&
        Array.from({ length: 12 }).map((_, i) => {
          const p = (local * 0.04 + i * 0.13) % 1;
          return (
            <mesh
              key={i}
              position={[(hash01(i * 3.1) - 0.5) * 2.4, 2.9 + p * 2.0, 0.3]}
            >
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshBasicMaterial color={AMBER} transparent opacity={0.8 * (1 - p)} />
            </mesh>
          );
        })}
      {/* kunci pas + kain lap (props, depth layer) — di dalam frame */}
      <group position={[-1.4, 0.12, 0.9]} rotation={[0, 0.5, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.1, 0.22]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
        <mesh position={[0.65, 0, 0]}>
          <torusGeometry args={[0.2, 0.08, 8, 16]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
      </group>
      <group position={[1.6, 0.1, 0.8]}>
        <mesh>
          <boxGeometry args={[0.9, 0.08, 0.7]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
        </mesh>
      </group>
      <ContactShadow x={0} z={0} r={3.0} o={0.18} />
    </group>
  );
};

// S3: cutaway selang rem — gelembung uap muncul di cairan, tuas amblas kosong
const HoseScene: React.FC<SceneProps> = ({ frame, local }) => {
  // vaporT: 0 di awal S3 (f615) -> 1 di akhir baris 9 (f892)
  const vaporT = interpolate(frame, [615, 892], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  const bubbleCount = Math.floor(vaporT * 9);
  // tuas: ditarik (-0.2) -> amblas lemas (+0.7) seiring uap memenuhi selang
  const leverAngle = -0.2 + vaporT * 0.9;
  return (
    <group scale={0.9}>
      {/* meja diorama */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* master silinder (kiri) */}
      <mesh position={[-2.0, 1.3, 0]}>
        <boxGeometry args={[0.7, 0.9, 0.9]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      {/* tuas rem — pivot di atas master silinder, amblas saat uap naik */}
      <group position={[-2.0, 1.7, 0.55]} rotation={[0, 0, leverAngle]}>
        <mesh position={[0, -0.55, 0]}>
          <boxGeometry args={[0.14, 1.3, 0.14]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
        <mesh position={[0, -1.2, 0]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
      </group>
      {/* selang transparan (horizontal) */}
      <mesh position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.55, 0.55, 3.4, 20, 1, true]} />
        <meshStandardMaterial
          color="#DCE9F2"
          roughness={0.15}
          transparent
          opacity={0.22}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* cairan rem amber di dalam selang */}
      <mesh position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.45, 0.45, 3.2, 20]} />
        <meshStandardMaterial color="#D8A03C" transparent opacity={0.8} depthWrite={false} roughness={0.3} />
      </mesh>
      {/* gelembung uap — muncul + membesar seiring vaporT */}
      {vaporT > 0.05 &&
        Array.from({ length: bubbleCount }).map((_, i) => {
          const x = -1.4 + i * 0.35 + Math.sin(local * 0.1 + i) * 0.05;
          const y = 1.3 + Math.sin(local * 0.15 + i * 2) * 0.08 + vaporT * 0.1;
          return (
            <mesh key={i} position={[x, y, 0.15]}>
              <sphereGeometry args={[0.1 + vaporT * 0.1, 10, 10]} />
              <meshStandardMaterial color={WHITE} roughness={0.2} />
            </mesh>
          );
        })}
      {/* panas dari kaliper (kanan) — glow oranye saat uap terbentuk */}
      {vaporT > 0.4 && (
        <mesh position={[1.9, 1.3, 0.6]} scale={1 + Math.sin(local * 0.3) * 0.15}>
          <sphereGeometry args={[0.18, 10, 10]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.75} />
        </mesh>
      )}
      {/* kaliper (kanan) + piston yang TIDAK bergerak (rem blong) */}
      <mesh position={[2.0, 1.3, 0]}>
        <boxGeometry args={[0.8, 1.0, 1.0]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.6} />
      </mesh>
      <mesh position={[1.55, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 0.5, 14]} />
        <meshStandardMaterial color="#5B6066" roughness={0.4} />
      </mesh>
      {/* kunci pas + kain lap (props, depth layer) */}
      <group position={[-1.4, 0.12, 0.9]} rotation={[0, 0.5, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.1, 0.22]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
      </group>
      <group position={[1.6, 0.1, 0.8]}>
        <mesh>
          <boxGeometry args={[0.9, 0.08, 0.7]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
        </mesh>
      </group>
      <ContactShadow x={0} z={0} r={3.0} o={0.18} />
    </group>
  );
};

// S4: cutaway CVT matic — sepatu kopling sentrifugal lepas dari mangkok (baris 10-12)
const CvtScene: React.FC<SceneProps> = ({ frame, local }) => {
  // disengageT: 0 di awal S4 (f904) -> 1 di akhir baris 12 (f1183)
  const disengageT = interpolate(frame, [904, 1183], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  // sepatu kopling: menempel di mangkok (r 1.05) -> lepas ke dalam (r 0.55)
  const shoeR = 1.05 - disengageT * 0.3;
  return (
    <group scale={0.75}>
      {/* meja diorama */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* blok mesin latar (depth layer belakang) */}
      <mesh position={[0, 1.5, -1.4]}>
        <boxGeometry args={[3.6, 1.3, 1.3]} />
        <meshStandardMaterial color="#7C8187" roughness={0.6} />
      </mesh>
      {/* mangkok CVT (drum) — menghadap kamera */}
      <mesh position={[0, 2.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.6, 1.6, 0.7, 28]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.6} />
      </mesh>
      {/* ring luar mangkok */}
      <mesh position={[0, 2.2, 0.42]}>
        <torusGeometry args={[1.6, 0.12, 10, 32]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      {/* sabuk CVT */}
      <mesh position={[0, 2.2, 0]}>
        <torusGeometry args={[2.0, 0.14, 10, 36]} />
        <meshStandardMaterial color="#2E3134" roughness={0.7} />
      </mesh>
      {/* sepatu kopling sentrifugal (amber = objek yang dijelaskan) */}
      {Array.from({ length: 3 }).map((_, i) => {
        const a = (i / 3) * Math.PI * 2 + Math.PI / 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * shoeR, 2.2 + Math.sin(a) * shoeR, 0.45]}
            rotation={[0, 0, a - Math.PI / 2]}
          >
            <boxGeometry args={[0.55, 0.75, 0.3]} />
            <meshStandardMaterial
              color={AMBER}
              emissive={AMBER}
              emissiveIntensity={0.3}
              roughness={0.4}
            />
          </mesh>
        );
      })}
      {/* hub tengah */}
      <mesh position={[0, 2.2, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.25, 16]} />
        <meshStandardMaterial color={INK} roughness={0.5} />
      </mesh>
      {/* panah putaran (roda gigi kecil di kanan bawah — menandakan putaran lepas) */}
      <group position={[2.3, 1.3, 0.3]} rotation={[0, 0, local * 0.02 * (1 - disengageT * 0.8)]}>
        <mesh>
          <cylinderGeometry args={[0.35, 0.35, 0.2, 8]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
      </group>
      {/* kunci pas + kain lap (props, depth layer) */}
      <group position={[-1.4, 0.12, 0.9]} rotation={[0, 0.5, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.1, 0.22]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
      </group>
      <group position={[1.6, 0.1, 0.8]}>
        <mesh>
          <boxGeometry args={[0.9, 0.08, 0.7]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
        </mesh>
      </group>
      <ContactShadow x={0} z={0} r={3.0} o={0.18} />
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
        REM BLONG
      </div>
      <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>
        DI TURUNAN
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
                }}
              >
                {w.w}
              </span>
              {" "}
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
  if (frame < 1560) return null;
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
        Pernah rem blong
        <br />
        di turunan?
      </div>
      {frame >= 1605 && (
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
export const RemBlongTurunanExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor rem-blong"));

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
    camPos = lerp3([4.7, 2.9, 9.4], [3.7, 2.4, 8.0], p);
    camTarget = [0, 1.0, 0.2];
  } else if (scene === 1) {
    camPos = lerp3([0, 2.9, 10.2], [0, 2.4, 8.8], p);
    camTarget = [0, 1.1, 0.3];
  } else if (scene === 2) {
    camPos = lerp3([2.0, 2.7, 9.8], [-2.0, 2.5, 9.2], p);
    camTarget = [0, 1.2, 0];
  } else if (scene === 3) {
    camPos = lerp3([0, 2.7, 10.0], [2.0, 2.3, 9.0], p);
    camTarget = [0, 1.2, 0];
  } else if (scene === 4) {
    camPos = lerp3([5.0, 2.7, 8.6], [-4.4, 2.7, 8.6], p);
    camTarget = [0, 1.0, 0.2];
  } else {
    camPos = lerp3([3.5, 2.6, 9.0], [2.8, 2.2, 8.2], p);
    camTarget = [0, 1.0, 0.2];
  }
  // micro-handheld: napas kamera kecil
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const concrete = React.useMemo(() => makeConcreteTexture("#B9BFAF", "#9AA0A6"), []);
  const sp = { frame, local, sceneLen, bike, asphalt, concrete };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <MountainRoadScene {...sp} mode="fast" />}
        {scene === 1 && <DiscScene {...sp} />}
        {scene === 2 && <HoseScene {...sp} />}
        {scene === 3 && <CvtScene {...sp} />}
        {scene === 4 && <MountainRoadScene {...sp} mode="calm" />}
        {scene === 5 && <MountainRoadScene {...sp} mode="parked" />}
      </ThreeCanvas>

      {/* overlay */}
      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 288 && frame < 479} text="BRAKE FADE" bg={AMBER} />
      <Chip show={frame >= 479 && frame < 615} text="KAMPAS KEPANASAN" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 615 && frame < 789} text="MINYAK REM MENDIDIH" bg={AMBER} />
      <Chip show={frame >= 789 && frame < 904} text="TUAS KOSONG" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 904 && frame < 1077} text="KOPLING LEPAS" bg={AMBER} />
      <Chip show={frame >= 1077 && frame < 1184} text="ENGINE BRAKE HILANG" bg={AMBER} />
      <Chip show={frame >= 1184 && frame < 1307} text="TAHAN GAS TIPIS" bg={AMBER} />
      <Chip show={frame >= 1307 && frame < 1402} text="REM PUTUS-PUTUS" bg={AMBER} />
      <Chip show={frame >= 1402 && frame < 1504} text="DOT 3: 205°C → 140°C" bg={WHITE} color={INK} big />
      <Chip show={frame >= 1402 && frame < 1504} text="GANTI 2 TAHUN" bg={AMBER} top={440} />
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
      {[0, 288, 615, 904, 1184, 1504].map((f) => (
        <Sequence key={`w-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.22} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
