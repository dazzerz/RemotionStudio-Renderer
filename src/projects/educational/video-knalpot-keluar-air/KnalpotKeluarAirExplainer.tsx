// Knalpot Keluar Air Pagi Hari — Profil B toy-explainer (video 16 seri harian Maya).
// Naskah 17 kalimat VO, judul "KNALPOT KELUAR AIR PAGI". VO Piper lokal
// id_ID-news_tts-medium TANPA AI Studio; uji lafal lolos tanpa respelling.
// Timeline ./dialogue.ts dari durasi WAV asli; kata PROPOSIONAL per panjang
// kata (faster-whisper terblokir HF 403 — deviasi tercatat).
// GLB motor motorcycle-cartoony.glb (CC0) + rider prosedural; mesin/knalpot
// cutaway prosedural (tidak ada GLB-nya). Satu aksen amber/oranye hanya pada
// tetesan/api/callout. Slot Minggu 13 Des 2026 18:00 WIB.
import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, Audio, Easing, Sequence, continueRender, delayRender,
  interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DIALOGUE, TOTAL_FRAMES } from "./dialogue";

export const FPS = 30;
const AUDIO_DIR = "audio/knalpot-keluar-air";
// S1 L1-3 halaman pagi | S2 L4-5 cutaway mesin | S3 L6-7 cutaway knalpot dingin
// S4 L8-12 terdorong keluar->panas hilang | S5 L13-15 lubang kecil | S6 L16-17 jalan pagi
const SCENE_BOUNDS = [0, 275, 447, 616, 1030, 1275, 1482];

const SKY = "#C3D8E6";
const GRASS = "#93B48C";
const CREAM = "#EFE7D3";
const CONCRETE = "#AEB4B9";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const INK = "#23272E";
const WHITE = "#F7F4EC";
const STEEL = "#B9BDC2";
const WATER = "#7FC4E8";
const FONT = "Inter, Arial, sans-serif";
const SHADOW = "0 4px 14px rgba(0,0,0,0.85)";
const TEXT_SHADOW = "0 6px 18px rgba(0, 0, 0, 0.92)";

const hash01 = (n: number): number => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};
const easeIO = (t: number) => Easing.inOut(Easing.ease)(t);
const lerp3 = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] =>
  [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function makeAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#4A4F55"; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const v = hash01(i * 13.3);
    ctx.fillStyle = v > 0.5 ? "#5C6268" : "#3C4147";
    ctx.globalAlpha = 0.25 + v * 0.35;
    ctx.fillRect(hash01(i * 3.1) * 256, hash01(i * 7.7) * 256, 1 + v * 2, 1 + v * 2);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 2); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// GLB FIX: frustumCulled=false + DoubleSide (bug GLB Quaternius)
const normalizeHeight = (scene: THREE.Group, targetH: number): THREE.Group => {
  const box = new THREE.Box3().setFromObject(scene);
  const size = new THREE.Vector3(); box.getSize(size);
  const center = new THREE.Vector3(); box.getCenter(center);
  const scale = targetH / Math.max(size.y, 0.001);
  scene.traverse((o: THREE.Object3D) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.frustumCulled = false;
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      mats.forEach((mat: THREE.Material) => {
        const std = mat as THREE.MeshStandardMaterial;
        std.side = THREE.DoubleSide; std.metalness = 0;
      });
    }
  });
  const outer = new THREE.Group();
  scene.position.set(-center.x, -box.min.y, -center.z);
  outer.add(scene); outer.scale.setScalar(scale);
  return outer;
};

const CameraRig: React.FC<{ position: [number, number, number]; target: [number, number, number] }> =
  ({ position, target }) => {
    const camera = useThree((state) => state.camera);
    camera.position.set(position[0], position[1], position[2]);
    camera.lookAt(target[0], target[1], target[2]);
    return null;
  };

// Lighting Antigravity: ambient rendah + hemisphere + warm sun + cool rim + fog
const Lights: React.FC = () => (
  <>
    <ambientLight intensity={0.3} />
    <hemisphereLight args={["#EAF2F8", "#7E8A7A", 0.55]} />
    <directionalLight position={[6, 10, 7]} intensity={1.45} color="#FFF1D6" />
    <directionalLight position={[-6, 4, -6]} intensity={0.45} color="#BFD4E6" />
    <fog attach="fog" args={[SKY, 16, 38]} />
  </>
);

const ContactShadow: React.FC<{ x: number; z: number; r: number; o?: number; y?: number }> =
  ({ x, z, r, o = 0.28, y = 0.02 }) => (
    <mesh position={[x, y, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[r, 24]} />
      <meshBasicMaterial color="#1E242A" transparent opacity={o} />
    </mesh>
  );

const Tree: React.FC<{ x: number; z: number; s?: number; sway?: number }> =
  ({ x, z, s = 1, sway = 0 }) => (
    <group position={[x, 0, z]} rotation={[0, 0, Math.sin(sway * 0.05) * 0.02]}>
      <mesh position={[0, 0.7 * s, 0]}>
        <cylinderGeometry args={[0.09 * s, 0.13 * s, 1.4 * s, 8]} />
        <meshStandardMaterial color="#8A6F4D" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.85 * s, 0]}>
        <sphereGeometry args={[0.75 * s, 12, 10]} />
        <meshStandardMaterial color="#6E9E72" roughness={0.85} />
      </mesh>
      <mesh position={[0.35 * s, 1.45 * s, 0.15 * s]}>
        <sphereGeometry args={[0.5 * s, 12, 10]} />
        <meshStandardMaterial color="#5E8E64" roughness={0.85} />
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
      <meshStandardMaterial color="#FFF3C4" emissive="#FFD97A" emissiveIntensity={0.5} roughness={0.4} />
    </mesh>
  </group>
);

