// Stang Goyang Sendiri — Profil B toy-explainer (video 19 seri harian Maya).
// Naskah 16 kalimat VO, judul "STANG GOYANG SENDIRI?". VO Piper lokal
// id_ID-news_tts-medium TANPA AI Studio; uji lafal lolos tanpa respelling
// (komstir, oblak, benjol, pelek). Timeline ./dialogue.ts dari durasi WAV
// asli; kata PROPOSIONAL per panjang kata (faster-whisper terblokir HF 403
// — deviasi tercatat). GLB motor motorcycle-cartoony.glb (CC0) + rider
// prosedural; cutaway ban/pelek/bearing/komstir prosedural di dalam dunia
// 3D (tidak ada GLB-nya). Satu aksen amber/oranye hanya pada bagian yang
// dijelaskan/callout. Slot Selasa 15 Des 2026 pagi WIB.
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
const AUDIO_DIR = "audio/stang-goyang";
// S1 L1-2 stang goyang di jalan | S2 L3-7 ban depan duluan (angin/benjol/aus)
// S3 L8-9 pelek peyang | S4 L10-11 bearing oblak | S5 L12-14 komstir+shock
// S6 L15-16 bengkel cek ban + penutup
const SCENE_BOUNDS = [0, 152, 521, 681, 838, 1074, 1271];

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

// roda depan toy: ban torus + tapak + pelek + jari-jari + hub.
// benjol: tonjolan di ban ikut berputar. aus: tapak tidak rata.
// peyang: segmen pelek amber menyimpang.
const FrontWheel: React.FC<{
  rot: number; benjol?: number; aus?: number; peyang?: number; squash?: number;
}> = ({ rot, benjol = 0, aus = 0, peyang = 0, squash = 0 }) => (
  <group scale={[1 + squash * 0.05, 1 - squash * 0.09, 1]}>
    <group rotation={[0, 0, rot]}>
      <mesh>
        <torusGeometry args={[1.05, 0.30, 14, 40]} />
        <meshStandardMaterial color={TIRE} roughness={0.9} />
      </mesh>
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const h = 0.10 - aus * hash01(i * 3.7) * 0.075;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 1.33, Math.sin(a) * 1.33, 0]}
            rotation={[0, 0, a + Math.PI / 2]}
          >
            <boxGeometry args={[0.30, h, 0.52]} />
            <meshStandardMaterial color="#26292E" roughness={0.95} />
          </mesh>
        );
      })}
      {benjol > 0 && (
        <mesh position={[1.30, 0, 0]} scale={[0.75, 1.25, 1.05]}>
          <sphereGeometry args={[0.34 * benjol + 0.001, 14, 12]} />
          <meshStandardMaterial color="#454B52" roughness={0.9} />
        </mesh>
      )}
      <mesh>
        <torusGeometry args={[0.70, 0.09, 10, 36]} />
        <meshStandardMaterial color={STEEL} roughness={0.4} />
      </mesh>
      {peyang > 0 && (
        <mesh position={[-0.62, 0.34, 0.16 * peyang]} rotation={[0.5 * peyang, 0, 0.9]}>
          <boxGeometry args={[0.55, 0.16, 0.16]} />
          <meshStandardMaterial color={AMBER} roughness={0.45} />
        </mesh>
      )}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.37, Math.sin(a) * 0.37, 0]}
            rotation={[0, 0, a + Math.PI / 2]}
          >
            <boxGeometry args={[0.07, 0.68, 0.07]} />
            <meshStandardMaterial color="#9AA1A8" roughness={0.45} />
          </mesh>
        );
      })}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.20, 0.20, 0.42, 18]} />
        <meshStandardMaterial color="#5B6066" roughness={0.45} />
      </mesh>
    </group>
  </group>
);

// garpu depan + spakbor di atas roda
const Fork: React.FC = () => (
  <group>
    {[-0.34, 0.34].map((z) => (
      <group key={z}>
        <mesh position={[0.42, 1.05, z]} rotation={[0, 0, -0.38]}>
          <cylinderGeometry args={[0.09, 0.11, 2.3, 12]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.4} />
        </mesh>
        <mesh position={[0.18, 0.35, z]} rotation={[0, 0, -0.38]}>
          <cylinderGeometry args={[0.13, 0.13, 0.9, 12]} />
          <meshStandardMaterial color="#3E7CB1" roughness={0.55} />
        </mesh>
      </group>
    ))}
    <mesh position={[0, 0.12, 0]} rotation={[0, 0, 0.35]}>
      <torusGeometry args={[1.45, 0.09, 8, 24, 1.5]} />
      <meshStandardMaterial color="#B0574F" roughness={0.6} />
    </mesh>
  </group>
);

