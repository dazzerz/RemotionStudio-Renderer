// Shockbreaker Jedug — Profil B toy-explainer (video 21 seri harian Maya).
// Naskah 16 kalimat VO, judul "SHOCK JEDUG TERUS?". VO Piper lokal
// id_ID-news_tts-medium TANPA AI Studio; respelling suara sokbreker/sil
// (uji lafal 16 Des, teks layar ejaan benar). Timeline ./dialogue.ts
// dari durasi WAV asli; kata PROPOSIONAL per panjang kata (faster-whisper
// terblokir HF 403 — deviasi tercatat). GLB motor motorcycle-cartoony.glb
// (CC0) + rider prosedural; cutaway shock/per/oli prosedural di dalam dunia 3D
// (tidak ada GLB-nya). Satu aksen amber/oranye hanya pada oli/shock/callout.
// Slot Kamis 17 Des 2026 pagi WIB.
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
const AUDIO_DIR = "audio/shock-jedug";
// S1 L1-2 polisi tidur jedug | S2 L3-6 per vs oli, oli bocor
// S3 L7-9 as basah, seal bocor, kerak hitam | S4 L10-11 pasir gores, seal baru bocor
// S5 L12-13 tes tekan jok | S6 L14-16 ban aus, limbung, penutup
const SCENE_BOUNDS = [0, 172, 458, 669, 816, 979, 1256];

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
const TIRE = "#33373D";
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

interface SceneProps {
  frame: number; local: number; sceneLen: number;
  bike: THREE.Group | null;
  asphalt: THREE.CanvasTexture;
}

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

const BikeWithRider: React.FC<{ bike: THREE.Group | null; local: number; wobble?: number }> =
  ({ bike, local, wobble = 0 }) => {
    // goyang stang: yaw + roll ber-easing (sinus halus), amplitudo wobble 0..1
    const yaw = Math.sin(local * 0.16) * 0.10 * wobble;
    const roll = Math.sin(local * 0.16 + 0.6) * 0.055 * wobble;
    const weave = Math.sin(local * 0.08) * 0.30 * wobble;
    return (
      <group position={[weave, Math.abs(Math.sin(local * 0.32)) * 0.02 * wobble, 0]} rotation={[0, yaw, roll]}>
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
        <Rider lean={roll * 0.9} />
      </group>
    );
  };

// batang getar amber
const VibBars: React.FC<{ local: number; x: number; y: number; z?: number }> =
  ({ local, x, y, z = 0.7 }) => (
    <group>
      {[-0.32, 0, 0.32].map((dy, i) => (
        <mesh key={i} position={[x, y + dy, z]} rotation={[0, 0, Math.sin(local * 0.7 + i * 2) * 0.55]}>
          <boxGeometry args={[0.55, 0.08, 0.08]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.95} />
        </mesh>
      ))}
    </group>
  );

const DioramaStage: React.FC<{ local: number; children: React.ReactNode }> = ({ local, children }) => (
  <group scale={0.88}>
    <DioramaBackdrop local={local} />
    <DioramaBase />
    <mesh position={[0, 0.28, 0]}>
      <boxGeometry args={[7.0, 0.55, 2.8]} />
      <meshStandardMaterial color={CONCRETE} roughness={0.9} />
    </mesh>
    {children}
  </group>
);

