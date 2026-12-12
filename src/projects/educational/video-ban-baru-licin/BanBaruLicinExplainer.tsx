// Ban Baru Kok Licin — Profil B toy-explainer (video 15 seri harian Maya).
// Naskah 16 kalimat VO, judul "BAN BARU KOK LICIN". VO Piper lokal
// id_ID-news_tts-medium TANPA AI Studio; uji lafal lolos tanpa respelling.
// Timeline ./dialogue.ts dari durasi WAV asli; kata PROPOSIONAL per panjang
// kata (faster-whisper terblokir HF 403 — deviasi tercatat).
// GLB motor motorcycle-cartoony.glb (CC0) + rider prosedural; ban/lilin/
// rak gudang prosedural (tidak ada GLB-nya). Satu aksen amber/oranye hanya
// pada ban baru/lapisan lilin/callout. Slot Sabtu 12 Des 2026 18:00 WIB.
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
const AUDIO_DIR = "audio/ban-baru-licin";
// S1 L1-2 bengkel selip | S2 L3-4 zoom lilin | S3 L5-6 gudang |
// S4 L7-9 kontak ban-aspal | S5 L10-15 santai+terkikis | S6 L16 menikung
const SCENE_BOUNDS = [0, 170, 314, 482, 718, 1193, 1330];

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
function makeRoughSlabTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#565B61"; ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 5200; i++) {
    const v = hash01(i * 11.3);
    ctx.fillStyle = v > 0.5 ? "#6A7076" : "#43484E";
    ctx.globalAlpha = 0.3 + v * 0.4;
    ctx.fillRect(hash01(i * 2.9) * 512, hash01(i * 6.7) * 256, 2 + v * 3, 2 + v * 3);
  }
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.85; ctx.fillStyle = "#26292E";
    ctx.beginPath();
    ctx.ellipse(hash01(i * 17.1) * 512, hash01(i * 23.7) * 256, 4 + hash01(i * 5.9) * 7, 3 + hash01(i * 5.9) * 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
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

// tumpukan ban (bengkel/gudang)
const TireStack: React.FC<{ x: number; z: number; n?: number; s?: number }> =
  ({ x, z, n = 3, s = 1 }) => (
    <group position={[x, 0, z]}>
      {Array.from({ length: n }).map((_, i) => (
        <mesh key={i} position={[0, 0.22 * s + i * 0.4 * s, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42 * s, 0.19 * s, 12, 28]} />
          <meshStandardMaterial color={i % 2 ? "#34383D" : "#2E3134"} roughness={0.85} />
        </mesh>
      ))}
      <ContactShadow x={0} z={0.2} r={0.75 * s} o={0.3} />
    </group>
  );

// ban zoom + lapisan lilin amber mengkilap (aksen tunggal)
const WaxTire: React.FC<{
  local: number; y: number; wax?: number; rollSpeed?: number; slideX?: number; sparkle?: boolean;
}> = ({ local, y, wax = 0.5, rollSpeed = 0.03, slideX = 0, sparkle = true }) => {
  const roll = local * rollSpeed;
  return (
    <group position={[slideX, y, 0.1]}>
      <group rotation={[0, 0, -roll]}>
        <mesh>
          <torusGeometry args={[1.0, 0.36, 14, 36]} />
          <meshStandardMaterial color="#2E3134" roughness={0.85} />
        </mesh>
        {Array.from({ length: 20 }).map((_, i) => {
          const a = (i / 20) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.31, Math.sin(a) * 1.31, 0]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.2, 0.07, 0.55]} />
              <meshStandardMaterial color="#23272E" roughness={0.9} />
            </mesh>
          );
        })}
        {/* lapisan lilin: selubung amber transparan mengkilap di tapak */}
        {wax > 0.02 && (
          <mesh>
            <torusGeometry args={[1.08, 0.34, 14, 36]} />
            <meshStandardMaterial color="#FFD97A" transparent opacity={wax} roughness={0.08} depthWrite={false} />
          </mesh>
        )}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.3, 24]} />
          <meshStandardMaterial color={STEEL} roughness={0.4} />
        </mesh>
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.18]} rotation={[0, 0, a + Math.PI / 2]}>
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
      {/* kilau lilin di tapak */}
      {sparkle && wax > 0.05 && Array.from({ length: 14 }).map((_, i) => {
        const a = hash01(i * 4.3) * Math.PI * 2;
        const tw = 0.6 + Math.sin(local * 0.35 + i * 1.7) * 0.4;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.42, Math.sin(a) * 1.42, 0.34]} scale={tw}>
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshBasicMaterial color="#FFE9A8" transparent opacity={0.95} />
          </mesh>
        );
      })}
    </group>
  );
};

