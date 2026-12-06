// Knalpot Nembak-Nembak — Video 7 (motor), Profil B toy-explainer.
// Naskah: ~/workspace/video-knalpot-nembak/RESEARCH-SCRIPT.md (16 baris narator).
// VO: Piper TTS lokal id_ID-news_tts-medium, TANPA AI Studio (perintah Maya 4 Des 03:23).
// Timeline: ./dialogue.ts — kalimat dari durasi WAV asli; kata PROPOSIONAL
// (faster-whisper base tidak bisa di VM ini — model.bin tidak ada di cache,
// unduh HF 403; Aturan §4 membolehkan estimasi proporsional, ditandai).
// GLB motor: public/models/motorbike/motorcycle-cartoony.glb (CC0) — GLB dulu.
// Target: slot 12:00 Minggu 6 Des 2026, profil pribadi + Story ON (standing auto-upload).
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
const AUDIO_DIR = "audio/knalpot-nembak";

// Scene bounds (frame): S1 L1-3 | S2 L4-6 | S3 L7-8 | S4 L9-10 | S5 L11-12 | S6 L13-14 | S7 L15-16+outro
const SCENE_BOUNDS = [0, 267, 535, 716, 897, 1075, 1229, 1433];

// ---------- palette Profil B (terang; amber HANYA aksen objek/teks yang dijelaskan) ----------
const SKY = "#C8DCE8";
const CREAM = "#EFE7D3";
const CONCRETE = "#9AA0A6";
const ROAD_DARK = "#5B6066";
const GREEN_SOFT = "#A8C3A0";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const INK = "#23272E";
const WHITE = "#F7F4EC";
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
  ctx.fillStyle = "#6E7378";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const x = hash01(i * 3.1) * 256;
    const y = hash01(i * 7.7) * 256;
    const v = hash01(i * 13.3);
    ctx.fillStyle = v > 0.5 ? "#7C8187" : "#5E6368";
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