// unit shock: per helix (ring bertumpuk) + tabung + batang as.
// compress 0..1 memendekkan unit. oil 0..1 level oli amber di tabung.
const ShockUnit: React.FC<{
  compress?: number; oil?: number; springColor?: string; crust?: number;
  drip?: number; local?: number; showSpring?: boolean;
}> = ({ compress = 0, oil = 1, springColor = "#3E7CB1", crust = 0, drip = 0, local = 0, showSpring = true }) => {
  const h = 2.6 - compress * 0.85;
  const rings = 7;
  return (
    <group>
      {/* tabung luar */}
      <mesh position={[0, h * 0.32, 0]}>
        <cylinderGeometry args={[0.34, 0.34, h * 0.64, 20]} />
        <meshStandardMaterial color="#8FA6B8" roughness={0.3} transparent opacity={0.45} />
      </mesh>
      {/* oli amber di dalam tabung */}
      {oil > 0.02 && (
        <mesh position={[0, 0.12 + (h * 0.55 * oil) / 2, 0.02]}>
          <cylinderGeometry args={[0.30, 0.30, h * 0.55 * oil, 18]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
        </mesh>
      )}
      {/* batang as */}
      <mesh position={[0, h * 0.64 + (h * 0.36) / 2, 0]}>
        <cylinderGeometry args={[0.13, 0.13, h * 0.36 + 0.3, 14]} />
        <meshStandardMaterial color="#D7DBDE" roughness={0.25} />
      </mesh>
      {/* seal karet di mulut tabung */}
      <mesh position={[0, h * 0.64, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.30, 0.11, 10, 24]} />
        <meshStandardMaterial color={INK} roughness={0.8} />
      </mesh>
      {/* cincin oli bocor di seal */}
      {drip > 0 && (
        <mesh position={[0, h * 0.64 + 0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.20, 0.07, 8, 20]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.95 * drip} />
        </mesh>
      )}
      {/* tetes oli jatuh */}
      {drip > 0 && [0, 1].map((i) => {
        const pp = (local * 0.03 + i / 2) % 1;
        return (
          <mesh key={i} position={[0.30, h * 0.60 - pp * 0.9, 0.18]} scale={[0.8, 1.4, 0.8]}>
            <sphereGeometry args={[0.075, 10, 8]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.95 * drip * (1 - pp * 0.5)} />
          </mesh>
        );
      })}
      {/* kerak hitam: gumpalan gelap nempel di as/tabung atas */}
      {crust > 0 && Array.from({ length: 14 }).map((_, i) => {
        const a = hash01(i * 3.7) * Math.PI * 2;
        const yy = h * 0.52 + hash01(i * 7.1) * h * 0.30;
        const rr = 0.30 + hash01(i * 5.3) * 0.10;
        const on = crust * 14 > i ? 1 : 0;
        return on ? (
          <mesh key={i} position={[Math.cos(a) * rr, yy, Math.sin(a) * rr * 0.6 + 0.12]}>
            <sphereGeometry args={[0.10 + hash01(i * 9) * 0.07, 8, 6]} />
            <meshStandardMaterial color="#2A2620" roughness={0.95} />
          </mesh>
        ) : null;
      })}
      {/* per: ring bertumpuk miring bergantian = helix terbaca */}
      {showSpring && Array.from({ length: rings }).map((_, i) => {
        const t = i / (rings - 1);
        return (
          <mesh key={i} position={[0, 0.25 + t * (h - 0.45), 0]} rotation={[Math.PI / 2 + 0.22, 0, t * 0.6]}>
            <torusGeometry args={[0.52, 0.085, 10, 28]} />
            <meshStandardMaterial color={springColor} roughness={0.5} />
          </mesh>
        );
      })}
      {/* mata atas-bawah */}
      <mesh position={[0, h + 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.20, 0.08, 8, 20]} />
        <meshStandardMaterial color="#3A3F45" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.20, 0.08, 8, 20]} />
        <meshStandardMaterial color="#3A3F45" roughness={0.5} />
      </mesh>
    </group>
  );
};

