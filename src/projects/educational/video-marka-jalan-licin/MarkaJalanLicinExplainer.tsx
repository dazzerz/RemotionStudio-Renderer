// Marka Jalan Licin Pas Hujan — Profil B toy-explainer.
// Naskah: ~/workspace/video-marka-jalan-licin/RESEARCH-SCRIPT.md (16 baris narator).
// VO: Piper TTS lokal id_ID-news_tts-medium, TANPA AI Studio (perintah Maya 4 Des 03:23).
// Cek lafal 12 Des: markanya / berpori / menggigit / cengkeramannya / manik /
// memantulkan SEMUA AMAN, tanpa respelling. Thermoplastic/aquaplaning HANYA teks layar.
// Timeline: ./dialogue.ts — kalimat dari durasi WAV asli; kata PROPOSIONAL
// (faster-whisper base tidak bisa di VM ini — model.bin tidak ada di cache,
// unduh HF 403; Aturan §4 membolehkan estimasi proporsional, ditandai).
// GLB motor: public/models/motorbike/motorcycle-cartoony.glb (CC0) — GLB dulu;
// zoom permukaan aspal/marka/manik kaca prosedural (tidak ada GLB-nya).
// Target: Sabtu 12 Des 2026 18:00, profil pribadi + Story ON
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
const AUDIO_DIR = "audio/marka-jalan-licin";

// Scene bounds (frame): S1 L1-4 | S2 L5-7 | S3 L8-12 | S4 L13-14 | S5 L15 | S6 L16+outro
const SCENE_BOUNDS = [0, 305, 541, 938, 1109, 1193, 1330];

