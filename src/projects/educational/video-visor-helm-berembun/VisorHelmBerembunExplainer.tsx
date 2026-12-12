// Visor Helm Berembun Pas Hujan — Profil B toy-explainer.
// Naskah: ~/workspace/video-visor-helm-berembun/RESEARCH-SCRIPT.md (16 baris narator).
// VO: Piper TTS lokal id_ID-news_tts-medium, TANPA AI Studio (perintah Maya 4 Des 03:23).
// Cek lafal 12 Des: visor / berembun / embun / uap / ventilasi / pinlok
// SEMUA AMAN, tanpa respelling. PINLOCK / VISOR HANYA teks layar.
// Timeline: ./dialogue.ts — kalimat dari durasi WAV asli; kata PROPOSIONAL
// (faster-whisper base tidak bisa di VM ini — model.bin tidak ada di cache,
// unduh HF 403; Aturan §4 membolehkan estimasi proporsional, ditandai).
// GLB motor: public/models/motorbike/motorcycle-cartoony.glb (CC0) — GLB dulu;
// rider/helm/embun prosedural (tidak ada GLB-nya).
// Target: Sabtu 12 Des 2026 sore/18:00, profil pribadi + Story ON
// (standing auto-upload authorization 22 Nov 2026).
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
const AUDIO_DIR = "audio/visor-helm-berembun";

// Scene bounds (frame): S1 L1-3 | S2 L4-5 | S3 L6-9 | S4 L10-13 | S5 L14-15 | S6 L16+outro
const SCENE_BOUNDS = [0, 264, 411, 750, 1109, 1281, 1413];

// ---------- palette Profil B (terang; amber/oranye HANYA aksen objek/teks yang dijelaskan) ----------
const SKY = "#B9CBD8"; // langit hujan, biru-abu terang
const GRASS = "#9DB09C";
const CREAM = "#EFE7D3";
const CONCRETE = "#9AA0A6";
const GREEN_SOFT = "#A8C3A0";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const INK = "#23272E";
const WHITE = "#F7F4EC";
const STEEL = "#B9BDC2";
const TIRE = "#2E3134";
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
  ctx.fillStyle = "#4A4F55"; // aspal basah lebih gelap
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const x = hash01(i * 3.1) * 256;
    const y = hash01(i * 7.7) * 256;
    const v = hash01(i * 13.3);
    ctx.fillStyle = v > 0.5 ? "#5C6167" : "#3E4349";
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
function makeBuildingTexture(base: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 128, 256);
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 4; col++) {
      const lit = hash01(row * 7.3 + col * 3.7 + base.length) > 0.35;
      ctx.fillStyle = lit ? "#E8EEF2" : "#6E7E8C";
      ctx.globalAlpha = 0.9;
      ctx.fillRect(10 + col * 30, 12 + row * 30, 18, 20);
    }
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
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

// ---------- pencahayaan Profil B (siang terang + bayangan kontak lembut) ----------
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
      <meshStandardMaterial color="#FFE9A8" roughness={0.4} />
    </mesh>
  </group>
);

// hujan: garis-garis jatuh deterministik (wrap), miring kena angin
const Rain: React.FC<{ frame: number; count?: number }> = ({ frame, count = 130 }) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const x = -10 + hash01(i * 3.7) * 20;
      const z = -5 + hash01(i * 7.9) * 9;
      const speed = 0.32 + hash01(i * 5.3) * 0.18;
      const y = 9 - ((hash01(i * 11.1) * 9 + frame * speed) % 9);
      return (
        <mesh key={i} position={[x, y, z]} rotation={[0, 0, 0.14]}>
          <boxGeometry args={[0.014, 0.38, 0.014]} />
          <meshBasicMaterial color="#E4EEF4" transparent opacity={0.5} />
        </mesh>
      );
    })}
  </group>
);