// S1: lewat polisi tidur, belakang jedug mentok
const SpeedBumpScene: React.FC<SceneProps> = ({ local, bike, asphalt }) => {
  // polisi tidur bergerak kanan->kiri melewati roda; jedug saat di roda belakang
  const cycle = (local % 86) / 86;
  const bumpX = 5.2 - cycle * 10.4;
  const hit = Math.exp(-Math.pow((bumpX + 1.15) / 0.55, 2)); // roda belakang ~x -1.35
  const front = Math.exp(-Math.pow((bumpX - 1.15) / 0.55, 2));
  const dip = hit * 0.16;
  const pitch = (front - hit) * 0.05;
  return (
    <group>
      <MorningRoad local={local} asphalt={asphalt} scroll={0.05} />
      {/* polisi tidur */}
      <group position={[bumpX, 0, 1.4]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]} scale={[1, 1, 0.62]}>
          <cylinderGeometry args={[0.34, 0.34, 5.6, 20]} />
          <meshStandardMaterial color="#E8C33A" roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
        {[-1.8, -0.6, 0.6, 1.8].map((z) => (
          <mesh key={z} position={[0, 0.19, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.5, 0.7]} />
            <meshStandardMaterial color={INK} roughness={0.8} />
          </mesh>
        ))}
      </group>
      <group position={[-0.2, -dip + front * 0.10, 1.0]} rotation={[0, 0, pitch]}>
        <BikeWithRider bike={bike} local={local} wobble={0.25} />
      </group>
      {hit > 0.25 && (
        <mesh position={[-1.2, 0.95, 1.85]} scale={0.55 + hit * 0.4}>
          <torusGeometry args={[0.55, 0.05, 8, 32]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={hit} />
        </mesh>
      )}
      <VibBars local={local} x={-2.0} y={1.5} z={1.8} />
      <ContactShadow x={-0.2} z={1.4} r={1.9} o={0.35} />
    </group>
  );
};

// S2: per vs oli — per nahan beban, oli ngerem pantulan, oli bocor redaman hilang
const SpringOilScene: React.FC<SceneProps> = ({ frame, local }) => {
  const leak = easeIO(clamp01((frame - 366) / 45)); // L6 mulai ~378
  const press = (Math.sin(local * 0.09) + 1) / 2;
  const damped = 0.35 + Math.sin(local * 0.09 - 0.9) * 0.10 * (1 - leak);
  const bounce = Math.abs(Math.sin(local * 0.35)) * 0.22 * leak;
  return (
    <DioramaStage local={local}>
      {/* kiri: per + beban */}
      <group position={[-1.55, 0.62, 0]}>
        <ShockUnit compress={0.25 + press * 0.45} oil={0} springColor="#3E7CB1" local={local} />
        <mesh position={[0, 2.92 - press * 0.30, 0]}>
          <boxGeometry args={[1.5, 0.7, 1.1]} />
          <meshStandardMaterial color={BLUE_GREY} roughness={0.8} />
        </mesh>
        <mesh position={[0, 2.92 - press * 0.30, 0.57]}>
          <boxGeometry args={[1.1, 0.4, 0.05]} />
          <meshStandardMaterial color={WHITE} roughness={0.7} />
        </mesh>
      </group>
      {/* kanan: tabung oli cutaway */}
      <group position={[1.55, 0.62, 0]}>
        <ShockUnit compress={damped + bounce * 1.6} oil={1 - leak * 0.85} springColor={AMBER}
          drip={leak} local={local} />
      </group>
      <mesh position={[1.55, 2.1, 0.95]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[1.05, 0.05, 8, 44]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.85} />
      </mesh>
      {leak > 0.4 && <VibBars local={local} x={1.55} y={4.35} z={0.7} />}
    </DioramaStage>
  );
};

// S3: as basah berminyak, seal bocor, debu jadi kerak hitam
const WetRodScene: React.FC<SceneProps> = ({ frame, local }) => {
  const crust = easeIO(clamp01((frame - 560) / 60)); // L9 ~590
  const compress = 0.3 + Math.sin(local * 0.12) * 0.12;
  return (
    <DioramaStage local={local}>
      <group position={[-0.5, 0.55, 0]} rotation={[0, 0, 0.30]} scale={1.18}>
        <ShockUnit compress={compress} oil={0.75} springColor="#3E7CB1"
          drip={1} crust={crust} local={local} />
      </group>
      {/* partikel debu melayang menuju as */}
      {Array.from({ length: 18 }).map((_, i) => {
        const pp = (local * 0.012 + hash01(i * 3.1)) % 1;
        const x = 2.6 - pp * 2.2 + Math.sin(local * 0.1 + i) * 0.2;
        const y = 1.2 + hash01(i * 7.7) * 2.6 - pp * 0.4;
        return (
          <mesh key={i} position={[x, y, 0.7]}>
            <sphereGeometry args={[0.05 + hash01(i * 5) * 0.035, 8, 6]} />
            <meshBasicMaterial color="#C9A86A" transparent opacity={0.9} />
          </mesh>
        );
      })}
      <mesh position={[-0.55, 2.55, 0.95]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[0.72, 0.05, 8, 40]} />
        <meshBasicMaterial color={ORANGE} transparent opacity={0.9} />
      </mesh>
      <VibBars local={local} x={1.9} y={3.9} z={0.7} />
    </DioramaStage>
  );
};

