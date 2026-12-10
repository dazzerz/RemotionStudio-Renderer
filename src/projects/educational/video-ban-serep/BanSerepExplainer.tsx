// Ban Serep Kok Kecil — Profil B toy-explainer.
// Naskah: ~/workspace/video-ban-serep/RESEARCH-SCRIPT.md (16 baris narator).
// VO: Piper TTS lokal id_ID-news_tts-medium, TANPA AI Studio (perintah Maya 4 Des 03:23).
// Cek lafal 10 Des: serep / cengkeraman / menikung SEMUA AMAN, tanpa respelling.
// Timeline: ./dialogue.ts — kalimat dari durasi WAV asli; kata PROPOSIONAL
// (faster-whisper base tidak bisa di VM ini — model.bin tidak ada di cache,
// unduh HF 403; Aturan §4 membolehkan estimasi proporsional, ditandai).
// GLB mobil: public/models/car/car.glb — GLB dulu. Angka di VO ditulis kata
// ("delapan puluh"); teks layar tetap "80 KM/JAM" / "80 KM" lewat grafis.
// Target: slot 18:00 Kamis 10 Des 2026, profil pribadi + Story ON (standing auto-upload).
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
const AUDIO_DIR = "audio/ban-serep";

// Scene bounds (frame): S1 L1-3 | S2 L4-5 | S3 L6-8 | S4 L9-10 | S5 L11-12 | S6 L13-16+outro
const SCENE_BOUNDS = [0, 280, 435, 725, 959, 1172, 1633];

// ---------- palette Profil B (terang; amber HANYA aksen objek/teks yang dijelaskan) ----------
const SKY = "#B7C9D6";
const SKY_CLEAR = "#C8DCE8";
const CREAM = "#EFE7D3";
const CONCRETE = "#9AA0A6";
const GREEN_SOFT = "#A8C3A0";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const RED = "#E5484D";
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

// ---------- pencahayaan Profil B (siang terang + bayangan kontak lembut, pola brebet) ----------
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

// ---------- ban prosedural (torus + hub; donut = lebih kecil & tipis) ----------
const Tire: React.FC<{
  x: number;
  y: number;
  z: number;
  donut?: boolean;
  spin?: number;
  flat?: boolean;
  heat?: number; // 0..1 — ban memanas (emissive amber -> merah)
}> = ({ x, y, z, donut = false, spin = 0, flat = false, heat = 0 }) => {
  const r = donut ? 0.42 : 0.55;
  const tube = donut ? 0.13 : 0.24;
  const heatColor = heat > 0.6 ? RED : heat > 0.25 ? ORANGE : AMBER;
  return (
    <group position={[x, flat ? y * 0.62 : y, z]}>
      <group rotation={[0, 0, spin]} scale={flat ? [1, 0.62, 1] : [1, 1, 1]}>
        <mesh>
          <torusGeometry args={[r, tube, 12, 24]} />
          <meshStandardMaterial
            color="#2E3134"
            roughness={0.9}
            emissive={heat > 0 ? heatColor : "#000000"}
            emissiveIntensity={heat * 0.9}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[r * 0.55, r * 0.55, tube * 1.6, 16]} />
          <meshStandardMaterial color={donut ? "#C9CDD2" : "#B9BDC2"} roughness={0.4} />
        </mesh>
        {/* jari-jari velg */}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2.5]}>
            <boxGeometry args={[r * 0.95, 0.09, 0.06]} />
            <meshStandardMaterial color="#7C8187" roughness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

// ---------- SCENE 3D ----------
interface SceneProps {
  frame: number;
  local: number;
  sceneLen: number;
  car: THREE.Group | null;
  asphalt: THREE.CanvasTexture;
  concrete: THREE.CanvasTexture;
}

