// Motor Matic Gredeg Tarikan Awal — Profil B toy-explainer (video 17 seri harian Maya).
// Naskah 16 kalimat VO, judul "MATIC GREDEG TARIKAN AWAL". VO Piper lokal
// id_ID-news_tts-medium TANPA AI Studio; uji lafal lolos tanpa respelling
// (gredeg=GRE-deg, CVT=ce-fe-te). Timeline ./dialogue.ts dari durasi WAV
// asli; kata PROPOSIONAL per panjang kata (faster-whisper terblokir HF 403 —
// deviasi tercatat). GLB motor motorcycle-cartoony.glb (CC0) + rider
// prosedural; cutaway CVT/kampas/mangkok prosedural (tidak ada GLB-nya).
// Satu aksen amber/oranye hanya pada kampas/callout. Slot Minggu 13 Des 2026 18:00 WIB.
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
const AUDIO_DIR = "audio/motor-matic-gredeg";
// S1 L1-2 jalan pagi gredeg | S2 L3-5 cutaway CVT kampas-mangkok
// S3 L6-8 kampas kotor mengkilap | S4 L9-13 selip-mencengkeram -> kencang hilang
// S5 L14-15 bengkel bersihkan CVT | S6 L16 jalan mulus penutup
const SCENE_BOUNDS = [0, 148, 398, 657, 1072, 1260, 1392];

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
const DUST = "#9A7B55";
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