// meja diorama (pola video sebelumnya)
const DioramaBase: React.FC = () => (
  <>
    <mesh position={[0, -0.2, 0]}>
      <boxGeometry args={[8.4, 0.4, 4.4]} />
      <meshStandardMaterial color={CREAM} roughness={0.9} />
    </mesh>
    <group position={[-2.3, 0.12, 1.0]} rotation={[0, 0.5, 0]}>
      <mesh>
        <boxGeometry args={[1.1, 0.1, 0.22]} />
        <meshStandardMaterial color="#5B6066" roughness={0.4} />
      </mesh>
      <mesh position={[0.65, 0, 0]}>
        <torusGeometry args={[0.2, 0.08, 8, 16]} />
        <meshStandardMaterial color="#5B6066" roughness={0.4} />
      </mesh>
    </group>
    <group position={[2.4, 0.1, 0.9]}>
      <mesh>
        <boxGeometry args={[0.9, 0.08, 0.7]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.9} />
      </mesh>
    </group>
    <ContactShadow x={0} z={0} r={3.0} o={0.18} />
  </>
);

// ---------- HELM prosedural (objek yang dijelaskan) ----------
// Lokal: visor menghadap +Z. fog 0..1 = kepadatan titik embun di visor.
// visorOpen 0..1 = visor terangkat. ventOpen 0..1 = ventilasi dagu terbuka.
// pinlock 0..1 = lapisan Pinlock masuk di dalam visor.
const Helmet: React.FC<{
  fog?: number;
  visorOpen?: number;
  ventOpen?: number;
  pinlock?: number;
  shell?: string;
  breath?: number; // frame untuk animasi uap napas (0 = mati)
}> = ({ fog = 0, visorOpen = 0, ventOpen = 0, pinlock = 0, shell = "#E8E2D2", breath = 0 }) => {
  const visorRot = -visorOpen * 0.42; // terangkat ke atas (pivot di tepi atas)
  return (
    <group>
      {/* batok helm */}
      <mesh scale={[1, 1.04, 0.92]}>
        <sphereGeometry args={[1.0, 28, 22]} />
        <meshStandardMaterial color={shell} roughness={0.55} />
      </mesh>
      {/* garis aksen batok */}
      <mesh position={[0, 0.32, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.92, 1]}>
        <torusGeometry args={[0.96, 0.045, 8, 40]} />
        <meshStandardMaterial color={BLUE_GREY} roughness={0.6} />
      </mesh>
      {/* rongga wajah gelap di belakang visor (mundur, tidak menembus visor) */}
      <mesh position={[0, 0.02, 0.25]}>
        <sphereGeometry args={[0.6, 20, 16]} />
        <meshStandardMaterial color="#3A4148" roughness={0.95} />
      </mesh>
      {/* dagu / chin bar */}
      <mesh position={[0, -0.58, 0.42]} scale={[1, 0.7, 0.85]}>
        <sphereGeometry args={[0.72, 20, 16]} />
        <meshStandardMaterial color={shell} roughness={0.55} />
      </mesh>
      {/* ventilasi dagu: slider kecil, bergeser saat terbuka */}
      <mesh position={[ventOpen * 0.3 - 0.15, -0.5, 0.98]}>
        <boxGeometry args={[0.42, 0.16, 0.1]} />
        <meshStandardMaterial color={ventOpen > 0.5 ? AMBER : "#5B6066"} roughness={0.5} />
      </mesh>
      {/* visor (pivot di tepi atas visor; silinder BERPUSAT di pusat helm
          agar permukaan visor r=0,92 menempel di batok) */}
      <group position={[0, 0.44, 0]} rotation={[visorRot, 0, 0]}>
        <mesh position={[0, -0.36, 0]}>
          <cylinderGeometry args={[0.95, 0.95, 0.72, 24, 1, true, -0.78, 1.56]} />
          <meshStandardMaterial
            color="#BFD9E8"
            transparent
            opacity={0.38}
            roughness={0.15}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        {/* lapisan Pinlock di dalam visor (masuk dari bawah saat pinlock naik) */}
        {pinlock > 0 && (
          <mesh position={[0, -0.36 - (1 - pinlock) * 0.85, 0]}>
            <cylinderGeometry args={[0.935, 0.935, 0.62, 24, 1, true, -0.7, 1.4]} />
            <meshStandardMaterial
              color={AMBER}
              transparent
              opacity={0.34}
              roughness={0.2}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        )}
        {/* titik-titik embun di permukaan visor (aksen amber = objek dijelaskan) */}
        {fog > 0.02 &&
          Array.from({ length: 64 }).map((_, i) => {
            const th = -0.68 + hash01(i * 3.3) * 1.36;
            const yy = -0.36 + (hash01(i * 7.1) - 0.5) * 0.6;
            const on = hash01(i * 13.7) < fog;
            if (!on) return null;
            const r = 0.97;
            return (
              <mesh
                key={i}
                position={[Math.sin(th) * r, yy, Math.cos(th) * r]}
              >
                <sphereGeometry args={[0.035 + hash01(i * 5.9) * 0.04, 8, 8]} />
                <meshStandardMaterial
                  color="#FFF3D6"
                  emissive={AMBER}
                  emissiveIntensity={0.35}
                  roughness={0.25}
                />
              </mesh>
            );
          })}
      </group>
      {/* uap napas hangat: kepulan dari mulut ke visor (loop) */}
      {breath > 0 &&
        Array.from({ length: 7 }).map((_, i) => {
          const p = (breath * 0.016 + i * 0.145) % 1;
          return (
            <mesh
              key={i}
              position={[
                (hash01(i * 4.3) - 0.5) * 0.5 * p,
                -0.38 + p * 0.55,
                0.45 + p * 0.4,
              ]}
            >
              <sphereGeometry args={[0.09 + p * 0.16, 10, 8]} />
              <meshStandardMaterial
                color="#FFF6E0"
                transparent
                opacity={0.5 * (1 - p)}
                roughness={0.9}
                depthWrite={false}
              />
            </mesh>
          );
        })}
    </group>
  );
};