// S1: mobil GLB di pinggir jalan, ban belakang kempis, lampu hazard berkedip
const StreetScene: React.FC<SceneProps> = ({ frame, local, car, asphalt }) => {
  // hazard berkedip (amber) — sekali per ~24 frame
  const hazard = hash01(Math.floor(local / 12)) > 0.5;
  // mobil miring sedikit ke arah ban kempis (belakang = -X setelah rotasi +90° Y)
  const tilt = 0.03 + Math.sin(local * 0.1) * 0.004;
  return (
    <group>
      {/* tanah + jalan */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 26]} />
        <meshStandardMaterial color="#A9B4A8" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 7]} />
        <meshStandardMaterial map={asphalt} roughness={0.55} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[-22 + i * 4, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.6, 0.18]} />
          <meshStandardMaterial color="#E8E4D8" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.02, -4.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 1.6]} />
        <meshStandardMaterial color={CREAM} roughness={0.95} />
      </mesh>
      {/* rumah + pohon latar (depth layer) */}
      <House x={-6} z={-6.2} w={3} h={2.6} color="#E8DCC8" roof="#8FA6B8" />
      <House x={-2} z={-6.2} w={2.6} h={2.2} color="#D8E4D0" roof="#7FAE7A" />
      <House x={2.2} z={-6.2} w={3.2} h={3} color="#DCE6EC" roof="#8FA6B8" />
      <House x={6} z={-6.2} w={2.6} h={2.4} color="#EFE7D3" roof="#B98A5A" />
      <Tree x={-7} z={-5} s={1.1} sway={local} />
      <Tree x={8.2} z={-5} s={0.9} sway={local + 40} />
      {/* mobil GLB — sumbu panjang di X dunia (rotasi +90° Y: depan GLB +Z -> +X;
          depan di kanan, belakang di kiri — audit r1: rotasi -90° menaruh depan di kiri).
          Ban kempis prosedural di roda belakang sisi kamera. */}
      {car && (
        <group position={[0, 0, 0.4]} rotation={[0, 0, tilt]}>
          <group rotation={[0, Math.PI / 2, 0]}>
            <primitive object={car} />
          </group>
          {/* ban kempis: torus pipih menutupi roda belakang GLB (sisi kamera) */}
          <group position={[-1.35, 0.11, 1.0]} scale={0.45}>
            <Tire x={0} y={0.34} z={0} flat />
          </group>
          {/* lampu hazard depan berkedip amber */}
          <mesh position={[1.85, 0.75, 1.05]}>
            <sphereGeometry args={[0.12, 10, 8]} />
            <meshBasicMaterial color={hazard ? AMBER : "#8A8F94"} />
          </mesh>
          <mesh position={[1.85, 0.75, -0.25]}>
            <sphereGeometry args={[0.12, 10, 8]} />
            <meshBasicMaterial color={hazard ? AMBER : "#8A8F94"} />
          </mesh>
          {hazard && <pointLight position={[2.2, 1.0, 1.0]} intensity={1.6} distance={5} color={AMBER} />}
        </group>
      )}
      <ContactShadow x={0} z={0.4} r={2.6} o={0.35} />
      {/* dongkrak + kunci roda di samping mobil (props) */}
      <group position={[2.2, 0.12, 1.3]} rotation={[0, 0.4, 0]}>
        <mesh>
          <boxGeometry args={[0.9, 0.1, 0.25]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
        <mesh position={[0.55, 0, 0]}>
          <torusGeometry args={[0.18, 0.07, 8, 16]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
};

// S2: ban serep kecil vs ban biasa di bagasi — donat masuk, ban penuh tidak muat
const TrunkScene: React.FC<SceneProps> = ({ frame, local }) => {
  // donat meluncur masuk ke bagasi selama baris 5 (frame 369-435)
  const slideT = interpolate(frame, [369, 435], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  const donutX = 0.6 + slideT * 1.2;
  // panah ukur lebar: ban biasa lebih lebar dari donat
  return (
    <group scale={0.95}>
      {/* meja diorama */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.6, 0.4, 4.6]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* dinding bagasi (belakang) — kotak terbuka, dipersempit agar terbaca sebagai bagasi */}
      <mesh position={[0, 0.9, -1.6]}>
        <boxGeometry args={[5.2, 2.2, 0.3]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.85} />
      </mesh>
      <mesh position={[-2.6, 0.9, 0]}>
        <boxGeometry args={[0.3, 2.2, 3.6]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.85} />
      </mesh>
      <mesh position={[2.6, 0.9, 0]}>
        <boxGeometry args={[0.3, 2.2, 3.6]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.85} />
      </mesh>
      {/* tutup bagasi terbuka (miring ke belakang) */}
      <mesh position={[0, 2.0, -2.4]} rotation={[-0.55, 0, 0]}>
        <boxGeometry args={[5.2, 0.12, 2.0]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.85} />
      </mesh>
      {/* ban biasa (kiri) — besar, tidak muat di slot bagasi */}
      <Tire x={-1.5} y={0.79} z={0.3} />
      {/* ban serep donat (kanan) — kecil, meluncur masuk ke slot */}
      <Tire x={donutX} y={0.55} z={0.3} donut />
      {/* (kotak hijau dihapus audit r2: donat menutupi kotak di akhir slide) */}
      <ContactShadow x={-1.5} z={0.3} r={1.1} o={0.2} />
      <ContactShadow x={donutX} z={0.3} r={0.8} o={0.2} />
    </group>
  );
};

// S3: timbangan — donat vs ban penuh, timbangan miring ke ban penuh (lebih berat)
const ScaleScene: React.FC<SceneProps> = ({ frame, local }) => {
  // timbangan miring ke kanan (ban penuh lebih berat) selama baris 6 (frame 447-528)
  const tipT = interpolate(frame, [447, 528], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  const tip = tipT * 0.14;
  // donat berdenyut amber saat baris 7 (frame 540-637, "sengaja dibuat beda")
  const pulse = frame >= 540 && frame < 637 ? 0.6 + Math.sin(local * 0.25) * 0.4 : 0;
  return (
    <group scale={0.95}>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.6, 0.4, 4.6]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* tiang timbangan */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.12, 0.18, 2.6, 12]} />
        <meshStandardMaterial color="#3A4149" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.6, 0.75, 0.2, 16]} />
        <meshStandardMaterial color="#3A4149" roughness={0.6} />
      </mesh>
      {/* lengan timbangan — miring ke kanan */}
      <group position={[0, 2.5, 0]} rotation={[0, 0, -tip]}>
        <mesh>
          <boxGeometry args={[4.8, 0.14, 0.14]} />
          <meshStandardMaterial color="#3A4149" roughness={0.6} />
        </mesh>
        {/* piring kiri (donat) */}
        <mesh position={[-2.2, -0.5, 0]}>
          <cylinderGeometry args={[0.85, 0.6, 0.12, 18]} />
          <meshStandardMaterial color="#B9BDC2" roughness={0.4} />
        </mesh>
        <mesh position={[-2.2, -0.62, 0]} rotation={[0, 0, 0.5]}>
          <cylinderGeometry args={[0.03, 0.03, 0.5, 6]} />
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
        <mesh position={[-2.2, -0.62, 0]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.03, 0.03, 0.5, 6]} />
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
        {/* piring kanan (ban penuh) */}
        <mesh position={[2.2, -0.5, 0]}>
          <cylinderGeometry args={[0.85, 0.6, 0.12, 18]} />
          <meshStandardMaterial color="#B9BDC2" roughness={0.4} />
        </mesh>
        <mesh position={[2.2, -0.62, 0]} rotation={[0, 0, 0.5]}>
          <cylinderGeometry args={[0.03, 0.03, 0.5, 6]} />
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
        <mesh position={[2.2, -0.62, 0]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.03, 0.03, 0.5, 6]} />
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
      </group>
      {/* donat di piring kiri — naik sedikit saat lengan miring (lebih ringan) */}
      <group position={[-2.2, 0.35 + tipT * 0.35, 0]}>
        <Tire x={0} y={0.55} z={0} donut />
        {/* cincin amber berdenyut: "sengaja dibuat beda" */}
        {pulse > 0 && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]}>
            <ringGeometry args={[0.75, 0.85, 24]} />
            <meshBasicMaterial color={AMBER} transparent opacity={pulse} side={THREE.DoubleSide} />
          </mesh>
        )}
      </group>
      {/* ban penuh di piring kanan — turun (lebih berat) */}
      <group position={[2.2, 0.35 - tipT * 0.35, 0]}>
        <Tire x={0} y={0.79} z={0} />
      </group>
      {/* tag "TEMPORARY" di donat — kotak amber kecil di atas meja (teks hanya via overlay) */}
      <group position={[-2.2, 1.7, 0.6]}>
        <mesh rotation={[0.2, 0, -0.1]}>
          <boxGeometry args={[0.9, 0.4, 0.06]} />
          <meshStandardMaterial color={AMBER} roughness={0.5} />
        </mesh>
      </group>
      <ContactShadow x={-2.2} z={0} r={1.0} o={0.18} />
      <ContactShadow x={2.2} z={0} r={1.2} o={0.18} />
    </group>
  );
};

