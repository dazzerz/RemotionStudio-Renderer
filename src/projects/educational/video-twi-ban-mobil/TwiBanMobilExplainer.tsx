import { useEffect, useMemo, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {
  EDITORIAL_FONTS,
  MaskedKineticLine,
  useEditorialFonts,
} from "../../motion-graphics/editorial-kit/EditorialPrimitives";

// ================= TwiBanMobilExplainer =================
// "Kenapa ban mobil ada tanda TWI" — video 6/6 batch 6.
// Profil B toy-explainer, Sami, 8 scene, 15 kalimat, 1080x1920.
// Riset: TWI = Tread Wear Indicator; sisa alur 1,6 mm = batas aman
// (Volvo Cars, Dunlop Indonesia, Bridgestone Indonesia, Auto2000);
// 4-6 tanda per ban (Toyota Astra). TIDAK dipakai: klaim batas hukum
// Indonesia (sumber menyebut 1,6 mm batas aman/standar, bukan pasal UU)
// dan angka aquaplaning/jarak rem tanpa sumber primer.
// DUNIA 3D DULU (aturan pasca-komplain slide 24 Nov): mobil GLB di jalan
// nyata; ban close-up 3D prosedural; cutaway S4 BERDIRI di pinggir jalan
// sebagai papan display di dalam dunia 3D (bukan scene flat fullscreen).
// PAKET UPGRADE ANTIGRAVITY: ambient 0.28 + hemisphere 0.55 + warm sun
// 1.45 + cool rim 0.45 + fog + sky dome; fake AO; CanvasTexture
// prosedural (aspal, beton, rumput); font woff2 via EditorialPrimitives;
// GLB lingkungan (car, house, streetlamp); kamera ganti sudut tiap
// 3-6 detik + micro-handheld breathing; easing + secondary motion.
// Ban close-up = ban prosedural (bukan GLB): posisi tonjolan TWI dan
// segitiga di dinding ban diketahui persis (bukan tebakan bound GLB).
// Pelajaran ban-botak S5: ban DIAM (spin 0) saat close-up inspeksi —
// marker/callout tidak boleh ikut putaran ban.

// ================= Palette (Profil B siang, terang) =================
const SKY = "#BFD9E8";
const SKY_TOP = "#8FBEDD";
const SKY_HORIZON = "#F2EFE8";
const TYRE = "#3A3A3A";
const TYRE_TREAD = "#404040";
const RIM = "#B8BEC4";
const WATER = "#3FA9F5";
const AMBER = "#FFB300";
const INK = "#101418";
const TREE_GREEN = "#7FA86B";
const TRUNK = "#8A6F4D";
const BOARD_BG = "#F2EFE8";

const SHADOW = "0 4px 14px rgba(0,0,0,0.85)";

// ================= Posisi dunia (jalan lurus sumbu Z) =================
// Mobil hero GLB parkir di lajur kanan (x 2.2), yaw PI/2 (profil,
// sisi kanan menghadap kamera di +Z). Depan GLB = +Z lokal.
const HERO_CAR: [number, number, number] = [2.2, 0, -16];
const HERO_YAW = Math.PI / 2;
// Ban hero prosedural (close-up S2/S3/S5): berdiri di jalan, dinding
// ban menghadap kamera (+Z). Pusat y = jari-jari luar 1.11.
const TYRE_POS: [number, number, number] = [0, 1.11, -10];
const TYRE_R = 0.85;
const TYRE_TUBE = 0.26;
// Tonjolan TWI di sudut 120 derajat dari atas (jam 5): x +0.88, y -0.51
// relatif pusat ban -> dunia [0.88, 0.60, -9.72] (muka dinding ban).
// Segitiga di dinding ban (S2): kiri-atas dinding ban.
// Papan cutaway S4: berdiri di pinggir jalan kanan.
const BOARD_POS: [number, number, number] = [3.4, 0, -14];
const BOARD_YAW = -0.28;

function pseudo(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ================= CanvasTexture prosedural =================
function makeAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#5A5E66";
  g.fillRect(0, 0, 256, 256);
  const rnd = seededRand(2024);
  for (let i = 0; i < 5200; i++) {
    const v = 70 + Math.floor(rnd() * 55);
    g.fillStyle = `rgba(${v},${v + 3},${v + 8},${0.25 + rnd() * 0.45})`;
    g.fillRect(rnd() * 256, rnd() * 256, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  g.strokeStyle = "rgba(30,32,38,0.5)";
  g.lineWidth = 1;
  for (let i = 0; i < 7; i++) {
    g.beginPath();
    let x = rnd() * 256;
    let y = rnd() * 256;
    g.moveTo(x, y);
    for (let k = 0; k < 5; k++) {
      x += (rnd() - 0.5) * 40;
      y += (rnd() - 0.5) * 40;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 24);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeConcreteTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#C9C4B8";
  g.fillRect(0, 0, 256, 256);
  const rnd = seededRand(777);
  for (let i = 0; i < 2600; i++) {
    const v = 170 + Math.floor(rnd() * 45);
    g.fillStyle = `rgba(${v},${v},${v - 6},${0.2 + rnd() * 0.4})`;
    g.fillRect(rnd() * 256, rnd() * 256, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  // sambungan beton
  g.strokeStyle = "rgba(120,115,105,0.6)";
  g.lineWidth = 2;
  g.strokeRect(4, 4, 248, 248);
  g.beginPath();
  g.moveTo(128, 0);
  g.lineTo(128, 256);
  g.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 24);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGrassTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#A8C69F";
  g.fillRect(0, 0, 256, 256);
  const rnd = seededRand(4242);
  for (let i = 0; i < 3600; i++) {
    const v = 130 + Math.floor(rnd() * 60);
    g.fillStyle = `rgba(${v - 40},${v},${v - 55},${0.25 + rnd() * 0.4})`;
    g.fillRect(rnd() * 256, rnd() * 256, 1 + rnd() * 2, 1 + rnd() * 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 20);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRadialShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, "rgba(0,0,0,0.55)");
  grad.addColorStop(0.6, "rgba(0,0,0,0.28)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSkyTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, SKY_TOP);
  grad.addColorStop(0.55, SKY);
  grad.addColorStop(0.85, SKY_HORIZON);
  grad.addColorStop(1, "#E8DCC8");
  g.fillStyle = grad;
  g.fillRect(0, 0, 16, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ================= Fake AO contact shadow =================
const FakeAO: React.FC<{
  position: [number, number, number];
  scale?: [number, number, number];
  opacity?: number;
}> = ({ position, scale = [1, 1, 1], opacity = 1 }) => {
  const tex = useMemo(() => makeRadialShadowTexture(), []);
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
      <planeGeometry args={[2, 2]} />
      <meshBasicMaterial
        map={tex}
        transparent
        opacity={opacity}
        depthWrite={false}
      />
    </mesh>
  );
};

// ================= Ink outline box =================
const InkBox: React.FC<{
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  rotation?: [number, number, number];
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  transparent?: boolean;
  opacity?: number;
}> = ({
  position,
  size,
  color,
  rotation = [0, 0, 0],
  roughness = 0.85,
  emissive,
  emissiveIntensity = 0,
  transparent = false,
  opacity = 1,
}) => {
  const { boxGeo, edgesGeo } = useMemo(() => {
    const boxGeo = new THREE.BoxGeometry(size[0], size[1], size[2]);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo, 25);
    return { boxGeo, edgesGeo };
  }, [size]);
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={boxGeo}>
        <meshStandardMaterial
          color={color}
          roughness={roughness}
          emissive={emissive ?? "#000000"}
          emissiveIntensity={emissive ? emissiveIntensity : 0}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial color={INK} transparent opacity={0.55} />
      </lineSegments>
    </group>
  );
};

// ================= Camera rig + micro-handheld breathing =================
const CameraRig: React.FC<{
  position: [number, number, number];
  target: [number, number, number];
  frame: number;
}> = ({ position, target, frame }) => {
  const camera = useThree((state) => state.camera);
  const bx = Math.sin(frame * 0.06) * 0.05;
  const by = Math.sin(frame * 0.06 + 1.3) * 0.05;
  camera.position.set(position[0] + bx, position[1] + by, position[2]);
  camera.lookAt(target[0], target[1], target[2]);
  return null;
};

// ================= Lighting rig siang (adaptasi Antigravity #2) =================
const LightingRig: React.FC = () => {
  const skyTex = useMemo(() => makeSkyTexture(), []);
  return (
    <>
      <color attach="background" args={[SKY]} />
      <fog attach="fog" args={[SKY, 40, 150]} />
      <mesh scale={[1, 1, 1]}>
        <sphereGeometry args={[150, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} fog={false} />
      </mesh>
      <ambientLight intensity={0.28} />
      <hemisphereLight args={["#DCEEFF", "#5A4E41", 0.55]} />
      <directionalLight position={[20, 30, 10]} intensity={1.45} color="#FFE3B3" />
      {/* fill dari arah kamera (audit R1): muka ban (+Z) nyaris hitam tanpa ini —
          matahari dari [20,30,10] hanya menyentuh muka depan ~0.27 */}
      <directionalLight position={[0, 4, 20]} intensity={0.8} color="#FFF5E0" />
      <directionalLight
        position={[-20, 15, -25]}
        intensity={0.45}
        color="#9DB8FF"
      />
    </>
  );
};

// ================= Ban hero prosedural (close-up S2/S3/S5) =================
// Torus di bidang XY (sumbu Z = ke kamera). Ban DIAM saat inspeksi
// (pelajaran ban-botak S5: marker tidak boleh ikut putaran).
// Blok tapak: 24 balok di sekeliling torus; tonjolan TWI amber di
// jam 5 (sudut 120 derajat dari atas); segitiga amber di dinding ban.
const TREAD_BLOCKS = 24;

const HeroTyre: React.FC<{
  showTriangle?: boolean;
  showBump?: boolean;
  bumpPulse?: number;
  worn?: boolean;
}> = ({ showTriangle = true, showBump = true, bumpPulse = 1, worn = false }) => {
  const treadH = worn ? 0.02 : 0.09; // ban botak: tapak rata setinggi tonjolan
  const triangleShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.22);
    s.lineTo(-0.2, -0.16);
    s.lineTo(0.2, -0.16);
    s.closePath();
    return s;
  }, []);
  return (
    <group position={TYRE_POS}>
      {/* badan ban */}
      <mesh>
        <torusGeometry args={[TYRE_R, TYRE_TUBE, 20, 48]} />
        <meshStandardMaterial color={TYRE} roughness={0.95} />
      </mesh>
      {/* dinding ban depan (disc, sumbu Z) */}
      <mesh position={[0, 0, TYRE_TUBE - 0.01]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[TYRE_R - 0.02, TYRE_R - 0.02, 0.06, 40]} />
        <meshStandardMaterial color="#454545" roughness={0.9} />
      </mesh>
      {/* pelek */}
      <mesh position={[0, 0, TYRE_TUBE + 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.48, 0.48, 0.08, 24]} />
        <meshStandardMaterial color={RIM} roughness={0.5} metalness={0.15} />
      </mesh>
      {/* 5 jari pelek */}
      {[0, 1, 2, 3, 4].map((k) => {
        const a = (k / 5) * Math.PI * 2;
        return (
          <mesh
            key={k}
            position={[Math.cos(a) * 0.26, Math.sin(a) * 0.26, TYRE_TUBE + 0.05]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.42, 0.09, 0.05]} />
            <meshStandardMaterial color="#8A919C" roughness={0.5} metalness={0.15} />
          </mesh>
        );
      })}
      {/* blok tapak di sekeliling (bidang lokal torus = XY) */}
      {Array.from({ length: TREAD_BLOCKS }, (_, i) => i).map((i) => {
        const a = (i / TREAD_BLOCKS) * Math.PI * 2;
        const r = TYRE_R + TYRE_TUBE - 0.02;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * r, Math.sin(a) * r, 0]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.22, treadH + 0.08, 0.56]} />
            <meshStandardMaterial color={TYRE_TREAD} roughness={0.95} />
          </mesh>
        );
      })}
      {/* segitiga amber di dinding ban (penanda TWI) */}
      {showTriangle && (
        <group position={[-0.48, 0.51, TYRE_TUBE + 0.03]}>
          <mesh>
            <shapeGeometry args={[triangleShape]} />
            <meshStandardMaterial
              color={AMBER}
              emissive={AMBER}
              emissiveIntensity={0.7}
              roughness={0.5}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}
      {/* tonjolan TWI amber di alur, jam 5 — TIDAK ikut putaran */}
      {showBump && (
        <group
          position={[0.88, -0.51, 0]}
          rotation={[0, 0, Math.PI / 3]}
        >
          <mesh>
            <boxGeometry args={[0.2, 0.14, 0.5]} />
            <meshStandardMaterial
              color={AMBER}
              emissive={AMBER}
              emissiveIntensity={0.9 * bumpPulse}
              roughness={0.5}
            />
          </mesh>
        </group>
      )}
      <FakeAO position={[0, -1.09, 0]} scale={[2.6, 1.4, 1]} opacity={0.85} />
    </group>
  );
};

