// Rantai Bunyi Kretek-Kretek — Profil B toy-explainer (video 20 seri harian Maya).
// Naskah 16 kalimat VO, judul "RANTAI BUNYI KRETEK-KRETEK?". VO Piper lokal
// id_ID-news_tts-medium TANPA AI Studio; uji lafal lolos tanpa respelling
// (kretek, gir, mulur, kendor, pelumas, swing arm). Timeline ./dialogue.ts
// dari durasi WAV asli; kata PROPOSIONAL per panjang kata (faster-whisper
// terblokir HF 403 — deviasi tercatat). GLB motor motorcycle-cartoony.glb
// (CC0) + rider prosedural; cutaway rantai/gir prosedural di dalam dunia 3D
// (tidak ada GLB-nya). Satu aksen amber/oranye hanya pada rantai/callout.
// Slot Rabu 16 Des 2026 pagi WIB.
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
const AUDIO_DIR = "audio/rantai-bunyi";
// S1 L1-2 jalan pelan rantai bunyi | S2 L3-6 jangan ganti set, kering/kotor
// S3 L7-9 kendor hantam swing arm, terlalu kencang, miring | S4 L10-11 mulur
// S5 L12-14 gir runcing vs sehat | S6 L15-16 bersihkan lumasi + penutup
const SCENE_BOUNDS = [0, 164, 472, 716, 881, 1126, 1343];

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

// gir: cakram + gigi (sharp 0 tumpul simetris .. 1 runcing sirip hiu)
const Sprocket: React.FC<{ r: number; rot: number; sharp?: number; color?: string; teeth?: number }> =
  ({ r, rot, sharp = 0, color = "#7E8B96", teeth = 18 }) => (
    <group rotation={[0, 0, rot]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[r, r, 0.14, 36]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      {Array.from({ length: teeth }).map((_, i) => {
        const a = (i / teeth) * Math.PI * 2;
        const th = 0.16 + sharp * 0.13;
        const tw = 0.16 - sharp * 0.04;
        return (
          <mesh key={i} position={[Math.cos(a) * (r + th / 2 - 0.03), Math.sin(a) * (r + th / 2 - 0.03), 0]}
            rotation={[0, 0, a - Math.PI / 2 + sharp * 0.38]}>
            <boxGeometry args={[tw, th, 0.13]} />
            <meshStandardMaterial color={sharp > 0.5 ? AMBER : color} roughness={0.45} />
          </mesh>
        );
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, 0.09]}>
            <circleGeometry args={[r * 0.16, 16]} />
            <meshStandardMaterial color="#4A5058" roughness={0.7} />
          </mesh>
        );
      })}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[r * 0.22, r * 0.22, 0.3, 18]} />
        <meshStandardMaterial color="#3A3F45" roughness={0.45} />
      </mesh>
    </group>
  );