// ---------- pencahayaan Profil B (siang merata + bayangan kontak lembut) ----------
const Lights: React.FC = () => (
  <>
    <ambientLight intensity={0.55} />
    <hemisphereLight args={["#EAF2F8", "#8A7F6A", 0.6]} />
    <directionalLight position={[6, 10, 7]} intensity={1.25} color="#FFF2D6" />
    <directionalLight position={[-6, 4, -6]} intensity={0.4} color="#BFD4E6" />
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

// ---------- SCENE 3D ----------
interface SceneProps {
  frame: number;
  local: number;
  sceneLen: number;
  bike: THREE.Group | null;
  asphalt: THREE.CanvasTexture;
  concrete: THREE.CanvasTexture;
}

// S1: jalanan — motor GLB, rider lepas gas, knalpot POP (flash amber)
const StreetScene: React.FC<SceneProps> = ({ frame, local, bike, asphalt }) => {
  const scroll = (local * 0.09) % 2;
  const bob = Math.sin(local * 0.16) * 0.03;
  // pop di akhir baris 1 (frame global 78-96)
  const popT = interpolate(frame, [78, 84, 96], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const smokeT = interpolate(frame, [84, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <group>
      {/* tanah + jalan */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 26]} />
        <meshStandardMaterial color="#B9BFAF" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 7]} />
        <meshStandardMaterial map={asphalt} roughness={0.95} />
      </mesh>
      {/* garis putus-putus jalan (bergerak = motor jalan) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = -22 + ((i * 4 + scroll * 4) % 44);
        return (
          <mesh key={i} position={[x, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.6, 0.18]} />
            <meshStandardMaterial color="#F2EFE6" roughness={0.9} />
          </mesh>
        );
      })}
      {/* trotoar jauh saja (trotoar dekat dihapus — bidang krem kosong menutupi frame) */}
      <mesh position={[0, 0.02, -4.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 1.6]} />
        <meshStandardMaterial color={CREAM} roughness={0.95} />
      </mesh>
      {/* rumah + pohon latar */}
      <House x={-6} z={-6.2} w={3} h={2.6} color="#E8DCC8" roof="#8FA6B8" />
      <House x={-2} z={-6.2} w={2.6} h={2.2} color="#D8E4D0" roof="#7FAE7A" />
      <House x={2.2} z={-6.2} w={3.2} h={3} color="#DCE6EC" roof="#8FA6B8" />
      <House x={6} z={-6.2} w={2.6} h={2.4} color="#EFE7D3" roof="#B98A5A" />
      <Tree x={-7} z={-5} s={1.1} sway={local} />
      <Tree x={8.2} z={-5} s={0.9} sway={local + 40} />
      <Tree x={-6.8} z={-5} s={0.8} sway={local + 80} />
      {/* motor GLB */}
      {bike && (
        <group position={[0, bob, 0.4]} rotation={[0, -Math.PI / 2, Math.sin(local * 0.16) * 0.02]}>
          <primitive object={bike} />
        </group>
      )}
      <ContactShadow x={0} z={0.4} r={1.9} />
      {/* POP knalpot: flash amber di ujung knalpot (belakang motor, -X) */}
      {popT > 0 && (
        <group position={[-1.55, 0.55, 0.55]}>
          <mesh scale={0.3 + popT * 0.9}>
            <sphereGeometry args={[0.32, 12, 10]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.95} />
          </mesh>
          <pointLight intensity={popT * 6} distance={6} color={AMBER} />
        </group>
      )}
      {/* asap kecil setelah pop */}
      {smokeT > 0 && smokeT < 1 && (
        <group position={[-1.9 - smokeT * 0.7, 0.7 + smokeT * 0.8, 0.55]}>
          <mesh scale={0.25 + smokeT * 0.5}>
            <sphereGeometry args={[0.3, 10, 8]} />
            <meshStandardMaterial color="#C9CDD2" transparent opacity={0.55 * (1 - smokeT)} roughness={1} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// S2: cutaway mesin → knalpot; partikel bensin, 3 unsur bertemu, LEDAKAN KEDUA
const CutawayScene: React.FC<SceneProps> = ({ frame, local }) => {
  const l4 = interpolate(frame, [267, 344], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const l5 = interpolate(frame, [356, 437], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boom = interpolate(frame, [447, 458, 480], [0, 1, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shake = frame >= 447 && frame < 470 ? (hash01(frame) - 0.5) * 0.12 : 0;
  return (
    <group position={[shake, 0, 0]} scale={0.85}>
      {/* meja diorama */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* peti kecil di belakang (depth layer) */}
      <mesh position={[-3.4, 0.35, -1.4]}>
        <boxGeometry args={[0.9, 0.7, 0.9]} />
        <meshStandardMaterial color="#C9B18A" roughness={0.9} />
      </mesh>
      <mesh position={[3.4, 0.25, -1.4]}>
        <boxGeometry args={[0.7, 0.5, 0.7]} />
        <meshStandardMaterial color={GREEN_SOFT} roughness={0.9} />
      </mesh>
      {/* blok mesin */}
      <group position={[-2.6, 0.9, 0]}>
        <mesh>
          <boxGeometry args={[1.7, 1.5, 1.5]} />
          <meshStandardMaterial color="#8A8F94" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.5, 16]} />
          <meshStandardMaterial color="#6E7378" roughness={0.6} />
        </mesh>
        {/* ruang bakar (jendela amber kecil) */}
        <mesh position={[0.86, 0.3, 0]}>
          <boxGeometry args={[0.06, 0.6, 0.7]} />
          <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.6} roughness={0.4} />
        </mesh>
      </group>
      {/* leher + pipa knalpot */}
      <mesh position={[-0.9, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 2.6, 14]} />
        <meshStandardMaterial color="#7C8187" roughness={0.55} />
      </mesh>
      <mesh position={[1.5, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.42, 0.42, 1.6, 14]} />
        <meshStandardMaterial color="#9AA0A6" roughness={0.5} />
      </mesh>
      {/* partikel bensin mentah mengalir DI ATAS pipa (baris 4) — di dalam pipa tidak terlihat */}
      {l4 > 0 &&
        l4 < 1 &&
        Array.from({ length: 10 }).map((_, i) => {
          const p = (l4 + i * 0.1) % 1;
          return (
            <mesh key={i} position={[-1.7 + p * 3.6, 1.22 + Math.sin(i * 2.4) * 0.05, 0.3]}>
              <sphereGeometry args={[0.14, 10, 8]} />
              <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.7} roughness={0.3} />
            </mesh>
          );
        })}
      {/* 3 unsur bertemu (baris 5) — hilang saat ledakan mulai */}
      {l5 > 0 && frame < 447 && (
        <>
          <mesh position={[-1.2 + l5 * 1.4, 2.2 - l5 * 1.3, 0]}>
            <sphereGeometry args={[0.3, 12, 10]} />
            <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[1.6 - l5 * 1.4, 2.2 - l5 * 1.3, 0]}>
            <torusGeometry args={[0.28, 0.1, 10, 18]} />
            <meshStandardMaterial color={BLUE_GREY} roughness={0.5} />
          </mesh>
          <mesh position={[0.2, -0.4 + l5 * 1.3, 0.3]}>
            <coneGeometry args={[0.26, 0.7, 12]} />
            <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.7} roughness={0.4} />
          </mesh>
        </>
      )}
      {/* LEDAKAN KEDUA (baris 6) — di depan pipa */}
      {boom > 0 && (
        <group position={[0.2, 0.9, 0.55]}>
          <mesh scale={0.4 + boom * 1.5}>
            <sphereGeometry args={[0.55, 16, 12]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
          </mesh>
          <mesh scale={0.2 + boom * 0.9}>
            <sphereGeometry args={[0.55, 16, 12]} />
            <meshBasicMaterial color="#FFF3C4" transparent opacity={0.85} />
          </mesh>
          <pointLight intensity={boom * 8} distance={9} color={AMBER} />
        </group>
      )}
      <ContactShadow x={0} z={0} r={3.4} o={0.18} />
    </group>
  );
};

// S3: throttle menutup → campuran KURUS; bensin jatuh ke knalpot
const ThrottleScene: React.FC<SceneProps> = ({ frame, local }) => {
  const closeT = interpolate(frame, [535, 622], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  const dropT = interpolate(frame, [634, 704], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <group scale={0.85}>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* tabung intake */}
      <group position={[-1.2, 0, 0]}>
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.75, 0.75, 2.6, 18]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.5} transparent opacity={0.85} />
        </mesh>
        {/* katup kupu-kupu: terbuka (vertikal) -> tertutup (horizontal) */}
        <mesh position={[0, 1.6, 0]} rotation={[Math.PI / 2 - closeT * (Math.PI / 2), 0, 0]}>
          <cylinderGeometry args={[0.66, 0.66, 0.07, 18]} />
          <meshStandardMaterial color={INK} roughness={0.4} />
        </mesh>
        {/* aliran udara melambat saat katup menutup */}
        {Array.from({ length: 6 }).map((_, i) => {
          const speed = 1 - closeT * 0.85;
          const p = ((local * 0.02 * speed + i * 0.16) % 1);
          return (
            <mesh key={i} position={[Math.sin(i * 2.1) * 0.3, 2.7 - p * 1.6, Math.cos(i * 2.1) * 0.3]}>
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshStandardMaterial color="#DCE9F2" roughness={0.4} />
            </mesh>
          );
        })}
      </group>
      {/* pipa knalpot di bawah */}
      <mesh position={[0.6, 0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 3.4, 14]} />
        <meshStandardMaterial color="#7C8187" roughness={0.55} />
      </mesh>
      {/* tetes bensin jatuh (baris 8) */}
      {dropT > 0 &&
        Array.from({ length: 5 }).map((_, i) => {
          const p = (dropT + i * 0.2) % 1;
          return (
            <mesh key={i} position={[-0.6 + i * 0.3, 1.1 - p * 0.7, 0.15]}>
              <sphereGeometry args={[0.1, 10, 8]} />
              <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.7} roughness={0.3} />
            </mesh>
          );
        })}
      {/* papan gauge campuran (3D): jarum ke KURUS */}
      <group position={[1.9, 1.5, 0.6]}>
        <mesh>
          <boxGeometry args={[2.0, 1.1, 0.12]} />
          <meshStandardMaterial color={WHITE} roughness={0.8} />
        </mesh>
        <mesh position={[-0.5, -0.2, 0.07]}>
          <boxGeometry args={[0.8, 0.3, 0.04]} />
          <meshStandardMaterial color={GREEN_SOFT} roughness={0.7} />
        </mesh>
        <mesh position={[0.5, -0.2, 0.07]}>
          <boxGeometry args={[0.8, 0.3, 0.04]} />
          <meshStandardMaterial color={AMBER} roughness={0.7} />
        </mesh>
        {/* jarum */}
        <mesh position={[0, -0.2, 0.1]} rotation={[0, 0, 0.5 - closeT * 1.0]}>
          <boxGeometry args={[0.06, 0.7, 0.04]} />
          <meshStandardMaterial color={INK} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.2, 0.11]}>
          <circleGeometry args={[0.09, 12]} />
          <meshStandardMaterial color={INK} roughness={0.4} />
        </mesh>
      </group>
      <ContactShadow x={0} z={0} r={3.4} o={0.18} />
    </group>
  );
};