// ================= Hujan (pelajaran ban-slick: strip rapat di volume kamera) =================
const Rain: React.FC<{
  center: [number, number, number];
  frame: number;
  count?: number;
  opacity?: number;
}> = ({ center, frame, count = 48, opacity = 0.55 }) => {
  const strips = useMemo(() => {
    const rnd = seededRand(99);
    return Array.from({ length: count }, (_, i) => ({
      x: (rnd() - 0.5) * 6,
      z: (rnd() - 0.5) * 5,
      y0: 1 + rnd() * 6,
      speed: 0.35 + rnd() * 0.25,
      phase: rnd() * 10,
    }));
  }, [count]);
  return (
    <group position={center}>
      {strips.map((s, i) => {
        // jatuh berulang: y turun dengan frame, wrap di 0..7
        const fall = ((s.y0 - frame * s.speed * 0.12 + s.phase) % 7 + 7) % 7;
        return (
          <mesh
            key={i}
            position={[s.x, fall, s.z]}
            rotation={[0, 0, 0.28]}
          >
            <boxGeometry args={[0.06, 0.45, 0.06]} />
            <meshBasicMaterial color="#EAF6FF" transparent opacity={opacity} />
          </mesh>
        );
      })}
    </group>
  );
};

// ================= Papan cutaway S4 (diagram DI DALAM dunia 3D) =================
// Papan display berdiri di pinggir jalan: panel kiri "BAN BARU" (alur
// dalam, air mengalir lewat alur), panel kanan "BAN BOTAK" (tapak rata
// setinggi garis amber 1,6 mm, air menumpuk di atas). Mobil GLB + jalan
// tetap terlihat di belakang papan.
const CutawayBoard: React.FC<{ frame: number; local: number }> = ({
  frame,
  local,
}) => {
  // tetes air mengalir di alur panel kiri: y turun dengan frame (wrap)
  const dropY = (phase: number) => {
    const v = 2.6 - ((local * 0.045 + phase) % 2.4);
    return v;
  };
  return (
    <group position={BOARD_POS} rotation={[0, BOARD_YAW, 0]}>
      {/* tiang + kaki */}
      <InkBox position={[-2.2, 1.1, 0]} size={[0.18, 2.2, 0.18]} color={TRUNK} />
      <InkBox position={[2.2, 1.1, 0]} size={[0.18, 2.2, 0.18]} color={TRUNK} />
      {/* badan papan */}
      <InkBox
        position={[0, 2.6, 0]}
        size={[5.4, 3.4, 0.16]}
        color={BOARD_BG}
        roughness={0.9}
      />
      {/* bingkai papan (audit R1: muka papan krem polos tanpa definisi) */}
      <InkBox position={[0, 4.34, 0.1]} size={[5.5, 0.1, 0.06]} color="#8A7D6B" />
      <InkBox position={[0, 0.86, 0.1]} size={[5.5, 0.1, 0.06]} color="#8A7D6B" />
      <InkBox position={[-2.74, 2.6, 0.1]} size={[0.1, 3.58, 0.06]} color="#8A7D6B" />
      <InkBox position={[2.74, 2.6, 0.1]} size={[0.1, 3.58, 0.06]} color="#8A7D6B" />
      {/* ---- panel kiri: BAN BARU, alur dalam ---- */}
      <group position={[-1.35, 2.6, 0.12]}>
        {/* penampang ban: 5 blok tapak tinggi */}
        {[-0.8, -0.4, 0, 0.4, 0.8].map((x, i) => (
          <InkBox
            key={i}
            position={[x, 0.5, 0]}
            size={[0.32, 1.1, 0.1]}
            color={TYRE_TREAD}
            roughness={0.95}
          />
        ))}
        {/* dasar alur */}
        <InkBox position={[0, -0.15, 0]} size={[2.2, 0.16, 0.1]} color={TYRE} />
        {/* tetes air mengalir di alur (3 alur) */}
        {[-0.6, -0.2, 0.2, 0.6].map((x, i) => (
          <mesh key={i} position={[x, dropY(i * 0.6) - 0.6, 0.08]}>
            <sphereGeometry args={[0.09, 10, 10]} />
            <meshStandardMaterial
              color={WATER}
              emissive={WATER}
              emissiveIntensity={0.5}
              roughness={0.2}
            />
          </mesh>
        ))}
        {/* garis amber: dasar alur = level TWI */}
        <mesh position={[0, -0.05, 0.1]}>
          <boxGeometry args={[2.2, 0.05, 0.02]} />
          <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={1} />
        </mesh>
      </group>
      {/* ---- panel kanan: BAN BOTAK, tapak rata ---- */}
      <group position={[1.35, 2.6, 0.12]}>
        {/* tapak rata (blok rendah) */}
        <InkBox position={[0, 0.42, 0]} size={[2.2, 0.94, 0.1]} color={TYRE_TREAD} />
        {/* garis amber 1,6 mm di permukaan tapak */}
        <mesh position={[0, 0.92, 0.1]}>
          <boxGeometry args={[2.2, 0.06, 0.02]} />
          <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={1.2} />
        </mesh>
        {/* genangan air di atas tapak */}
        <mesh position={[0, 1.05, 0.06]}>
          <boxGeometry args={[2.0, 0.18, 0.06]} />
          <meshStandardMaterial
            color={WATER}
            emissive={WATER}
            emissiveIntensity={0.4}
            transparent
            opacity={0.85}
            roughness={0.15}
          />
        </mesh>
        {/* tetes hujan memantul */}
        {[0, 1].map((i) => {
          const up = Math.sin(local * 0.25 + i * 2.1) * 0.22;
          return (
            <mesh key={i} position={[-0.6 + i * 1.2, 1.3 + Math.max(0, up), 0.08]}>
              <sphereGeometry args={[0.08, 10, 10]} />
              <meshStandardMaterial color={WATER} emissive={WATER} emissiveIntensity={0.5} />
            </mesh>
          );
        })}
      </group>
      {/* pembatas tengah */}
      <InkBox position={[0, 2.6, 0.1]} size={[0.08, 3.0, 0.06]} color={INK} />
      <FakeAO position={[0, 0.02, 0.6]} scale={[3.4, 1.2, 1]} opacity={0.7} />
    </group>
  );
};

