// Motor Brebet Pas Hujan — Profil B toy-explainer.
// Naskah: ~/workspace/video-motor-brebet-hujan/RESEARCH-SCRIPT.md (16 baris narator).
// VO: Piper TTS lokal id_ID-news_tts-medium, TANPA AI Studio (perintah Maya 4 Des 03:23).
// Cek lafal 10 Des: brebet / cop busi / karburator / vakum SEMUA AMAN, tanpa respelling.
// Timeline: ./dialogue.ts — kalimat dari durasi WAV asli; kata PROPOSIONAL
// (faster-whisper base tidak bisa di VM ini — model.bin tidak ada di cache,
// unduh HF 403; Aturan §4 membolehkan estimasi proporsional, ditandai).
// GLB motor: public/models/motorbike/motorcycle-cartoony.glb (CC0) — GLB dulu.
// Target: slot 12:00 Kamis 10 Des 2026 (telat ~13:00), profil pribadi + Story ON (standing auto-upload).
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
const AUDIO_DIR = "audio/motor-brebet-hujan";

// Scene bounds (frame): S1 L1-3 | S2 L4-7 | S3 L8-10 | S4 L11-13 | S5 L14-16+outro
const SCENE_BOUNDS = [0, 288, 671, 964, 1244, 1617];

// ---------- palette Profil B (terang; amber HANYA aksen objek/teks yang dijelaskan) ----------
const SKY = "#A9BFCE"; // langit hujan, tetap terang
const SKY_CLEAR = "#C8DCE8";
const CREAM = "#EFE7D3";
const CONCRETE = "#9AA0A6";
const GREEN_SOFT = "#A8C3A0";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const INK = "#23272E";
const WHITE = "#F7F4EC";
const WATER_BLUE = "#7FB3D5";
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

// ---------- pencahayaan Profil B (siang mendung + bayangan kontak lembut) ----------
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

const House: React.FC<{
  x: number;
  z: number;
  w: number;
  h: number;
  color: string;
  roof: string;
}> = ({ x, z, w, h, color, roof }) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, h / 2, 0]}>
      <boxGeometry args={[w, h, 1.6]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
    <mesh position={[0, h + 0.45, 0]} rotation={[0, Math.PI / 4, 0]}>
      <coneGeometry args={[w * 0.75, 0.9, 4]} />
      <meshStandardMaterial color={roof} roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.7, 0.82]}>
      <boxGeometry args={[0.5, 1.1, 0.06]} />
      <meshStandardMaterial color="#5A4632" roughness={0.9} />
    </mesh>
  </group>
);

// ---------- hujan deterministik (garis tipis jatuh, didaur ulang) ----------
const Rain: React.FC<{ frame: number; count?: number }> = ({ frame, count = 90 }) => {
  const speed = 0.55;
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const x = (hash01(i * 1.7) - 0.5) * 20;
        const z = (hash01(i * 2.3) - 0.5) * 10 - 1;
        const y0 = hash01(i * 3.9) * 9;
        const y = 9 - (((y0 + frame * speed * (0.7 + hash01(i * 5.1) * 0.6)) % 9) + 9) % 9;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[0.12, 0, 0.12]}>
            <boxGeometry args={[0.02, 0.55, 0.02]} />
            <meshBasicMaterial color="#DCE9F2" transparent opacity={0.55} />
          </mesh>
        );
      })}
    </group>
  );
};

// genangan + cipratan di jalan basah
const Puddles: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    {[-6, -2.5, 2.5, 5.5].map((x, i) => (
      <mesh key={i} position={[x, 0.03, 1.2 + hash01(i * 4.4) * 1.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.7 + hash01(i * 7.7) * 0.5, 20]} />
        <meshStandardMaterial color={WATER_BLUE} roughness={0.15} transparent opacity={0.55} />
      </mesh>
    ))}
    {Array.from({ length: 6 }).map((_, i) => {
      const p = (frame * 0.03 + hash01(i * 9.3)) % 1;
      const x = -7 + hash01(i * 3.3) * 14;
      return (
        <mesh key={`s${i}`} position={[x, 0.04, 0.8 + hash01(i * 6.1) * 2]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.08 + p * 0.35, 0.12 + p * 0.35, 16]} />
          <meshBasicMaterial color="#EAF2F8" transparent opacity={0.7 * (1 - p)} side={THREE.DoubleSide} />
        </mesh>
      );
    })}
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