// partikel debu melayang di sekitar titik (x,y,z)
const DustCloud: React.FC<{ x: number; y: number; z: number; local: number; n?: number; spread?: number; size?: number; opacity?: number }> =
  ({ x, y, z, local, n = 26, spread = 1.1, size = 0.055, opacity = 0.85 }) => (
    <group>
      {Array.from({ length: n }).map((_, i) => {
        const a = hash01(i * 3.7) * Math.PI * 2 + local * 0.012 * (0.5 + hash01(i * 5.1));
        const r = spread * (0.35 + hash01(i * 7.9) * 0.75);
        return (
          <mesh
            key={i}
            position={[
              x + Math.cos(a) * r,
              y + (hash01(i * 9.3) - 0.5) * spread * 1.1 + Math.sin(local * 0.09 + i * 1.7) * 0.07,
              z + Math.sin(a) * r * 0.45,
            ]}
          >
            <sphereGeometry args={[size * (0.7 + hash01(i * 4.3) * 0.7), 8, 8]} />
            <meshStandardMaterial color={DUST} transparent opacity={opacity} roughness={1} />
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

// jalan perumahan pagi bersama S1/S6
const MorningRoad: React.FC<{ local: number; asphalt: THREE.CanvasTexture; scroll?: number }> =
  ({ local, asphalt, scroll = 0.045 }) => (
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
        const x = -20 + i * 4.4 - ((local * scroll) % 4.4);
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
    </group>
  );

const BikeWithRider: React.FC<{ bike: THREE.Group | null; shake?: number; local: number }> =
  ({ bike, shake = 0, local }) => {
    const jx = Math.sin(local * 1.9) * shake;
    const jy = Math.abs(Math.sin(local * 2.3)) * shake * 0.9;
    const rz = Math.sin(local * 1.6) * shake * 0.35;
    return (
      <group position={[jx, jy, 0]} rotation={[0, 0, rz]}>
        {bike && (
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
        )}
        <Rider lean={rz * 0.8} />
      </group>
    );
  };

// S1: motor mulai jalan pelan, bodi bergetar gredeg
const GredegStartScene: React.FC<SceneProps> = ({ local, sceneLen, bike, asphalt }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const bikeX = -1.7 + easeIO(p) * 2.2;
  const shake = 0.045 * (0.55 + 0.45 * Math.sin(local * 0.14));
  return (
    <group>
      <MorningRoad local={local} asphalt={asphalt} scroll={0.02} />
      <group position={[bikeX, 0, 1.0]}>
        <BikeWithRider bike={bike} shake={shake} local={local} />
      </group>
      {/* garis getar amber di sekitar area CVT belakang */}
      {[-0.35, 0, 0.35].map((dy, i) => (
        <mesh
          key={i}
          position={[bikeX - 1.25, 0.55 + dy, 1.55]}
          rotation={[0, 0, Math.sin(local * 0.9 + i * 2) * 0.5]}
        >
          <boxGeometry args={[0.5, 0.07, 0.07]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.95} />
        </mesh>
      ))}
      <mesh position={[bikeX - 0.95, 0.5, 1.7]} scale={1 + Math.sin(local * 0.3) * 0.07}>
        <torusGeometry args={[0.5, 0.045, 8, 32]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
      <ContactShadow x={bikeX} z={1.4} r={1.9} o={0.35} />
    </group>
  );
};

// rakitan CVT cutaway: mangkok kopling + 3 kampas ganda + poros.
// expand 0..1 = kampas membuka menempel dinding; rot = sudut putar grup kampas;
// bowlRot = sudut putar mangkok (beda saat selip).
const CvtAssembly: React.FC<{
  expand: number; rot: number; bowlRot: number; dirty?: number; shine?: number;
}> = ({ expand, rot, bowlRot, dirty = 0, shine = 0 }) => (
  <group>
    {/* mangkok kopling: cangkang terbuka menghadap kamera */}
    <group rotation={[0, 0, bowlRot]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.85, 40, 1, true]} />
        <meshStandardMaterial color={STEEL} roughness={0.32} side={THREE.DoubleSide} />
      </mesh>
      {/* dasar mangkok */}
      <mesh position={[0, 0, -0.42]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.1, 40]} />
        <meshStandardMaterial color="#9AA1A8" roughness={0.45} />
      </mesh>
      {/* bibir depan mangkok */}
      <mesh position={[0, 0, 0.43]}>
        <torusGeometry args={[1.55, 0.07, 10, 48]} />
        <meshStandardMaterial color="#98A0A8" roughness={0.4} />
      </mesh>
      {/* tanda putaran di mangkok */}
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.32, Math.sin(a) * 1.32, 0.45]}>
            <sphereGeometry args={[0.1, 10, 8]} />
            <meshStandardMaterial color="#7E8B96" roughness={0.5} />
          </mesh>
        );
      })}
    </group>
    {/* grup kampas ganda berputar */}
    <group rotation={[0, 0, rot]}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        const r = 0.92 + expand * 0.34;
        return (
          <group key={i} position={[Math.cos(a) * r, Math.sin(a) * r, 0.05]} rotation={[0, 0, a + Math.PI / 2]}>
            {/* sepatu kampas (aksen amber) */}
            <mesh>
              <boxGeometry args={[1.15, 0.42, 0.62]} />
              <meshStandardMaterial color={AMBER} roughness={0.35 + shine * -0.2} />
            </mesh>
            {/* permukaan gesek luar */}
            <mesh position={[0, 0.24, 0]}>
              <boxGeometry args={[1.15, 0.08, 0.62]} />
              <meshStandardMaterial
                color={shine > 0.5 ? "#E8D9B0" : "#C98F2E"}
                roughness={shine > 0.5 ? 0.12 : 0.75}
              />
            </mesh>
            {/* bercak kotor */}
            {dirty > 0 && [0, 1, 2, 3].map((j) => (
              <mesh
                key={j}
                position={[-0.42 + hash01(i * 10 + j * 3.1) * 0.84, 0.29, -0.2 + hash01(i * 7 + j * 5.3) * 0.4]}
                scale={[1, 0.35, 1]}
              >
                <sphereGeometry args={[0.11 + hash01(j * 3.9 + i) * 0.07, 8, 8]} />
                <meshStandardMaterial color="#5E4A33" transparent opacity={0.9 * dirty} roughness={1} />
              </mesh>
            ))}
            {/* lengan kampas ke poros */}
            <mesh position={[0, -0.45, 0]}>
              <boxGeometry args={[0.22, 0.55, 0.3]} />
              <meshStandardMaterial color="#7E8B96" roughness={0.55} />
            </mesh>
          </group>
        );
      })}
      {/* pelat dudukan kampas */}
      <mesh position={[0, 0, -0.28]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.12, 32]} />
        <meshStandardMaterial color="#8FA6B8" roughness={0.5} />
      </mesh>
    </group>
    {/* poros tengah */}
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.2, 0.2, 1.3, 18]} />
      <meshStandardMaterial color="#5B6066" roughness={0.45} />
    </mesh>
    <mesh position={[0, 0, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.3, 0.3, 0.18, 6]} />
      <meshStandardMaterial color="#3A3F45" roughness={0.6} />
    </mesh>
  </group>
);