// ================= Pohon prosedural (trees.glb TIDAK bisa dipakai) =================
const Tree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={[scale, scale, scale]}>
    <mesh position={[0, 0.6, 0]}>
      <cylinderGeometry args={[0.16, 0.22, 1.2, 10]} />
      <meshStandardMaterial color={TRUNK} roughness={1} />
    </mesh>
    <mesh position={[0, 1.7, 0]}>
      <coneGeometry args={[0.95, 1.9, 10]} />
      <meshStandardMaterial color={TREE_GREEN} roughness={0.95} />
    </mesh>
    <mesh position={[0, 2.7, 0]}>
      <coneGeometry args={[0.65, 1.3, 10]} />
      <meshStandardMaterial color="#8FBF7E" roughness={0.95} />
    </mesh>
    <FakeAO position={[0, 0.02, 0]} scale={[1.1, 1.1, 1]} opacity={0.7} />
  </group>
);

// ================= GLB lingkungan (pola cinta — fix invisible) =================
interface GlbModels {
  lamp?: THREE.Group;
  house?: THREE.Group;
  car?: THREE.Group;
}

// ---------- GLB: terang-kan material rumah (audit R1 — aslinya sangat gelap:
// Grey 0.087, DarkGrey 0.026 — rumah siang hari terlihat muram, melanggar
// palet terang Profil B). Pola brightenHouse dari CintaTanpaKataExplainer.
const brightenHouse = (scene: THREE.Group): void => {
  const REMAP: Record<string, string> = {
    Grey: "#A9B2BC",
    DarkGrey: "#4A525E",
    White: "#F2EFE8",
    Brown: "#9A7B52",
  };
  scene.traverse((o: THREE.Object3D) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    mats.forEach((mat: THREE.Material) => {
      const std = mat as THREE.MeshStandardMaterial;
      if (std && std.name && REMAP[std.name]) std.color.set(REMAP[std.name]);
      if (std) std.roughness = 0.85;
    });
  });
};