// S1: jalan hujan — motor GLB tersendat (brebet), lampu redup berkedip
const StreetScene: React.FC<SceneProps> = ({ frame, local, bike, asphalt }) => {
  const scroll = (local * 0.07) % 2;
  // brebet: goyangan tak beraturan (bukan bob halus) — motor tersendat
  const stall = hash01(Math.floor(local / 4)) > 0.62;
  const jolt = stall ? (hash01(Math.floor(local / 2)) - 0.5) * 0.22 : 0;
  const bob = Math.sin(local * 0.14) * 0.02 + jolt;
  // lampu depan redup + berkedip tak teratur (api lemah)
  const lampOn = hash01(Math.floor(local / 3)) > 0.35;
  const lampI = lampOn ? 1.6 + Math.sin(local * 0.9) * 0.7 : 0.25;
  return (
    <group>
      {/* tanah + jalan basah */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 26]} />
        <meshStandardMaterial color="#A9B4A8" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 7]} />
        <meshStandardMaterial map={asphalt} roughness={0.55} />
      </mesh>
      {/* garis putus-putus jalan (bergerak pelan = motor jalan tersendat) */}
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
      {/* awan mendung (depth layer atas) — kecil, di tepi atas frame (audit r1: balon raksasa) */}
      <mesh position={[-4, 9.0, -10.5]}>
        <sphereGeometry args={[1.6, 12, 10]} />
        <meshStandardMaterial color="#C3CDD6" roughness={1} />
      </mesh>
      <mesh position={[3.5, 9.5, -11]}>
        <sphereGeometry args={[1.3, 12, 10]} />
        <meshStandardMaterial color="#B7C3CE" roughness={1} />
      </mesh>
      {/* rumah + pohon latar */}
      <House x={-6} z={-6.2} w={3} h={2.6} color="#E8DCC8" roof="#8FA6B8" />
      <House x={-2} z={-6.2} w={2.6} h={2.2} color="#D8E4D0" roof="#7FAE7A" />
      <House x={2.2} z={-6.2} w={3.2} h={3} color="#DCE6EC" roof="#8FA6B8" />
      <House x={6} z={-6.2} w={2.6} h={2.4} color="#EFE7D3" roof="#B98A5A" />
      <Tree x={-7} z={-5} s={1.1} sway={local} />
      <Tree x={8.2} z={-5} s={0.9} sway={local + 40} />
      {/* genangan + cipratan */}
      <Puddles frame={frame} />
      {/* motor GLB — tersendat */}
      {bike && (
        <group position={[jolt * 0.5, bob, 0.4]} rotation={[0, -Math.PI / 2, Math.sin(local * 0.14) * 0.02 + jolt * 0.2]}>
          <primitive object={bike} />
          {/* lampu depan redup berkedip — depan motor = -Z lokal setelah rotasi -90°
              (audit r1: +X menghadap kamera, bola lampu melayang di sisi motor) */}
          <mesh position={[0, 0.55, -1.2]}>
            <sphereGeometry args={[0.14, 10, 8]} />
            <meshBasicMaterial color={lampOn ? "#FFE9A8" : "#8A8F94"} />
          </mesh>
          <pointLight position={[0, 0.6, -1.7]} intensity={lampI} distance={5} color="#FFE9A8" />
        </group>
      )}
      <ContactShadow x={0} z={0.4} r={1.9} o={0.35} />
      {/* hujan */}
      <Rain frame={frame} />
    </group>
  );
};