// rider toy prosedural di atas motor GLB (menghadap +X dunia)
const Rider: React.FC<{
  fog?: number;
  visorOpen?: number;
  ventOpen?: number;
  frame: number;
}> = ({ fog = 0, visorOpen = 0, ventOpen = 0, frame }) => (
  <group position={[-0.15, 0, 0.4]}>
    {/* torso jaket condong ke depan */}
    <mesh position={[-0.12, 1.32, 0]} rotation={[0, 0, -0.42]}>
      <capsuleGeometry args={[0.3, 0.55, 6, 12]} />
      <meshStandardMaterial color={GREEN_SOFT} roughness={0.85} />
    </mesh>
    {/* lengan ke setang */}
    {[-0.3, 0.3].map((z) => (
      <mesh key={z} position={[0.32, 1.28, z]} rotation={[0, 0, 1.15]}>
        <capsuleGeometry args={[0.11, 0.62, 6, 10]} />
        <meshStandardMaterial color={GREEN_SOFT} roughness={0.85} />
      </mesh>
    ))}
    {/* paha + betis */}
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
    {/* helm (visor menghadap +X = arah jalan) */}
    <group position={[0.08, 1.86, 0]} rotation={[0, Math.PI / 2, 0]} scale={0.42}>
      <Helmet fog={fog} visorOpen={visorOpen} ventOpen={ventOpen} breath={frame} />
    </group>
  </group>
);

// lampu lalu lintas (S4)
const TrafficLight: React.FC<{ green: boolean }> = ({ green }) => (
  <group position={[2.5, 0, -3.1]}>
    <mesh position={[0, 1.7, 0]}>
      <cylinderGeometry args={[0.07, 0.09, 3.4, 8]} />
      <meshStandardMaterial color="#5B6066" roughness={0.6} />
    </mesh>
    <mesh position={[0, 3.55, 0]}>
      <boxGeometry args={[0.5, 1.25, 0.42]} />
      <meshStandardMaterial color={INK} roughness={0.7} />
    </mesh>
    <mesh position={[0, 3.95, 0.23]}>
      <circleGeometry args={[0.16, 20]} />
      <meshBasicMaterial color={green ? "#4A2A2A" : "#FF2D2D"} />
    </mesh>
    <mesh position={[0, 3.55, 0.23]}>
      <circleGeometry args={[0.16, 20]} />
      <meshBasicMaterial color="#5A4A2A" />
    </mesh>
    <mesh position={[0, 3.15, 0.23]}>
      <circleGeometry args={[0.16, 20]} />
      <meshBasicMaterial color={green ? "#2ECC71" : "#2A4A3A"} />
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
  buildings: THREE.CanvasTexture[];
}