const normalizeHeight = (
  scene: THREE.Group,
  targetH: number,
  brighten?: (scene: THREE.Group) => void
): THREE.Group => {
  const box = new THREE.Box3().setFromObject(scene);
  const size = new THREE.Vector3();
  box.getSize(size);
  const center = new THREE.Vector3();
  box.getCenter(center);
  const scale = targetH / Math.max(size.y, 0.001);
  if (brighten) brighten(scene);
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

// ================= Dunia 3D =================
const LAMP_ZS = [-10, -22, -34, -46];
const HOUSE_SPOTS: [number, number][] = [
  [-13, -28],
  [14, -30],
  [-14, -44],
  [13, -46],
];
const TREE_SPOTS: [number, number, number][] = [
  [-7.5, -14, 1.1],
  [7.8, -20, 0.9],
  [-7.6, -34, 1.2],
  [7.7, -40, 1.0],
  [-7.4, -50, 0.95],
];

const Scene: React.FC<{
  scene: number;
  local: number;
  frame: number;
  models: GlbModels | null;
}> = ({ scene, local, frame, models }) => {
  const asphaltTex = useMemo(() => makeAsphaltTexture(), []);
  const concreteTex = useMemo(() => makeConcreteTexture(), []);
  const grassTex = useMemo(() => makeGrassTexture(), []);
  const bumpPulse = 0.85 + 0.15 * Math.sin(frame * 0.12);
  const carClone = useMemo(
    () => (models?.car ? models.car.clone() : null),
    [models]
  );
  const lampClones = useMemo(
    () => (models?.lamp ? LAMP_ZS.map(() => models.lamp!.clone()) : []),
    [models]
  );
  const houseClones = useMemo(
    () => (models?.house ? HOUSE_SPOTS.map(() => models.house!.clone()) : []),
    [models]
  );
  // awan bergerak pelan (secondary motion)
  const clouds = [0, 1, 2, 3].map((i) => ({
    x: -24 + i * 14 + Math.sin(frame * 0.004 + i * 1.7) * 2,
    y: 30 + pseudo(i * 3) * 6,
    z: -55 - pseudo(i * 5) * 20,
    s: 4 + pseudo(i * 7) * 3,
  }));

  return (
    <group>
      <LightingRig />
      {/* matahari */}
      <mesh position={[-28, 38, -70]}>
        <circleGeometry args={[4.2, 32]} />
        <meshBasicMaterial color="#FFF3D6" fog={false} />
      </mesh>
      {/* awan */}
      {clouds.map((c, i) => (
        <group key={i} position={[c.x, c.y, c.z]} scale={[c.s, c.s * 0.36, 1]}>
          <mesh>
            <sphereGeometry args={[1, 16, 12]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={0.9} fog={false} />
          </mesh>
        </group>
      ))}
      {/* skyline jauh */}
      {[
        [-16, 6, -58],
        [-8, 9, -62],
        [2, 7, -60],
        [10, 11, -63],
        [18, 6, -58],
      ].map(([x, h, z], i) => (
        <InkBox
          key={i}
          position={[x, h / 2, z]}
          size={[7, h, 4]}
          color="#8FA3B8"
          roughness={1}
        />
      ))}
      {/* tanah rumput */}
      <mesh position={[0, -0.02, -30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[70, 100]} />
        <meshStandardMaterial map={grassTex} roughness={1} />
      </mesh>
      {/* trotoar */}
      <mesh position={[-6.8, 0.02, -30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.6, 100]} />
        <meshStandardMaterial map={concreteTex} roughness={1} />
      </mesh>
      <mesh position={[6.8, 0.02, -30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.6, 100]} />
        <meshStandardMaterial map={concreteTex} roughness={1} />
      </mesh>
      {/* jalan aspal */}
      <mesh position={[0, 0.04, -30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 100]} />
        <meshStandardMaterial map={asphaltTex} roughness={0.95} />
      </mesh>
      {/* marka tengah (putus-putus) + tepi */}
      {Array.from({ length: 30 }, (_, i) => i).map((i) => {
        const z = 8 - i * 3;
        return (
          <mesh key={i} position={[-0.95, 0.06, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.18, 1.5]} />
            <meshStandardMaterial color="#E8E4D8" roughness={0.8} />
          </mesh>
        );
      })}
      {([-4.7, 4.7] as const).map((x) => (
        <mesh key={x} position={[x, 0.06, -30]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.14, 100]} />
          <meshStandardMaterial color="#8A8F98" roughness={0.8} />
        </mesh>
      ))}
      {/* lampu jalan GLB */}
      {lampClones.map((lamp, i) => (
        <primitive
          key={i}
          object={lamp}
          position={[i % 2 === 0 ? -5.4 : 5.4, 0, LAMP_ZS[i]]}
          rotation={[0, i % 2 === 0 ? 0.4 : -0.4, 0]}
        />
      ))}
      {/* rumah GLB */}
      {houseClones.map((house, i) => (
        <primitive
          key={i}
          object={house}
          position={[HOUSE_SPOTS[i][0], 0, HOUSE_SPOTS[i][1]]}
          rotation={[0, pseudo(i) * 0.6 - 0.3, 0]}
        />
      ))}
      {/* pohon prosedural */}
      {TREE_SPOTS.map(([x, z, s], i) => (
        <Tree key={i} position={[x, 0, z]} scale={s} />
      ))}

      {/* ======== per-scene ======== */}
      {scene === 0 && (
        <>
          {/* S1 hook: mobil hero GLB parkir di jalan */}
          {carClone && (
            <primitive object={carClone} position={HERO_CAR} rotation={[0, HERO_YAW, 0]} />
          )}
          <FakeAO position={[HERO_CAR[0], 0.02, HERO_CAR[2]]} scale={[3.0, 2.6, 1]} opacity={0.85} />
        </>
      )}
      {scene === 1 && (
        <>
          {/* S2: ban hero close-up, segitiga di dinding ban */}
          <HeroTyre showTriangle showBump bumpPulse={bumpPulse} />
        </>
      )}
      {scene === 2 && (
        <>
          {/* S3: makro tonjolan TWI, ban diam */}
          <HeroTyre showTriangle={false} showBump bumpPulse={bumpPulse} />
        </>
      )}
      {scene === 3 && (
        <>
          {/* S4: papan cutaway di pinggir jalan, mobil GLB di belakang */}
          <CutawayBoard frame={frame} local={local} />
          {carClone && (
            <primitive object={carClone} position={[-1.5, 0, -20]} rotation={[0, HERO_YAW, 0]} />
          )}
          <FakeAO position={[-1.5, 0.02, -20]} scale={[3.0, 2.6, 1]} opacity={0.85} />
        </>
      )}
      {scene === 4 && (
        <>
          {/* S5: hujan ringan, ban hero + genangan */}
          <HeroTyre showTriangle showBump bumpPulse={bumpPulse} />
          <Rain center={[0, 0, -10]} frame={frame} />
          {/* genangan di bawah ban — bundar (audit R1: bidang kotak terbaca
              seperti "karpet biru", tepi lurusnya kentara) */}
          <mesh position={[0, 0.07, -9.2]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.7, 40]} />
            <meshStandardMaterial
              color={WATER}
              transparent
              opacity={0.4}
              roughness={0.1}
            />
          </mesh>
        </>
      )}
      {scene === 5 && (
        <>
          {/* S6: mobil hero wide, hujan berhenti */}
          {carClone && (
            <primitive object={carClone} position={HERO_CAR} rotation={[0, HERO_YAW, 0]} />
          )}
          <FakeAO position={[HERO_CAR[0], 0.02, HERO_CAR[2]]} scale={[3.0, 2.6, 1]} opacity={0.85} />
        </>
      )}
      {scene === 6 && (
        <>
          {/* S7: orbit keliling mobil, checklist 4 ban */}
          {carClone && (
            <primitive object={carClone} position={HERO_CAR} rotation={[0, HERO_YAW, 0]} />
          )}
          <FakeAO position={[HERO_CAR[0], 0.02, HERO_CAR[2]]} scale={[3.0, 2.6, 1]} opacity={0.85} />
        </>
      )}
      {scene === 7 && (
        <>
          {/* S8: penutup, hujan deras, mobil wide */}
          {carClone && (
            <primitive object={carClone} position={HERO_CAR} rotation={[0, HERO_YAW, 0]} />
          )}
          <FakeAO position={[HERO_CAR[0], 0.02, HERO_CAR[2]]} scale={[3.0, 2.6, 1]} opacity={0.85} />
          <Rain center={[2.2, 0, -16]} frame={frame} count={64} />
        </>
      )}
    </group>
  );
};

// ================= Kamera: keyframes per scene =================
// Ganti sudut tiap 3-6 detik (aturan 2): tiap scene punya 2-4 keyframe,
// diinterpolasi dengan easing bezier (orbit kontinu, bukan hard-cut).
type CamKey = {
  t: number;
  pos: [number, number, number];
  tgt: [number, number, number];
};

const camInterp = (
  keys: CamKey[],
  u: number
): { pos: [number, number, number]; tgt: [number, number, number] } => {
  const e = Easing.bezier(0.76, 0, 0.24, 1);
  let i = 0;
  while (i < keys.length - 2 && u >= keys[i + 1].t) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const seg = interpolate(u, [a.t, b.t], [0, 1], {
    easing: e,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lerp = (p: number, q: number) => p + (q - p) * seg;
  return {
    pos: [
      lerp(a.pos[0], b.pos[0]),
      lerp(a.pos[1], b.pos[1]),
      lerp(a.pos[2], b.pos[2]),
    ],
    tgt: [
      lerp(a.tgt[0], b.tgt[0]),
      lerp(a.tgt[1], b.tgt[1]),
      lerp(a.tgt[2], b.tgt[2]),
    ],
  };
};

const CAM_KEYS: CamKey[][] = [
  // S1 hook: wide mobil GLB, push-in + orbit ke roda depan.
  [
    { t: 0, pos: [-4.5, 2.2, 2.0], tgt: [2.2, 1.0, -16] },
    { t: 0.5, pos: [-3.0, 1.9, -0.5], tgt: [2.2, 0.95, -16] },
    { t: 1, pos: [-1.5, 1.6, -4.0], tgt: [2.2, 0.9, -16] },
  ],
  // S2 dinding ban: push-in LEMBUT ke segitiga (audit R1 — kamera lama
  // bergerak jauh, segitiga bergeser ~140px selama scene sehingga dot
  // statis meleset di ujung; dan frame akhir jarak 4.03 membuat ban
  // terpotong kiri-kanan di frame portrait. Jarak akhir kini 5.05.)
  [
    { t: 0, pos: [1.6, 1.8, -4.2], tgt: [-0.2, 1.3, -10] },
    { t: 0.5, pos: [1.0, 1.65, -4.6], tgt: [-0.25, 1.35, -10] },
    { t: 1, pos: [0.6, 1.55, -5.0], tgt: [-0.3, 1.4, -10] },
  ],
  // S3 makro tonjolan: ditarik mundur (audit R1 — jarak 3.6 membuat ban
  // memenuhi frame dan terpotong berat; tonjolan tetap di tengah).
  [
    { t: 0, pos: [2.0, 1.2, -5.6], tgt: [0.88, 0.6, -10] },
    { t: 1, pos: [1.7, 1.0, -6.3], tgt: [0.88, 0.6, -10] },
  ],
  // S4 papan cutaway: orbit dari kanan ke kiri.
  [
    { t: 0, pos: [6.5, 3.4, -3.5], tgt: [3.4, 2.4, -14] },
    { t: 0.5, pos: [4.5, 3.0, -4.2], tgt: [3.4, 2.5, -14] },
    { t: 1, pos: [0.5, 2.6, -4.5], tgt: [3.4, 2.4, -14] },
  ],
  // S5 hujan: orbit DIPERKECIL (audit R1 — orbit lama menggeser tonjolan
  // ~200px selama scene sehingga dot statis meleset jauh di akhir).
  [
    { t: 0, pos: [2.5, 1.8, -4.0], tgt: [0, 1.0, -10] },
    { t: 1, pos: [1.6, 1.55, -4.5], tgt: [0, 0.9, -10] },
  ],
  // S6 batas aman: wide, mundur lebar.
  [
    { t: 0, pos: [-5.5, 3.4, 4.5], tgt: [2.2, 1.0, -16] },
    { t: 1, pos: [-3.5, 2.8, 2.5], tgt: [2.2, 1.0, -16] },
  ],
  // S7 checklist: orbit keliling mobil.
  [
    { t: 0, pos: [6.5, 2.6, -8], tgt: [2.2, 1.0, -16] },
    { t: 0.5, pos: [2.2, 2.2, -6.5], tgt: [2.2, 1.0, -16] },
    { t: 1, pos: [-2.0, 2.2, -8.5], tgt: [2.2, 1.0, -16] },
  ],
  // S8 penutup: rendah lalu wide.
  [
    { t: 0, pos: [4.5, 2.6, 2.0], tgt: [2.2, 1.0, -16] },
    { t: 0.5, pos: [3.0, 1.8, -2.0], tgt: [2.2, 1.0, -16] },
    { t: 1, pos: [0.5, 1.6, -6.0], tgt: [2.2, 1.0, -16] },
  ],
];

// ================= Overlay DOM =================
const Headline: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 170,
      left: 70,
      right: 70,
      textAlign: "center",
    }}
  >
    <MaskedKineticLine
      words={["SEGITIGA", "KECIL", "DI", "BAN"]}
      fontSize={84}
      color="#FFFFFF"
      accentWord="BAN"
      accentColor={AMBER}
      align="center"
    />
    <div
      style={{
        fontFamily: EDITORIAL_FONTS.sans,
        fontSize: 44,
        fontWeight: 700,
        color: "#FFFFFF",
        lineHeight: 1.25,
        marginTop: 18,
        textShadow: SHADOW,
      }}
    >
      Segitiga kecil ini selamatkan nyawa lo
    </div>
  </div>
);