// S2: close-up cop busi — karet retak, air meresap, api bocor lalu padam
const CopBusiScene: React.FC<SceneProps> = ({ frame, local }) => {
  const crackPulse = 1 + Math.sin(local * 0.18) * 0.12;
  // tetes air masuk lewat retakan (baris 5, frame 388-467) lalu terus menetes
  const dripT = interpolate(frame, [388, 467], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // percikan api: berkedip lemah baris 4-6, hampir padam di baris 7 (frame >= 577)
  const weak = frame >= 577;
  const flicker = hash01(Math.floor(local / 3)) > (weak ? 0.85 : 0.5);
  return (
    <group scale={0.9}>
      {/* meja diorama */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* blok mesin (depth layer belakang) */}
      <mesh position={[0, 0.5, -1.2]}>
        <boxGeometry args={[4.2, 1.0, 1.4]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      {/* kabel koil dari atas — menancap ke puncak boot (audit r1: melayang di kiri;
          audit r2: kepanjangan, ujung menembus chip API LEMAH — dipendekkan) */}
      <mesh position={[-0.12, 2.6, 0.3]} rotation={[0, 0, 0.1]}>
        <cylinderGeometry args={[0.09, 0.09, 1.4, 10]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      {/* cop busi: boot karet hitam di atas busi */}
      <group position={[0, 1.1, 0.3]}>
        {/* boot karet (kerucut terpotong) */}
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.34, 0.55, 1.1, 14]} />
          <meshStandardMaterial color="#2E3134" roughness={0.85} />
        </mesh>
        {/* RETAKAN amber berdenyut di sisi boot */}
        <mesh position={[0.42, 0.55, 0.28]} rotation={[0, 0, 0.5]} scale={crackPulse}>
          <boxGeometry args={[0.06, 0.7, 0.06]} />
          <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.9} roughness={0.3} />
        </mesh>
        {/* keramik busi putih */}
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.3, 0.36, 0.6, 14]} />
          <meshStandardMaterial color={WHITE} roughness={0.35} />
        </mesh>
        {/* badan logam busi */}
        <mesh position={[0, -0.75, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.5, 6]} />
          <meshStandardMaterial color="#B9BDC2" roughness={0.35} />
        </mesh>
        {/* elektroda */}
        <mesh position={[0, -1.1, 0]}>
          <boxGeometry args={[0.1, 0.28, 0.1]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
        {/* percikan api lemah di elektroda — di atas meja (audit r1: y -0.18 = di bawah meja) */}
        {flicker && (
          <mesh position={[0, -1.02, 0]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshBasicMaterial color={AMBER} />
          </mesh>
        )}
      </group>
      {/* arus bocor: kilat kecil dari boot ke blok mesin (baris 6, frame 479-565) */}
      {frame >= 479 && frame < 577 && hash01(Math.floor(local / 2)) > 0.55 && (
        <group position={[-0.7, 1.3, 0.3]} rotation={[0, 0, 0.9]}>
          <mesh>
            <boxGeometry args={[0.05, 0.9, 0.05]} />
            <meshBasicMaterial color={WATER_BLUE} />
          </mesh>
          <pointLight intensity={2} distance={4} color={WATER_BLUE} />
        </group>
      )}
      {/* tetes air jatuh ke retakan */}
      {dripT > 0 &&
        Array.from({ length: 5 }).map((_, i) => {
          const p = ((dripT * 2 + i * 0.2) % 1);
          return (
            <mesh key={i} position={[0.42 - p * 0.1, 3.2 - p * 2.2, 0.28]}>
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshStandardMaterial color={WATER_BLUE} roughness={0.2} />
            </mesh>
          );
        })}
      {/* genangan kecil di bawah busi (air sudah meresap) */}
      {frame >= 467 && (
        <mesh position={[0, 0.02, 0.9]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.55, 20]} />
          <meshStandardMaterial color={WATER_BLUE} roughness={0.15} transparent opacity={0.6} />
        </mesh>
      )}
      {/* kunci pas + kain lap (props, depth layer) — digeser ke dalam frame (audit r2: terpotong tepi kiri) */}
      <group position={[-1.7, 0.12, 0.9]} rotation={[0, 0.5, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.1, 0.22]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
        <mesh position={[0.65, 0, 0]}>
          <torusGeometry args={[0.2, 0.08, 8, 16]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
      </group>
      <group position={[2.2, 0.1, 0.8]}>
        <mesh>
          <boxGeometry args={[0.9, 0.08, 0.7]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
        </mesh>
      </group>
      <ContactShadow x={0} z={0.3} r={2.6} o={0.18} />
    </group>
  );
};

// S3: filter udara — kertas mengembang basah, udara ketahan
const FilterScene: React.FC<SceneProps> = ({ frame, local }) => {
  // kertas mengembang selama baris 9 (frame 767-847)
  const swellT = interpolate(frame, [767, 847], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  // aliran udara menipis selama baris 10 (frame 859-952)
  const thinT = interpolate(frame, [859, 952], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <group scale={0.9}>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* boks filter (kotak terbuka) */}
      <group position={[0, 1.0, 0]}>
        <mesh position={[0, -0.75, 0]}>
          <boxGeometry args={[3.6, 0.3, 2.2]} />
          <meshStandardMaterial color="#5B6066" roughness={0.6} />
        </mesh>
        <mesh position={[-1.8, 0, 0]}>
          <boxGeometry args={[0.25, 1.5, 2.2]} />
          <meshStandardMaterial color="#5B6066" roughness={0.6} />
        </mesh>
        <mesh position={[1.8, 0, 0]}>
          <boxGeometry args={[0.25, 1.5, 2.2]} />
          <meshStandardMaterial color="#5B6066" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, -1.1]}>
          <boxGeometry args={[3.6, 1.5, 0.25]} />
          <meshStandardMaterial color="#5B6066" roughness={0.6} />
        </mesh>
        {/* kertas filter berlipat — mengembang basah (skala Y + warna gelap) */}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = -1.4 + i * 0.35;
          const wet = 1 + swellT * 0.25;
          return (
            <mesh key={i} position={[x, 0.1 * wet, 0]} scale={[1, wet, 1]}>
              <boxGeometry args={[0.22, 1.1, 1.9]} />
              <meshStandardMaterial
                color={swellT > 0.5 ? "#C9BFA8" : "#EFE7D3"}
                roughness={0.95}
              />
            </mesh>
          );
        })}
        {/* tetes air di atas kertas (baris 8-9) */}
        {frame < 859 &&
          Array.from({ length: 6 }).map((_, i) => {
            const p = ((local * 0.02 + i * 0.17) % 1);
            return (
              <mesh key={i} position={[-1.4 + i * 0.55, 1.6 - p * 0.9, 0.4]}>
                <sphereGeometry args={[0.09, 8, 8]} />
                <meshStandardMaterial color={WATER_BLUE} roughness={0.2} />
              </mesh>
            );
          })}
      </group>
      {/* aliran udara masuk dari kiri atas — menipis saat filter basah */}
      {Array.from({ length: 7 }).map((_, i) => {
        const alive = i < 7 - Math.floor(thinT * 5);
        if (!alive) return null;
        const p = ((local * 0.03 * (1 - thinT * 0.7) + i * 0.14) % 1);
        return (
          <mesh key={i} position={[-3.0 + p * 2.0, 2.4 - p * 1.2, 0.3]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial color="#DCE9F2" roughness={0.4} />
          </mesh>
        );
      })}
      {/* saluran ke mesin (kanan) — aliran hampir berhenti */}
      {thinT < 0.9 &&
        Array.from({ length: 2 }).map((_, i) => {
          const p = ((local * 0.015 + i * 0.5) % 1);
          return (
            <mesh key={`o${i}`} position={[2.4 + p * 1.0, 1.2, 0.3]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial color="#DCE9F2" roughness={0.4} transparent opacity={0.5} />
            </mesh>
          );
        })}
      <ContactShadow x={0} z={0} r={3.2} o={0.18} />
    </group>
  );
};