interface SceneProps {
  frame: number; local: number; sceneLen: number;
  bike: THREE.Group | null;
  asphalt: THREE.CanvasTexture; roughSlab: THREE.CanvasTexture;
}

// Jalan: mode slip (S1 keluar bengkel) | santai (S5) | corner (S6 menikung normal)
const StreetScene: React.FC<SceneProps & { mode: "slip" | "santai" | "corner" }> =
  ({ local, sceneLen, bike, asphalt, mode }) => {
    const p = clamp01(local / Math.max(sceneLen - 1, 1));
    const bikeX = mode === "slip" ? -1.45 + easeIO(p) * 3.2 : -1.45 + easeIO(p) * 3.0;
    const bob = Math.sin(local * 0.16) * 0.02;
    const slipPulse = mode === "slip" ? Math.exp(-Math.pow((p - 0.62) * 5.0, 2)) : 0;
    const wobble = slipPulse * Math.sin(local * 0.9) * 0.15;
    const slideZ = slipPulse * 0.36;
    const cornerLean = mode === "corner" ? Math.sin(p * Math.PI) * 0.42 : 0;
    const cornerZ = mode === "corner" ? 1.7 - Math.sin(p * Math.PI) * 0.85 : 1.0 + slideZ;
    const cornerYaw = mode === "corner" ? Math.cos(p * Math.PI) * 0.18 : 0;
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
        {/* garis putus-putus bergerak (roda/jalan terasa jalan) */}
        {Array.from({ length: 10 }).map((_, i) => {
          const x = -20 + i * 4.4 - ((local * 0.045) % 4.4);
          return (
            <mesh key={i} position={[x, 0.04, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[1.7, 0.18]} />
              <meshStandardMaterial color="#D8D2BE" roughness={0.7} />
            </mesh>
          );
        })}
        {mode === "slip" ? (
          <>
            {/* bengkel/toko ban: bangunan krem, bukaan lebar, awning, tumpukan ban */}
            <group position={[-2.9, 0, -4.6]}>
              <mesh position={[0, 2.1, 0]}>
                <boxGeometry args={[5.2, 4.2, 2.4]} />
                <meshStandardMaterial color="#D8C9A8" roughness={0.95} />
              </mesh>
              <mesh position={[0.4, 1.35, 1.22]}>
                <boxGeometry args={[3.4, 2.7, 0.08]} />
                <meshStandardMaterial color="#7E96AC" roughness={0.6} />
              </mesh>
              <mesh position={[0.4, 2.95, 1.35]} rotation={[0.35, 0, 0]}>
                <boxGeometry args={[3.9, 0.12, 1.1]} />
                <meshStandardMaterial color="#6E9E72" roughness={0.85} />
              </mesh>
              <mesh position={[0.4, 3.75, 1.24]}>
                <boxGeometry args={[3.6, 0.62, 0.08]} />
                <meshStandardMaterial color={CREAM} roughness={0.8} />
              </mesh>
              {[-1.2, 0, 1.2].map((cx) => (
                <mesh key={cx} position={[0.4 + cx, 3.75, 1.3]}>
                  <torusGeometry args={[0.19, 0.075, 8, 20]} />
                  <meshStandardMaterial color="#2E3134" roughness={0.85} />
                </mesh>
              ))}
            </group>
            <TireStack x={-2.35} z={-1.55} n={3} />
            <TireStack x={2.15} z={-2.0} n={2} s={0.8} />
            <group position={[4.6, 0, -5.4]}>
              <mesh position={[0, 2.3, 0]}>
                <boxGeometry args={[3.6, 4.6, 2.4]} />
                <meshStandardMaterial color="#B7C4CE" roughness={0.95} />
              </mesh>
              {[0, 1].map((r) => [-0.95, 0, 0.95].map((cx) => (
                <mesh key={`${r}-${cx}`} position={[cx, 1.1 + r * 1.4, 1.22]}>
                  <boxGeometry args={[0.55, 0.8, 0.06]} />
                  <meshStandardMaterial color="#8FB4CC" roughness={0.3} />
                </mesh>
              )))}
            </group>
          </>
        ) : (
          <>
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
          </>
        )}
        <Tree x={-5.8} z={-3.3} s={0.95} sway={local} />
        <Tree x={6.2} z={-3.1} s={0.85} sway={local + 40} />
        <LampPost x={-4.4} z={-2.0} />
        <LampPost x={5.8} z={5.2} />
        {mode === "corner" && (
          <mesh position={[0, 0.07, 1.05]} rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.15, 0.07, 8, 48, Math.PI]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.85} />
          </mesh>
        )}
        {bike && (
          <group position={[bikeX, bob, cornerZ]} rotation={[cornerLean, cornerYaw, wobble]}>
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
        <ContactShadow x={bikeX} z={cornerZ + 0.4} r={1.9} o={0.35} />
      </group>
    );
  };