const DioramaBase: React.FC = () => (
  <>
    <mesh position={[0, -0.2, 0]}>
      <boxGeometry args={[8.4, 0.4, 4.4]} />
      <meshStandardMaterial color={CREAM} roughness={0.9} />
    </mesh>
    <ContactShadow x={0} z={0} r={3.0} o={0.18} />
  </>
);

const DioramaBackdrop: React.FC<{ local: number }> = ({ local }) => (
  <group>
    <mesh position={[0, -0.42, -6]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[40, 12]} />
      <meshStandardMaterial color="#9DB894" roughness={0.95} />
    </mesh>
    {([[-6.8, 3.2, "#C9BBA3"], [-2.6, 4.2, "#B7C4CE"], [2.2, 3.5, "#D3C6AC"], [6.6, 4.5, "#AFC0CC"]] as [number, number, string][]).map(([x, h, col], i) => (
      <group key={i} position={[x, -0.4, -7.5]}>
        <mesh position={[0, h / 2, 0]}>
          <boxGeometry args={[3.4, h, 2.2]} />
          <meshStandardMaterial color={col} roughness={0.95} />
        </mesh>
        {[0, 1].map((r) => [-0.95, 0, 0.95].map((cx) => (
          <mesh key={`${r}-${cx}`} position={[cx, 0.9 + r * 1.2, 1.12]}>
            <boxGeometry args={[0.55, 0.75, 0.06]} />
            <meshStandardMaterial color="#8FB4CC" roughness={0.3} />
          </mesh>
        )))}
      </group>
    ))}
    <Tree x={-4.9} z={-3.6} s={1.0} sway={local} />
    <Tree x={5.1} z={-3.4} s={0.9} sway={local + 40} />
    <LampPost x={-3.9} z={-2.4} />
  </group>
);