// S2: cutaway CVT — kampas membuka menempel mangkok, tenaga ke roda
const CvtCutScene: React.FC<SceneProps> = ({ local, sceneLen }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const expand = easeIO(clamp01(p * 1.6));
  const rot = local * 0.045;
  const bowlRot = local * 0.045 * expand;
  return (
    <group scale={0.85}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[6.2, 0.6, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {/* kaki penyangga */}
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[x, 0.85, -0.3]}>
          <boxGeometry args={[0.22, 0.55, 0.4]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.6} />
        </mesh>
      ))}
      <group position={[0, 2.55, 0]}>
        <CvtAssembly expand={expand} rot={rot} bowlRot={bowlRot} />
      </group>
      {/* panah tenaga ke roda kanan */}
      {expand > 0.55 && [0, 1, 2].map((i) => {
        const pp = (local * 0.04 + i / 3) % 1;
        return (
          <mesh key={i} position={[1.9 + pp * 1.5, 2.55, 0.3]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.17, 0.42, 12]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.95 * (1 - pp * 0.4)} />
          </mesh>
        );
      })}
      {/* roda kecil penerima tenaga */}
      <group position={[2.68, 1.35, 0.3]} rotation={[0, 0, -bowlRot * 1.4]}>
        <mesh>
          <torusGeometry args={[0.72, 0.2, 12, 32]} />
          <meshStandardMaterial color="#33383E" roughness={0.85} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, 0, (i / 3) * Math.PI]}>
            <boxGeometry args={[1.3, 0.14, 0.14]} />
            <meshStandardMaterial color={STEEL} roughness={0.45} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.3, 16]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
      </group>
      <mesh position={[2.68, 0.62, 0.3]}>
        <boxGeometry args={[0.2, 0.1, 0.4]} />
        <meshStandardMaterial color="#7E8B96" roughness={0.6} />
      </mesh>
    </group>
  );
};

// S3: zoom kampas kotor berdebu + permukaan mengkilap
const DirtyShoeScene: React.FC<SceneProps> = ({ local }) => {
  const shinePulse = 0.5 + 0.5 * Math.sin(local * 0.16);
  return (
    <group scale={0.95}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[6.2, 0.6, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {/* meja pajang */}
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[4.6, 0.22, 2.2]} />
        <meshStandardMaterial color="#8A6F4D" roughness={0.85} />
      </mesh>
      {[-2.0, 2.0].map((x) => (
        <mesh key={x} position={[x, 0.5, 0]}>
          <boxGeometry args={[0.22, 0.7, 1.8]} />
          <meshStandardMaterial color="#7A5C43" roughness={0.9} />
        </mesh>
      ))}
      {/* satu sepatu kampas besar miring ke kamera */}
      <group position={[0, 2.0, 0]} rotation={[-0.55, 0.15, 0.06]}>
        <mesh>
          <boxGeometry args={[3.3, 0.85, 1.7]} />
          <meshStandardMaterial color={AMBER} roughness={0.5} />
        </mesh>
        {/* permukaan gesek mengkilap di atas */}
        <mesh position={[0, 0.47, 0]}>
          <boxGeometry args={[3.3, 0.12, 1.7]} />
          <meshStandardMaterial color="#E8D9B0" roughness={0.1} />
        </mesh>
        {/* kilau menyapu permukaan */}
        <mesh position={[-1.4 + ((local * 0.035) % 1) * 2.8, 0.56, 0]} rotation={[0, 0, 0.5]}>
          <boxGeometry args={[0.55, 0.05, 1.6]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.55 * shinePulse} />
        </mesh>
        {/* bercak kotor di permukaan */}
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh
            key={i}
            position={[-1.45 + hash01(i * 3.3) * 2.9, 0.54, -0.7 + hash01(i * 6.7) * 1.4]}
            scale={[1, 0.3, 1]}
          >
            <sphereGeometry args={[0.13 + hash01(i * 4.9) * 0.12, 8, 8]} />
            <meshStandardMaterial color="#5E4A33" transparent opacity={0.92} roughness={1} />
          </mesh>
        ))}
        {/* sisi kampas: lapisan-lapisan */}
        {[-0.25, 0.05].map((y) => (
          <mesh key={y} position={[0, y, 0.86]}>
            <boxGeometry args={[3.3, 0.09, 0.04]} />
            <meshStandardMaterial color="#C98F2E" roughness={0.7} />
          </mesh>
        ))}
      </group>
      {/* debu beterbangan di sekitar kampas */}
      <DustCloud x={0} y={2.5} z={0.3} local={local} n={30} spread={2.0} />
      {/* tumpukan debu di meja */}
      {[-1.6, 1.7].map((x) => (
        <mesh key={x} position={[x, 1.12, 0.55]} scale={[1, 0.4, 1]}>
          <sphereGeometry args={[0.42, 12, 10]} />
          <meshStandardMaterial color={DUST} roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 2.45, 1.25]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[1.5, 0.05, 8, 48]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.85} />
      </mesh>
    </group>
  );
};