// S4: cutaway mangkuk karburator — air bercampur bensin
const CarbScene: React.FC<SceneProps> = ({ frame, local }) => {
  // tetes air jatuh ke mangkuk (baris 12, frame 1057-1149)
  const dropT = interpolate(frame, [1057, 1149], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // permukaan bensin beriak saat air masuk
  const ripple = 1 + Math.sin(local * 0.5) * 0.02 * (frame >= 1057 ? 1 : 0.3);
  return (
    <group scale={0.9}>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* badan karburator (atas) */}
      <group position={[0, 2.2, 0]}>
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[2.6, 1.0, 1.6]} />
          <meshStandardMaterial color="#8A8F94" roughness={0.6} />
        </mesh>
        <mesh position={[-1.6, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 1.2, 14]} />
          <meshStandardMaterial color="#7C8187" roughness={0.55} />
        </mesh>
        <mesh position={[1.6, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 1.2, 14]} />
          <meshStandardMaterial color="#7C8187" roughness={0.55} />
        </mesh>
        {/* karet vakum (amber, longgar — berdenyut) */}
        <mesh position={[0, -0.35, 0]}>
          <torusGeometry args={[0.5, 0.09, 10, 20]} />
          <meshStandardMaterial
            color={AMBER}
            emissive={AMBER}
            emissiveIntensity={0.7 + Math.sin(local * 0.2) * 0.2}
            roughness={0.4}
          />
        </mesh>
      </group>
      {/* mangkuk karburator (kaca tembus pandang) */}
      <group position={[0, 0.7, 0]}>
        <mesh>
          <cylinderGeometry args={[0.95, 0.8, 1.4, 20, 1, true]} />
          <meshStandardMaterial color="#DCE9F2" roughness={0.15} transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
        {/* bensin amber di dalam mangkuk */}
        <mesh position={[0, -0.15, 0]} scale={[ripple, 1, ripple]}>
          <cylinderGeometry args={[0.88, 0.75, 0.9, 20]} />
          <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.25} transparent opacity={0.85} roughness={0.3} />
        </mesh>
        {/* tetes air biru tenggelam ke bensin */}
        {dropT > 0 &&
          Array.from({ length: 6 }).map((_, i) => {
            const p = ((dropT * 1.5 + i * 0.17) % 1);
            return (
              <mesh key={i} position={[-0.4 + i * 0.16, 1.5 - p * 1.7, 0.2]}>
                <sphereGeometry args={[0.11, 8, 8]} />
                <meshStandardMaterial color={WATER_BLUE} roughness={0.2} />
              </mesh>
            );
          })}
        {/* lapisan air di dasar mangkuk (terkumpul) */}
        {frame >= 1149 && (
          <mesh position={[0, -0.55, 0]}>
            <cylinderGeometry args={[0.8, 0.75, 0.18, 20]} />
            <meshStandardMaterial color={WATER_BLUE} roughness={0.2} transparent opacity={0.9} />
          </mesh>
        )}
      </group>
      {/* selang pernapasan longgar — menempel ke intake kanan (audit r1: melayang di tepi) */}
      <group position={[2.0, 2.0, 0]} rotation={[0, 0, 0.5]}>
        <mesh>
          <cylinderGeometry args={[0.12, 0.12, 1.6, 10]} />
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
      </group>
      {/* obeng + kain (props, depth layer) — digeser ke dalam frame (audit r1: terpotong tepi kiri) */}
      <group position={[-1.7, 0.12, 1.1]} rotation={[0, -0.4, 0]}>
        <mesh>
          <boxGeometry args={[1.0, 0.1, 0.2]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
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
        MOTOR BREBET
      </div>
      <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>
        PAS HUJAN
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

const CHECK_ITEMS = ["Cop busi", "Filter udara", "Karburator"];
const Checklist: React.FC<{ frame: number }> = ({ frame }) => {
  // hilang saat pertanyaan penutup muncul (frame >= 1455) — jangan tabrakan
  if (frame >= 1455) return null;
  return (
  <div style={{ position: "absolute", top: 620, left: 70, display: "flex", flexDirection: "column", gap: 16 }}>
    {CHECK_ITEMS.map((item, i) => {
      const showAt = 1244 + i * 30;
      if (frame < showAt) return null;
      return (
        <div
          key={item}
          style={{
            background: CREAM,
            borderRadius: 14,
            padding: "12px 24px",
            fontFamily: FONT,
            fontSize: 42,
            fontWeight: 800,
            color: INK,
            boxShadow: SHADOW,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span
            style={{
              background: AMBER,
              color: INK,
              borderRadius: "50%",
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
            }}
          >
            ✓
          </span>
          {item}
        </div>
      );
    })}
  </div>
  );
};

const ClosingQuestion: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1455) return null;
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
        Motor lo pernah
        <br />
        brebet pas hujan?
      </div>
      {frame >= 1530 && (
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
          Tulis di komentar
        </div>
      )}
    </div>
  );
};