// jalur rantai: gir depan kecil (-1.7,2.0) r0.45, gir belakang (1.3,2.0) R0.95
const chainPath = (sag: number): [number, number][] => {
  const pts: [number, number][] = [];
  const fx = -1.7, rx = 1.3, cy = 2.0, fr = 0.52, rr = 1.02;
  for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([fx + (rx - fx) * t, cy + fr + (rr - fr) * t]); }
  for (let i = 1; i <= 16; i++) { const a = Math.PI / 2 - (i / 16) * Math.PI; pts.push([rx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
  for (let i = 1; i <= 20; i++) { const t = i / 20; pts.push([rx + (fx - rx) * t, cy - rr + (rr - fr) * t - Math.sin(t * Math.PI) * sag]); }
  for (let i = 1; i < 12; i++) { const a = -Math.PI / 2 - (i / 12) * Math.PI; pts.push([fx + Math.cos(a) * fr, cy + Math.sin(a) * fr]); }
  return pts;
};

const ChainLinks: React.FC<{ local: number; sag: number; speed?: number; dry?: number; zOff?: number }> =
  ({ local, sag, speed = 0.012, dry = 0, zOff = 0 }) => {
    const pts = chainPath(sag);
    const seg: number[] = [0];
    for (let i = 1; i <= pts.length; i++) {
      const a = pts[i - 1], b = pts[i % pts.length];
      seg.push(seg[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    const total = seg[seg.length - 1];
    const N = 46;
    const off = (local * speed) % 1;
    return (
      <group>
        {Array.from({ length: N }).map((_, k) => {
          const d = (((k / N + off) % 1) * total);
          let i = 1; while (seg[i] < d) i++;
          const a = pts[(i - 1) % pts.length], b = pts[i % pts.length];
          const t = (d - seg[i - 1]) / Math.max(seg[i] - seg[i - 1], 0.001);
          const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
          const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
          const amber = k % 9 === 0;
          return (
            <mesh key={k} position={[x, y, 0.12 + zOff * Math.sin(k * 0.7)]} rotation={[0, 0, ang]}>
              <boxGeometry args={[0.24, 0.13, 0.10]} />
              <meshStandardMaterial color={amber ? AMBER : dry > 0.5 ? "#8A6A4D" : "#4A5058"} roughness={0.5} />
            </mesh>
          );
        })}
      </group>
    );
  };

// rakitan rantai lengkap di diorama: roda belakang, swing arm, gir, rantai
const ChainDrive: React.FC<{
  local: number; sag: number; dry?: number; sharp?: number; speed?: number;
  misalign?: number; dust?: number; oil?: number;
}> = ({ local, sag, dry = 0, sharp = 0, speed = 0.012, misalign = 0, dust = 0, oil = 0 }) => (
  <group>
    {/* swing arm di belakang rantai */}
    <mesh position={[-0.2, 1.92, -0.28]} rotation={[0, 0, 0.02]}>
      <boxGeometry args={[3.6, 0.34, 0.22]} />
      <meshStandardMaterial color="#3E7CB1" roughness={0.55} />
    </mesh>
    <mesh position={[-1.95, 2.0, -0.28]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.34, 0.34, 0.3, 20]} />
      <meshStandardMaterial color="#5B6066" roughness={0.5} />
    </mesh>
    {/* roda belakang outline */}
    <group position={[1.3, 2.0, -0.42]} rotation={[0, 0, -local * speed * 6.2]}>
      <mesh><torusGeometry args={[1.42, 0.24, 14, 44]} /><meshStandardMaterial color={TIRE} roughness={0.9} /></mesh>
      <mesh><torusGeometry args={[1.05, 0.08, 10, 40]} /><meshStandardMaterial color={STEEL} roughness={0.4} /></mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0]} rotation={[0, 0, a + Math.PI / 2]}>
            <boxGeometry args={[0.08, 1.05, 0.08]} />
            <meshStandardMaterial color="#9AA1A8" roughness={0.45} />
          </mesh>
        );
      })}
    </group>
    <group position={[-1.7, 2.0, 0]}><Sprocket r={0.45} rot={-local * speed * 13} teeth={12} /></group>
    <group position={[1.3, 2.0, misalign]}><Sprocket r={0.95} rot={-local * speed * 6.2} sharp={sharp} teeth={20} /></group>
    <ChainLinks local={local} sag={sag} speed={speed} dry={dry} zOff={misalign * 0.6} />
    {/* debu/kotoran beterbangan (rantai kering) */}
    {dust > 0 && Array.from({ length: 22 }).map((_, i) => {
      const px = -2.2 + hash01(i * 3.1) * 4.6 + Math.sin(local * 0.06 + i) * 0.15;
      const py = 0.9 + ((hash01(i * 7.7) + local * 0.004 * (0.5 + hash01(i))) % 1) * 2.4;
      return (
        <mesh key={i} position={[px, py, 0.45]}>
          <sphereGeometry args={[0.045 + hash01(i * 5) * 0.04, 8, 6]} />
          <meshBasicMaterial color="#C9A86A" transparent opacity={0.85 * dust} />
        </mesh>
      );
    })}
    {/* kilap pelumas: tetes amber jatuh dari rantai bawah */}
    {oil > 0 && [0, 1, 2, 3].map((i) => {
      const pp = (local * 0.02 + i / 4) % 1;
      return (
        <mesh key={i} position={[-0.9 + i * 0.75, 1.15 - pp * 0.55, 0.35]} scale={[0.8, 1.35, 0.8]}>
          <sphereGeometry args={[0.085, 10, 8]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.95 * oil * (1 - pp * 0.4)} />
        </mesh>
      );
    })}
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