// pressure gauge: lingkaran + jarum (needle -1 rendah .. 1 cukup)
const Gauge: React.FC<{ needle: number; s?: number }> = ({ needle, s = 1 }) => (
  <group scale={s}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.55, 0.55, 0.18, 28]} />
      <meshStandardMaterial color="#3A3F45" roughness={0.55} />
    </mesh>
    <mesh position={[0, 0, 0.10]}>
      <circleGeometry args={[0.46, 28]} />
      <meshStandardMaterial color={WHITE} roughness={0.4} />
    </mesh>
    <mesh position={[-0.30, -0.18, 0.12]} rotation={[0, 0, 0.7]}>
      <boxGeometry args={[0.30, 0.10, 0.03]} />
      <meshBasicMaterial color={ORANGE} />
    </mesh>
    <group position={[0, 0, 0.14]} rotation={[0, 0, -needle * 1.9]}>
      <mesh position={[0, 0.19, 0]}>
        <boxGeometry args={[0.05, 0.40, 0.03]} />
        <meshBasicMaterial color={INK} />
      </mesh>
    </group>
    <mesh position={[0, 0, 0.16]}>
      <sphereGeometry args={[0.07, 10, 8]} />
      <meshBasicMaterial color={AMBER} />
    </mesh>
    <mesh position={[0, -0.72, 0]}>
      <cylinderGeometry args={[0.06, 0.06, 0.4, 10]} />
      <meshStandardMaterial color="#5B6066" roughness={0.5} />
    </mesh>
  </group>
);

// batang getar amber
const VibBars: React.FC<{ local: number; x: number; y: number; z?: number }> =
  ({ local, x, y, z = 0.7 }) => (
    <group>
      {[-0.32, 0, 0.32].map((dy, i) => (
        <mesh
          key={i}
          position={[x, y + dy, z]}
          rotation={[0, 0, Math.sin(local * 0.7 + i * 2) * 0.55]}
        >
          <boxGeometry args={[0.55, 0.08, 0.08]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.95} />
        </mesh>
      ))}
    </group>
  );

// S1: jalan lurus pagi, stang goyang kiri-kanan sendiri
const WobbleRoadScene: React.FC<SceneProps> = ({ local, bike, asphalt }) => {
  const amp = easeIO(clamp01(local / 40));
  return (
    <group>
      <MorningRoad local={local} asphalt={asphalt} />
      <group position={[-0.2, 0, 1.0]}>
        <BikeWithRider bike={bike} local={local} wobble={amp} />
      </group>
      {/* ring amber di area stang depan */}
      <mesh
        position={[0.95 + Math.sin(local * 0.08) * 0.30 * amp, 1.62, 1.65]}
        scale={1 + Math.sin(local * 0.25) * 0.06}
      >
        <torusGeometry args={[0.50, 0.045, 8, 32]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.95} />
      </mesh>
      <VibBars local={local} x={1.75} y={1.7} z={1.6} />
      <ContactShadow x={-0.2} z={1.4} r={1.9} o={0.35} />
    </group>
  );
};