// S1/S4/S6: jalanan kota hujan — motor GLB + rider
// mode: "ride" (S1, embun naik) | "stopped" (S4, lampu merah lalu buka visor)
// | "clear" (S6, jalan lagi visor jernih)
const CityRainScene: React.FC<SceneProps & { mode: "ride" | "stopped" | "clear" }> = ({
  frame,
  local,
  bike,
  asphalt,
  buildings,
  mode,
}) => {
  const groundSpeed = mode === "ride" ? 0.055 : mode === "clear" ? 0.05 : 0;
  const bob = mode === "stopped" ? 0 : Math.sin(local * 0.14) * 0.02;
  // embun: S1 naik 0.3->0.85; S4 tebal 1 lalu hilang setelah visor dibuka
  // (L12 f917) + ventilasi dagu (L13 f1018); S6 jernih
  let fog = 0.05;
  let visorOpen = 0;
  let ventOpen = 0;
  if (mode === "ride") {
    fog = interpolate(local, [0, 264], [0.3, 0.85], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (mode === "stopped") {
    visorOpen = interpolate(frame, [917, 980], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeIO,
    });
    ventOpen = interpolate(frame, [1018, 1060], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeIO,
    });
    fog =
      frame < 917
        ? 1
        : interpolate(frame, [917, 1060], [1, 0.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeIO,
          });
  }
  const green = mode === "stopped" && frame >= 1075;
  return (
    <group>
      {/* tanah + jalan aspal basah + trotoar */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 26]} />
        <meshStandardMaterial color={GRASS} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 7]} />
        <meshStandardMaterial map={asphalt} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.04, -4.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 1.8]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.95} />
      </mesh>
      {/* genangan air */}
      {[
        { x: -3.2, z: 1.8, r: 1.1 },
        { x: 2.6, z: -1.6, r: 0.9 },
        { x: 5.4, z: 2.2, r: 1.3 },
        { x: -6.0, z: -2.0, r: 0.8 },
      ].map((p, i) => (
        <mesh key={i} position={[p.x, 0.025, p.z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}>
          <circleGeometry args={[p.r, 24]} />
          <meshStandardMaterial color="#A8CFE8" transparent opacity={0.45} roughness={0.1} />
        </mesh>
      ))}
      {/* garis putus-putus jalan (bergerak -X = motor maju ke +X) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 22 - ((i * 4 + local * groundSpeed) % 44);
        return (
          <mesh key={i} position={[x, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.6, 0.18]} />
            <meshStandardMaterial color="#E8E4D8" roughness={0.9} />
          </mesh>
        );
      })}
      {/* gedung latar (depth layer belakang) */}
      {[
        { x: -7.5, h: 6.5, t: 0 },
        { x: -3.4, h: 8.0, t: 1 },
        { x: 1.2, h: 5.5, t: 2 },
        { x: 5.6, h: 7.2, t: 0 },
        { x: 9.6, h: 6.0, t: 1 },
      ].map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, -9.5]}>
          <boxGeometry args={[3.6, b.h, 2.5]} />
          <meshStandardMaterial map={buildings[b.t]} roughness={0.95} />
        </mesh>
      ))}
      {/* lampu jalan + pohon pinggir jalan (parallax, wrap) */}
      {mode !== "stopped" &&
        Array.from({ length: 4 }).map((_, i) => {
          const x = 14 - ((i * 7 + local * groundSpeed) % 28);
          return <LampPost key={`l${i}`} x={x} z={-3.4} />;
        })}
      {mode !== "stopped" &&
        Array.from({ length: 5 }).map((_, i) => {
          const x = 14 - ((i * 5.6 + 2.5 + local * groundSpeed) % 28);
          return <Tree key={`t${i}`} x={x} z={-4.8} s={0.85} sway={local + i * 30} />;
        })}
      {mode === "stopped" && (
        <>
          <LampPost x={-4.5} z={-3.4} />
          <Tree x={-6} z={-4.8} s={0.9} sway={local} />
          <Tree x={6.8} z={-4.8} s={0.85} sway={local + 50} />
          <TrafficLight green={green} />
          {/* garis berhenti zebra */}
          {[-1.6, -0.8, 0, 0.8, 1.6].map((z) => (
            <mesh key={z} position={[2.2, 0.03, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.5, 0.62]} />
              <meshStandardMaterial color="#E8E4D8" roughness={0.9} />
            </mesh>
          ))}
        </>
      )}
      {/* motor GLB — depan = +X dunia setelah rotasi -90° Y */}
      {bike && (
        <group position={[0, bob, 0.4]} rotation={[0, -Math.PI / 2, 0]}>
          <primitive object={bike} />
          <mesh position={[0, 0.55, -1.2]}>
            <sphereGeometry args={[0.14, 10, 8]} />
            <meshBasicMaterial color="#FFE9A8" />
          </mesh>
          <mesh position={[0, 0.75, 1.15]}>
            <sphereGeometry args={[0.12, 10, 8]} />
            <meshBasicMaterial color={mode === "stopped" ? "#FF2D2D" : "#7A3A3A"} />
          </mesh>
        </group>
      )}
      {/* rider + helm berembun */}
      <group position={[0, bob, 0]}>
        <Rider fog={fog} visorOpen={visorOpen} ventOpen={ventOpen} frame={frame} />
      </group>
      {/* ring penanda amber di helm (S1: objek yang dijelaskan) */}
      {mode === "ride" && (
        <mesh position={[-0.07, 1.86 + bob, 0.95]} scale={1 + Math.sin(local * 0.25) * 0.08}>
          <torusGeometry args={[0.52, 0.04, 8, 32]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.85} />
        </mesh>
      )}
      <Rain frame={frame} />
      <ContactShadow x={0} z={0.4} r={1.9} o={0.35} />
    </group>
  );
};