// S4: pasir menggores as, seal baru tetap bocor lewat baret
const ScratchScene: React.FC<SceneProps> = ({ frame, local }) => {
  const scratch = easeIO(clamp01((local - 10) / 55));
  const sealIn = easeIO(clamp01((frame - 740) / 40)); // L11 ~739
  const rodY = 2.45;
  return (
    <DioramaStage local={local}>
      {/* batang as horizontal besar */}
      <group position={[0, rodY, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.42, 0.42, 4.7, 24]} />
          <meshStandardMaterial color="#D7DBDE" roughness={0.25} />
        </mesh>
        {/* garis baret memanjang muncul bertahap */}
        {[-0.18, 0.02, 0.22].map((dy, i) => (
          <mesh key={i} position={[-2.4 + (scratch * 4.4) / 2 + i * 0.15, dy, 0.40]}>
            <boxGeometry args={[Math.max(scratch * 4.4 - i * 0.3, 0.01), 0.045, 0.03]} />
            <meshBasicMaterial color={i === 1 ? ORANGE : "#6B5636"} />
          </mesh>
        ))}
        {/* butiran pasir nempel di permukaan */}
        {Array.from({ length: 16 }).map((_, i) => {
          const x = -2.5 + hash01(i * 4.3) * 5.0;
          const on = scratch * 5.2 > x + 2.5;
          return on ? (
            <mesh key={i} position={[x, (hash01(i * 6.1) - 0.5) * 0.6, 0.42]}>
              <sphereGeometry args={[0.06 + hash01(i * 8) * 0.04, 8, 6]} />
              <meshStandardMaterial color="#C9A86A" roughness={0.9} />
            </mesh>
          ) : null;
        })}
        {/* seal baru meluncur masuk dari kanan */}
        <group position={[2.75 - sealIn * 1.35, 0, 0]}>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.52, 0.20, 12, 28]} />
            <meshStandardMaterial color={sealIn > 0.9 ? INK : "#3E7CB1"} roughness={0.8} />
          </mesh>
        </group>
        {/* oli tetap rembes lewat baret setelah seal terpasang */}
        {sealIn > 0.85 && [0, 1, 2].map((i) => {
          const pp = (local * 0.035 + i / 3) % 1;
          return (
            <mesh key={i} position={[1.35 - pp * 0.5, -0.45 - pp * 0.8, 0.35]} scale={[0.8, 1.4, 0.8]}>
              <sphereGeometry args={[0.08, 10, 8]} />
              <meshBasicMaterial color={AMBER} transparent opacity={0.95 * (1 - pp * 0.5)} />
            </mesh>
          );
        })}
      </group>
      {/* tabung di kiri */}
      <mesh position={[-2.55, rodY, -0.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.62, 0.62, 1.1, 22]} />
        <meshStandardMaterial color="#5B6066" roughness={0.45} />
      </mesh>
      <VibBars local={local} x={2.1} y={3.85} z={0.7} />
    </DioramaStage>
  );
};