// S4: speedometer 3D — jarum naik ke 80, zona merah; ban memanas amber -> merah
const SpeedoScene: React.FC<SceneProps> = ({ frame, local }) => {
  // jarum: 0 km/jam (2.2 rad) -> 80 (di -0.2 rad) selama baris 9, lalu merayap
  // ke zona merah (-0.7 rad) selama baris 10
  const needle =
    frame < 845
      ? interpolate(frame, [737, 845], [2.2, -0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(frame, [845, 959], [-0.2, -0.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // ban memanas selama baris 10 (frame 857-959)
  const heat = interpolate(frame, [857, 959], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <group scale={0.95}>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[8.6, 0.4, 4.6]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      {/* speedometer */}
      <group position={[-1.4, 1.5, 0]}>
        {/* badan dial */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 0.3, 32]} />
          <meshStandardMaterial color="#3A4048" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.17]}>
          <circleGeometry args={[1.35, 32]} />
          <meshStandardMaterial color={WHITE} roughness={0.4} />
        </mesh>
        {/* tick marks: 0 di 2.2 rad, 120 di -0.7 rad */}
        {Array.from({ length: 13 }).map((_, i) => {
          const a = 2.2 - (i / 12) * 2.9;
          const major = i % 3 === 0;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0.18]}
              rotation={[0, 0, a - Math.PI / 2]}
            >
              <boxGeometry args={[major ? 0.09 : 0.05, major ? 0.3 : 0.18, 0.03]} />
              <meshStandardMaterial color={INK} roughness={0.5} />
            </mesh>
          );
        })}
        {/* zona merah (arc torus di tepi dial, sudut +0.5..+1.05 rad — di ujung jarum) */}
        <mesh position={[0, 0, 0.19]} rotation={[0, 0, 0.5]}>
          <torusGeometry args={[1.22, 0.09, 8, 12, 0.55]} />
          <meshBasicMaterial color={RED} />
        </mesh>
        {/* jarum */}
        <group rotation={[0, 0, needle]}>
          <mesh position={[0, 0.75, 0.2]}>
            <boxGeometry args={[0.09, 1.4, 0.04]} />
            <meshStandardMaterial color={RED} roughness={0.4} />
          </mesh>
        </group>
        <mesh position={[0, 0, 0.22]}>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
          <meshStandardMaterial color={INK} roughness={0.4} />
        </mesh>
      </group>
      {/* ban di samping speedometer — memanas (emissive amber -> merah) */}
      <group position={[2.2, 0.8, 0.3]}>
        <Tire x={0} y={0.79} z={0} heat={heat} />
        {/* partikel panas naik selama baris 10 */}
        {heat > 0 &&
          Array.from({ length: 8 }).map((_, i) => {
            const p = ((local * 0.02 + i * 0.13) % 1);
            return (
              <mesh key={i} position={[-0.5 + i * 0.14, 1.6 + p * 1.2, 0.3]}>
                <sphereGeometry args={[0.07, 8, 8]} />
                <meshBasicMaterial color={heat > 0.6 ? RED : ORANGE} transparent opacity={0.8 * (1 - p)} />
              </mesh>
            );
          })}
      </group>
      <ContactShadow x={-1.4} z={0} r={1.6} o={0.18} />
      <ContactShadow x={2.2} z={0.3} r={1.1} o={0.18} />
    </group>
  );
};