// S2/S5: helm besar di meja diorama
// mode: "breath" (S2, uap napas -> embun) | "pinlock" (S5, lapisan masuk)
const HelmetDioramaScene: React.FC<SceneProps & { mode: "breath" | "pinlock" }> = ({
  frame,
  local,
  mode,
}) => {
  const fog =
    mode === "breath"
      ? interpolate(local, [0, 147], [0.35, 0.95], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0.06;
  const pinlock =
    mode === "pinlock"
      ? interpolate(frame, [1130, 1210], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeIO,
        })
      : 0;
  const sway = Math.sin(local * 0.04) * 0.03;
  return (
    <group scale={0.92}>
      <DioramaBase />
      {/* blok penyangga belakang (depth layer) */}
      <mesh position={[0, 0.55, -1.35]}>
        <boxGeometry args={[4.2, 1.1, 1.2]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      {/* dudukan helm */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.16, 0.3, 0.7, 12]} />
        <meshStandardMaterial color="#5B6066" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <sphereGeometry args={[0.42, 14, 10]} />
        <meshStandardMaterial color="#5B6066" roughness={0.5} />
      </mesh>
      {/* helm besar, sedikit miring 3/4 (visor ke kamera-kanan) */}
      <group position={[0, 2.05, 0]} rotation={[0, 0.32 + sway, 0]} scale={1.45}>
        <Helmet fog={fog} pinlock={pinlock} breath={frame} />
      </group>
      {/* panah napas hangat (S2): dari bawah helm naik ke visor */}
      {mode === "breath" &&
        [0, 1, 2].map((i) => {
          const p = (local * 0.02 + i * 0.33) % 1;
          return (
            <group
              key={i}
              position={[-0.6 + i * 0.6, 0.7 + p * 1.5, 1.3]}
              rotation={[0.5, 0, 0]}
            >
              <mesh position={[0, 0.16, 0]}>
                <coneGeometry args={[0.15, 0.36, 10]} />
                <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.4} roughness={0.4} />
              </mesh>
              <mesh position={[0, -0.14, 0]}>
                <cylinderGeometry args={[0.06, 0.06, 0.3, 8]} />
                <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.4} roughness={0.4} />
              </mesh>
            </group>
          );
        })}
      {/* ring penanda lapisan udara Pinlock (S5) */}
      {mode === "pinlock" && pinlock > 0.6 && (
        <mesh position={[0.5, 2.1, 1.45]} scale={1 + Math.sin(local * 0.25) * 0.07}>
          <torusGeometry args={[0.62, 0.045, 8, 32]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
        </mesh>
      )}
    </group>
  );
};