// S5: tes tekan jok — sehat naik sekali diam vs rusak mantul berkali-kali
const PressTestScene: React.FC<SceneProps> = ({ frame, local }) => {
  const press = easeIO(clamp01(local / 35)); // tekan
  const rel = clamp01((local - 55) / 90); // lepas
  const healthyY = press < 1 ? -press * 0.4 : -0.4 * Math.exp(-rel * 6) * Math.cos(rel * 5);
  const brokenY = press < 1 ? -press * 0.4 : -0.4 * Math.exp(-rel * 1.1) * Math.cos(rel * 22);
  const Unit: React.FC<{ x: number; y: number; col: string; broken?: boolean }> = ({ x, y, col, broken }) => (
    <group position={[x, 0.62, 0]}>
      {/* roda belakang */}
      <group position={[0.55, 0.75, -0.35]}>
        <mesh><torusGeometry args={[0.72, 0.20, 12, 36]} /><meshStandardMaterial color={TIRE} roughness={0.9} /></mesh>
        <mesh><torusGeometry args={[0.48, 0.07, 8, 32]} /><meshStandardMaterial color={STEEL} roughness={0.4} /></mesh>
      </group>
      <group position={[-0.35, 0.55, 0]} rotation={[0, 0, 0.35]} scale={0.78}>
        <ShockUnit compress={0.35 - y * 0.9} oil={broken ? 0.15 : 0.95} springColor={col}
          drip={broken ? 0.8 : 0} local={local} />
      </group>
      {/* jok + bodi belakang */}
      <group position={[0, 2.58 + y, 0]}>
        <mesh><boxGeometry args={[1.8, 0.42, 0.95]} /><meshStandardMaterial color={col} roughness={0.6} /></mesh>
        <mesh position={[-0.1, 0.32, 0]}><boxGeometry args={[1.7, 0.28, 0.8]} /><meshStandardMaterial color={INK} roughness={0.8} /></mesh>
      </group>
      {/* tangan menekan (blok) saat fase tekan */}
      {press < 1 && (
        <mesh position={[0, 3.55 - press * 0.4, 0.3]}>
          <boxGeometry args={[0.9, 0.5, 0.9]} />
          <meshStandardMaterial color="#E8B98A" roughness={0.8} />
        </mesh>
      )}
    </group>
  );
  return (
    <DioramaStage local={local}>
      <Unit x={-1.45} y={healthyY} col="#5E8E64" />
      <Unit x={1.45} y={brokenY} col="#3E7CB1" broken />
      {frame >= 889 && <VibBars local={local} x={1.45} y={4.0} z={0.7} />}
      {frame >= 889 && (
        <group position={[-1.45, 3.85, 0.7]} scale={0.85}>
          <mesh position={[-0.16, -0.08, 0]} rotation={[0, 0, -0.7]}><boxGeometry args={[0.42, 0.13, 0.08]} /><meshBasicMaterial color={AMBER} /></mesh>
          <mesh position={[0.18, 0.1, 0]} rotation={[0, 0, 0.65]}><boxGeometry args={[0.78, 0.13, 0.08]} /><meshBasicMaterial color={AMBER} /></mesh>
        </group>
      )}
    </DioramaStage>
  );
};

// S6: ban aus nggak rata + limbung di tikungan, penutup
const WobbleCloseScene: React.FC<SceneProps> = ({ frame, local, bike, asphalt }) => {
  const lean = Math.sin(local * 0.05) * 0.16;
  return (
    <group>
      <MorningRoad local={local} asphalt={asphalt} scroll={0.055} />
      <group position={[-0.2, 0, 1.0]} rotation={[0, 0, lean]}>
        <BikeWithRider bike={bike} local={local} wobble={0.85} />
      </group>
      {/* ring amber di ban belakang: aus nggak rata */}
      <mesh position={[-1.35, 0.62, 1.8]} scale={1 + Math.sin(local * 0.3) * 0.06}>
        <torusGeometry args={[0.58, 0.045, 8, 32]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.95} />
      </mesh>
      <VibBars local={local} x={-2.0} y={1.6} z={1.8} />
      <ContactShadow x={-0.2} z={1.4} r={1.9} o={0.35} />
    </group>
  );
};