// S5: peta rute — mobil kecil melaju di jalan melengkung menuju bengkel
const MapScene: React.FC<SceneProps> = ({ frame, local }) => {
  // kurva Bezier kuadrat: P0 (-2.8,-1.2) P1 (0,1.8) P2 (2.7,-1.0) — di bidang XZ
  const bez = (t: number): [number, number] => {
    const x = (1 - t) * (1 - t) * -2.8 + 2 * (1 - t) * t * 0 + t * t * 2.7;
    const z = (1 - t) * (1 - t) * -1.2 + 2 * (1 - t) * t * 1.8 + t * t * -1.0;
    return [x, z];
  };
  // mobil melaju selama baris 11-12 (frame 971-1172)
  const driveT = interpolate(frame, [971, 1172], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  const [carX, carZ] = bez(driveT);
  const [carX2, carZ2] = bez(Math.min(driveT + 0.02, 1));
  const yaw = Math.atan2(carX2 - carX, carZ2 - carZ);
  return (
    <group scale={0.95}>
      {/* alas peta */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[9.0, 0.4, 7.0]} />
        <meshStandardMaterial color={GREEN_SOFT} roughness={0.95} />
      </mesh>
      {/* jalan melengkung (segmen-segmen) */}
      {Array.from({ length: 26 }).map((_, i) => {
        const t = i / 25;
        const [x, z] = bez(t);
        const [x2, z2] = bez(Math.min(t + 0.04, 1));
        const a = Math.atan2(x2 - x, z2 - z);
        return (
          <mesh key={i} position={[x, 0.03, z]} rotation={[-Math.PI / 2, 0, a]}>
            <planeGeometry args={[0.55, 0.9]} />
            <meshStandardMaterial color="#5A5F64" roughness={0.8} />
          </mesh>
        );
      })}
      {/* garis putus-putus tengah jalan */}
      {Array.from({ length: 13 }).map((_, i) => {
        const t = (i * 2 + 0.5) / 26;
        const [x, z] = bez(t);
        const [x2, z2] = bez(Math.min(t + 0.04, 1));
        const a = Math.atan2(x2 - x, z2 - z);
        return (
          <mesh key={i} position={[x, 0.05, z]} rotation={[-Math.PI / 2, 0, a]}>
            <planeGeometry args={[0.08, 0.3]} />
            <meshStandardMaterial color="#E8E4D8" roughness={0.9} />
          </mesh>
        );
      })}
      {/* pohon-pohon kecil di peta */}
      <Tree x={-3.2} z={1.4} s={0.55} sway={local} />
      <Tree x={1.2} z={1.9} s={0.5} sway={local + 20} />
      <Tree x={-0.6} z={-1.9} s={0.5} sway={local + 60} />
      {/* bengkel di ujung jalan: rumah + tiang bendera amber */}
      <group position={[2.7, 0, -1.0]}>
        <House x={0.7} z={-0.9} w={1.6} h={1.4} color="#EFE7D3" roof={AMBER} />
        <mesh position={[-0.7, 0.9, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 1.8, 8]} />
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
        <mesh position={[-0.35, 1.65, 0]}>
          <boxGeometry args={[0.7, 0.4, 0.04]} />
          <meshStandardMaterial color={AMBER} roughness={0.5} />
        </mesh>
      </group>
      {/* mobil kecil melaju di jalan */}
      <group position={[carX, 0.28, carZ]} rotation={[0, yaw, 0]}>
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[0.9, 0.3, 0.45]} />
          <meshStandardMaterial color={ORANGE} roughness={0.5} />
        </mesh>
        <mesh position={[-0.05, 0.55, 0]}>
          <boxGeometry args={[0.5, 0.25, 0.4]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.5} />
        </mesh>
        {[[-0.3, 0.24], [0.3, 0.24], [-0.3, -0.24], [0.3, -0.24]].map(([wx, wz], i) => (
          <mesh key={i} position={[wx, 0.14, wz]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.08, 12]} />
            <meshStandardMaterial color="#2E3134" roughness={0.9} />
          </mesh>
        ))}
      </group>
      <ContactShadow x={carX} z={carZ} r={0.7} o={0.2} />
    </group>
  );
};