// S3: cutaway helm profil samping di meja diorama — uap hangat di dalam vs
// visor dingin di luar, titik air terbentuk di sisi dalam visor (baris 6-9).
// Diagram DI DALAM dunia 3D.
const CutawayScene: React.FC<SceneProps> = ({ frame, local }) => {
  // dropT: titik air membesar baris 8-9 (f578-750)
  const dropT = interpolate(frame, [578, 720], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeIO,
  });
  return (
    <group scale={0.92}>
      <DioramaBase />
      <mesh position={[0, 0.55, -1.35]}>
        <boxGeometry args={[4.2, 1.1, 1.2]} />
        <meshStandardMaterial color="#8A8F94" roughness={0.7} />
      </mesh>
      {/* helm profil samping: ring batok (torus arc) terbuka di depan (+X) */}
      <group position={[-0.45, 2.0, 0]} scale={1.5}>
        {/* interior helm (latar krem transparan) */}
        <mesh position={[0, 0, -0.08]}>
          <circleGeometry args={[0.95, 36]} />
          <meshStandardMaterial color="#F3E3C2" transparent opacity={0.45} roughness={0.9} depthWrite={false} />
        </mesh>
        {/* batok: torus arc 250 derajat, bukaan di sisi depan */}
        <mesh rotation={[0, 0, 0.96]}>
          <torusGeometry args={[0.95, 0.16, 12, 44, Math.PI * 1.39]} />
          <meshStandardMaterial color="#E8E2D2" roughness={0.55} />
        </mesh>
        {/* kepala rider di dalam */}
        <mesh position={[-0.12, -0.02, 0.08]}>
          <sphereGeometry args={[0.52, 18, 14]} />
          <meshStandardMaterial color="#E8B98F" roughness={0.8} />
        </mesh>
        <mesh position={[0.38, -0.08, 0.08]}>
          <sphereGeometry args={[0.13, 10, 8]} />
          <meshStandardMaterial color="#E8B98F" roughness={0.8} />
        </mesh>
        {/* dagu / chin bar */}
        <mesh position={[0.52, -0.66, 0.08]}>
          <boxGeometry args={[0.78, 0.44, 0.55]} />
          <meshStandardMaterial color="#E8E2D2" roughness={0.55} />
        </mesh>
        {/* visor: panel vertikal di depan wajah */}
        <mesh position={[0.9, 0.14, 0.08]} rotation={[0, 0, -0.07]}>
          <boxGeometry args={[0.06, 0.98, 0.72]} />
          <meshStandardMaterial
            color="#BFD9E8"
            transparent
            opacity={0.45}
            roughness={0.15}
            depthWrite={false}
          />
        </mesh>
        {/* titik air di SISI DALAM visor, membesar (dropT) */}
        {Array.from({ length: 30 }).map((_, i) => {
          const yy = 0.14 + (hash01(i * 7.1) - 0.5) * 0.8;
          const zz = 0.08 + (hash01(i * 3.3) - 0.5) * 0.55;
          const on = hash01(i * 13.7) < dropT;
          if (!on) return null;
          return (
            <mesh key={i} position={[0.84, yy, zz]}>
              <sphereGeometry args={[(0.028 + hash01(i * 5.9) * 0.04) * (0.5 + dropT * 0.7), 8, 8]} />
              <meshStandardMaterial
                color="#FFF3D6"
                emissive={AMBER}
                emissiveIntensity={0.45}
                roughness={0.25}
              />
            </mesh>
          );
        })}
        {/* uap napas hangat dari mulut ke visor */}
        {Array.from({ length: 6 }).map((_, i) => {
          const p = (local * 0.018 + i * 0.17) % 1;
          return (
            <mesh
              key={i}
              position={[0.34 + p * 0.44, -0.36 + p * 0.46, 0.08 + (hash01(i * 4.3) - 0.5) * 0.25]}
            >
              <sphereGeometry args={[0.08 + p * 0.13, 10, 8]} />
              <meshStandardMaterial
                color="#FFF6E0"
                transparent
                opacity={0.6 * (1 - p)}
                roughness={0.9}
                depthWrite={false}
              />
            </mesh>
          );
        })}
      </group>
      {/* panah angin/hujan dingin dari luar menekan visor (biru, di dalam frame) */}
      {[0, 1, 2].map((i) => {
        const p = (local * 0.022 + i * 0.33) % 1;
        return (
          <group
            key={i}
            position={[2.35 - p * 0.85, 2.95 - i * 0.8, 0.7]}
            rotation={[0, 0, Math.PI / 2 + 0.25]}
          >
            <mesh position={[0, 0.16, 0]}>
              <coneGeometry args={[0.15, 0.36, 10]} />
              <meshStandardMaterial color="#5B8DB8" emissive="#5B8DB8" emissiveIntensity={0.35} roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.14, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 0.3, 8]} />
              <meshStandardMaterial color="#5B8DB8" emissive="#5B8DB8" emissiveIntensity={0.35} roughness={0.4} />
            </mesh>
          </group>
        );
      })}
      {/* tetes hujan di luar cutaway */}
      <Rain frame={frame} count={60} />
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
        VISOR BEREMBUN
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
                  marginRight: 18,
                }}
              >
                {w.w}
              </span>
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
  if (frame < 1300) return null;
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
        Visor lo sering
        <br />
        berembun juga?
      </div>
      {frame >= 1355 && (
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
export const VisorHelmBerembunExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor visor-berembun"));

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
    camPos = lerp3([6.4, 2.9, 7.6], [5.4, 2.4, 6.9], p);
    camTarget = [0, 1.1, 0.2];
  } else if (scene === 1) {
    camPos = lerp3([0, 2.6, 9.6], [1.0, 2.3, 8.6], p);
    camTarget = [0, 1.5, 0];
  } else if (scene === 2) {
    camPos = lerp3([2.0, 2.7, 9.8], [-2.0, 2.5, 9.2], p);
    camTarget = [0, 1.4, 0];
  } else if (scene === 3) {
    camPos = lerp3([3.8, 2.7, 9.2], [-2.6, 2.5, 8.8], p);
    camTarget = [0.2, 1.1, 0];
  } else if (scene === 4) {
    camPos = lerp3([0, 2.6, 9.6], [-1.0, 2.3, 8.6], p);
    camTarget = [0, 1.5, 0];
  } else {
    camPos = lerp3([3.0, 2.7, 11.4], [2.5, 2.4, 10.6], p);
    camTarget = [0.4, 1.1, 0];
  }
  // micro-handheld: napas kamera kecil
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const buildings = React.useMemo(
    () => [makeBuildingTexture("#8FA6B8"), makeBuildingTexture("#B8C4CE"), makeBuildingTexture("#A8C3A0")],
    []
  );
  const sp = { frame, local, sceneLen, bike, asphalt, buildings };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <CityRainScene {...sp} mode="ride" />}
        {scene === 1 && <HelmetDioramaScene {...sp} mode="breath" />}
        {scene === 2 && <CutawayScene {...sp} />}
        {scene === 3 && <CityRainScene {...sp} mode="stopped" />}
        {scene === 4 && <HelmetDioramaScene {...sp} mode="pinlock" />}
        {scene === 5 && <CityRainScene {...sp} mode="clear" />}
      </ThreeCanvas>

      {/* overlay */}
      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 264 && frame < 411} text="EMBUN = NAPAS LO" bg={AMBER} big />
      <Chip show={frame >= 411 && frame < 570} text="VISOR DINGIN" bg={WHITE} color={INK} big />
      <Chip show={frame >= 570 && frame < 661} text="UAP JADI TITIK AIR" bg={AMBER} big />
      <Chip show={frame >= 661 && frame < 750} text="PANDANGAN TERTUTUP" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 750 && frame < 905} text="PAS BERHENTI MAKIN PARAH" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 905 && frame < 1018} text="BUKA SEDIKIT" bg={AMBER} big />
      <Chip show={frame >= 1018 && frame < 1109} text="VENTILASI DAGU" bg={AMBER} big />
      <Chip show={frame >= 1109 && frame < 1194} text="PINLOCK: LAPISAN ANTI EMBUN" bg={AMBER} big />
      <Chip show={frame >= 1194 && frame < 1281} text="DINGIN TERTAHAN DI LUAR" bg={ORANGE} color={WHITE} big />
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
      {SCENE_BOUNDS.slice(0, 6).map((f) => (
        <Sequence key={`w-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.22} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export { TOTAL_FRAMES };