const Rider: React.FC<{ lean?: number }> = ({ lean = 0 }) => (
  <group position={[-0.15, 0, 0.4]} rotation={[0, 0, lean]}>
    <mesh position={[-0.12, 1.32, 0]} rotation={[0, 0, -0.42]}>
      <capsuleGeometry args={[0.3, 0.55, 6, 12]} />
      <meshStandardMaterial color="#3E7CB1" roughness={0.7} />
    </mesh>
    {[-0.3, 0.3].map((z) => (
      <mesh key={z} position={[0.32, 1.28, z]} rotation={[0, 0, 1.15]}>
        <capsuleGeometry args={[0.11, 0.62, 6, 10]} />
        <meshStandardMaterial color="#3E7CB1" roughness={0.7} />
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

// tetesan air jatuh berulang dari titik (x,y,z) ke lantai y=0.05
const Drips: React.FC<{ x: number; y: number; z: number; local: number; n?: number; speed?: number; size?: number }> =
  ({ x, y, z, local, n = 3, speed = 0.022, size = 0.07 }) => (
    <group>
      {Array.from({ length: n }).map((_, i) => {
        const pp = (local * speed + i / n) % 1;
        const yy = y - pp * pp * (y - 0.06);
        return (
          <mesh key={i} position={[x, yy, z]} scale={[0.8, 1.25, 0.8]}>
            <sphereGeometry args={[size, 10, 10]} />
            <meshStandardMaterial color={WATER} transparent opacity={0.95} roughness={0.1} />
          </mesh>
        );
      })}
      {/* genangan kecil + riak */}
      <mesh position={[x, 0.045, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.34, 24]} />
        <meshStandardMaterial color={WATER} transparent opacity={0.55} roughness={0.15} />
      </mesh>
      <mesh position={[x, 0.055, z]} rotation={[-Math.PI / 2, 0, 0]} scale={0.5 + ((local * speed) % 1) * 0.9}>
        <torusGeometry args={[0.3, 0.018, 6, 28]} />
        <meshBasicMaterial color="#D8EEF9" transparent opacity={0.8} />
      </mesh>
    </group>
  );

// kepulan uap putih tipis bergerak ke arah +x
const VaporPuffs: React.FC<{ x: number; y: number; z: number; local: number; n?: number; drift?: number; size?: number; opacity?: number }> =
  ({ x, y, z, local, n = 6, drift = 0.9, size = 0.16, opacity = 0.5 }) => (
    <group>
      {Array.from({ length: n }).map((_, i) => {
        const pp = (local * 0.018 + hash01(i * 3.9)) % 1;
        return (
          <mesh
            key={i}
            position={[x + pp * drift, y + pp * 0.35 + Math.sin(local * 0.2 + i * 2.1) * 0.04, z + (hash01(i * 7.3) - 0.5) * 0.18]}
            scale={0.6 + pp * 1.1}
          >
            <sphereGeometry args={[size, 10, 8]} />
            <meshStandardMaterial color="#FFFFFF" transparent opacity={opacity * (1 - pp * 0.75)} roughness={1} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );

interface SceneProps {
  frame: number; local: number; sceneLen: number;
  bike: THREE.Group | null;
  asphalt: THREE.CanvasTexture;
}

// S1: halaman rumah pagi, motor dipanaskan (diam, getar idle), tetesan dari knalpot
const MorningYardScene: React.FC<SceneProps> = ({ local, bike }) => {
  const vib = Math.sin(local * 1.4) * 0.008;
  return (
    <group>
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 28]} />
        <meshStandardMaterial color={GRASS} roughness={0.95} />
      </mesh>
      {/* lantai halaman beton */}
      <mesh position={[0, 0.01, 1.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 7.5]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.85} />
      </mesh>
      {/* rumah: dinding krem, atap, pintu, jendela menyala pagi */}
      <group position={[-1.6, 0, -4.9]}>
        <mesh position={[0, 2.0, 0]}>
          <boxGeometry args={[7.6, 4.0, 2.4]} />
          <meshStandardMaterial color="#E3D5B8" roughness={0.95} />
        </mesh>
        <mesh position={[0, 4.45, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[8.3, 0.9, 3.1]} />
          <meshStandardMaterial color="#9A6B52" roughness={0.9} />
        </mesh>
        <mesh position={[-2.2, 1.25, 1.22]}>
          <boxGeometry args={[1.15, 2.5, 0.08]} />
          <meshStandardMaterial color="#7A5C43" roughness={0.85} />
        </mesh>
        {[0.4, 2.5].map((cx) => (
          <mesh key={cx} position={[cx, 2.3, 1.22]}>
            <boxGeometry args={[1.25, 1.15, 0.08]} />
            <meshStandardMaterial color="#FFE9A8" emissive="#FFD97A" emissiveIntensity={0.35} roughness={0.3} />
          </mesh>
        ))}
      </group>
      <group position={[5.2, 0, -5.6]}>
        <mesh position={[0, 1.9, 0]}>
          <boxGeometry args={[3.6, 3.8, 2.4]} />
          <meshStandardMaterial color="#B7C4CE" roughness={0.95} />
        </mesh>
        {[0, 1].map((r) => [-0.95, 0, 0.95].map((cx) => (
          <mesh key={`${r}-${cx}`} position={[cx, 1.1 + r * 1.4, 1.22]}>
            <boxGeometry args={[0.55, 0.8, 0.06]} />
            <meshStandardMaterial color="#8FB4CC" roughness={0.3} />
          </mesh>
        )))}
      </group>
      {/* pagar halaman */}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={i} position={[-6.4 + i * 1.6, 0.5, 4.9]}>
          <boxGeometry args={[0.14, 1.0, 0.14]} />
          <meshStandardMaterial color="#8A6F4D" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.82, 4.9]}>
        <boxGeometry args={[13.4, 0.12, 0.08]} />
        <meshStandardMaterial color="#8A6F4D" roughness={0.9} />
      </mesh>
      {/* matahari pagi rendah */}
      <mesh position={[7.5, 5.6, -9]}>
        <sphereGeometry args={[0.85, 16, 12]} />
        <meshBasicMaterial color="#FFDF8A" />
      </mesh>
      <Tree x={-5.6} z={-2.6} s={1.05} sway={local} />
      <Tree x={6.0} z={-2.2} s={0.9} sway={local + 40} />
      {/* pot tanaman */}
      {[-3.4, 3.6].map((x) => (
        <group key={x} position={[x, 0, -1.4]}>
          <mesh position={[0, 0.26, 0]}>
            <cylinderGeometry args={[0.34, 0.26, 0.52, 12]} />
            <meshStandardMaterial color="#B07A55" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.78, 0]}>
            <sphereGeometry args={[0.42, 12, 10]} />
            <meshStandardMaterial color="#6E9E72" roughness={0.85} />
          </mesh>
        </group>
      ))}
      {bike && (
        <group position={[0.1, vib, 1.15]} rotation={[0, 0, 0.03]}>
          <group rotation={[0, -Math.PI / 2, 0]}>
            <primitive object={bike} />
            <mesh position={[0, 0.55, -1.2]}>
              <sphereGeometry args={[0.14, 10, 8]} />
              <meshBasicMaterial color="#FFE9A8" />
            </mesh>
            <mesh position={[0, 0.75, 1.15]}>
              <sphereGeometry args={[0.12, 10, 8]} />
              <meshStandardMaterial color="#7A3A3A" roughness={0.5} />
            </mesh>
          </group>
        </group>
      )}
      {/* knalpot prosedural di belakang bawah + tetesan + uap tipis */}
      <group position={[-1.05, 0.42, 1.55]} rotation={[0, 0, 0.1]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.17, 0.75, 6, 14]} />
          <meshStandardMaterial color={STEEL} roughness={0.35} />
        </mesh>
        <mesh position={[-0.52, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.11, 0.13, 0.16, 14]} />
          <meshStandardMaterial color="#3A3F45" roughness={0.6} />
        </mesh>
      </group>
      <Drips x={-1.62} y={0.42} z={1.55} local={local} n={3} size={0.065} />
      <VaporPuffs x={-1.75} y={0.5} z={1.55} local={local} n={5} drift={-0.8} size={0.13} opacity={0.42} />
      {/* ring amber penanda tetesan */}
      <mesh position={[-1.62, 0.42, 1.95]} scale={1 + Math.sin(local * 0.25) * 0.06}>
        <torusGeometry args={[0.42, 0.04, 8, 32]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
      <ContactShadow x={0.1} z={1.55} r={1.9} o={0.35} />
    </group>
  );
};

// S2: cutaway mesin — ruang bakar, piston, api, uap air terbentuk
const EngineCutScene: React.FC<SceneProps> = ({ local }) => {
  const pistonY = 2.15 + Math.sin(local * 0.55) * 0.34;
  const flame = 0.8 + Math.sin(local * 1.7) * 0.25;
  return (
    <group scale={0.92}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[5.2, 0.7, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {/* blok mesin */}
      <group position={[-0.95, 0, 0]}>
        <mesh position={[0, 1.55, 0]}>
          <boxGeometry args={[2.3, 1.7, 1.5]} />
          <meshStandardMaterial color="#8FA6B8" roughness={0.55} />
        </mesh>
        {/* sirip pendingin */}
        {[1.05, 1.45, 1.85, 2.25].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <boxGeometry args={[2.55, 0.1, 1.7]} />
            <meshStandardMaterial color="#7E96AC" roughness={0.6} />
          </mesh>
        ))}
        {/* ruang bakar terbuka di depan */}
        <mesh position={[0, 2.62, 0.45]}>
          <boxGeometry args={[1.5, 0.85, 0.9]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.62, 0.92]}>
          <boxGeometry args={[1.28, 0.66, 0.06]} />
          <meshStandardMaterial color="#2E3134" roughness={0.7} />
        </mesh>
        {/* api pembakaran (aksen oranye) */}
        <mesh position={[0, 2.66, 0.98]} scale={[flame, flame * 0.75, 0.5]}>
          <sphereGeometry args={[0.42, 14, 12]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.92} />
        </mesh>
        <mesh position={[0, 2.66, 1.02]} scale={[flame * 0.6, flame * 0.45, 0.4]}>
          <sphereGeometry args={[0.42, 14, 12]} />
          <meshBasicMaterial color="#FFD97A" transparent opacity={0.95} />
        </mesh>
        {/* piston naik-turun di bawah ruang bakar */}
        <mesh position={[0, pistonY - 0.55, 0.8]}>
          <cylinderGeometry args={[0.52, 0.52, 0.42, 20]} />
          <meshStandardMaterial color={STEEL} roughness={0.35} />
        </mesh>
        <mesh position={[0, pistonY - 1.05, 0.8]} rotation={[0, 0, Math.sin(local * 0.55) * 0.3]}>
          <boxGeometry args={[0.2, 0.85, 0.16]} />
          <meshStandardMaterial color="#98A0A8" roughness={0.45} />
        </mesh>
        {/* busi */}
        <mesh position={[0.45, 3.3, 0.45]} rotation={[0, 0, -0.35]}>
          <cylinderGeometry args={[0.09, 0.11, 0.55, 10]} />
          <meshStandardMaterial color={WHITE} roughness={0.5} />
        </mesh>
      </group>
      {/* pipa knalpot keluar ke kanan + uap air */}
      <mesh position={[1.05, 2.45, 0.2]} rotation={[0, 0, Math.PI / 2 - 0.18]}>
        <capsuleGeometry args={[0.3, 1.25, 6, 16]} />
        <meshStandardMaterial color={STEEL} roughness={0.35} />
      </mesh>
      <VaporPuffs x={1.95} y={2.25} z={0.2} local={local} n={7} drift={1.1} size={0.2} opacity={0.55} />
      {/* tetesan bahan bakar masuk dari kiri atas */}
      {Array.from({ length: 3 }).map((_, i) => {
        const pp = (local * 0.03 + i / 3) % 1;
        return (
          <mesh key={i} position={[-2.15 + pp * 0.9, 3.5 - pp * 0.75, 0.45]} scale={[0.8, 1.25, 0.8]}>
            <sphereGeometry args={[0.09, 10, 10]} />
            <meshStandardMaterial color={AMBER} transparent opacity={0.95} roughness={0.1} />
          </mesh>
        );
      })}
      <mesh position={[-0.95, 2.62, 1.35]} scale={1 + Math.sin(local * 0.25) * 0.04}>
        <torusGeometry args={[0.95, 0.05, 8, 40]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

// tabung knalpot cutaway bersama S3/S4
const ExhaustTube: React.FC<{ hot?: number }> = ({ hot = 0 }) => (
  <group position={[0, 2.0, 0]}>
    {/* cangkang bawah tabung (setengah) */}
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.85, 0.85, 4.6, 28, 1, true, Math.PI, Math.PI]} />
      <meshStandardMaterial
        color={STEEL} roughness={0.35} side={THREE.DoubleSide}
        emissive={ORANGE} emissiveIntensity={hot * 0.45}
      />
    </mesh>
    {/* bibir potongan */}
    {[-0.85, 0.85].map((z) => (
      <mesh key={z} position={[0, 0, z]}>
        <boxGeometry args={[4.6, 0.09, 0.12]} />
        <meshStandardMaterial color="#98A0A8" roughness={0.45} />
      </mesh>
    ))}
    {/* ujung muffler kanan */}
    <mesh position={[2.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.88, 0.8, 0.35, 28]} />
      <meshStandardMaterial color="#8A9098" roughness={0.4} emissive={ORANGE} emissiveIntensity={hot * 0.4} />
    </mesh>
    <mesh position={[2.66, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.34, 0.34, 0.12, 20]} />
      <meshStandardMaterial color="#2E3134" roughness={0.7} />
    </mesh>
    {/* pipa masuk kiri */}
    <mesh position={[-2.75, 0.15, 0]} rotation={[0, 0, Math.PI / 2 - 0.25]}>
      <capsuleGeometry args={[0.34, 1.1, 6, 16]} />
      <meshStandardMaterial color={STEEL} roughness={0.35} emissive={ORANGE} emissiveIntensity={hot * 0.35} />
    </mesh>
    {/* kaki penyangga */}
    {[-1.5, 1.5].map((x) => (
      <mesh key={x} position={[x, -1.15, 0]}>
        <boxGeometry args={[0.22, 1.5, 0.5]} />
        <meshStandardMaterial color="#7E8B96" roughness={0.6} />
      </mesh>
    ))}
  </group>
);

// S3: cutaway knalpot dingin — uap masuk, mengembun di dinding, jadi tetesan
const ColdExhaustScene: React.FC<SceneProps> = ({ local }) => (
  <group scale={0.8}>
    <DioramaBackdrop local={local} />
    <DioramaBase />
    <mesh position={[0, 0.3, 0]}>
      <boxGeometry args={[6.2, 0.6, 2.6]} />
      <meshStandardMaterial color={CONCRETE} roughness={0.9} />
    </mesh>
    <ExhaustTube />
    {/* uap masuk dari kiri, mengalir di dalam tabung */}
    {Array.from({ length: 9 }).map((_, i) => {
      const pp = (local * 0.016 + hash01(i * 4.7)) % 1;
      return (
        <mesh
          key={i}
          position={[-2.6 + pp * 4.6, 2.25 + Math.sin(local * 0.25 + i * 1.9) * 0.14, (hash01(i * 8.1) - 0.5) * 0.7]}
          scale={0.7 + pp * 0.7}
        >
          <sphereGeometry args={[0.24, 12, 10]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0.5 * (1 - pp * 0.55)} roughness={1} depthWrite={false} />
        </mesh>
      );
    })}
    {/* embun di dinding dalam: titik air membesar lalu menetes ke dasar tabung */}
    {Array.from({ length: 16 }).map((_, i) => {
      const x = -2.0 + hash01(i * 3.3) * 4.0;
      const grow = 0.5 + 0.5 * Math.sin(local * 0.12 + i * 1.3);
      return (
        <mesh key={`d${i}`} position={[x, 1.78 + hash01(i * 6.1) * 0.3, -0.45 + hash01(i * 9.4) * 0.55]} scale={[1, 0.75, 1]}>
          <sphereGeometry args={[0.09 + grow * 0.08, 10, 8]} />
          <meshStandardMaterial color={WATER} transparent opacity={0.95} roughness={0.1} />
        </mesh>
      );
    })}
    {/* genangan tipis di dasar tabung */}
    <mesh position={[0.2, 1.3, 0]}>
      <boxGeometry args={[3.9, 0.1, 0.85]} />
      <meshStandardMaterial color={WATER} transparent opacity={0.6} roughness={0.15} />
    </mesh>
    {/* tetesan jatuh dari bibir tabung */}
    <Drips x={1.9} y={1.35} z={0.55} local={local} n={2} size={0.06} />
    <mesh position={[0, 2.0, 1.15]} scale={1 + Math.sin(local * 0.25) * 0.03}>
      <torusGeometry args={[1.05, 0.05, 8, 44]} />
      <meshBasicMaterial color={AMBER} transparent opacity={0.85} />
    </mesh>
  </group>
);

// S4: fase dingin (tetesan terdorong keluar) -> fase panas (tetesan hilang, uap keluar)
const FlowScene: React.FC<SceneProps & { hot: number }> = ({ local, hot }) => (
  <group scale={0.8}>
    <DioramaBackdrop local={local} />
    <DioramaBase />
    <mesh position={[0, 0.3, 0]}>
      <boxGeometry args={[6.2, 0.6, 2.6]} />
      <meshStandardMaterial color={CONCRETE} roughness={0.9} />
    </mesh>
    <ExhaustTube hot={hot} />
    {/* aliran gas di dalam tabung */}
    {Array.from({ length: 8 }).map((_, i) => {
      const pp = (local * 0.03 + hash01(i * 5.3)) % 1;
      return (
        <mesh key={i} position={[-2.4 + pp * 4.9, 2.1 + Math.sin(local * 0.3 + i * 2.2) * 0.12, (hash01(i * 7.9) - 0.5) * 0.6]} scale={0.6 + pp * 0.8}>
          <sphereGeometry args={[0.22, 12, 10]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0.42} roughness={1} depthWrite={false} />
        </mesh>
      );
    })}
    {/* genangan menyusut saat panas */}
    <mesh position={[0.2, 1.3, 0]} scale={[1 - hot * 0.85, 1, 1]}>
      <boxGeometry args={[3.9, 0.1, 0.85]} />
      <meshStandardMaterial color={WATER} transparent opacity={0.6 * (1 - hot)} roughness={0.15} />
    </mesh>
    {/* tetesan terdorong keluar ujung kanan (fase dingin) */}
    {hot < 0.6 && Array.from({ length: 5 }).map((_, i) => {
      const pp = (local * 0.045 + i / 5) % 1;
      return (
        <mesh key={`o${i}`} position={[2.75 + pp * 1.15, 2.0 - pp * pp * 1.35, (hash01(i * 6.7) - 0.5) * 0.3]} scale={[0.8, 1.25, 0.8]}>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshStandardMaterial color={WATER} transparent opacity={0.95 * (1 - hot)} roughness={0.1} />
        </mesh>
      );
    })}
    {hot < 0.6 && (
      <mesh position={[3.55, 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.4, 24]} />
        <meshStandardMaterial color={WATER} transparent opacity={0.5 * (1 - hot)} roughness={0.15} />
      </mesh>
    )}
    {/* uap keluar bebas (fase panas makin jelas) */}
    <VaporPuffs x={2.85} y={2.05} z={0} local={local} n={7} drift={1.5} size={0.22} opacity={0.25 + hot * 0.4} />
    {/* garis panas oranye di atas tabung saat panas */}
    {hot > 0.15 && [-1.2, 0, 1.2].map((x, i) => (
      <mesh key={x} position={[x + Math.sin(local * 0.3 + i * 2) * 0.08, 3.15 + Math.sin(local * 0.22 + i) * 0.1, 0]} rotation={[0, 0, Math.sin(local * 0.3 + i) * 0.25]}>
        <boxGeometry args={[0.09, 0.55, 0.09]} />
        <meshBasicMaterial color={ORANGE} transparent opacity={0.95 * hot} />
      </mesh>
    ))}
  </group>
);

// S5: zoom bawah muffler — lubang kecil pembuangan + tetesan
const DrainHoleScene: React.FC<SceneProps> = ({ local }) => (
  <group scale={0.8}>
    <DioramaBackdrop local={local} />
    <DioramaBase />
    <mesh position={[0, 0.3, 0]}>
      <boxGeometry args={[6.2, 0.6, 2.6]} />
      <meshStandardMaterial color={CONCRETE} roughness={0.9} />
    </mesh>
    {/* muffler besar horizontal */}
    <group position={[0, 2.45, 0]} rotation={[0, 0, 0.04]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.95, 3.1, 8, 24]} />
        <meshStandardMaterial color={STEEL} roughness={0.32} />
      </mesh>
      {/* garis sambungan muffler */}
      {[-1.55, 1.55].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.96, 0.05, 8, 32]} />
          <meshStandardMaterial color="#98A0A8" roughness={0.45} />
        </mesh>
      ))}
      {/* ujung keluar kanan */}
      <mesh position={[2.62, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.36, 0.4, 0.3, 20]} />
        <meshStandardMaterial color="#3A3F45" roughness={0.6} />
      </mesh>
      {/* pipa masuk kiri bawah */}
      <mesh position={[-2.6, -0.35, 0]} rotation={[0, 0, Math.PI / 2 - 0.4]}>
        <capsuleGeometry args={[0.34, 1.2, 6, 16]} />
        <meshStandardMaterial color={STEEL} roughness={0.35} />
      </mesh>
      {/* LUBANG KECIL di bawah muffler (hero) */}
      <mesh position={[0.85, -0.93, 0.28]} rotation={[0.5, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.14, 18]} />
        <meshStandardMaterial color="#1E2226" roughness={0.8} />
      </mesh>
      <mesh position={[0.85, -0.98, 0.34]} rotation={[Math.PI / 2 - 0.5, 0, 0]} scale={1 + Math.sin(local * 0.28) * 0.08}>
        <torusGeometry args={[0.34, 0.05, 8, 32]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.95} />
      </mesh>
    </group>
    {/* kaki penyangga */}
    {[-1.6, 1.6].map((x) => (
      <mesh key={x} position={[x, 0.95, -0.4]}>
        <boxGeometry args={[0.22, 0.75, 0.4]} />
        <meshStandardMaterial color="#7E8B96" roughness={0.6} />
      </mesh>
    ))}
    {/* tetesan keluar dari lubang kecil */}
    <Drips x={0.85} y={1.42} z={0.34} local={local} n={3} size={0.075} />
    {/* uap tipis dari ujung muffler */}
    <VaporPuffs x={2.85} y={2.55} z={0} local={local} n={5} drift={1.0} size={0.18} opacity={0.4} />
  </group>
);