// S4: paking bocor — udara masuk lewat celah; knalpot racing plong (muffler lepas)
const GasketScene: React.FC<SceneProps> = ({ frame, local }) => {
  const pulse = 1 + Math.sin(local * 0.18) * 0.12;
  const slideT = interpolate(frame, [816, 880], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });  const popT = interpolate(frame, [880, 888, 905], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <group>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* pipa kiri (tetap) */}
      <mesh position={[-1.5, 1.0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 2.4, 16]} />
        <meshStandardMaterial color="#7C8187" roughness={0.55} />
      </mesh>
      {/* flens kiri */}
      <mesh position={[-0.28, 1.0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.48, 0.48, 0.14, 16]} />
        <meshStandardMaterial color="#5B6066" roughness={0.5} />
      </mesh>
      {/* CELAH paking (amber, berdenyut) */}
      <mesh position={[0, 1.0, 0]} rotation={[0, Math.PI / 2, 0]} scale={pulse}>
        <torusGeometry args={[0.38, 0.07, 10, 20]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.9} roughness={0.3} />
      </mesh>
      {/* panah udara masuk lewat celah (baris 9) */}
      {frame < 816 &&
        Array.from({ length: 3 }).map((_, i) => {
          const p = ((local * 0.015 + i * 0.33) % 1);
          return (
            <group key={i} position={[0.1, 2.6 - p * 1.5, -0.3 + i * 0.3]}>
              <mesh rotation={[Math.PI, 0, 0]}>
                <coneGeometry args={[0.16, 0.45, 10]} />
                <meshStandardMaterial color="#BFD4E6" roughness={0.4} />
              </mesh>
            </group>
          );
        })}
      {/* muffler kanan: geser + turun saat baris 10 (knalpot racing plong) */}
      <group position={[slideT * 1.6, -slideT * 0.35, 0]}>
        <mesh position={[1.6, 1.0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.46, 0.46, 1.9, 16]} />
          <meshStandardMaterial color="#C4C9CE" roughness={0.45} />
        </mesh>
        <mesh position={[0.62, 1.0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.48, 0.48, 0.12, 16]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
      </group>
      {/* ujung pipa terbuka (terlihat setelah muffler lepas) */}
      <mesh position={[0.75, 1.0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.34, 0.5, 16, 1, true]} />
        <meshStandardMaterial color="#4A4F54" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* pop besar di ujung terbuka */}
      {popT > 0 && (
        <group position={[1.1, 1.0, 0]}>
          <mesh scale={0.3 + popT * 1.1}>
            <sphereGeometry args={[0.4, 14, 12]} />
            <meshBasicMaterial color={ORANGE} transparent opacity={0.9} />
          </mesh>
          <pointLight intensity={popT * 7} distance={7} color={ORANGE} />
        </group>
      )}
      <ContactShadow x={0} z={0} r={3.2} o={0.18} />
    </group>
  );
};