// ---------- mobil mainan prosedural (S6, roda bisa berputar + goyang) ----------
const ToyCar: React.FC<{
  x: number;
  z: number;
  color: string;
  wobble?: number;
  spin?: number;
  donutRear?: boolean;
}> = ({ x, z, color, wobble = 0, spin = 0, donutRear = false }) => (
  <group position={[x, 0, z]} rotation={[0, 0, wobble]}>
    <mesh position={[0, 0.55, 0]}>
      <boxGeometry args={[1.9, 0.5, 0.9]} />
      <meshStandardMaterial color={color} roughness={0.55} />
    </mesh>
    <mesh position={[-0.1, 0.98, 0]}>
      <boxGeometry args={[1.0, 0.45, 0.8]} />
      <meshStandardMaterial color={BLUE_GREY} roughness={0.55} />
    </mesh>
    {/* roda: depan + belakang (belakang-kiri donat kalau donutRear) */}
    <group scale={0.5} position={[-0.65, 0, 0.48]}>
      <Tire x={0} y={0.55} z={0} spin={spin} />
    </group>
    <group scale={0.5} position={[0.65, 0, 0.48]}>
      <Tire x={0} y={0.55} z={0} spin={spin} />
    </group>
    <group scale={0.5} position={[-0.65, 0, -0.48]}>
      <Tire x={0} y={0.55} z={0} spin={spin} donut={donutRear} />
    </group>
    <group scale={0.5} position={[0.65, 0, -0.48]}>
      <Tire x={0} y={0.55} z={0} spin={spin} />
    </group>
  </group>
);