// S2: zoom tapak ban baru berlapis lilin mengkilap
const WaxZoomScene: React.FC<SceneProps> = ({ local }) => (
  <group scale={0.92}>
    <DioramaBackdrop local={local} />
    <DioramaBase />
    <mesh position={[0, 0.35, 0]}>
      <boxGeometry args={[4.6, 0.7, 2.4]} />
      <meshStandardMaterial color={CONCRETE} roughness={0.9} />
    </mesh>
    <WaxTire local={local} y={2.15} wax={0.35} rollSpeed={0.008} />
    <mesh position={[0, 2.15, 0.85]} scale={1 + Math.sin(local * 0.22) * 0.03}>
      <torusGeometry args={[1.58, 0.05, 8, 44]} />
      <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
    </mesh>
    <TireStack x={-1.95} z={-1.25} n={2} s={0.7} />
    <TireStack x={1.95} z={-1.25} n={3} s={0.65} />
  </group>
);

// S3: rak gudang/toko, ban tersimpan berlapis lilin
const WarehouseScene: React.FC<SceneProps> = ({ local }) => (
  <group scale={0.92}>
    <mesh position={[0, 2.4, -2.2]}>
      <boxGeometry args={[11, 7.6, 0.3]} />
      <meshStandardMaterial color="#D9DEE2" roughness={0.95} />
    </mesh>
    <DioramaBase />
    {/* rak: tiang + 2 papan */}
    {[-2.45, 2.45].map((x) => (
      <mesh key={x} position={[x, 1.9, -0.55]}>
        <boxGeometry args={[0.16, 3.8, 0.16]} />
        <meshStandardMaterial color="#7E8B96" roughness={0.6} />
      </mesh>
    ))}
    {[0.55, 2.15, 3.72].map((y) => (
      <mesh key={y} position={[0, y, -0.55]}>
        <boxGeometry args={[5.1, 0.14, 1.15]} />
        <meshStandardMaterial color="#9AA6B0" roughness={0.7} />
      </mesh>
    ))}
    {/* ban di rak atas + bawah (tegak) */}
    {[-1.8, -0.62, 0.62, 1.8].map((x, i) => (
      <group key={`t${i}`} position={[x, 2.78, -0.55]}>
        <mesh>
          <torusGeometry args={[0.44, 0.2, 12, 28]} />
          <meshStandardMaterial color="#2E3134" roughness={0.85} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.48, 0.19, 12, 28]} />
          <meshStandardMaterial color={AMBER} transparent opacity={0.28} roughness={0.1} depthWrite={false} />
        </mesh>
      </group>
    ))}
    {[-1.85, 1.85].map((x, i) => (
      <group key={`b${i}`} position={[x, 1.18, -0.55]}>
        <mesh>
          <torusGeometry args={[0.44, 0.2, 12, 28]} />
          <meshStandardMaterial color="#34383D" roughness={0.85} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.48, 0.19, 12, 28]} />
          <meshStandardMaterial color={AMBER} transparent opacity={0.28} roughness={0.1} depthWrite={false} />
        </mesh>
      </group>
    ))}
    {/* ban hero di tengah rak bawah, kilau lilin + ring amber */}
    <group position={[0, 1.28, 0.15]} scale={0.62}>
      <WaxTire local={local} y={0} wax={0.35} rollSpeed={0.004} />
    </group>
    <mesh position={[0, 1.28, 0.75]} scale={1 + Math.sin(local * 0.22) * 0.04}>
      <torusGeometry args={[1.02, 0.045, 8, 40]} />
      <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
    </mesh>
    {/* kardus gudang */}
    {([[-2.0, 0.35, 0.75], [2.05, 0.3, 0.8]] as [number, number, number][]).map(([x, y, z], i) => (
      <mesh key={i} position={[x, y, z]} rotation={[0, i ? -0.25 : 0.3, 0]}>
        <boxGeometry args={[0.95, 0.7, 0.8]} />
        <meshStandardMaterial color="#C9B18C" roughness={0.95} />
      </mesh>
    ))}
  </group>
);