// ---------- palette Profil B (terang; amber/oranye HANYA aksen marka/callout) ----------
const SKY = "#B9C9D6"; // langit mendung terang biru-abu
const GRASS = "#93B48C";
const CREAM = "#EFE7D3";
const CONCRETE = "#AEB4B9";
const GREEN_SOFT = "#A8C3A0";
const BLUE_GREY = "#8FA6B8";
const AMBER = "#FFB300";
const ORANGE = "#FF7A00";
const INK = "#23272E";
const WHITE = "#F7F4EC";
const STEEL = "#B9BDC2";
const MARKA_WHITE = "#EDEAE0";
const WATER = "#7FB8D8";
const DUSK = "#7E96AC"; // latar senja S4 (tetap terang terbaca)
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
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------- tekstur prosedural (CanvasTexture) ----------
function makeAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#4A4F55";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const x = hash01(i * 3.1) * 256;
    const y = hash01(i * 7.7) * 256;
    const v = hash01(i * 13.3);
    ctx.fillStyle = v > 0.5 ? "#5C6268" : "#3C4147";
    ctx.globalAlpha = 0.25 + v * 0.35;
    ctx.fillRect(x, y, 1 + v * 2, 1 + v * 2);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeRoughSlabTexture(): THREE.CanvasTexture {
  // permukaan aspal zoom: kasar + pori gelap
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#565B61";
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 5200; i++) {
    const x = hash01(i * 2.9) * 512;
    const y = hash01(i * 6.7) * 256;
    const v = hash01(i * 11.3);
    ctx.fillStyle = v > 0.5 ? "#6A7076" : "#43484E";
    ctx.globalAlpha = 0.3 + v * 0.4;
    ctx.fillRect(x, y, 2 + v * 3, 2 + v * 3);
  }
  // pori: lubang gelap
  for (let i = 0; i < 90; i++) {
    const x = hash01(i * 17.1) * 512;
    const y = hash01(i * 23.7) * 256;
    const r = 4 + hash01(i * 5.9) * 7;
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = "#26292E";
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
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

// ---------- pencahayaan Profil B (mendung terang + bayangan kontak lembut) ----------
const Lights: React.FC = () => (
  <>
    <ambientLight intensity={0.62} />
    <hemisphereLight args={["#D8E4EE", "#7E8A7A", 0.65]} />
    <directionalLight position={[6, 10, 7]} intensity={1.05} color="#EEF3F8" />
    <directionalLight position={[-6, 4, -6]} intensity={0.45} color="#BFD4E6" />
    <fog attach="fog" args={[SKY, 16, 38]} />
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
      <meshStandardMaterial color="#6E9E72" roughness={0.85} />
    </mesh>
    <mesh position={[0.35 * s, 1.45 * s, 0.15 * s]}>
      <sphereGeometry args={[0.5 * s, 12, 10]} />
      <meshStandardMaterial color="#5E8E64" roughness={0.85} />
    </mesh>
  </group>
);

const LampPost: React.FC<{ x: number; z: number; lit?: boolean }> = ({ x, z, lit = false }) => (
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
      <meshStandardMaterial
        color={lit ? "#FFE9A8" : "#D8DEE4"}
        emissive={lit ? "#FFD97A" : "#000000"}
        emissiveIntensity={lit ? 0.9 : 0}
        roughness={0.4}
      />
    </mesh>
  </group>
);

// hujan: garis-garis jatuh deterministik (loop per tetes)
const Rain: React.FC<{ local: number; count?: number; area?: number }> = ({
  local,
  count = 110,
  area = 15,
}) => (
  <group>
    {Array.from({ length: count }).map((_, i) => {
      const x = (hash01(i * 3.3) - 0.5) * area;
      const z = (hash01(i * 7.9) - 0.5) * 8 + 0.5;
      const p = (local * 0.055 + hash01(i * 5.1)) % 1;
      const y = 6.5 - p * 6.5;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[0, 0, 0.14]}>
          <boxGeometry args={[0.022, 0.42, 0.022]} />
          <meshBasicMaterial color="#CFE6F5" transparent opacity={0.55} />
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
    <ContactShadow x={0} z={0} r={3.0} o={0.18} />
  </>
);

// rider toy prosedural di atas motor GLB (menghadap +X dunia), jas hujan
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
    {/* helm + visor */}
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

// ---------- SCENE 3D ----------
interface SceneProps {
  frame: number;
  local: number;
  sceneLen: number;
  bike: THREE.Group | null;
  asphalt: THREE.CanvasTexture;
  roughSlab: THREE.CanvasTexture;
}

// Jalan kota pas hujan + zebra cross.
// mode: "slip" (S1, selip di garis putih) | "brake" (S5, ngerem di aspal
// sebelum zebra) | "slow" (S6, jalan pelan melewati garis putih)
const StreetScene: React.FC<SceneProps & { mode: "slip" | "brake" | "slow" }> = ({
  local,
  sceneLen,
  bike,
  asphalt,
  mode,
}) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  // posisi motor: slip/slow melintas zebra; brake berhenti sebelum zebra
  const bikeX =
    mode === "brake"
      ? -2.7 + easeIO(Math.min(p * 1.6, 1)) * 1.55
      : -2.6 + easeIO(p) * 4.8;
  const bob = Math.sin(local * 0.16) * 0.02;
  // selip: goyang + geser samping saat di atas zebra (tengah scene S1)
  const slipPulse =
    mode === "slip" ? Math.exp(-Math.pow((p - 0.52) * 5.2, 2)) : 0;
  const wobble = slipPulse * Math.sin(local * 0.9) * 0.16;
  const slideZ = slipPulse * 0.38;
  const lean = mode === "brake" ? easeIO(Math.min(p * 1.6, 1)) * 0.1 : 0;
  const groundSpeed = mode === "brake" ? 0 : 0.05;
  return (
    <group>
      {/* tanah + jalan aspal basah + trotoar */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 28]} />
        <meshStandardMaterial color={GRASS} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.01, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 6.8]} />
        <meshStandardMaterial map={asphalt} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.03, -2.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 2.0]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.03, 5.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 1.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.8} />
      </mesh>
      {/* genangan air mengkilap */}
      {[
        [-4.6, 3.4, 1.0],
        [4.4, 4.2, 1.2],
        [-2.2, -0.7, 0.85],
        [5.8, 0.1, 0.95],
      ].map(([x, z, r], i) => (
        <mesh key={i} position={[x, 0.035, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[r, 24]} />
          <meshStandardMaterial color="#9CC4DC" transparent opacity={0.55} roughness={0.1} />
        </mesh>
      ))}
      {/* zebra cross: garis putih melintang jalan di x≈0.2..3.4 */}
      {[0.2, 1.35, 2.5, 3.65].map((x) => (
        <mesh key={x} position={[x, 0.035, 1.4]}>
          <boxGeometry args={[0.66, 0.025, 6.4]} />
          <meshStandardMaterial color={MARKA_WHITE} roughness={0.28} />
        </mesh>
      ))}
      {/* ring penanda amber di garis zebra (objek dijelaskan) */}
      {mode !== "brake" && (
        <mesh
          position={[1.92, 0.09, 1.4]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={1 + Math.sin(local * 0.22) * 0.05}
        >
          <torusGeometry args={[1.15, 0.06, 8, 40]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
        </mesh>
      )}
      {/* garis putus-putus tengah jalan (di luar zebra) */}
      {Array.from({ length: 10 }).map((_, i) => {
        const x = -20 + i * 4.4 - ((local * groundSpeed) % 4.4);
        if (x > -1.2 && x < 5.2) return null;
        return (
          <mesh key={i} position={[x, 0.04, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.7, 0.18]} />
            <meshStandardMaterial color="#D8D2BE" roughness={0.7} />
          </mesh>
        );
      })}
      {/* bangunan kota (depth layer belakang) */}
      {[
        [-6.4, 3.4, "#C9BBA3"],
        [-2.2, 4.6, "#B7C4CE"],
        [2.4, 3.8, "#D3C6AC"],
        [6.6, 5.0, "#AFC0CC"],
      ].map(([x, h, col], i) => (
        <group key={i} position={[x as number, 0, -6.2]}>
          <mesh position={[0, (h as number) / 2, 0]}>
            <boxGeometry args={[3.6, h as number, 2.4]} />
            <meshStandardMaterial color={col as string} roughness={0.95} />
          </mesh>
          {[0, 1, 2].map((r) =>
            [-1.05, 0, 1.05].map((cx) => (
              <mesh key={`${r}-${cx}`} position={[cx, 0.9 + r * 1.25, 1.22]}>
                <boxGeometry args={[0.62, 0.85, 0.06]} />
                <meshStandardMaterial
                  color={hash01(i * 10 + r * 3 + cx) > 0.55 ? "#FFE9A8" : "#8FB4CC"}
                  roughness={0.3}
                />
              </mesh>
            ))
          )}
        </group>
      ))}
      {/* lampu lalu lintas di seberang zebra */}
      <group position={[4.9, 0, -2.2]}>
        <mesh position={[0, 1.9, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 3.8, 8]} />
          <meshStandardMaterial color="#3A4148" roughness={0.6} />
        </mesh>
        <mesh position={[0, 3.9, 0]}>
          <boxGeometry args={[0.52, 1.35, 0.4]} />
          <meshStandardMaterial color="#23272E" roughness={0.6} />
        </mesh>
        {[
          [4.32, "#5A2E2E"],
          [3.9, "#6E5A2E"],
          [3.48, "#2ECC71"],
        ].map(([y, col], i) => (
          <mesh key={i} position={[0, y as number, 0.22]}>
            <sphereGeometry args={[0.16, 12, 10]} />
            <meshStandardMaterial
              color={col as string}
              emissive={i === 2 ? "#2ECC71" : "#000000"}
              emissiveIntensity={i === 2 ? 0.85 : 0}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>
      {/* pohon + lampu jalan */}
      <Tree x={-5.8} z={-3.3} s={0.95} sway={local} />
      <Tree x={6.2} z={-3.1} s={0.85} sway={local + 40} />
      <LampPost x={-4.4} z={-2.0} lit />
      <LampPost x={5.8} z={5.2} lit />
      {/* motor GLB + rider — depan = +X dunia setelah rotasi -90° Y */}
      {bike && (
        <group position={[bikeX, bob, 1.0 + slideZ]} rotation={[0, 0, wobble]}>
          <group rotation={[0, -Math.PI / 2, 0]}>
            <primitive object={bike} />
            <mesh position={[0, 0.55, -1.2]}>
              <sphereGeometry args={[0.14, 10, 8]} />
              <meshBasicMaterial color="#FFE9A8" />
            </mesh>
            <mesh position={[0, 0.75, 1.15]}>
              <sphereGeometry args={[0.12, 10, 8]} />
              <meshStandardMaterial
                color={mode === "brake" ? "#E03131" : "#7A3A3A"}
                emissive={mode === "brake" ? "#E03131" : "#000000"}
                emissiveIntensity={mode === "brake" ? 1.1 : 0}
              />
            </mesh>
          </group>
          <Rider lean={lean} />
          {/* cipratan air di roda */}
          {mode !== "brake" &&
            Array.from({ length: 10 }).map((_, i) => {
              const pp = (local * 0.06 + hash01(i * 4.7)) % 1;
              return (
                <mesh
                  key={i}
                  position={[-0.9 - pp * 0.9, 0.12 + Math.sin(pp * Math.PI) * 0.4, 0.4 + (hash01(i * 6.1) - 0.5) * 0.3]}
                >
                  <sphereGeometry args={[0.045, 8, 8]} />
                  <meshBasicMaterial color="#CFE6F5" transparent opacity={0.75 * (1 - pp)} />
                </mesh>
              );
            })}
        </group>
      )}
      <ContactShadow x={bikeX} z={1.4 + slideZ} r={1.9} o={0.35} />
      {/* zona ngerem di aspal (S5): tanda amber di aspal sebelum zebra */}
      {mode === "brake" && (
        <mesh position={[-1.3, 0.09, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.06, 8, 40]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.95} />
        </mesh>
      )}
      <Rain local={local} />
    </group>
  );
};

// backdrop kedalaman diorama: tanah + pohon + gedung terang di belakang meja
const DioramaBackdrop: React.FC<{ local: number }> = ({ local }) => (
  <group>
    <mesh position={[0, -0.42, -6]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[40, 12]} />
      <meshStandardMaterial color="#9DB894" roughness={0.95} />
    </mesh>
    {[
      [-6.8, 3.2, "#C9BBA3"],
      [-2.6, 4.2, "#B7C4CE"],
      [2.2, 3.5, "#D3C6AC"],
      [6.6, 4.5, "#AFC0CC"],
    ].map(([x, h, col], i) => (
      <group key={i} position={[x as number, -0.4, -7.5]}>
        <mesh position={[0, (h as number) / 2, 0]}>
          <boxGeometry args={[3.4, h as number, 2.2]} />
          <meshStandardMaterial color={col as string} roughness={0.95} />
        </mesh>
        {[0, 1].map((r) =>
          [-0.95, 0, 0.95].map((cx) => (
            <mesh key={`${r}-${cx}`} position={[cx, 0.9 + r * 1.2, 1.12]}>
              <boxGeometry args={[0.55, 0.75, 0.06]} />
              <meshStandardMaterial color="#8FB4CC" roughness={0.3} />
            </mesh>
          ))
        )}
      </group>
    ))}
    <Tree x={-4.9} z={-3.6} s={1.0} sway={local} />
    <Tree x={5.1} z={-3.4} s={0.9} sway={local + 40} />
    <LampPost x={-3.9} z={-2.4} lit />
  </group>
);

// Ban zoom (S2/S3): potongan ban besar di atas slab permukaan
const TireZoom: React.FC<{ local: number; sliding: boolean; y: number }> = ({
  local,
  sliding,
  y,
}) => {
  const roll = local * (sliding ? 0.012 : 0.03);
  const slideX = sliding ? Math.sin(local * 0.05) * 0.35 : 0;
  return (
    <group position={[slideX, y, 0.1]}>
      <group rotation={[0, 0, -roll]}>
        <mesh>
          <torusGeometry args={[1.0, 0.36, 14, 36]} />
          <meshStandardMaterial color="#2E3134" roughness={0.85} />
        </mesh>
        {/* blok tapak */}
        {Array.from({ length: 20 }).map((_, i) => {
          const a = (i / 20) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.34, Math.sin(a) * 1.34, 0]}
              rotation={[0, 0, a]}
            >
              <boxGeometry args={[0.26, 0.11, 0.62]} />
              <meshStandardMaterial color="#23272E" roughness={0.9} />
            </mesh>
          );
        })}
        {/* velg + jari-jari */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.3, 24]} />
          <meshStandardMaterial color={STEEL} roughness={0.4} />
        </mesh>
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.18]}
              rotation={[0, 0, a + Math.PI / 2]}
            >
              <boxGeometry args={[0.12, 0.85, 0.08]} />
              <meshStandardMaterial color="#98A0A8" roughness={0.45} />
            </mesh>
          );
        })}
        <mesh position={[0, 0, 0.2]}>
          <sphereGeometry args={[0.17, 12, 10]} />
          <meshStandardMaterial color="#5B6066" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
};