// S6: motor jalan pagi (tanpa tetesan), penutup
const MorningRideScene: React.FC<SceneProps> = ({ local, sceneLen, bike, asphalt }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const bikeX = -1.45 + easeIO(p) * 3.0;
  const bob = Math.sin(local * 0.16) * 0.02;
  return (
    <group>
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 28]} />
        <meshStandardMaterial color={GRASS} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 6.8]} />
        <meshStandardMaterial map={asphalt} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.03, -2.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 2.0]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.03, 5.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 1.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.8} />
      </mesh>
      {Array.from({ length: 10 }).map((_, i) => {
        const x = -20 + i * 4.4 - ((local * 0.045) % 4.4);
        return (
          <mesh key={i} position={[x, 0.04, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.7, 0.18]} />
            <meshStandardMaterial color="#D8D2BE" roughness={0.7} />
          </mesh>
        );
      })}
      {([[-6.4, 3.4, "#C9BBA3"], [-2.2, 4.6, "#B7C4CE"], [2.4, 3.8, "#D3C6AC"], [6.6, 5.0, "#AFC0CC"]] as [number, number, string][]).map(([x, h, col], i) => (
        <group key={i} position={[x, 0, -6.2]}>
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[3.6, h, 2.4]} />
            <meshStandardMaterial color={col} roughness={0.95} />
          </mesh>
          {[0, 1, 2].map((r) => [-1.05, 0, 1.05].map((cx) => (
            <mesh key={`${r}-${cx}`} position={[cx, 0.9 + r * 1.25, 1.22]}>
              <boxGeometry args={[0.62, 0.85, 0.06]} />
              <meshStandardMaterial color={hash01(i * 10 + r * 3 + cx) > 0.55 ? "#FFE9A8" : "#8FB4CC"} roughness={0.3} />
            </mesh>
          )))}
        </group>
      ))}
      <mesh position={[7.5, 5.8, -9]}>
        <sphereGeometry args={[0.85, 16, 12]} />
        <meshBasicMaterial color="#FFDF8A" />
      </mesh>
      <Tree x={-5.8} z={-3.3} s={0.95} sway={local} />
      <Tree x={6.2} z={-3.1} s={0.85} sway={local + 40} />
      <LampPost x={-4.4} z={-2.0} />
      <LampPost x={5.8} z={5.2} />
      {bike && (
        <group position={[bikeX, bob, 1.0]}>
          <group rotation={[0, -Math.PI / 2, 0]}>
            <primitive object={bike} />
            <mesh position={[0, 0.55, -1.2]}>
              <sphereGeometry args={[0.14, 10, 8]} />
              <meshBasicMaterial color="#FFE9A8" />
            </mesh>
            <mesh position={[0, 0.75, 1.15]}>
              <sphereGeometry args={[0.12, 10, 8]} />
              <meshStandardMaterial color="#7A3A3A" roughness={0.5} />
            </mesh>
          </group>
          <Rider />
        </group>
      )}
      {/* uap tipis saja dari knalpot, tanpa tetesan */}
      <VaporPuffs x={bikeX - 1.35} y={0.5} z={1.35} local={local} n={5} drift={-0.9} size={0.13} opacity={0.4} />
      <ContactShadow x={bikeX} z={1.4} r={1.9} o={0.35} />
    </group>
  );
};