// S4: zoom kontak ban-aspal, lilin di antara karet dan aspal
const ContactZoomScene: React.FC<SceneProps> = ({ local, roughSlab }) => {
  const slideX = Math.sin(local * 0.05) * 0.32;
  return (
    <group scale={0.92}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[5.6, 1.1, 2.6]} />
        <meshStandardMaterial map={roughSlab} roughness={0.95} />
      </mesh>
      {Array.from({ length: 36 }).map((_, i) => {
        const r = 0.07 + hash01(i * 8.9) * 0.09;
        return (
          <mesh key={i} position={[(hash01(i * 3.7) - 0.5) * 5.2, 1.12, (hash01(i * 6.3) - 0.5) * 2.2]} scale={[1, 0.6, 1]}>
            <sphereGeometry args={[r, 8, 8]} />
            <meshStandardMaterial color={i % 3 === 0 ? "#6A7076" : "#43484E"} roughness={1} />
          </mesh>
        );
      })}
      {/* lapisan lilin amber di antara ban dan aspal */}
      <mesh position={[slideX, 1.17, 0.1]}>
        <boxGeometry args={[2.5, 0.13, 0.95]} />
        <meshStandardMaterial color={AMBER} transparent opacity={0.75} roughness={0.08} depthWrite={false} />
      </mesh>
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={`w${i}`} position={[slideX - 1.05 + i * 0.23, 1.27, 0.55]} scale={[1, 0.55, 1]}>
          <sphereGeometry args={[0.085, 10, 8]} />
          <meshStandardMaterial color="#FFCF5C" transparent opacity={0.9} roughness={0.1} />
        </mesh>
      ))}
      <WaxTire local={local} y={2.62} wax={0.35} rollSpeed={0.01} slideX={slideX} />
      {/* garis meluncur oranye: ban belum menggigit */}
      {[-0.45, 0, 0.45].map((z, i) => (
        <mesh key={i} position={[-1.75 - Math.sin(local * 0.1 + i) * 0.15, 1.3, 0.1 + z]}>
          <boxGeometry args={[0.8, 0.05, 0.09]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.85} />
        </mesh>
      ))}
      <mesh position={[slideX, 1.22, 0.95]} rotation={[-Math.PI / 2, 0, 0]} scale={1 + Math.sin(local * 0.25) * 0.06}>
        <torusGeometry args={[0.95, 0.05, 8, 36]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

// S5 fase tengah: lilin terkikis bertahap (opacity turun + serpihan jatuh)
const WearingScene: React.FC<SceneProps & { p: number }> = ({ local, p }) => {
  const wax = 0.35 * (1 - easeIO(p)) + 0.04;
  return (
    <group scale={0.92}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[5.6, 1.1, 2.6]} />
        <meshStandardMaterial color="#565B61" roughness={0.95} />
      </mesh>
      {Array.from({ length: 30 }).map((_, i) => (
        <mesh key={i} position={[(hash01(i * 3.7) - 0.5) * 5.2, 1.12, (hash01(i * 6.3) - 0.5) * 2.2]} scale={[1, 0.6, 1]}>
          <sphereGeometry args={[0.07 + hash01(i * 8.9) * 0.08, 8, 8]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#6A7076" : "#43484E"} roughness={1} />
        </mesh>
      ))}
      <WaxTire local={local} y={2.52} wax={wax} rollSpeed={0.035} sparkle={wax > 0.18} />
      {/* serpihan lilin terkikis jatuh ke aspal */}
      {Array.from({ length: 18 }).map((_, i) => {
        const pp = (local * 0.025 + hash01(i * 6.9)) % 1;
        const x = -0.9 + hash01(i * 4.1) * 1.8 - pp * 0.7;
        return (
          <mesh key={`f${i}`} position={[x, 1.35 - pp * 0.22, 0.55 + (hash01(i * 7.7) - 0.5) * 0.5]} rotation={[pp * 3, 0, pp * 2]}>
            <boxGeometry args={[0.11, 0.035, 0.07]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.9 * (1 - pp * 0.5)} />
          </mesh>
        );
      })}
      <mesh position={[0, 1.16, 0.85]} rotation={[-Math.PI / 2, 0, 0]} scale={1 + Math.sin(local * 0.25) * 0.06}>
        <torusGeometry args={[0.85, 0.05, 8, 36]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.9} />
      </mesh>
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
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>BAN BARU</div>
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>KOK LICIN</div>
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
  if (frame < 1207) return null;
  return (
    <div style={{ position: "absolute", top: 590, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 20, padding: "20px 30px", fontFamily: FONT, fontSize: 54, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.2 }}>
        Pernah selip pakai<br />ban baru?
      </div>
      {frame >= 1255 && (
        <div style={{ textAlign: "center" }}><div style={{ marginTop: 22, display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 14, padding: "8px 22px", fontFamily: FONT, fontSize: 36, fontWeight: 700, color: AMBER, textShadow: TEXT_SHADOW }}>Ceritain di komen</div></div>
      )}
    </div>
  );
};

export const BanBaruLicinExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor ban-baru-licin"));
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
  // S5 sub-fase: santai L10-12 (local<210) | terkikis L13-14 (<373) | santai L15
  const s5phase = scene === 4 ? (local < 210 ? 0 : local < 373 ? 1 : 2) : 0;
  const s5local = scene === 4 ? (s5phase === 0 ? local : s5phase === 1 ? local - 210 : local - 373) : local;
  const s5len = s5phase === 0 ? 210 : s5phase === 1 ? 163 : 102;

  let camPos: [number, number, number];
  let camTarget: [number, number, number];
  if (scene === 0) { camPos = lerp3([3.4, 3.0, 10.6], [2.7, 2.7, 10.0], p); camTarget = [0.2, 1.05, 0.6]; }
  else if (scene === 1) { camPos = lerp3([1.6, 2.8, 8.8], [-1.3, 2.55, 8.4], p); camTarget = [0, 1.7, 0]; }
  else if (scene === 2) { camPos = lerp3([-1.4, 2.75, 8.4], [1.1, 2.55, 8.0], p); camTarget = [0, 1.95, 0]; }
  else if (scene === 3) { camPos = lerp3([-1.6, 2.8, 8.8], [1.3, 2.55, 8.4], p); camTarget = [0, 1.65, 0]; }
  else if (scene === 4 && s5phase === 1) { camPos = lerp3([1.4, 2.75, 8.8], [-1.1, 2.5, 8.4], easeIO(clamp01(s5local / s5len))); camTarget = [0, 1.6, 0]; }
  else if (scene === 4) { camPos = lerp3([3.3, 2.9, 10.6], [2.7, 2.6, 10.0], easeIO(clamp01(s5local / Math.max(s5len, 1)))); camTarget = [0.2, 1.05, 0.6]; }
  else { camPos = lerp3([3.2, 2.9, 11.4], [2.7, 2.6, 10.8], p); camTarget = [0.2, 1.05, 0.6]; }
  camPos = [camPos[0], camPos[1] + Math.sin(local * 0.25) * 0.03, camPos[2]];

  const asphalt = React.useMemo(() => makeAsphaltTexture(), []);
  const roughSlab = React.useMemo(() => makeRoughSlabTexture(), []);
  const sp = { frame, local, sceneLen, bike, asphalt, roughSlab };
  const sp5 = { ...sp, local: s5local, sceneLen: s5len };

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 50, near: 0.1, far: 120, position: [0, 2, 8] }}>
        <color attach="background" args={[SKY]} />
        <Lights />
        <CameraRig position={camPos} target={camTarget} />
        {scene === 0 && <StreetScene {...sp} mode="slip" />}
        {scene === 1 && <WaxZoomScene {...sp} />}
        {scene === 2 && <WarehouseScene {...sp} />}
        {scene === 3 && <ContactZoomScene {...sp} />}
        {scene === 4 && s5phase !== 1 && <StreetScene {...sp5} mode="santai" />}
        {scene === 4 && s5phase === 1 && <WearingScene {...sp5} p={clamp01(s5local / s5len)} />}
        {scene === 5 && <StreetScene {...sp} mode="corner" />}
      </ThreeCanvas>

      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 170 && frame < 234} text="BUKAN BANNYA YANG JELEK" bg={WHITE} size={44} />
      <Chip show={frame >= 234 && frame < 314} text="ADA LAPISAN LILIN" bg={AMBER} />
      <Chip show={frame >= 314 && frame < 482} text="LILIN MENJAGA BAN DI GUDANG" bg={AMBER} size={40} />
      <Chip show={frame >= 482 && frame < 553} text="LILIN BIKIN BAN LICIN" bg={ORANGE} color={WHITE} size={46} />
      <Chip show={frame >= 553 && frame < 640} text="KARET BELUM MENGGIGIT ASPAL" bg={AMBER} size={40} />
      <Chip show={frame >= 640 && frame < 718} text="CENGKERAMAN BELUM MAKSIMAL" bg={ORANGE} color={WHITE} size={42} />
      <Chip show={frame >= 718 && frame < 787} text="JANGAN LANGSUNG NGEBUT" bg={WHITE} size={44} />
      <Chip show={frame >= 787 && frame < 862} text="JANGAN MENIKUNG TAJAM" bg={AMBER} size={44} />
      <Chip show={frame >= 862 && frame < 928} text="JANGAN NGEREM MENDADAK" bg={ORANGE} color={WHITE} size={44} />
      <Chip show={frame >= 928 && frame < 1013} text="LAPISAN TERKIKIS PELAN-PELAN" bg={WHITE} size={40} />
      <Chip show={frame >= 1013 && frame < 1091} text="GESEKAN ASPAL MENGIKISNYA" bg={AMBER} size={42} />
      <Chip show={frame >= 1091 && frame < 1193} text="100 KM PERTAMA, SANTAI DULU" bg={AMBER} size={42} />
      {scene === 5 && <ClosingQuestion frame={frame} />}

      {DIALOGUE.map((l) => (
        <Sequence key={l.id} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil(l.dur * FPS) + 6}>
          <Audio src={staticFile(`${AUDIO_DIR}/line-${String(l.id).padStart(2, "0")}.wav`)} />
        </Sequence>
      ))}
      <Audio src={staticFile("audio/sudut-ganjil/bgm_chill.mp3")} volume={0.12} />
      {[...SCENE_BOUNDS.slice(0, 6), 928, 1091].map((f) => (
        <Sequence key={`w-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.22} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export { TOTAL_FRAMES };