// SUBTITLES per KALIMAT. start = frame global dari timestamp VO asli
// (ffprobe 48.384 dtk + faster-whisper tiny word timestamps, 2026-11-30).
// BUKAN estimasi jumlah kata.
const SUBS: { text: string; highlight: string; start: number }[] = [
  { text: "Segitiga kecil ini selamatkan nyawa lo.", highlight: "nyawa", start: 0 },
  { text: "Itu tanda TWI di dinding ban mobil.", highlight: "TWI", start: 108 },
  { text: "TWI itu Tread Wear Indicator, penanda aus.", highlight: "aus", start: 208 },
  { text: "Di bawah segitiga ada tonjolan karet kecil.", highlight: "tonjolan", start: 362 },
  { text: "Tonjolannya cuma setinggi 1,6 milimeter.", highlight: "1,6", start: 461 },
  { text: "Ban baru alurnya dalam, air cepat dibuang.", highlight: "dalam", start: 556 },
  { text: "Makin botak, alur makin dangkal, air menumpuk.", highlight: "menumpuk", start: 677 },
  { text: "Kalau tapak sudah rata dengan tonjolan itu,", highlight: "rata", start: 810 },
  { text: "artinya sisa alur tinggal 1,6 milimeter.", highlight: "1,6", start: 885 },
  { text: "Itu batas aman, ban harus segera diganti.", highlight: "aman", start: 993 },
  { text: "Setiap ban punya empat sampai enam tanda.", highlight: "enam", start: 1092 },
  { text: "Cek keempat ban, jangan cuma satu.", highlight: "keempat", start: 1179 },
  { text: "Jangan tunggu sampai licin pas hujan.", highlight: "licin", start: 1245 },
  { text: "Cek sekarang, cari segitiga di ban lo.", highlight: "segitiga", start: 1317 },
  { text: "Ban mobil lo masih aman?", highlight: "aman", start: 1388 },
];