// ---------- overlay 2D ----------
const HookTitle: React.FC<{ frame: number }> = ({ frame }) => {
  const pop = spring({ frame, fps: FPS, config: { damping: 12 } });
  const fade = interpolate(frame, [150, 168], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame > 168) return null;
  return (
    <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center", opacity: fade, transform: `scale(${0.85 + pop * 0.15})` }}>
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>KNALPOT KELUAR AIR</div>
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>PAGI HARI</div>
    </div>
  );
};

const Subtitle: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / FPS;
  const line = DIALOGUE.find((l) => t >= l.start && t < l.end + 0.4);
  if (!line) return null;
  return (
    <div style={{ position: "absolute", bottom: 430, left: 60, right: 60, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(20, 24, 28, 0.72)", borderRadius: 18, padding: "14px 26px", fontFamily: FONT, fontSize: 44, fontWeight: 700, color: WHITE, textAlign: "center", lineHeight: 1.25, maxWidth: 960 }}>
        {line.words.map((w, i) => {
          const active = t >= line.start + w.s && t < line.start + w.e;
          return (
            <span key={i} style={{ color: active ? AMBER : WHITE, transform: active ? "scale(1.06)" : "scale(1)", display: "inline-block", marginRight: 18 }}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};

const Chip: React.FC<{ show: boolean; text: string; bg: string; color?: string; size?: number }> =
  ({ show, text, bg, color = INK, size = 52 }) => {
    if (!show) return null;
    return (
      <div style={{ position: "absolute", top: 330, left: 60, right: 60, display: "flex", justifyContent: "center" }}>
        <div style={{ background: bg, color, fontFamily: FONT, fontSize: size, fontWeight: 900, padding: "14px 34px", borderRadius: 16, boxShadow: SHADOW, transform: "rotate(-2deg)", textAlign: "center" }}>{text}</div>
      </div>
    );
  };

const ClosingQuestion: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1351) return null;
  return (
    <div style={{ position: "absolute", top: 590, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 20, padding: "20px 30px", fontFamily: FONT, fontSize: 54, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.2 }}>
        Pernah panik<br />lihat ini?
      </div>
      {frame >= 1400 && (
        <div style={{ textAlign: "center" }}><div style={{ marginTop: 22, display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 14, padding: "8px 22px", fontFamily: FONT, fontSize: 36, fontWeight: 700, color: AMBER, textShadow: TEXT_SHADOW }}>Ceritain di komen</div></div>
      )}
    </div>
  );
};

export const KnalpotKeluarAirExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor knalpot-keluar-air"));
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
      () => { if (!cancelled) setTimeout(() => continueRender(handle), 3000); }
    );
    return () => { cancelled = true; };
  }, [handle]);

  let scene = 0;
  for (let i = 0; i < 6; i++) {
    if (frame >= SCENE_BOUNDS[i] && frame < SCENE_BOUNDS[i + 1]) { scene = i; break; }
  }
  const local = frame - SCENE_BOUNDS[scene];
  const sceneLen = SCENE_BOUNDS[scene + 1] - SCENE_BOUNDS[scene];
  const p = easeIO(Math.min(local / Math.max(sceneLen - 1, 1), 1));
  // S4: panas naik mulai L11 (frame 857, local 241), penuh ~L12
  const hot = scene === 3 ? easeIO(clamp01((local - 241) / 110)) : 0;

  let camPos: [number, number, number];
  let camTarget: [number, number, number];
  if (scene === 0) { camPos = lerp3([3.2, 2.9, 10.8], [2.4, 2.5, 9.8], p); camTarget = [-0.2, 1.0, 0.8]; }
  else if (scene === 1) { camPos = lerp3([1.7, 2.9, 8.8], [-1.2, 2.6, 8.4], p); camTarget = [0.1, 1.95, 0]; }
  else if (scene === 2) { camPos = lerp3([-1.6, 3.9, 9.2], [1.2, 3.6, 8.8], p); camTarget = [0, 1.55, 0]; }
  else if (scene === 3) { camPos = lerp3([1.6, 3.9, 9.4], [-1.0, 3.6, 9.0], p); camTarget = [0.3, 1.55, 0]; }
  else if (scene === 4) { camPos = lerp3([-1.3, 2.6, 9.4], [1.3, 2.4, 9.0], p); camTarget = [0.3, 1.75, 0]; }
  else { camPos = lerp3([3.2, 2.9, 11.4], [2.7, 2.6, 10.8], p); camTarget = [0.2, 1.05, 0.6]; }
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const sp = { frame, local, sceneLen, bike, asphalt };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <MorningYardScene {...sp} />}
        {scene === 1 && <EngineCutScene {...sp} />}
        {scene === 2 && <ColdExhaustScene {...sp} />}
        {scene === 3 && <FlowScene {...sp} hot={hot} />}
        {scene === 4 && <DrainHoleScene {...sp} />}
        {scene === 5 && <MorningRideScene {...sp} />}
      </ThreeCanvas>

      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 196 && frame < 275} text="BIASANYA BUKAN KERUSAKAN" bg={WHITE} size={44} />
      <Chip show={frame >= 275 && frame < 369} text="PEMBAKARAN MENGHASILKAN UAP AIR" bg={AMBER} size={38} />
      <Chip show={frame >= 369 && frame < 447} text="UAP LEWAT KNALPOT DINGIN" bg={WHITE} size={42} />
      <Chip show={frame >= 447 && frame < 531} text="UAP MENGEMBUN DI DINDING" bg={AMBER} size={42} />
      <Chip show={frame >= 531 && frame < 616} text="EMBUN JADI TETESAN AIR" bg={WHITE} size={44} />
      <Chip show={frame >= 616 && frame < 698} text="TERDORONG KELUAR GAS BUANG" bg={AMBER} size={42} />
      <Chip show={frame >= 698 && frame < 857} text="PALING KELIHATAN PAGI HARI" bg={WHITE} size={42} />
      <Chip show={frame >= 857 && frame < 949} text="KNALPOT PANAS, TETESAN HILANG" bg={ORANGE} color={WHITE} size={40} />
      <Chip show={frame >= 949 && frame < 1030} text="UAP LANGSUNG IKUT KELUAR" bg={AMBER} size={42} />
      <Chip show={frame >= 1030 && frame < 1119} text="ADA LUBANG KECIL DI BAWAH" bg={WHITE} size={42} />
      <Chip show={frame >= 1119 && frame < 1192} text="JALUR PEMBUANGAN AIRNYA" bg={AMBER} size={44} />
      <Chip show={frame >= 1192 && frame < 1275} text="JANGAN DITUTUP, BIAR NGGAK MAMPET" bg={ORANGE} color={WHITE} size={38} />
      <Chip show={frame >= 1275 && frame < 1351} text="ASAP TEBAL TERUS? CEK BENGKEL" bg={ORANGE} color={WHITE} size={40} />
      {scene === 5 && <ClosingQuestion frame={frame} />}

      {DIALOGUE.map((l) => (
        <Sequence key={l.id} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil(l.dur * FPS) + 6}>
          <Audio src={staticFile(`${AUDIO_DIR}/line-${String(l.id).padStart(2, "0")}.wav`)} />
        </Sequence>
      ))}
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