// S2: zoom aspal kasar berpori — air masuk celah, ban menggigit
const AsphaltZoomScene: React.FC<SceneProps> = ({ local, roughSlab }) => (
  <group scale={0.92}>
    <DioramaBackdrop local={local} />
    <DioramaBase />
    {/* slab aspal kasar */}
    <mesh position={[0, 0.55, 0]}>
      <boxGeometry args={[5.6, 1.1, 2.6]} />
      <meshStandardMaterial map={roughSlab} roughness={0.95} />
    </mesh>
    {/* kerikil menonjol di permukaan */}
    {Array.from({ length: 40 }).map((_, i) => {
      const x = (hash01(i * 3.7) - 0.5) * 5.2;
      const z = (hash01(i * 6.3) - 0.5) * 2.2;
      const r = 0.07 + hash01(i * 8.9) * 0.09;
      return (
        <mesh key={i} position={[x, 1.12, z]} scale={[1, 0.6, 1]}>
          <sphereGeometry args={[r, 8, 8]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#6A7076" : "#43484E"} roughness={1} />
        </mesh>
      );
    })}
    {/* pori gelap terbuka */}
    {Array.from({ length: 22 }).map((_, i) => {
      const x = (hash01(i * 4.1 + 50) - 0.5) * 5.0;
      const z = (hash01(i * 7.3 + 50) - 0.5) * 2.0;
      return (
        <mesh key={`p${i}`} position={[x, 1.11, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.1 + hash01(i * 5.5) * 0.07, 12]} />
          <meshBasicMaterial color="#1E2126" />
        </mesh>
      );
    })}
    {/* tetes air jatuh MASUK ke pori (panah gerak turun) */}
    {Array.from({ length: 16 }).map((_, i) => {
      const x = (hash01(i * 4.1 + 50) - 0.5) * 5.0;
      const z = (hash01(i * 7.3 + 50) - 0.5) * 2.0;
      const pp = (local * 0.02 + hash01(i * 9.3)) % 1;
      return (
        <group key={`d${i}`}>
          <mesh position={[x, 2.3 - pp * 1.15, z]}>
            <sphereGeometry args={[0.075, 10, 8]} />
            <meshStandardMaterial color={WATER} transparent opacity={0.9} roughness={0.15} />
          </mesh>
          {pp > 0.75 && (
            <mesh position={[x, 1.14, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.14 + (pp - 0.75) * 0.5, 0.025, 6, 20]} />
              <meshBasicMaterial color={WATER} transparent opacity={0.8} />
            </mesh>
          )}
        </group>
      );
    })}
    <TireZoom local={local} sliding={false} y={2.52} />
    {/* ring penanda titik kontak ban-aspal (menggigit) */}
    <mesh position={[0, 1.16, 0.75]} rotation={[-Math.PI / 2, 0, 0]} scale={1 + Math.sin(local * 0.25) * 0.06}>
      <torusGeometry args={[0.85, 0.05, 8, 36]} />
      <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
    </mesh>
  </group>
);

// S3: zoom marka halus — air tertahan lapisan tipis, ban meluncur di atasnya
const MarkaZoomScene: React.FC<SceneProps> = ({ local }) => (
  <group scale={0.92}>
    <DioramaBackdrop local={local} />
    <DioramaBase />
    {/* slab aspal di bawah (kontras) */}
    <mesh position={[0, 0.2, 0]}>
      <boxGeometry args={[5.6, 0.4, 2.6]} />
      <meshStandardMaterial color="#8A9096" roughness={0.9} />
    </mesh>
    {/* lapisan marka putih halus rapat */}
    <mesh position={[0, 0.675, 0]}>
      <boxGeometry args={[5.6, 0.55, 2.6]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.18} />
    </mesh>
    {/* lapisan air tipis tertahan di atas marka */}
    <mesh position={[0, 0.99, 0]}>
      <boxGeometry args={[5.6, 0.08, 2.6]} />
      <meshStandardMaterial color={WATER} transparent opacity={0.42} roughness={0.08} depthWrite={false} />
    </mesh>
    {/* riak di lapisan air */}
    {Array.from({ length: 12 }).map((_, i) => {
      const x = (hash01(i * 5.3) - 0.5) * 5.0;
      const z = (hash01(i * 8.1) - 0.5) * 2.0;
      const pp = (local * 0.015 + hash01(i * 6.7)) % 1;
      return (
        <mesh key={i} position={[x, 1.06, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.1 + pp * 0.35, 0.02, 6, 20]} />
          <meshBasicMaterial color="#D8EFFA" transparent opacity={0.75 * (1 - pp)} />
        </mesh>
      );
    })}
    {/* tetes air menggenang, TIDAK meresap */}
    {Array.from({ length: 14 }).map((_, i) => {
      const x = (hash01(i * 4.9 + 90) - 0.5) * 5.0;
      const z = (hash01(i * 7.7 + 90) - 0.5) * 2.0;
      return (
        <mesh key={`b${i}`} position={[x, 1.09, z]} scale={[1, 0.45, 1]}>
          <sphereGeometry args={[0.1 + hash01(i * 5.1) * 0.06, 10, 8]} />
          <meshStandardMaterial color={WATER} transparent opacity={0.85} roughness={0.1} />
        </mesh>
      );
    })}
    <TireZoom local={local} sliding y={2.47} />
    {/* garis gerak meluncur di bawah ban */}
    {[-0.5, 0, 0.5].map((z, i) => (
      <mesh key={i} position={[-1.55 - Math.sin(local * 0.1 + i) * 0.15, 1.1, 0.1 + z]}>
        <boxGeometry args={[0.8, 0.05, 0.09]} />
        <meshBasicMaterial color={ORANGE} transparent opacity={0.85} />
      </mesh>
    ))}
    {/* ring penanda lapisan air (objek dijelaskan) */}
    <mesh position={[0, 1.1, 0.85]} rotation={[-Math.PI / 2, 0, 0]} scale={1 + Math.sin(local * 0.25) * 0.06}>
      <torusGeometry args={[0.95, 0.05, 8, 36]} />
      <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
    </mesh>
  </group>
);

// S4: manik kaca di marka memantulkan lampu motor (senja)
const BeadsScene: React.FC<SceneProps> = ({ local }) => (
  <group scale={0.92}>
    {/* latar senja biru-abu (bukan hitam) */}
    <mesh position={[0, 2.2, -2.6]}>
      <boxGeometry args={[11, 7.2, 0.3]} />
      <meshStandardMaterial color={DUSK} roughness={0.95} />
    </mesh>
    <DioramaBase />
    {/* slab marka putih */}
    <mesh position={[0.4, 0.62, 0]}>
      <boxGeometry args={[5.4, 0.85, 2.7]} />
      <meshStandardMaterial color={MARKA_WHITE} roughness={0.3} />
    </mesh>
    {/* manik kaca: bola-bola kecil mengkilap di permukaan marka */}
    {Array.from({ length: 70 }).map((_, i) => {
      const x = 0.4 + (hash01(i * 3.9) - 0.5) * 5.0;
      const z = (hash01(i * 6.5) - 0.5) * 2.3;
      const hero = i < 7;
      const r = hero ? 0.13 : 0.055 + hash01(i * 8.3) * 0.04;
      const hx = hero ? -0.9 + i * 0.45 : x;
      const hz = hero ? 0.55 : z;
      return (
        <mesh key={i} position={[hx, 1.06 + r * 0.4, hz]}>
          <sphereGeometry args={[r, 14, 12]} />
          <meshStandardMaterial
            color="#DFF2FF"
            emissive="#FFE9A8"
            emissiveIntensity={hero ? 0.7 + Math.sin(local * 0.3 + i) * 0.3 : 0.22}
            roughness={0.08}
          />
        </mesh>
      );
    })}
    {/* lampu motor di kiri: badan lampu + kerucut cahaya ke marka */}
    <group position={[-2.35, 1.9, 0.55]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.42, 0.5, 16]} />
        <meshStandardMaterial color="#3A4148" roughness={0.5} />
      </mesh>
      <mesh position={[0.28, 0, 0]}>
        <sphereGeometry args={[0.27, 14, 12]} />
        <meshStandardMaterial color="#FFF3C4" emissive="#FFD97A" emissiveIntensity={1.2} roughness={0.2} />
      </mesh>
    </group>
    {/* kerucut cahaya lampu -> marka */}
    <mesh position={[-1.05, 1.52, 0.55]} rotation={[0, 0, 1.32]}>
      <coneGeometry args={[0.85, 3.0, 20, 1, true]} />
      <meshBasicMaterial color="#FFE9A8" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
    {/* pantulan: garis cahaya balik dari manik ke arah lampu (kiri-atas) */}
    {Array.from({ length: 7 }).map((_, i) => {
      const bx = -0.9 + i * 0.45;
      const pp = (local * 0.03 + i * 0.14) % 1;
      return (
        <mesh
          key={i}
          position={[bx - 0.5 - pp * 0.25, 1.42 + pp * 0.35, 0.75]}
          rotation={[0, 0, -0.55]}
        >
          <boxGeometry args={[1.05, 0.04, 0.04]} />
          <meshBasicMaterial color="#FFF3C4" transparent opacity={0.8} />
        </mesh>
      );
    })}
    {/* ring penanda deretan manik hero */}
    <mesh position={[0.45, 1.12, 0.95]} rotation={[-Math.PI / 2, 0, 0]} scale={1 + Math.sin(local * 0.25) * 0.05}>
      <torusGeometry args={[1.5, 0.05, 8, 40]} />
      <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
    </mesh>
  </group>
);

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
        GARIS PUTIH
      </div>
      <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>
        LICIN BANGET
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
  if (frame < 1207) return null;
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
        Pernah selip di
        <br />
        garis putih?
      </div>
      {frame >= 1255 && (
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
export const MarkaJalanLicinExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor marka-jalan-licin"));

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
    camPos = lerp3([5.2, 3.0, 10.6], [3.8, 2.7, 10.0], p);
    camTarget = [0.2, 1.05, 0.6];
  } else if (scene === 1) {
    camPos = lerp3([1.7, 2.8, 8.8], [-1.3, 2.55, 8.4], p);
    camTarget = [0, 1.55, 0];
  } else if (scene === 2) {
    camPos = lerp3([-1.7, 2.8, 8.8], [1.3, 2.55, 8.4], p);
    camTarget = [0, 1.55, 0];
  } else if (scene === 3) {
    camPos = lerp3([0.6, 2.7, 9.2], [-0.7, 2.45, 8.6], p);
    camTarget = [0, 1.45, 0];
  } else if (scene === 4) {
    camPos = lerp3([3.8, 2.9, 10.6], [3.0, 2.6, 10.0], p);
    camTarget = [0.2, 1.05, 0.6];
  } else {
    camPos = lerp3([3.8, 2.9, 11.4], [3.2, 2.6, 10.8], p);
    camTarget = [0.2, 1.05, 0.6];
  }
  // micro-handheld: napas kamera kecil
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const roughSlab = React.useMemo(() => makeRoughSlabTexture(), []);
  const sp = { frame, local, sceneLen, bike, asphalt, roughSlab };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <StreetScene {...sp} mode="slip" />}
        {scene === 1 && <AsphaltZoomScene {...sp} />}
        {scene === 2 && <MarkaZoomScene {...sp} />}
        {scene === 3 && <BeadsScene {...sp} />}
        {scene === 4 && <StreetScene {...sp} mode="brake" />}
        {scene === 5 && <StreetScene {...sp} mode="slow" />}
      </ThreeCanvas>

      {/* overlay */}
      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 236 && frame < 305} text="MARKA MEMANG LEBIH LICIN" bg={AMBER} big />
      <Chip show={frame >= 305 && frame < 381} text="ASPAL KASAR + BERPORI" bg={WHITE} color={INK} big />
      <Chip show={frame >= 381 && frame < 457} text="AIR MASUK CELAH ASPAL" bg={AMBER} big />
      <Chip show={frame >= 457 && frame < 541} text="BAN MASIH MENGGIGIT" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 541 && frame < 617} text="MARKA = CAT HALUS" bg={WHITE} color={INK} big />
      <Chip show={frame >= 617 && frame < 697} text="RAPAT, NGGAK BERPORI" bg={AMBER} big />
      <Chip show={frame >= 697 && frame < 785} text="AIR TERTAHAN DI ATASNYA" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 785 && frame < 856} text="BAN MELUNCUR DI AIR" bg={AMBER} big />
      <Chip show={frame >= 856 && frame < 938} text="CENGKERAMAN TURUN JAUH" bg={ORANGE} color={WHITE} big />
      <Chip show={frame >= 938 && frame < 1015} text="ADA MANIK KACA KECIL" bg={WHITE} color={INK} big />
      <Chip show={frame >= 1015 && frame < 1109} text="MEMANTULKAN LAMPU" bg={AMBER} big />
      <Chip show={frame >= 1109 && frame < 1193} text="NGEREM DI ASPAL AJA" bg={ORANGE} color={WHITE} big />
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