// S2: ban depan duluan — angin kurang, benjol, aus nggak rata
const FrontTireScene: React.FC<SceneProps> = ({ frame, local }) => {
  const squash = frame >= 295 && frame < 443 ? easeIO(clamp01((frame - 295) / 30)) : frame >= 443 ? 0.4 : 0;
  const benjol = frame >= 371 ? easeIO(clamp01((frame - 371) / 30)) : 0;
  const aus = frame >= 443 ? easeIO(clamp01((frame - 443) / 30)) : 0;
  const needle = frame >= 295 ? -0.75 : -0.2;
  const jitter = Math.sin(local * 1.7) * 0.03 * (0.4 + benjol);
  return (
    <group scale={0.88}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[6.4, 0.55, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {/* penyangga roda */}
      {[-0.75, 0.75].map((z) => (
        <mesh key={z} position={[0, 0.95, z]}>
          <boxGeometry args={[0.22, 1.0, 0.22]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.6} />
        </mesh>
      ))}
      <group position={[0.15 + jitter, 1.95, 0]}>
        <FrontWheel rot={-local * 0.055} benjol={benjol} aus={aus} squash={squash} />
        <Fork />
      </group>
      {/* gauge tekanan di kiri */}
      <group position={[-2.0, 2.9, 0.5]}>
        <Gauge needle={needle} s={1.0} />
      </group>
      <mesh position={[-2.0, 1.55, 0.3]}>
        <boxGeometry args={[0.2, 1.1, 0.2]} />
        <meshStandardMaterial color="#7E8B96" roughness={0.6} />
      </mesh>
      {/* ring amber callout ban */}
      <mesh position={[0.15, 1.95, 0.85]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[1.55, 0.05, 8, 48]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
      <VibBars local={local} x={1.55} y={3.3} z={0.7} />
    </group>
  );
};

// S3: pelek peyang habis hantam lubang, putaran oleng
const BentRimScene: React.FC<SceneProps> = ({ local, asphalt }) => {
  const wob = Math.sin(local * 0.14) * 0.16;
  return (
    <group scale={0.88}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      {/* strip aspal + lubang */}
      <mesh position={[0, 0.30, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.6, 3.0]} />
        <meshStandardMaterial map={asphalt} roughness={0.55} />
      </mesh>
      <mesh position={[-1.5, 0.34, 0.5]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.3, 1, 1]}>
        <circleGeometry args={[0.55, 24]} />
        <meshStandardMaterial color="#22252A" roughness={1} />
      </mesh>
      <mesh position={[-1.5, 0.36, 0.5]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.3, 1, 1]}>
        <ringGeometry args={[0.51, 0.64, 24]} />
        <meshBasicMaterial color={ORANGE} transparent opacity={0.9} />
      </mesh>
      {[-0.75, 0.75].map((z) => (
        <mesh key={z} position={[0.5, 0.95, z]}>
          <boxGeometry args={[0.22, 1.0, 0.22]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.6} />
        </mesh>
      ))}
      <group position={[0.65, 1.95 + Math.abs(Math.sin(local * 0.14)) * 0.05, 0]} rotation={[0, wob, 0]}>
        <FrontWheel rot={-local * 0.055} peyang={1} />
        <Fork />
      </group>
      <mesh position={[0.65, 1.95, 0.9]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[1.55, 0.05, 8, 48]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
      <VibBars local={local} x={2.2} y={3.3} z={0.7} />
    </group>
  );
};

// S4: cutaway bearing roda oblak di dalam dunia 3D
const BearingScene: React.FC<SceneProps> = ({ local }) => {
  const shift = Math.sin(local * 0.13) * 0.22;
  const tilt = Math.sin(local * 0.13 + 0.5) * 0.13;
  return (
    <group scale={0.9}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[6.2, 0.55, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {[-0.9, 0.9].map((z) => (
        <mesh key={z} position={[0, 1.0, z]}>
          <boxGeometry args={[0.24, 1.05, 0.24]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.6} />
        </mesh>
      ))}
      {/* outline roda miring ikut oblak */}
      <group position={[shift, 2.15, 0]} rotation={[0, tilt, 0]}>
        <mesh>
          <torusGeometry args={[1.42, 0.16, 12, 44]} />
          <meshStandardMaterial color={TIRE} roughness={0.9} transparent opacity={0.92} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.95, 0.07, 10, 40]} />
          <meshStandardMaterial color={STEEL} roughness={0.4} />
        </mesh>
      </group>
      {/* bearing: ring luar, pelor, ring dalam */}
      <group position={[shift * 0.6, 2.15, 0.35]}>
        <mesh>
          <torusGeometry args={[0.62, 0.13, 12, 40]} />
          <meshStandardMaterial color="#5B6066" roughness={0.4} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.30, 0.10, 12, 32]} />
          <meshStandardMaterial color={STEEL} roughness={0.35} />
        </mesh>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2 + local * 0.03;
          const gap = i === 2 ? 0.10 : 0; // satu pelor aus, celah oblak
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * (0.46 + gap), Math.sin(a) * (0.46 + gap), i === 2 ? 0.20 : 0]}
            >
              <sphereGeometry args={[i === 2 ? 0.16 : 0.135, 14, 12]} />
              <meshStandardMaterial color={i === 2 ? AMBER : "#D7DBDF"} roughness={0.25} />
            </mesh>
          );
        })}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.9, 16]} />
          <meshStandardMaterial color="#3A3F45" roughness={0.45} />
        </mesh>
      </group>
      {/* panah kiri-kanan gerakan oblak */}
      {[-1, 1].map((dir) => (
        <group key={dir} position={[dir * (1.95 + Math.sin(local * 0.13) * 0.12 * dir), 2.15, 0.7]} rotation={[0, 0, dir > 0 ? -Math.PI / 2 : Math.PI / 2]}>
          <mesh>
            <coneGeometry args={[0.20, 0.5, 14]} />
            <meshBasicMaterial color={ORANGE} transparent opacity={0.95} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.15, 0.95]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[0.95, 0.05, 8, 44]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

// S5: komstir longgar + pelor aus tertahan di tengah + shock bocor sebelah
const SteeringHeadScene: React.FC<SceneProps> = ({ frame, local }) => {
  // L12 liar: yaw besar. L13 tertahan: dead-zone di tengah. L14 shock.
  const raw = Math.sin(local * 0.15);
  const held = frame >= 916;
  const shaped = held
    ? Math.sign(raw) * Math.max(0, Math.abs(raw) - 0.45) * 1.5
    : raw;
  const yaw = shaped * 0.42;
  return (
    <group scale={0.9}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[6.6, 0.55, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {/* rakitan kemudi menghadap kamera: stang horizontal terbaca */}
      <group position={[-1.05, 0, 0]}>
        {/* pipa rangka belakang, kecil, tidak menutupi hero */}
        <mesh position={[0.75, 1.7, -0.45]} rotation={[0, 0, 0.95]}>
          <cylinderGeometry args={[0.13, 0.13, 2.4, 12]} />
          <meshStandardMaterial color="#3E7CB1" roughness={0.55} />
        </mesh>
        <mesh position={[-0.7, 1.5, -0.45]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.12, 0.12, 2.0, 12]} />
          <meshStandardMaterial color="#3E7CB1" roughness={0.55} />
        </mesh>
        {/* rumah komstir (head tube) */}
        <mesh position={[0, 2.85, 0]} rotation={[0, 0, -0.22]}>
          <cylinderGeometry args={[0.30, 0.30, 1.0, 18]} />
          <meshStandardMaterial color="#5B6066" roughness={0.45} />
        </mesh>
        {/* stang + garpu berputar liar / tertahan di tengah */}
        <group position={[0, 2.85, 0]} rotation={[0, yaw, yaw * 0.38 - 0.22]}>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 1.5, 14]} />
            <meshStandardMaterial color={STEEL} roughness={0.35} />
          </mesh>
          {[0.5, -0.5].map((y) => (
            <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.25, 0.09, 10, 24]} />
              <meshStandardMaterial color={AMBER} roughness={0.4} />
            </mesh>
          ))}
          {/* stang horizontal sumbu-x + grip + spion */}
          <group position={[0, 0.95, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.07, 0.07, 2.3, 12]} />
              <meshStandardMaterial color="#3A3F45" roughness={0.45} />
            </mesh>
            {[-1.02, 1.02].map((x) => (
              <group key={x}>
                <mesh position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.11, 0.11, 0.44, 12]} />
                  <meshStandardMaterial color={INK} roughness={0.8} />
                </mesh>
                <mesh position={[x * 0.82, 0.28, 0]} rotation={[0, 0, x > 0 ? -0.35 : 0.35]}>
                  <cylinderGeometry args={[0.035, 0.035, 0.55, 8]} />
                  <meshStandardMaterial color="#3A3F45" roughness={0.5} />
                </mesh>
                <mesh position={[x * 0.95, 0.58, 0]}>
                  <boxGeometry args={[0.42, 0.28, 0.07]} />
                  <meshStandardMaterial color="#BFD9E8" roughness={0.25} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, 0.14, 0.1]}>
              <boxGeometry args={[0.5, 0.3, 0.16]} />
              <meshStandardMaterial color="#2C3036" roughness={0.55} />
            </mesh>
          </group>
          {/* garpu dua kaki melebar ke roda kecil */}
          {[-0.52, 0.52].map((x) => (
            <mesh key={x} position={[x * 0.72, -1.35, 0]} rotation={[0, 0, x > 0 ? 0.16 : -0.16]}>
              <cylinderGeometry args={[0.09, 0.11, 1.9, 12]} />
              <meshStandardMaterial color="#7E8B96" roughness={0.4} />
            </mesh>
          ))}
          <mesh position={[0, -2.15, -0.1]}>
            <torusGeometry args={[0.52, 0.15, 12, 32]} />
            <meshStandardMaterial color={TIRE} roughness={0.9} />
          </mesh>
          <mesh position={[0, -2.15, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.5, 14]} />
            <meshStandardMaterial color="#5B6066" roughness={0.45} />
          </mesh>
        </group>
        <mesh position={[0, 2.85, 0.75]} scale={1 + Math.sin(local * 0.25) * 0.04}>
          <torusGeometry args={[0.72, 0.05, 8, 40]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
        </mesh>
      </group>
      {/* shock depan sepasang, kanan bocor oli */}
      <group position={[1.55, 0, 0]}>
        {[-0.55, 0.55].map((x, i) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 2.35, 0]}>
              <cylinderGeometry args={[0.16, 0.16, 1.5, 14]} />
              <meshStandardMaterial color={STEEL} roughness={0.35} />
            </mesh>
            <mesh position={[0, 1.25, 0]}>
              <cylinderGeometry args={[0.23, 0.23, 1.15, 14]} />
              <meshStandardMaterial color={i === 1 ? "#6E7378" : "#3E7CB1"} roughness={0.55} />
            </mesh>
            {[0, 1, 2, 3].map((r) => (
              <mesh key={r} position={[0, 1.95 + r * 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.24, 0.045, 8, 20]} />
                <meshStandardMaterial color="#3A3F45" roughness={0.6} />
              </mesh>
            ))}
          </group>
        ))}
        {/* tetes oli shock bocor */}
        {[0, 1, 2].map((i) => {
          const pp = (local * 0.025 + i / 3) % 1;
          return (
            <mesh key={i} position={[0.88, 1.55 - pp * 0.95, 0.28]} scale={[0.8, 1.3, 0.8]}>
              <sphereGeometry args={[0.09, 10, 8]} />
              <meshBasicMaterial color={ORANGE} transparent opacity={0.95 * (1 - pp * 0.4)} />
            </mesh>
          );
        })}
        <mesh position={[0.88, 0.62, 0.28]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.34, 20]} />
          <meshBasicMaterial color="#3A3F45" transparent opacity={0.55} />
        </mesh>
        {frame >= 994 && (
          <mesh position={[0.55, 1.7, 0.75]} scale={1 + Math.sin(local * 0.25) * 0.04}>
            <torusGeometry args={[0.50, 0.05, 8, 36]} />
            <meshBasicMaterial color={ORANGE} transparent opacity={0.9} />
          </mesh>
        )}
      </group>
    </group>
  );
};