// S4: kampas selip-mencengkeram (mangkok tersendat) -> kencang mulus (L13)
const SlipGripScene: React.FC<SceneProps> = ({ local }) => {
  // L13 mulai frame 978; scene mulai 657 -> local 321
  const smooth = easeIO(clamp01((local - 321) / 70));
  const judder = (1 - smooth) * Math.sin(local * 0.55) * 0.16;
  const rot = local * (0.05 + smooth * 0.09);
  const bowlRot = local * (0.05 + smooth * 0.09) + judder;
  const expand = 0.75 + Math.sin(local * 0.55) * 0.1 * (1 - smooth);
  return (
    <group scale={0.88}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[6.2, 0.6, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[-0.7 + x, 0.85, -0.3]}>
          <boxGeometry args={[0.22, 0.55, 0.4]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.6} />
        </mesh>
      ))}
      <group position={[-0.7, 2.55, 0]}>
        <CvtAssembly expand={expand} rot={rot} bowlRot={bowlRot} dirty={1 - smooth * 0.4} shine={1} />
      </group>
      <DustCloud x={-0.7} y={2.55} z={0.6} local={local} n={18} spread={1.7} opacity={0.7 * (1 - smooth * 0.6)} />
      {/* indikator getar: batang amber berdenyut saat gredeg, tenang saat mulus */}
      {[-0.5, 0, 0.5].map((dy, i) => (
        <mesh
          key={i}
          position={[2.0, 3.3 + dy, 0.3]}
          rotation={[0, 0, Math.sin(local * 0.8 + i * 2) * 0.6 * (1 - smooth)]}
          scale={[1 - smooth * 0.75, 1, 1]}
        >
          <boxGeometry args={[0.85, 0.11, 0.11]} />
          <meshBasicMaterial color={smooth > 0.6 ? "#7FB069" : ORANGE} transparent opacity={0.95} />
        </mesh>
      ))}
      {/* roda penerima: tersendat lalu mulus */}
      <group position={[2.15, 1.35, 0.3]} rotation={[0, 0, -bowlRot * 1.4]}>
        <mesh>
          <torusGeometry args={[0.72, 0.2, 12, 32]} />
          <meshStandardMaterial color="#33383E" roughness={0.85} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, 0, (i / 3) * Math.PI]}>
            <boxGeometry args={[1.3, 0.14, 0.14]} />
            <meshStandardMaterial color={STEEL} roughness={0.45} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.3, 16]} />
          <meshStandardMaterial color="#5B6066" roughness={0.5} />
        </mesh>
      </group>
      <mesh position={[2.15, 0.62, 0.3]}>
        <boxGeometry args={[0.2, 0.1, 0.4]} />
        <meshStandardMaterial color="#7E8B96" roughness={0.6} />
      </mesh>
    </group>
  );
};