// S6: menikung — mobil di ban serep goyang vs mobil ban biasa stabil
const CornerScene: React.FC<SceneProps> = ({ frame, local, asphalt }) => {
  // roda berputar pelan (mobil melaju)
  const spin = -local * 0.35;
  // mobil donat goyang: oleng kiri-kanan + naik-turun
  const sway = Math.sin(local * 0.28) * 0.07;
  const bob = Math.abs(Math.sin(local * 0.28)) * 0.05;
  // garis jalan bergeser pelan (mobil melaju)
  const scroll = (local * 0.05) % 2;
  return (
    <group>
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 26]} />
        <meshStandardMaterial color="#A9B4A8" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 7]} />
        <meshStandardMaterial map={asphalt} roughness={0.55} />
      </mesh>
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
      <House x={-6} z={-6.2} w={3} h={2.6} color="#E8DCC8" roof="#8FA6B8" />
      <House x={2.2} z={-6.2} w={3.2} h={3} color="#DCE6EC" roof="#8FA6B8" />
      <Tree x={-7} z={-5} s={1.1} sway={local} />
      <Tree x={8.2} z={-5} s={0.9} sway={local + 40} />
      {/* jalur atas: mobil ban serep (goyang) */}
      <group position={[0, bob, -1.6]}>
        <ToyCar x={-1.2} z={0} color={ORANGE} wobble={sway} spin={spin} donutRear />
      </group>
      <ContactShadow x={-1.2} z={-1.6} r={1.6} o={0.3} />
      {/* jalur bawah: mobil ban biasa (stabil) */}
      <group position={[0, 0, 1.6]}>
        <ToyCar x={1.2} z={0} color={GREEN_SOFT} spin={spin} />
      </group>
      <ContactShadow x={1.2} z={1.6} r={1.6} o={0.3} />
    </group>
  );
};