// S6: bengkel cek ban pakai gauge, stang stabil lagi
const WorkshopScene: React.FC<SceneProps> = ({ frame, local, sceneLen, bike }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const needle = -0.7 + easeIO(clamp01(p * 1.6)) * 1.35;
  const stable = easeIO(clamp01(p * 1.4));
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
      <group position={[-0.7, 0, 1.0]}>
        <BikeWithRider bike={bike} local={local} wobble={(1 - stable) * 0.5} />
      </group>
      {/* gauge besar + selang ke ban depan */}
      <group position={[2.0, 1.35, 1.7]}>
        <Gauge needle={needle} s={1.05} />
      </group>
      <mesh position={[1.55, 0.75, 1.55]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.05, 0.05, 1.7, 10]} />
        <meshStandardMaterial color="#3A3F45" roughness={0.7} />
      </mesh>
      {/* tanda cek amber saat tekanan cukup */}
      {frame >= 1153 && (
        <group position={[2.0, 2.35, 1.85]} scale={0.8}>
          <mesh position={[-0.16, -0.08, 0]} rotation={[0, 0, -0.7]}>
            <boxGeometry args={[0.42, 0.13, 0.08]} />
            <meshBasicMaterial color={AMBER} />
          </mesh>
          <mesh position={[0.18, 0.1, 0]} rotation={[0, 0, 0.65]}>
            <boxGeometry args={[0.78, 0.13, 0.08]} />
            <meshBasicMaterial color={AMBER} />
          </mesh>
        </group>
      )}
      <Tree x={-5.9} z={-2.4} s={0.95} sway={local} />
      <LampPost x={5.6} z={-1.6} />
      <ContactShadow x={-0.4} z={1.2} r={2.6} o={0.32} />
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
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>STANG GOYANG</div>
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>SENDIRI?</div>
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
  if (frame < 1153) return null;
  return (
    <div style={{ position: "absolute", top: 590, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 20, padding: "20px 30px", fontFamily: FONT, fontSize: 54, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.2 }}>
        Stang lo pernah<br />goyang juga?
      </div>
      {frame >= 1195 && (
        <div style={{ textAlign: "center" }}><div style={{ marginTop: 22, display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 14, padding: "8px 22px", fontFamily: FONT, fontSize: 36, fontWeight: 700, color: AMBER, textShadow: TEXT_SHADOW }}>Ceritain di komen</div></div>
      )}
    </div>
  );
};