// S5: bengkel — CVT dibongkar, dibersihkan, kampas baru
const WorkshopScene: React.FC<SceneProps> = ({ local, sceneLen }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const brushX = -1.5 + Math.sin(local * 0.22) * 0.85;
  const clean = easeIO(clamp01(p * 1.5));
  return (
    <group>
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 28]} />
        <meshStandardMaterial color={GRASS} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 1.0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 9]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.85} />
      </mesh>
      {/* dinding bengkel + papan nama */}
      <group position={[0, 0, -4.6]}>
        <mesh position={[0, 2.4, 0]}>
          <boxGeometry args={[11, 4.8, 0.5]} />
          <meshStandardMaterial color="#D8CDB4" roughness={0.95} />
        </mesh>
        <mesh position={[0, 4.35, 0.3]}>
          <boxGeometry args={[5.6, 0.85, 0.18]} />
          <meshStandardMaterial color="#3E7CB1" roughness={0.7} />
        </mesh>
        {[-2.1, -1.05, 0, 1.05, 2.1].map((x) => (
          <mesh key={x} position={[x, 4.35, 0.42]}>
            <boxGeometry args={[0.62, 0.5, 0.05]} />
            <meshStandardMaterial color={WHITE} roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 5.05, 0]}>
          <boxGeometry args={[11.6, 0.5, 1.6]} />
          <meshStandardMaterial color="#9A6B52" roughness={0.9} />
        </mesh>
        {[-3.6, 3.6].map((x) => (
          <mesh key={x} position={[x, 2.2, 0.28]}>
            <boxGeometry args={[1.5, 1.5, 0.08]} />
            <meshStandardMaterial color="#8FB4CC" roughness={0.3} />
          </mesh>
        ))}
      </group>
      {/* meja kerja */}
      <mesh position={[0, 1.05, 0.6]}>
        <boxGeometry args={[5.6, 0.24, 2.4]} />
        <meshStandardMaterial color="#8A6F4D" roughness={0.85} />
      </mesh>
      {[-2.5, 2.5].map((x) => (
        <mesh key={x} position={[x, 0.5, 0.6]}>
          <boxGeometry args={[0.24, 0.95, 2.0]} />
          <meshStandardMaterial color="#7A5C43" roughness={0.9} />
        </mesh>
      ))}
      {/* mangkok + kampas di atas meja, makin bersih */}
      <group position={[-0.6, 2.45, 0.6]} scale={0.78}>
        <CvtAssembly expand={0.55} rot={local * 0.02} bowlRot={local * 0.02} dirty={1 - clean} shine={1 - clean} />
      </group>
      {/* kuas membersihkan */}
      <group position={[brushX, 3.15, 1.35]} rotation={[0.4, 0, Math.sin(local * 0.22) * 0.35]}>
        <mesh position={[0, 0.42, 0]}>
          <capsuleGeometry args={[0.11, 0.55, 6, 10]} />
          <meshStandardMaterial color="#B07A55" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.12, 0]}>
          <boxGeometry args={[0.42, 0.42, 0.3]} />
          <meshStandardMaterial color="#E3D5B8" roughness={1} />
        </mesh>
      </group>
      {/* debu terangkat lalu hilang */}
      <DustCloud x={-0.6} y={2.7} z={1.1} local={local} n={20} spread={1.5} opacity={0.85 * (1 - clean)} />
      {/* kampas baru bersih di samping (aksen amber) */}
      <group position={[1.55, 1.45, 0.75]} rotation={[-0.25, -0.3, 0.05]} scale={0.9}>
        <mesh>
          <boxGeometry args={[1.5, 0.42, 0.85]} />
          <meshStandardMaterial color={AMBER} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[1.5, 0.09, 0.85]} />
          <meshStandardMaterial color="#C98F2E" roughness={0.8} />
        </mesh>
      </group>
      {/* kunci pas di meja */}
      <group position={[1.15, 1.22, 1.35]} rotation={[-Math.PI / 2, 0, 0.6]}>
        <mesh>
          <capsuleGeometry args={[0.09, 0.7, 6, 10]} />
          <meshStandardMaterial color={STEEL} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <torusGeometry args={[0.17, 0.08, 8, 18]} />
          <meshStandardMaterial color={STEEL} roughness={0.4} />
        </mesh>
      </group>
      <Tree x={-5.9} z={-2.4} s={0.95} sway={local} />
      <LampPost x={5.6} z={-1.6} />
      <ContactShadow x={0} z={1.0} r={3.2} o={0.3} />
    </group>
  );
};

// S6: motor jalan mulus tanpa getar, penutup
const SmoothRideScene: React.FC<SceneProps> = ({ local, sceneLen, bike, asphalt }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const bikeX = -1.45 + easeIO(p) * 3.0;
  const bob = Math.sin(local * 0.16) * 0.02;
  return (
    <group>
      <MorningRoad local={local} asphalt={asphalt} />
      <group position={[bikeX, bob, 1.0]}>
        <BikeWithRider bike={bike} shake={0} local={local} />
      </group>
      {/* garis kecepatan halus */}
      {[0.5, 0.95, 1.4].map((y, i) => (
        <mesh key={i} position={[bikeX - 1.9 - ((local * 0.06 + i * 0.5) % 1.2), y, 1.55]}>
          <boxGeometry args={[0.9, 0.06, 0.06]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.75} />
        </mesh>
      ))}
      <ContactShadow x={bikeX} z={1.4} r={1.9} o={0.35} />
    </group>
  );
};