// ---------- overlay 2D ----------
const HookTitle: React.FC<{ frame: number }> = ({ frame }) => {
  const pop = spring({ frame, fps: FPS, config: { damping: 12 } });
  const fade = interpolate(frame, [88, 104], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame > 104) return null;
  return (
    <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center", opacity: fade, transform: `scale(${0.85 + pop * 0.15})` }}>
      <div style={{ fontFamily: FONT, fontSize: 84, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>SHOCK JEDUG</div>
      <div style={{ fontFamily: FONT, fontSize: 84, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>TERUS?</div>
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
  if (frame < 1134) return null;
  return (
    <div style={{ position: "absolute", top: 590, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 20, padding: "20px 30px", fontFamily: FONT, fontSize: 54, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.2 }}>
        Shock lo jedug<br />juga?
      </div>
      {frame >= 1176 && (
        <div style={{ textAlign: "center" }}><div style={{ marginTop: 22, display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 14, padding: "8px 22px", fontFamily: FONT, fontSize: 36, fontWeight: 700, color: AMBER, textShadow: TEXT_SHADOW }}>Ceritain di komen</div></div>
      )}
    </div>
  );
};

export const ShockJedugExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor shock-jedug"));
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
  else if (scene === 1) { camPos = lerp3([1.7, 3.4, 9.8], [-1.2, 3.1, 9.4], p); camTarget = [0, 2.2, 0]; }
  else if (scene === 2) { camPos = lerp3([-1.6, 3.6, 9.6], [1.2, 3.3, 9.2], p); camTarget = [0.1, 2.2, 0]; }
  else if (scene === 3) { camPos = lerp3([1.5, 3.5, 9.6], [-1.3, 3.2, 9.2], p); camTarget = [0.2, 2.2, 0]; }
  else if (scene === 4) { camPos = lerp3([-1.6, 3.6, 10.0], [1.4, 3.3, 9.6], p); camTarget = [0, 2.4, 0]; }
  else { camPos = lerp3([3.0, 2.9, 11.6], [2.5, 2.6, 11.0], p); camTarget = [0.1, 1.2, 0.6]; }
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const sp = { frame, local, sceneLen, bike, asphalt };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <SpeedBumpScene {...sp} />}
        {scene === 1 && <SpringOilScene {...sp} />}
        {scene === 2 && <WetRodScene {...sp} />}
        {scene === 3 && <ScratchScene {...sp} />}
        {scene === 4 && <PressTestScene {...sp} />}
        {scene === 5 && <WobbleCloseScene {...sp} />}
      </ThreeCanvas>

      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 101 && frame < 172} text="SHOCKBREAKER MINTA DICEK" bg={ORANGE} color={WHITE} size={46} />
      <Chip show={frame >= 172 && frame < 237} text="JANGAN CUMA GANTI PERNYA" bg={WHITE} size={46} />
      <Chip show={frame >= 237 && frame < 306} text="PER = NAHAN BEBAN" bg={AMBER} size={52} />
      <Chip show={frame >= 306 && frame < 378} text="OLI = NGEREM PANTULAN" bg={WHITE} size={48} />
      <Chip show={frame >= 378 && frame < 458} text="OLI BOCOR, REDAMAN HILANG" bg={ORANGE} color={WHITE} size={44} />
      <Chip show={frame >= 458 && frame < 519} text="BATANG AS BASAH BERMINYAK?" bg={WHITE} size={44} />
      <Chip show={frame >= 519 && frame < 590} text="SEAL KARET SUDAH BOCOR" bg={AMBER} size={48} />
      <Chip show={frame >= 590 && frame < 669} text="DEBU JADI KERAK HITAM" bg={WHITE} size={48} />
      <Chip show={frame >= 669 && frame < 739} text="PASIR NGGORES BATANG AS" bg={AMBER} size={46} />
      <Chip show={frame >= 739 && frame < 816} text="SEAL BARU PUN BOCOR LAGI" bg={ORANGE} color={WHITE} size={44} />
      <Chip show={frame >= 816 && frame < 889} text="TEKAN JOK, LEPAS PELAN" bg={WHITE} size={48} />
      <Chip show={frame >= 889 && frame < 979} text="MANTUL TERUS = REDAMAN HABIS" bg={ORANGE} color={WHITE} size={42} />
      <Chip show={frame >= 979 && frame < 1063} text="BAN AUS NGGAK RATA" bg={AMBER} size={52} />
      <Chip show={frame >= 1063 && frame < 1134} text="TIKUNGAN TERASA LIMBUNG" bg={WHITE} size={46} />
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