// ---------- overlay 2D ----------
const HookTitle: React.FC<{ frame: number }> = ({ frame }) => {
  const pop = spring({ frame, fps: FPS, config: { damping: 12 } });
  const fade = interpolate(frame, [240, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (frame > 270) return null;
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
        BAN SEREP
      </div>
      <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>
        KOK KECIL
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

const CHECK_ITEMS = ["Cek angin serep", "Pasang di belakang", "Maks 80 km/jam"];
const Checklist: React.FC<{ frame: number }> = ({ frame }) => {
  // hilang saat pertanyaan penutup muncul (frame >= 1484) — jangan tabrakan
  if (frame >= 1484) return null;
  return (
  <div style={{ position: "absolute", top: 620, left: 70, display: "flex", flexDirection: "column", gap: 16 }}>
    {CHECK_ITEMS.map((item, i) => {
      const showAt = 1172 + i * 30;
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
  if (frame < 1484) return null;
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
        Ban serep lo masih
        <br />
        ada anginnya?
      </div>
      {frame >= 1560 && (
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
          Cek sekarang
        </div>
      )}
    </div>
  );
};

// ---------- komponen utama ----------
export const BanSerepExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [car, setCar] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB mobil ban serep"));

  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader();
    loader.load(
      staticFile("models/car/car.glb"),
      (g: { scene: THREE.Group }) => {
        if (cancelled) return;
        setCar(normalizeHeight(g.scene, 1.5));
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
    // audit r1: kamera terlalu dekat — mobil terpotong kiri/kanan
    camPos = lerp3([5.0, 3.0, 11.0], [4.2, 2.5, 10.0], p);
    camTarget = [-0.2, 0.9, 0];
  } else if (scene === 1) {
    // audit r1: dolly-in memotong ban besar di akhir scene
    camPos = lerp3([0, 2.6, 10.5], [0, 2.4, 10.0], p);
    camTarget = [0, 1.0, 0];
  } else if (scene === 2) {
    // audit r1: timbangan terpotong di kedua sisi — kamera mundur + sweep dikecilkan
    camPos = lerp3([3.0, 2.8, 12.5], [-2.8, 2.8, 12.5], p);
    camTarget = [0, 1.3, 0];
  } else if (scene === 3) {
    // audit r1: speedometer + ban terpotong kiri/kanan — kamera mundur
    camPos = lerp3([0, 2.5, 13.5], [1.2, 2.2, 12.5], p);
    camTarget = [0, 1.3, 0];
  } else if (scene === 4) {
    // audit r1: mobil terpotong di tepi kanan saat sampai bengkel — kamera ikut mobil
    const mapCarX = -2.8 + p * 5.5;
    camPos = [mapCarX * 0.7, 6.8 - p * 1.0, 7.8 - p * 1.0];
    camTarget = [mapCarX * 0.7, 0.5, 0];
  } else {
    // audit r1: sweep terlalu lebar — mobil hijau terpotong di akhir; kamera mundur
    camPos = lerp3([2.5, 2.8, 12.0], [-2.5, 2.8, 12.0], p);
    camTarget = [0, 1.0, 0];
  }
  // micro-handheld: napas kamera kecil
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const concrete = React.useMemo(() => makeConcreteTexture("#B9BFAF", "#9AA0A6"), []);
  const sp = { frame, local, sceneLen, car, asphalt, concrete };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <StreetScene {...sp} />}
        {scene === 1 && <TrunkScene {...sp} />}
        {scene === 2 && <ScaleScene {...sp} />}
        {scene === 3 && <SpeedoScene {...sp} />}
        {scene === 4 && <MapScene {...sp} />}
        {scene === 5 && <CornerScene {...sp} />}
      </ThreeCanvas>

      {/* overlay */}
      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 18 && frame < 84} text="BAN KEMPIS" bg={AMBER} />
      <Chip show={frame >= 292 && frame < 435} text="HEMAT RUANG" bg={AMBER} />
      <Chip show={frame >= 447 && frame < 528} text="LEBIH RINGAN" bg={AMBER} />
      <Chip show={frame >= 540 && frame < 637} text="SENGAJA BEDA" bg={AMBER} />
      <Chip show={frame >= 737 && frame < 959} text="80 KM/JAM" bg={AMBER} big />
      <Chip show={frame >= 971 && frame < 1103} text="80 KM" bg={AMBER} big />
      <Chip show={frame >= 1103 && frame < 1172} text="SAMPAI BENGKEL SAJA" bg={AMBER} />
      <Chip show={frame >= 1184 && frame < 1277} text="CENGKERAMAN KECIL" bg={AMBER} />
      <Chip show={frame >= 1289 && frame < 1375} text="REM LEBIH PANJANG" bg={AMBER} />
      <Chip show={frame >= 1387 && frame < 1472} text="PASANG DI BELAKANG" bg={AMBER} />
      {scene === 5 && <Checklist frame={frame} />}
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
      {[0, 280, 435, 725, 959, 1172].map((f) => (
        <Sequence key={`w-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.22} />
        </Sequence>
      ))}
      {[1172, 1202, 1232].map((f) => (
        <Sequence key={`c-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_chime.mp3")} volume={0.3} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