export const StangGoyangExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor stang-goyang"));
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
  else if (scene === 1) { camPos = lerp3([1.7, 3.4, 9.6], [-1.2, 3.1, 9.2], p); camTarget = [0, 2.2, 0]; }
  else if (scene === 2) { camPos = lerp3([-1.6, 3.6, 9.4], [1.2, 3.3, 9.0], p); camTarget = [0.2, 2.2, 0]; }
  else if (scene === 3) { camPos = lerp3([1.5, 3.5, 9.4], [-1.3, 3.2, 9.0], p); camTarget = [0, 2.2, 0]; }
  else if (scene === 4) { camPos = lerp3([-1.8, 3.6, 10.2], [1.4, 3.3, 9.8], p); camTarget = [0.1, 2.3, 0]; }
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
        {scene === 0 && <WobbleRoadScene {...sp} />}
        {scene === 1 && <FrontTireScene {...sp} />}
        {scene === 2 && <BentRimScene {...sp} />}
        {scene === 3 && <BearingScene {...sp} />}
        {scene === 4 && <SteeringHeadScene {...sp} />}
        {scene === 5 && <WorkshopScene {...sp} />}
      </ThreeCanvas>

      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 85 && frame < 152} text="JALAN LURUS AJA OLENG" bg={ORANGE} color={WHITE} size={46} />
      <Chip show={frame >= 152 && frame < 225} text="JANGAN LANGSUNG VONIS KOMSTIR" bg={WHITE} size={40} />
      <Chip show={frame >= 225 && frame < 295} text="BAN DEPAN DULUAN" bg={AMBER} size={52} />
      <Chip show={frame >= 295 && frame < 371} text="ANGIN KURANG, MOTOR LIMBUNG" bg={WHITE} size={42} />
      <Chip show={frame >= 371 && frame < 443} text="BAN BENJOL BIKIN GETAR" bg={AMBER} size={46} />
      <Chip show={frame >= 443 && frame < 521} text="AUS NGGAK RATA MAKIN KERASA" bg={WHITE} size={42} />
      <Chip show={frame >= 521 && frame < 595} text="PELEK PEYANG, RODA OLENG" bg={ORANGE} color={WHITE} size={46} />
      <Chip show={frame >= 595 && frame < 681} text="PUTARAN NGGAK SIMETRIS" bg={WHITE} size={46} />
      <Chip show={frame >= 681 && frame < 760} text="BEARING OBLAK" bg={AMBER} size={52} />
      <Chip show={frame >= 760 && frame < 838} text="RODA GOYANG, STANG IKUT GOYANG" bg={WHITE} size={40} />
      <Chip show={frame >= 838 && frame < 916} text="KOMSTIR LONGGAR, STANG LIAR" bg={ORANGE} color={WHITE} size={42} />
      <Chip show={frame >= 916 && frame < 994} text="PELOR AUS, TERTAHAN DI TENGAH" bg={WHITE} size={40} />
      <Chip show={frame >= 994 && frame < 1074} text="SHOCK BOCOR SEBELAH NGARUH" bg={AMBER} size={42} />
      <Chip show={frame >= 1074 && frame < 1153} text="CEK BAN DULU, BARU KOMSTIR" bg={WHITE} size={42} />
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