// ---------- overlay 2D ----------
const HookTitle: React.FC<{ frame: number }> = ({ frame }) => {
  const pop = spring({ frame, fps: FPS, config: { damping: 12 } });
  const fade = interpolate(frame, [120, 138], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame > 138) return null;
  return (
    <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center", opacity: fade, transform: `scale(${0.85 + pop * 0.15})` }}>
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>MATIC GREDEG</div>
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>TARIKAN AWAL</div>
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
  if (frame < 1260) return null;
  return (
    <div style={{ position: "absolute", top: 590, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 20, padding: "20px 30px", fontFamily: FONT, fontSize: 54, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.2 }}>
        Matic lo gredeg<br />juga nggak?
      </div>
      {frame >= 1305 && (
        <div style={{ textAlign: "center" }}><div style={{ marginTop: 22, display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 14, padding: "8px 22px", fontFamily: FONT, fontSize: 36, fontWeight: 700, color: AMBER, textShadow: TEXT_SHADOW }}>Ceritain di komen</div></div>
      )}
    </div>
  );
};

export const MotorMaticGredegExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor motor-matic-gredeg"));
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

  let camPos: [number, number, number];
  let camTarget: [number, number, number];
  if (scene === 0) { camPos = lerp3([3.2, 2.9, 10.8], [2.4, 2.5, 9.8], p); camTarget = [-0.2, 1.0, 0.8]; }
  else if (scene === 1) { camPos = lerp3([1.7, 3.4, 9.6], [-1.2, 3.1, 9.2], p); camTarget = [0.35, 2.35, 0]; }
  else if (scene === 2) { camPos = lerp3([-1.6, 4.0, 9.4], [1.2, 3.7, 9.0], p); camTarget = [0, 1.95, 0]; }
  else if (scene === 3) { camPos = lerp3([1.6, 3.6, 9.8], [-1.0, 3.3, 9.4], p); camTarget = [0.2, 2.3, 0]; }
  else if (scene === 4) { camPos = lerp3([-1.8, 3.3, 10.6], [1.4, 3.0, 10.2], p); camTarget = [0, 1.9, 0.2]; }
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
        {scene === 0 && <GredegStartScene {...sp} />}
        {scene === 1 && <CvtCutScene {...sp} />}
        {scene === 2 && <DirtyShoeScene {...sp} />}
        {scene === 3 && <SlipGripScene {...sp} />}
        {scene === 4 && <WorkshopScene {...sp} />}
        {scene === 5 && <SmoothRideScene {...sp} />}
      </ThreeCanvas>

      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 81 && frame < 148} text="GETAR PAS TARIKAN AWAL" bg={WHITE} size={44} />
      <Chip show={frame >= 148 && frame < 239} text="BIANG KELADINYA DI CVT" bg={AMBER} size={44} />
      <Chip show={frame >= 239 && frame < 330} text="KAMPAS MENCENGKERAM MANGKOK" bg={WHITE} size={40} />
      <Chip show={frame >= 330 && frame < 398} text="TENAGA DITERUSKAN KE RODA" bg={AMBER} size={40} />
      <Chip show={frame >= 398 && frame < 496} text="KAMPAS KOTOR, CENGKERAMAN GOYAH" bg={ORANGE} color={WHITE} size={38} />
      <Chip show={frame >= 496 && frame < 573} text="DEBU GESEKAN NUMPUK" bg={WHITE} size={46} />
      <Chip show={frame >= 573 && frame < 657} text="PERMUKAAN KAMPAS MENGKILAP" bg={AMBER} size={42} />
      <Chip show={frame >= 657 && frame < 729} text="MANGKOK LICIN, KAMPAS SELIP" bg={WHITE} size={42} />
      <Chip show={frame >= 729 && frame < 822} text="SELIP, LALU MENCENGKERAM LAGI" bg={ORANGE} color={WHITE} size={40} />
      <Chip show={frame >= 822 && frame < 892} text="DI SITULAH GETARNYA KERASA" bg={AMBER} size={42} />
      <Chip show={frame >= 892 && frame < 978} text="PALING PARAH PAS BARU JALAN" bg={WHITE} size={42} />
      <Chip show={frame >= 978 && frame < 1072} text="UDAH KENCANG, HILANG SENDIRI" bg={AMBER} size={42} />
      <Chip show={frame >= 1072 && frame < 1172} text="BONGKAR DAN BERSIHKAN CVT" bg={WHITE} size={44} />
      <Chip show={frame >= 1172 && frame < 1260} text="KAMPAS AUS, GANTI BARU" bg={AMBER} size={46} />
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