// S1: jalan pelan pagi, rantai belakang bunyi
const SlowRoadScene: React.FC<SceneProps> = ({ local, bike, asphalt }) => (
  <group>
    <MorningRoad local={local} asphalt={asphalt} scroll={0.028} />
    <group position={[-0.2, 0, 1.0]}>
      <BikeWithRider bike={bike} local={local} wobble={0.18} />
    </group>
    <mesh position={[-1.25, 0.62, 1.75]} scale={1 + Math.sin(local * 0.3) * 0.07}>
      <torusGeometry args={[0.55, 0.045, 8, 32]} />
      <meshBasicMaterial color={AMBER} transparent opacity={0.95} />
    </mesh>
    <VibBars local={local} x={-2.15} y={1.15} z={1.7} />
    <ContactShadow x={-0.2} z={1.4} r={1.9} o={0.35} />
  </group>
);

// S2: jangan ganti set — kering gesek langsung, kotoran jadi amplas
const DryChainScene: React.FC<SceneProps> = ({ frame, local }) => {
  const dry = easeIO(clamp01((frame - 234) / 40));
  return (
    <DioramaStage local={local}>
      <ChainDrive local={local} sag={0.16} dry={dry} dust={frame >= 384 ? 1 : dry * 0.6} />
      <mesh position={[1.3, 2.0, 0.95]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[1.28, 0.05, 8, 48]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.85} />
      </mesh>
      <VibBars local={local} x={2.12} y={3.55} z={0.7} />
    </DioramaStage>
  );
};

// S3: kendor hantam swing arm, terlalu kencang, setelan miring
const SlackChainScene: React.FC<SceneProps> = ({ frame, local }) => {
  const phase = frame < 559 ? 0 : frame < 638 ? 1 : 2;
  const slap = Math.abs(Math.sin(local * 0.22)) * 0.38;
  const sag = phase === 0 ? 0.18 + slap : phase === 1 ? 0.015 : 0.22;
  const jitter = phase === 1 ? Math.sin(local * 1.9) * 0.02 : 0;
  return (
    <DioramaStage local={local}>
      <group position={[0, jitter, 0]}>
        <ChainDrive local={local} sag={sag} misalign={phase === 2 ? 0.30 : 0} speed={phase === 1 ? 0.016 : 0.012} />
      </group>
      {phase === 0 && (
        <mesh position={[-0.2, 1.55 + slap * 0.5, 0.55]} scale={1 + Math.sin(local * 0.4) * 0.15}>
          <torusGeometry args={[0.42, 0.05, 8, 32]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.95} />
        </mesh>
      )}
      <VibBars local={local} x={2.12} y={3.55} z={0.7} />
    </DioramaStage>
  );
};