// ---------- komponen utama ----------
export const MotorBrebetExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor brebet"));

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
  for (let i = 0; i < 5; i++) {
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
    camPos = lerp3([4.2, 2.7, 8.2], [-3.2, 2.7, 8.2], p);
    camTarget = [0, 1.2, 0];
  } else if (scene === 3) {
    camPos = lerp3([0, 2.5, 8.7], [2.3, 2.1, 7.7], p);
    camTarget = [0, 1.2, 0];
  } else {
    camPos = lerp3([5.0, 2.7, 8.6], [-4.4, 2.7, 8.6], p);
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
        {scene === 0 && <StreetScene {...sp} />}
        {scene === 1 && <CopBusiScene {...sp} />}
        {scene === 2 && <FilterScene {...sp} />}
        {scene === 3 && <CarbScene {...sp} />}
        {scene === 4 && <StreetScene {...sp} />}
      </ThreeCanvas>

      {/* overlay */}
      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 288 && frame < 577} text="COP BUSI GETAS" bg={AMBER} />
      <Chip show={frame >= 577 && frame < 671} text="API LEMAH" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 671 && frame < 859} text="FILTER BASAH" bg={AMBER} />
      <Chip show={frame >= 859 && frame < 964} text="UDARA KETAHAN" bg={AMBER} />
      <Chip show={frame >= 964 && frame < 1161} text="AIR DI KARBURATOR" bg={AMBER} />
      <Chip show={frame >= 1161 && frame < 1244} text="MOTOR KARBU TUA" bg={AMBER} />
      {scene === 4 && <Checklist frame={frame} />}
      <ClosingQuestion frame={frame} />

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
      {[0, 288, 671, 964, 1244].map((f) => (
        <Sequence key={`w-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.22} />
        </Sequence>
      ))}
      {[1244, 1274, 1304].map((f) => (
        <Sequence key={`c-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_chime.mp3")} volume={0.3} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