// S5+S6: busi — percikan lemah (wajar) lalu api besar (cek!)
const PlugScene: React.FC<SceneProps> = ({ frame, local }) => {
  const flicker = hash01(Math.floor(local / 3)) > 0.45;
  const flameT = interpolate(frame, [1075, 1095, 1130, 1160], [0, 1, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shake = frame >= 1075 && frame < 1095 ? (hash01(frame) - 0.5) * 0.14 : 0;
  return (
    <group position={[shake, 0, 0]}>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.4, 0.4, 4.4]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* sudut blok mesin */}
      <mesh position={[0, 0.35, -0.9]}>
        <boxGeometry args={[3.4, 0.7, 1.6]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      {/* kunci pas + kaleng oli (props, depth layer) — di dalam frame */}
      <group position={[-1.9, 0.12, 0.9]} rotation={[0, 0.5, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.1, 0.22]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
        <mesh position={[0.65, 0, 0]}>
          <torusGeometry args={[0.2, 0.08, 8, 16]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
      </group>
      <group position={[2.0, 0.3, 0.8]}>
        <mesh>
          <cylinderGeometry args={[0.28, 0.32, 0.6, 12]} />
          <meshStandardMaterial color="#7FAE7A" roughness={0.6} />
        </mesh>
        <mesh position={[0.2, 0.35, 0]} rotation={[0, 0, -0.6]}>
          <boxGeometry args={[0.4, 0.08, 0.08]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
      </group>
      {/* busi — di DEPAN blok mesin supaya elektroda + percikan terlihat */}
      <group position={[0, 0.7, 0.7]}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.5, 6]} />
          <meshStandardMaterial color="#B9BDC2" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <cylinderGeometry args={[0.3, 0.38, 0.7, 14]} />
          <meshStandardMaterial color={WHITE} roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.35, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.35, 10]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
        {/* elektroda bawah */}
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[0.1, 0.3, 0.1]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
        {/* percikan lemah (baris 11, kedip tak teratur) */}
        {frame < 1075 && flicker && (
          <mesh position={[0, -0.32, 0]}>
            <sphereGeometry args={[0.11, 8, 8]} />
            <meshBasicMaterial color={AMBER} />
          </mesh>
        )}
        {/* api (baris 13) — kecil, di ujung busi, padam sebelum baris 14 */}
        {flameT > 0 && (
          <group position={[0, -0.3, 0]}>
            <mesh scale={[1, 1 + flameT * 0.7, 1]} position={[0, 0.3 + flameT * 0.2, 0]}>
              <coneGeometry args={[0.32 + flameT * 0.2, 0.9, 14]} />
              <meshStandardMaterial
                color={ORANGE}
                emissive={ORANGE}
                emissiveIntensity={0.9}
                transparent
                opacity={0.8}
                roughness={0.4}
              />
            </mesh>
            <mesh scale={[1, 1 + flameT * 0.5, 1]} position={[0, 0.2, 0]}>
              <coneGeometry args={[0.18, 0.55, 12]} />
              <meshStandardMaterial
                color="#FFE600"
                emissive="#FFE600"
                emissiveIntensity={0.9}
                transparent
                opacity={0.85}
                roughness={0.4}
              />
            </mesh>
            <pointLight intensity={flameT * 6} distance={8} color={ORANGE} />
          </group>
        )}
      </group>
      <ContactShadow x={0} z={0} r={2.6} o={0.18} />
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
        KNALPOT
      </div>
      <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>
        NEMBAK-NEMBAK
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

const ElementChips: React.FC<{ frame: number }> = ({ frame }) => {
  // hanya selama baris 5 (356-446); hilang saat LEDAKAN KEDUA muncul
  if (frame < 356 || frame >= 447) return null;
  return (
  <div
    style={{
      position: "absolute",
      top: 330,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      gap: 18,
    }}
  >
    {frame >= 356 && (
      <div style={{ background: AMBER, color: INK, fontFamily: FONT, fontSize: 38, fontWeight: 900, padding: "10px 22px", borderRadius: 14, boxShadow: SHADOW }}>BENSIN</div>
    )}
    {frame >= 380 && (
      <div style={{ background: BLUE_GREY, color: WHITE, fontFamily: FONT, fontSize: 38, fontWeight: 900, padding: "10px 22px", borderRadius: 14, boxShadow: SHADOW }}>UDARA</div>
    )}
    {frame >= 404 && (
      <div style={{ background: ORANGE, color: WHITE, fontFamily: FONT, fontSize: 38, fontWeight: 900, padding: "10px 22px", borderRadius: 14, boxShadow: SHADOW }}>PANAS</div>
    )}
  </div>
  );
};

const CHECK_ITEMS = ["Paking", "Busi", "Filter udara"];
const Checklist: React.FC<{ frame: number }> = ({ frame }) => {
  // hilang saat pertanyaan penutup muncul (frame >= 1317) — jangan tabrakan
  if (frame >= 1317) return null;
  return (
  <div style={{ position: "absolute", top: 620, left: 70, display: "flex", flexDirection: "column", gap: 16 }}>
    {CHECK_ITEMS.map((item, i) => {
      const showAt = 1229 + i * 30;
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
  if (frame < 1317) return null;
  return (
    <div style={{ position: "absolute", top: 640, left: 60, right: 60, textAlign: "center" }}>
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
        Knalpot lo masih
        <br />
        nembak-nembak?
      </div>
      {frame >= 1400 && (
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
export const KnalpotNembakExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB knalpot"));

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
  for (let i = 0; i < 7; i++) {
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
    camPos = lerp3([5.0, 3.0, 10.2], [3.9, 2.5, 8.6], p);
    camTarget = [0, 1.0, 0.2];
  } else if (scene === 1) {
    camPos = lerp3([0, 3.0, 12.0], [0, 2.5, 10.5], p);
    camTarget = [-0.2, 0.9, 0];
  } else if (scene === 2) {
    camPos = lerp3([4.5, 2.8, 9.5], [-3.5, 2.8, 9.5], p);
    camTarget = [0, 1.3, 0];
  } else if (scene === 3) {
    // kamera ikut pan ke kanan saat muffler geser lepas (baris 10)
    const pan = interpolate(frame, [816, 880], [0, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    camPos = lerp3([3.2, 2.2, 7.0], [3.8, 2.4, 7.8], p);
    camPos = [camPos[0] + pan, camPos[1], camPos[2]];
    camTarget = [0 + pan, 1.0, 0];
  } else if (scene === 4) {
    camPos = lerp3([0, 2.4, 8.0], [0, 2.0, 7.0], p);
    camTarget = [0, 1.1, 0.2];
  } else if (scene === 5) {
    camPos = lerp3([1.5, 2.2, 7.2], [0.5, 2.0, 6.8], p);
    camTarget = [0, 1.1, 0.2];
  } else {
    camPos = lerp3([5.2, 2.8, 9.2], [-4.6, 2.8, 9.2], p);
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
        {scene === 1 && <CutawayScene {...sp} />}
        {scene === 2 && <ThrottleScene {...sp} />}
        {scene === 3 && <GasketScene {...sp} />}
        {scene === 4 && <PlugScene {...sp} />}
        {scene === 5 && <PlugScene {...sp} />}
        {scene === 6 && <StreetScene {...sp} />}
      </ThreeCanvas>

      {/* overlay */}
      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      {scene === 1 && <ElementChips frame={frame} />}
      <Chip show={frame >= 447 && frame < 535} text="LEDAKAN KEDUA" bg={AMBER} big />
      <Chip show={frame >= 600 && frame < 716} text="CAMPURAN KURUS" bg={AMBER} />
      <Chip show={frame >= 716 && frame < 816} text="PAKING BOCOR" bg={AMBER} />
      <Chip show={frame >= 816 && frame < 897} text="KNALPOT PLONG" bg={AMBER} />
      <Chip show={frame >= 992 && frame < 1075} text="WAJAR" bg={GREEN_SOFT} color={INK} />
      <Chip show={frame >= 1075 && frame < 1157} text="DUAR!" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 1157 && frame < 1229} text="KELUAR API → CEK!" bg={AMBER} />
      {scene === 6 && <Checklist frame={frame} />}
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
      {[0, 267, 535, 716, 897, 1075, 1229].map((f) => (
        <Sequence key={`w-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.22} />
        </Sequence>
      ))}
      {[1229, 1259, 1289].map((f) => (
        <Sequence key={`c-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_chime.mp3")} volume={0.3} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