// S4: baru disetel cepat kendor — mulur permanen, kencang-kendor bergantian
const StretchedScene: React.FC<SceneProps> = ({ local }) => {
  const cycle = Math.sin(local * 0.07);
  const sag = 0.20 + Math.max(0, cycle) * 0.42;
  return (
    <DioramaStage local={local}>
      <ChainDrive local={local} sag={sag} speed={0.008} />
      {/* panah tarik di titik belakang gir: tes mulur */}
      <group position={[2.52, 2.0 + Math.max(0, cycle) * 0.25, 0.6]} rotation={[0, 0, -Math.PI / 2]}>
        <mesh><coneGeometry args={[0.20, 0.55, 14]} /><meshBasicMaterial color={ORANGE} transparent opacity={0.95} /></mesh>
      </group>
      <mesh position={[1.3, 2.0, 0.95]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[1.25, 0.05, 8, 48]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
    </DioramaStage>
  );
};

// S5: gir runcing sirip hiu vs gir sehat tumpul simetris
const SharpSprocketScene: React.FC<SceneProps> = ({ frame, local }) => {
  const healthy = easeIO(clamp01((frame - 960) / 40));
  return (
    <DioramaStage local={local}>
      <group position={[-1.32, 2.25, 0]}>
        <Sprocket r={1.0} rot={-local * 0.02} sharp={1} teeth={20} />
      </group>
      <group position={[1.48, 2.25, 0]} scale={0.55 + healthy * 0.45}>
        <Sprocket r={1.0} rot={-local * 0.02} sharp={0} color="#5E8E64" teeth={20} />
      </group>
      <mesh position={[-1.32, 2.25, 0.8]} scale={1 + Math.sin(local * 0.25) * 0.03}>
        <torusGeometry args={[1.30, 0.05, 8, 48]} />
        <meshBasicMaterial color={ORANGE} transparent opacity={0.9} />
      </mesh>
      {frame >= 1041 && (
        <group position={[1.48, 3.95, 0.7]} scale={0.85}>
          <mesh position={[-0.16, -0.08, 0]} rotation={[0, 0, -0.7]}><boxGeometry args={[0.42, 0.13, 0.08]} /><meshBasicMaterial color={AMBER} /></mesh>
          <mesh position={[0.18, 0.1, 0]} rotation={[0, 0, 0.65]}><boxGeometry args={[0.78, 0.13, 0.08]} /><meshBasicMaterial color={AMBER} /></mesh>
        </group>
      )}
      <VibBars local={local} x={-1.32} y={4.15} z={0.7} />
    </DioramaStage>
  );
};

// S6: bengkel bersihkan + lumasi, rantai halus lagi
const LubeScene: React.FC<SceneProps> = ({ frame, local, sceneLen, bike }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const spray = Math.sin(local * 0.3) * 0.12;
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
        <mesh position={[0, 2.4, 0]}><boxGeometry args={[11, 4.8, 0.5]} /><meshStandardMaterial color="#D8CDB4" roughness={0.95} /></mesh>
        <mesh position={[0, 4.35, 0.3]}><boxGeometry args={[5.6, 0.85, 0.18]} /><meshStandardMaterial color="#3E7CB1" roughness={0.7} /></mesh>
        {[-2.1, -1.05, 0, 1.05, 2.1].map((x) => (
          <mesh key={x} position={[x, 4.35, 0.42]}><boxGeometry args={[0.62, 0.5, 0.05]} /><meshStandardMaterial color={WHITE} roughness={0.6} /></mesh>
        ))}
        <mesh position={[0, 5.05, 0]}><boxGeometry args={[11.6, 0.5, 1.6]} /><meshStandardMaterial color="#9A6B52" roughness={0.9} /></mesh>
        {[-3.6, 3.6].map((x) => (
          <mesh key={x} position={[x, 2.2, 0.28]}><boxGeometry args={[1.5, 1.5, 0.08]} /><meshStandardMaterial color="#8FB4CC" roughness={0.3} /></mesh>
        ))}
      </group>
      <group position={[-0.7, 0, 1.0]}>
        <BikeWithRider bike={bike} local={local} wobble={0} />
      </group>
      {/* kaleng pelumas menyemprot ke rantai belakang */}
      <group position={[-1.98, 1.15 + spray, 1.9]} rotation={[0, 0, -0.5]}>
        <mesh><cylinderGeometry args={[0.22, 0.22, 0.85, 18]} /><meshStandardMaterial color={AMBER} roughness={0.45} /></mesh>
        <mesh position={[0, 0.52, 0]}><cylinderGeometry args={[0.10, 0.14, 0.22, 14]} /><meshStandardMaterial color={INK} roughness={0.6} /></mesh>
      </group>
      {[0, 1, 2, 3, 4].map((i) => {
        const pp = (local * 0.05 + i / 5) % 1;
        return (
          <mesh key={i} position={[-1.70 + pp * 0.70, 1.45 + spray - pp * 0.55, 1.85]} scale={0.6 + pp}>
            <sphereGeometry args={[0.07, 8, 6]} />
            <meshBasicMaterial color="#FFE9A8" transparent opacity={0.9 * (1 - pp)} />
          </mesh>
        );
      })}
      {frame >= 1223 && (
        <group position={[-1.80, 1.02, 1.95]} scale={0.7}>
          <mesh position={[-0.16, -0.08, 0]} rotation={[0, 0, -0.7]}><boxGeometry args={[0.42, 0.13, 0.08]} /><meshBasicMaterial color={AMBER} /></mesh>
          <mesh position={[0.18, 0.1, 0]} rotation={[0, 0, 0.65]}><boxGeometry args={[0.78, 0.13, 0.08]} /><meshBasicMaterial color={AMBER} /></mesh>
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
  const fade = interpolate(frame, [100, 118], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame > 118) return null;
  return (
    <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center", opacity: fade, transform: `scale(${0.85 + pop * 0.15})` }}>
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>RANTAI BUNYI</div>
      <div style={{ fontFamily: FONT, fontSize: 64, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>KRETEK-KRETEK?</div>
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
  if (frame < 1223) return null;
  return (
    <div style={{ position: "absolute", top: 590, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 20, padding: "20px 30px", fontFamily: FONT, fontSize: 54, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.2 }}>
        Rantai lo bunyi<br />juga?
      </div>
      {frame >= 1265 && (
        <div style={{ textAlign: "center" }}><div style={{ marginTop: 22, display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 14, padding: "8px 22px", fontFamily: FONT, fontSize: 36, fontWeight: 700, color: AMBER, textShadow: TEXT_SHADOW }}>Ceritain di komen</div></div>
      )}
    </div>
  );
};

export const RantaiBunyiExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor rantai-bunyi"));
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
        {scene === 0 && <SlowRoadScene {...sp} />}
        {scene === 1 && <DryChainScene {...sp} />}
        {scene === 2 && <SlackChainScene {...sp} />}
        {scene === 3 && <StretchedScene {...sp} />}
        {scene === 4 && <SharpSprocketScene {...sp} />}
        {scene === 5 && <LubeScene {...sp} />}
      </ThreeCanvas>

      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 95 && frame < 164} text="JALAN PELAN MAKIN KERASA" bg={ORANGE} color={WHITE} size={44} />
      <Chip show={frame >= 164 && frame < 234} text="JANGAN LANGSUNG GANTI SATU SET" bg={WHITE} size={40} />
      <Chip show={frame >= 234 && frame < 301} text="SERINGNYA KERING ATAU KENDOR" bg={AMBER} size={42} />
      <Chip show={frame >= 301 && frame < 384} text="KERING, GESEK LANGSUNG" bg={WHITE} size={46} />
      <Chip show={frame >= 384 && frame < 472} text="KOTORAN JADI KAYAK AMPLAS" bg={AMBER} size={44} />
      <Chip show={frame >= 472 && frame < 559} text="KENDOR, HANTAM SWING ARM" bg={ORANGE} color={WHITE} size={44} />
      <Chip show={frame >= 559 && frame < 638} text="TERLALU KENCANG JUGA BIKIN AUS" bg={WHITE} size={40} />
      <Chip show={frame >= 638 && frame < 716} text="SETELAN MIRING, GESEK NGGAK RATA" bg={AMBER} size={40} />
      <Chip show={frame >= 716 && frame < 801} text="BARU DISETEL, CEPAT KENDOR LAGI?" bg={WHITE} size={40} />
      <Chip show={frame >= 801 && frame < 881} text="MULUR PERMANEN" bg={ORANGE} color={WHITE} size={52} />
      <Chip show={frame >= 881 && frame < 960} text="GIGI GIR RUNCING KAYAK SIRIP HIU" bg={WHITE} size={40} />
      <Chip show={frame >= 960 && frame < 1041} text="SEHATNYA TUMPUL DAN SIMETRIS" bg={AMBER} size={42} />
      <Chip show={frame >= 1041 && frame < 1126} text="GIR RUNCING, GANTI SET" bg={ORANGE} color={WHITE} size={46} />
      <Chip show={frame >= 1126 && frame < 1223} text="BERSIHKAN, LUMASI, BARU VONIS" bg={WHITE} size={42} />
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