const Subtitle: React.FC<{ frame: number }> = ({ frame }) => {
  let active = SUBS[0];
  for (const s of SUBS) {
    if (frame >= s.start) active = s;
    else break;
  }
  const { text, highlight } = active;
  const local = frame - active.start;
  const words = text.split(" ");
  return (
    <div
      style={{
        position: "absolute",
        bottom: 380,
        left: 70,
        right: 70,
        textAlign: "center",
        fontFamily: EDITORIAL_FONTS.sans,
        fontSize: 44,
        fontWeight: 700,
        lineHeight: 1.35,
        color: "#FFFFFF",
        textShadow: SHADOW,
      }}
    >
      <span
        style={{
          display: "inline-block",
          backgroundColor: "rgba(0,0,0,0.55)",
          padding: "10px 28px",
          borderRadius: 18,
        }}
      >
        {words.map((w, i) => {
          const clean = w.toLowerCase().replace(/[^a-z0-9°–-]/g, "");
          const isMatch =
            clean === highlight.toLowerCase().replace(/[^a-z0-9°–-]/g, "");
          const opacity = interpolate(local, [i * 3, i * 3 + 8], [0, 1], {
            easing: Easing.out(Easing.quad),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <span key={i} style={{ opacity, color: isMatch ? AMBER : "#FFFFFF" }}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </span>
    </div>
  );
};

const BigNumber: React.FC<{
  value: string;
  caption: string;
  top?: number;
  local: number;
  fontSize?: number;
}> = ({ value, caption, top = 480, local, fontSize = 110 }) => {
  const scale = interpolate(local, [0, 12], [0.6, 1], {
    easing: Easing.out(Easing.back(1.7)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(local, [0, 6], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Pill gelap di belakang angka+caption (audit R1: "1,6 MM" di atas atap
  // rumah terang / langit membuat ujung caption putih kontras rendah).
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        right: 70,
        textAlign: "center",
        scale,
        opacity,
      }}
    >
      <div
        style={{
          display: "inline-block",
          backgroundColor: "rgba(0,0,0,0.5)",
          padding: "14px 34px 18px",
          borderRadius: 18,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize,
            fontWeight: 800,
            color: AMBER,
            lineHeight: 1,
            textShadow: SHADOW,
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            fontWeight: 700,
            color: "#FFFFFF",
            marginTop: 10,
            textShadow: SHADOW,
          }}
        >
          {caption}
        </div>
      </div>
    </div>
  );
};

// Callout: titik amber di objek + garis tipis ke label.
// Posisi dot/label diukur dari still (bukan tebak) — lihat checkpoint.
const Callout: React.FC<{
  dotX: number;
  dotY: number;
  labelX: number;
  labelY: number;
  label: string;
  local: number;
}> = ({ dotX, dotY, labelX, labelY, label, local }) => {
  const opacity = interpolate(local, [6, 14], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dx = labelX - dotX;
  const dy = labelY - dotY;
  const len = Math.sqrt(dx * dx + dy * dy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <div
        style={{
          position: "absolute",
          left: dotX - 7,
          top: dotY - 7,
          width: 14,
          height: 14,
          borderRadius: "50%",
          backgroundColor: AMBER,
          border: "2px solid #FFFFFF",
          boxShadow: "0 2px 8px rgba(0,0,0,0.6)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: dotX,
          top: dotY,
          width: len,
          height: 2,
          backgroundColor: AMBER,
          transformOrigin: "0 50%",
          transform: `rotate(${angle}deg)`,
          boxShadow: "0 1px 4px rgba(0,0,0,0.6)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: labelX - 10,
          top: labelY - 24,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 32,
          fontWeight: 700,
          color: "#FFFFFF",
          backgroundColor: "rgba(0,0,0,0.6)",
          padding: "8px 18px",
          borderRadius: 12,
          whiteSpace: "nowrap",
          textShadow: SHADOW,
        }}
      >
        {label}
      </div>
    </div>
  );
};

const SourceLine: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: 300,
      left: 70,
      right: 70,
      textAlign: "center",
      fontFamily: EDITORIAL_FONTS.sans,
      fontSize: 26,
      fontWeight: 700,
      color: "#FFFFFF",
      textShadow: SHADOW,
    }}
  >
    Sumber: Volvo Cars · Dunlop · Bridgestone · Auto2000
  </div>
);

const WatermarkText: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 48,
      right: 48,
      fontFamily: EDITORIAL_FONTS.sans,
      fontSize: 24,
      fontWeight: 700,
      color: "#FFFFFF",
      textShadow: SHADOW,
    }}
  >
    Nur Maya
  </div>
);

// ================= Scene / kamera =================
// RETIME FINAL dari VO asli (ffprobe 48.384 dtk, 1452f @30fps;
// kalimat dari faster-whisper tiny word timestamps, 2026-11-30).
// Scene: S1 hook (k1-k2), S2 dinding ban (k3-k4), S3 tonjolan (k5),
// S4 cutaway (k6-k7), S5 hujan (k8-k9), S6 batas aman (k10),
// S7 checklist (k11-k12), S8 penutup (k13-k15).
// Ucapan terakhir berakhir 48.04 dtk — TIDAK ADA tail tak bernaskah.
export const TOTAL_FRAMES = 1452;

const SCENE_BOUNDS = [0, 208, 461, 556, 810, 993, 1092, 1245, 1452];

export const TwiBanMobilExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  void fps;
  useEditorialFonts();

  const [models, setModels] = useState<GlbModels | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB models twi-ban-mobil"));
  useEffect(() => {
    let cancelled = false;
    const jobs: [keyof GlbModels, string, number][] = [
      ["lamp", "models/streetlamp/street-light.glb", 4.5],
      ["house", "models/house/house.glb", 7],
      ["car", "models/car/car.glb", 1.5],
    ];
    const results: GlbModels = {};
    let done = 0;
    const loader = new GLTFLoader();
    jobs.forEach(([key, url, h]) => {
      loader.load(
        staticFile(url),
        (g: { scene: THREE.Group }) => {
          if (cancelled) return;
          results[key] = normalizeHeight(
            g.scene,
            h,
            key === "house" ? brightenHouse : undefined
          );
          done += 1;
          if (done === jobs.length) {
            setModels(results);
            setTimeout(() => continueRender(handle), 3000);
          }
        },
        undefined,
        () => {
          if (cancelled) return;
          done += 1;
          if (done === jobs.length) {
            setModels(results);
            setTimeout(() => continueRender(handle), 3000);
          }
        }
      );
    });
    return () => {
      cancelled = true;
    };
  }, [handle]);

  let scene = 0;
  for (let i = 0; i < 8; i++) {
    if (frame >= SCENE_BOUNDS[i] && frame < SCENE_BOUNDS[i + 1]) {
      scene = i;
      break;
    }
  }
  const sceneLen = SCENE_BOUNDS[scene + 1] - SCENE_BOUNDS[scene];
  const local = frame - SCENE_BOUNDS[scene];
  const u = sceneLen > 1 ? local / (sceneLen - 1) : 0;
  const { pos: camPos, tgt: camTarget } = camInterp(CAM_KEYS[scene], u);

  return (
    <AbsoluteFill style={{ backgroundColor: SKY }}>
      <ThreeCanvas
        width={1080}
        height={1920}
        camera={{ fov: 50, near: 0.1, far: 600, position: [0, 5, 12] }}
      >
        <Scene scene={scene} local={local} frame={frame} models={models} />
        <CameraRig position={camPos} target={camTarget} frame={frame} />
      </ThreeCanvas>
      {scene === 0 && <Headline />}
      <Subtitle frame={frame} />
      {scene === 0 && (
        <BigNumber
          value="1,6 MM"
          caption="batas aman sisa alur ban"
          top={660}
          local={local}
        />
      )}
      {scene === 1 && (
        <Callout
          dotX={440}
          dotY={835}
          labelX={580}
          labelY={650}
          label="SEGITIGA = TANDA TWI"
          local={local}
        />
      )}
      {scene === 2 && (
        <>
          <Callout
            dotX={540}
            dotY={960}
            labelX={420}
            labelY={880}
            label="TONJOLAN TWI"
            local={local}
          />
          <BigNumber
            value="1,6 MM"
            caption="tinggi tonjolan di dalam alur"
            top={520}
            local={local}
          />
        </>
      )}
      {scene === 3 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 420,
              left: 70,
              width: 440,
              textAlign: "center",
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 40,
              fontWeight: 700,
              color: "#FFFFFF",
              backgroundColor: "rgba(0,0,0,0.55)",
              padding: "10px 0",
              borderRadius: 12,
              textShadow: SHADOW,
            }}
          >
            BAN BARU
          </div>
          <div
            style={{
              position: "absolute",
              top: 420,
              right: 70,
              width: 440,
              textAlign: "center",
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 40,
              fontWeight: 700,
              color: "#FFFFFF",
              backgroundColor: "rgba(0,0,0,0.55)",
              padding: "10px 0",
              borderRadius: 12,
              textShadow: SHADOW,
            }}
          >
            BAN BOTAK
          </div>
          <div
            style={{
              position: "absolute",
              top: 1180,
              left: 70,
              width: 440,
              textAlign: "center",
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              fontWeight: 700,
              color: "#FFFFFF",
              backgroundColor: "rgba(0,0,0,0.55)",
              padding: "8px 0",
              borderRadius: 12,
              textShadow: SHADOW,
            }}
          >
            Air dibuang lewat alur
          </div>
          <div
            style={{
              position: "absolute",
              top: 1180,
              right: 70,
              width: 440,
              textAlign: "center",
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              fontWeight: 700,
              color: "#FFFFFF",
              backgroundColor: "rgba(0,0,0,0.55)",
              padding: "8px 0",
              borderRadius: 12,
              textShadow: SHADOW,
            }}
          >
            Air menumpuk, grip hilang
          </div>
        </>
      )}
      {scene === 4 && (
        <Callout
          dotX={780}
          dotY={1130}
          labelX={420}
          labelY={880}
          label="TAPAK RATA = 1,6 MM"
          local={local}
        />
      )}
      {scene === 5 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 480,
              left: 70,
              right: 70,
              textAlign: "center",
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 64,
              fontWeight: 800,
              color: "#FFFFFF",
              textShadow: SHADOW,
            }}
          >
            ITU BATAS AMAN
          </div>
          <BigNumber
            value="1,6 MM"
            caption="sisa alur — ban harus segera diganti"
            top={580}
            local={local}
          />
        </>
      )}
      {scene === 6 && (
        <div
          style={{
            position: "absolute",
            top: 480,
            left: 70,
            right: 70,
            textAlign: "center",
            backgroundColor: "rgba(0,0,0,0.45)",
            padding: "24px 20px",
            borderRadius: 20,
          }}
        >
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 72,
              fontWeight: 800,
              color: "#FFFFFF",
              textShadow: SHADOW,
            }}
          >
            CEK KEEMPAT BAN
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 28,
              marginTop: 30,
            }}
          >
            {[0, 1, 2, 3].map((i) => {
              const on = local >= 20 + i * 28;
              return (
                <div
                  key={i}
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    backgroundColor: on ? AMBER : "rgba(255,255,255,0.35)",
                    border: "3px solid #FFFFFF",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.6)",
                  }}
                />
              );
            })}
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 34,
              fontWeight: 700,
              color: "#FFFFFF",
              marginTop: 24,
              textShadow: SHADOW,
            }}
          >
            Jangan cuma satu
          </div>
        </div>
      )}
      {scene === 7 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 500,
              left: 70,
              right: 70,
              textAlign: "center",
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 58,
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.3,
              backgroundColor: "rgba(0,0,0,0.4)",
              padding: "14px 28px",
              borderRadius: 16,
              textShadow: SHADOW,
            }}
          >
            Ban mobil lo masih aman?
          </div>
          <SourceLine />
        </>
      )}
      <WatermarkText />

      {/* ======== Audio (VO + BGM + SFX, deterministik) ======== */}
      <Audio src={staticFile("audio/twi-ban-mobil/vo_sami.mp3")} volume={1} />
      <Audio src={staticFile("audio/sudut-ganjil/bgm_chill.mp3")} volume={0.15} />
      {SCENE_BOUNDS.slice(0, 8).map((f) => (
        <Sequence key={`whoosh-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.5} />
        </Sequence>
      ))}
      <Sequence from={SCENE_BOUNDS[2]} durationInFrames={5}>
        <Audio src={staticFile("audio/jarvis-sage/sfx_digital_chirp.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={SCENE_BOUNDS[5]} durationInFrames={5}>
        <Audio src={staticFile("audio/jarvis-sage/sfx_digital_chirp.wav")} volume={0.6} />
      </Sequence>
    </AbsoluteFill>
  );
};
