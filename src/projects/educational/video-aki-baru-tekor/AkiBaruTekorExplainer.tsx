// Aki Baru Kok Tekor Lagi — Profil B toy-explainer (video 18 seri harian Maya).
// Naskah 16 kalimat VO, judul "AKI BARU KOK TEKOR". VO Piper lokal
// id_ID-news_tts-medium TANPA AI Studio; uji lafal lolos tanpa respelling
// (tekor=tɛkɔr, spul, kiprok, starter=startər). Timeline ./dialogue.ts dari
// durasi WAV asli; kata PROPOSIONAL per panjang kata (faster-whisper
// terblokir HF 403 — deviasi tercatat). GLB motor motorcycle-cartoony.glb
// (CC0) + rider prosedural; cutaway spul/kiprok/aki prosedural (tidak ada
// GLB-nya). Satu aksen amber/oranye hanya pada aki/aliran listrik/callout.
// Slot Senin 14 Des 2026 pagi WIB.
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
const AUDIO_DIR = "audio/aki-baru-tekor";
// S1 L1-2 starter tek pagi | S2 L3-6 cutaway spul-kiprok-aki
// S3 L7-8 kiprok lemah level turun | S4 L9-12 jarak pendek ke warung
// S5 L13-15 bengkel cek pengisian | S6 L16 starter nyala penutup
const SCENE_BOUNDS = [0, 161, 461, 619, 930, 1215, 1341];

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
const COPPER = "#C97B4A";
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

// jalan perumahan pagi bersama S1/S4/S6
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

const BikeWithRider: React.FC<{ bike: THREE.Group | null; shake?: number; local: number; lampOn?: number }> =
  ({ bike, shake = 0, local, lampOn = 1 }) => {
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
              <meshBasicMaterial color={lampOn > 0.5 ? "#FFE9A8" : "#8A8F94"} />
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

// aki toy: badan + tutup + 2 terminal + bar level di depan
const Battery: React.FC<{ level: number; dirty?: number; s?: number }> =
  ({ level, dirty = 0, s = 1 }) => (
    <group scale={s}>
      <mesh>
        <boxGeometry args={[1.5, 1.15, 0.95]} />
        <meshStandardMaterial color="#3A3F45" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.62, 0]}>
        <boxGeometry args={[1.56, 0.14, 1.0]} />
        <meshStandardMaterial color="#2C3036" roughness={0.55} />
      </mesh>
      {/* label amber */}
      <mesh position={[0, 0.18, 0.49]}>
        <boxGeometry args={[1.1, 0.42, 0.04]} />
        <meshStandardMaterial color={AMBER} roughness={0.5} />
      </mesh>
      {/* terminal + dan - */}
      {[-0.48, 0.48].map((x, i) => (
        <group key={x} position={[x, 0.78, 0]}>
          <mesh>
            <cylinderGeometry args={[0.13, 0.15, 0.22, 14]} />
            <meshStandardMaterial color={i === 0 ? "#B0574F" : "#5B6066"} roughness={0.45} />
          </mesh>
          {dirty > 0 && (
            <mesh position={[0, 0.1, 0]} scale={[1, 0.6, 1]}>
              <sphereGeometry args={[0.19, 10, 8]} />
              <meshStandardMaterial color="#CFC7B0" transparent opacity={0.95 * dirty} roughness={1} />
            </mesh>
          )}
        </group>
      ))}
      {/* bar level muatan */}
      <mesh position={[0, -0.34, 0.49]}>
        <boxGeometry args={[1.1, 0.2, 0.04]} />
        <meshStandardMaterial color="#23272E" roughness={0.7} />
      </mesh>
      <mesh position={[-0.55 + (1.06 * clamp01(level)) / 2, -0.34, 0.52]}>
        <boxGeometry args={[Math.max(1.06 * clamp01(level), 0.02), 0.14, 0.04]} />
        <meshBasicMaterial color={level > 0.45 ? "#7FB069" : ORANGE} />
      </mesh>
    </group>
  );

// spul: rotor berputar + lilitan tembaga mengelilingi
const Stator: React.FC<{ rot: number; glow?: number }> = ({ rot, glow = 1 }) => (
  <group>
    <group rotation={[0, 0, rot]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.5, 28]} />
        <meshStandardMaterial color="#5B6066" roughness={0.45} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.28]}>
            <sphereGeometry args={[0.11, 10, 8]} />
            <meshStandardMaterial color="#8FA6B8" roughness={0.4} />
          </mesh>
        );
      })}
    </group>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <mesh
          key={i}
          position={[Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0]}
          rotation={[0, 0, a + Math.PI / 2]}
        >
          <boxGeometry args={[0.34, 0.42, 0.55]} />
          <meshStandardMaterial
            color={COPPER}
            roughness={0.4}
            emissive="#FF7A00"
            emissiveIntensity={0.25 * glow}
          />
        </mesh>
      );
    })}
    <mesh>
      <torusGeometry args={[1.18, 0.07, 10, 44]} />
      <meshStandardMaterial color="#7E8B96" roughness={0.5} />
    </mesh>
  </group>
);

// kiprok: kotak bersirip pendingin
const Rectifier: React.FC<{ weak?: number }> = ({ weak = 0 }) => (
  <group>
    <mesh>
      <boxGeometry args={[0.95, 0.95, 0.55]} />
      <meshStandardMaterial color={weak > 0.5 ? "#6E7378" : "#3E7CB1"} roughness={0.55} />
    </mesh>
    {[-0.32, -0.11, 0.11, 0.32].map((x) => (
      <mesh key={x} position={[x, 0, 0.34]}>
        <boxGeometry args={[0.12, 0.85, 0.16]} />
        <meshStandardMaterial color="#2F3339" roughness={0.6} />
      </mesh>
    ))}
    <mesh position={[0, 0, 0.44]}>
      <sphereGeometry args={[0.12, 12, 10]} />
      <meshBasicMaterial color={weak > 0.5 ? "#8A8F94" : AMBER} />
    </mesh>
  </group>
);

// aliran listrik: partikel amber mengalir dari (x1,y1) ke (x2,y2)
const FlowDots: React.FC<{
  x1: number; y1: number; x2: number; y2: number; local: number;
  n?: number; strength?: number; z?: number;
}> = ({ x1, y1, x2, y2, local, n = 7, strength = 1, z = 0.35 }) => (
  <group>
    {Array.from({ length: n }).map((_, i) => {
      const pp = (local * 0.022 + i / n) % 1;
      const on = strength >= 1 || hash01(i * 7.1) < strength;
      if (!on) return null;
      return (
        <mesh
          key={i}
          position={[
            x1 + (x2 - x1) * pp,
            y1 + (y2 - y1) * pp + Math.sin(pp * Math.PI) * 0.35,
            z,
          ]}
        >
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.95} />
        </mesh>
      );
    })}
    {/* kabel penghubung */}
    <mesh position={[(x1 + x2) / 2, (y1 + y2) / 2 + 0.1, z - 0.15]} rotation={[0, 0, Math.atan2(y2 - y1, x2 - x1)]}>
      <boxGeometry args={[Math.hypot(x2 - x1, y2 - y1), 0.06, 0.06]} />
      <meshStandardMaterial color="#3A3F45" roughness={0.7} />
    </mesh>
  </group>
);

// S1: pagi di teras, starter cuma bunyi tek, lampu redup berkedip
const TekStartScene: React.FC<SceneProps> = ({ local, bike, asphalt }) => {
  const flicker = local > 55 && Math.sin(local * 0.9) > 0.2 ? 1 : 0;
  const jolt = local > 55 && local < 130 ? Math.sin(local * 1.4) * 0.012 : 0;
  return (
    <group>
      <MorningRoad local={local} asphalt={asphalt} scroll={0} />
      {/* teras rumah di kiri */}
      <group position={[-4.6, 0, -3.4]}>
        <mesh position={[0, 1.9, 0]}>
          <boxGeometry args={[4.6, 3.8, 0.5]} />
          <meshStandardMaterial color="#D8CDB4" roughness={0.95} />
        </mesh>
        <mesh position={[0, 4.05, 0.6]}>
          <boxGeometry args={[5.2, 0.4, 2.4]} />
          <meshStandardMaterial color="#9A6B52" roughness={0.9} />
        </mesh>
        <mesh position={[-0.9, 1.5, 0.28]}>
          <boxGeometry args={[1.3, 2.6, 0.08]} />
          <meshStandardMaterial color="#7A5C43" roughness={0.85} />
        </mesh>
        <mesh position={[1.2, 2.3, 0.28]}>
          <boxGeometry args={[1.4, 1.3, 0.08]} />
          <meshStandardMaterial color="#FFE9A8" roughness={0.3} />
        </mesh>
      </group>
      <group position={[-0.2, 0, 1.0]}>
        <BikeWithRider bike={bike} shake={jolt} local={local} lampOn={flicker} />
      </group>
      {/* ring amber di area aki bawah jok belakang */}
      <mesh position={[-1.15, 0.75, 1.65]} scale={1 + Math.sin(local * 0.25) * 0.06}>
        <torusGeometry args={[0.48, 0.045, 8, 32]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.95} />
      </mesh>
      {/* batang "tek" oranye dekat stang */}
      {local > 55 && [-0.3, 0, 0.3].map((dy, i) => (
        <mesh
          key={i}
          position={[1.15, 1.55 + dy, 1.6]}
          rotation={[0, 0, Math.sin(local * 0.8 + i * 2) * 0.6]}
        >
          <boxGeometry args={[0.5, 0.08, 0.08]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.95} />
        </mesh>
      ))}
      <ContactShadow x={-0.2} z={1.4} r={1.9} o={0.35} />
    </group>
  );
};

// S2: cutaway spul -> kiprok -> aki, aliran masuk, level naik
const ChargingScene: React.FC<SceneProps> = ({ local, sceneLen }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const level = 0.35 + easeIO(p) * 0.55;
  return (
    <group scale={0.74}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[6.6, 0.6, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {[-2.2, 0, 2.2].map((x) => (
        <mesh key={x} position={[x, 0.95, -0.3]}>
          <boxGeometry args={[0.24, 0.75, 0.45]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.6} />
        </mesh>
      ))}
      <group position={[-2.2, 2.45, 0]}>
        <Stator rot={local * 0.09} />
      </group>
      <group position={[0, 2.45, 0]}>
        <Rectifier />
      </group>
      <group position={[2.2, 2.35, 0]}>
        <Battery level={level} s={1.05} />
      </group>
      <FlowDots x1={-1.1} y1={2.45} x2={-0.55} y2={2.45} local={local} n={4} />
      <FlowDots x1={0.55} y1={2.45} x2={1.65} y2={2.6} local={local + 20} n={5} />
      {/* tanda + naik di atas aki */}
      {[0, 1].map((i) => {
        const pp = (local * 0.02 + i * 0.5) % 1;
        return (
          <group key={i} position={[2.2 + (i - 0.5) * 0.7, 3.3 + pp * 0.7, 0.4]}>
            <mesh>
              <boxGeometry args={[0.34, 0.1, 0.08]} />
              <meshBasicMaterial color={AMBER} transparent opacity={0.95 * (1 - pp)} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.1, 0.34, 0.08]} />
              <meshBasicMaterial color={AMBER} transparent opacity={0.95 * (1 - pp)} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// S3: kiprok lemah, aliran kecil putus-putus, level aki turun
const WeakRectifierScene: React.FC<SceneProps> = ({ local, sceneLen }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const level = 0.72 - easeIO(p) * 0.55;
  return (
    <group scale={0.74} position={[0.18, 0, 0]}>
      <DioramaBackdrop local={local} />
      <DioramaBase />
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[6.6, 0.6, 2.6]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.9} />
      </mesh>
      {[-2.2, 0, 2.2].map((x) => (
        <mesh key={x} position={[x, 0.95, -0.3]}>
          <boxGeometry args={[0.24, 0.75, 0.45]} />
          <meshStandardMaterial color="#7E8B96" roughness={0.6} />
        </mesh>
      ))}
      <group position={[-2.2, 2.45, 0]}>
        <Stator rot={local * 0.09} glow={0.4} />
      </group>
      <group position={[0, 2.45, 0]} rotation={[0, 0, Math.sin(local * 0.5) * 0.02]}>
        <Rectifier weak={1} />
      </group>
      <group position={[2.2, 2.35, 0]}>
        <Battery level={level} s={1.05} />
      </group>
      <FlowDots x1={-1.1} y1={2.45} x2={-0.55} y2={2.45} local={local} n={4} strength={0.6} />
      <FlowDots x1={0.55} y1={2.45} x2={1.65} y2={2.6} local={local + 20} n={5} strength={0.3} />
      {/* panah turun oranye di atas aki */}
      <mesh position={[2.2, 3.75 - (local % 50) * 0.008, 0.4]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.2, 0.45, 12]} />
        <meshBasicMaterial color={ORANGE} transparent opacity={0.95} />
      </mesh>
      <mesh position={[0, 2.45, 0.85]} scale={1 + Math.sin(local * 0.25) * 0.04}>
        <torusGeometry args={[0.72, 0.05, 8, 40]} />
        <meshBasicMaterial color={ORANGE} transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

// S4: jalan pendek ke warung lalu berhenti, daya belum balik
const ShortTripScene: React.FC<SceneProps> = ({ frame, local, sceneLen, bike, asphalt }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  // jalan sampai ~55% scene lalu berhenti di depan warung
  const ride = easeIO(clamp01(p / 0.55));
  const bikeX = -2.1 + ride * 2.9;
  const stopped = p > 0.6;
  const level = 0.62 - ride * 0.3;
  return (
    <group>
      <MorningRoad local={local} asphalt={asphalt} scroll={stopped ? 0 : 0.05} />
      {/* warung kecil kanan */}
      <group position={[3.4, 0, -3.2]}>
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[3.2, 3.0, 0.5]} />
          <meshStandardMaterial color="#D8CDB4" roughness={0.95} />
        </mesh>
        <mesh position={[0, 3.25, 0.7]} rotation={[0.35, 0, 0]}>
          <boxGeometry args={[3.6, 0.18, 1.8]} />
          <meshStandardMaterial color="#B0574F" roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.55, 0.3]}>
          <boxGeometry args={[2.6, 0.6, 0.16]} />
          <meshStandardMaterial color="#3E7CB1" roughness={0.7} />
        </mesh>
        {[-0.85, 0, 0.85].map((x) => (
          <mesh key={x} position={[x, 2.55, 0.4]}>
            <boxGeometry args={[0.5, 0.38, 0.05]} />
            <meshStandardMaterial color={WHITE} roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 1.05, 0.55]}>
          <boxGeometry args={[2.7, 0.18, 0.9]} />
          <meshStandardMaterial color="#8A6F4D" roughness={0.85} />
        </mesh>
        {[-1.0, -0.35, 0.35, 1.0].map((x, i) => (
          <mesh key={x} position={[x, 1.42, 0.55]}>
            <boxGeometry args={[0.42, 0.55, 0.42]} />
            <meshStandardMaterial color={["#C98F2E", "#7FB069", "#B0574F", "#8FA6B8"][i]} roughness={0.8} />
          </mesh>
        ))}
      </group>
      <group position={[bikeX, Math.sin(local * 0.16) * 0.015, 1.0]}>
        <BikeWithRider bike={bike} shake={0} local={local} lampOn={stopped ? 0 : 1} />
      </group>
      {/* indikator aki melayang di atas motor */}
      <group position={[bikeX - 0.4, 3.05, 1.5]} scale={0.55}>
        <Battery level={level} />
      </group>
      {frame >= 848 && (
        <mesh position={[bikeX - 0.4, 3.05, 1.95]} scale={1 + Math.sin(local * 0.25) * 0.04}>
          <torusGeometry args={[0.62, 0.045, 8, 36]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.9} />
        </mesh>
      )}
      <ContactShadow x={bikeX} z={1.4} r={1.9} o={0.35} />
    </group>
  );
};

// S5: bengkel — cek pengisian multimeter + bersihkan terminal
const WorkshopScene: React.FC<SceneProps> = ({ frame, local, sceneLen }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const clean = easeIO(clamp01((local - 90) / 120));
  const needle = -0.9 + easeIO(clamp01(p * 1.4)) * 1.5 + Math.sin(local * 0.3) * 0.05;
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
      {/* aki besar di meja, terminal kotor -> bersih */}
      <group position={[-0.9, 1.85, 0.6]} scale={1.15}>
        <Battery level={0.35 + clean * 0.45} dirty={1 - clean} />
      </group>
      {/* multimeter + jarum */}
      <group position={[1.35, 1.75, 0.85]} rotation={[-0.3, -0.25, 0]}>
        <mesh>
          <boxGeometry args={[1.05, 1.35, 0.32]} />
          <meshStandardMaterial color="#E8B93C" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.32, 0.18]}>
          <boxGeometry args={[0.8, 0.5, 0.04]} />
          <meshStandardMaterial color={WHITE} roughness={0.4} />
        </mesh>
        <group position={[0, 0.14, 0.22]} rotation={[0, 0, needle]}>
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[0.05, 0.42, 0.03]} />
            <meshBasicMaterial color={ORANGE} />
          </mesh>
        </group>
        <mesh position={[0, -0.42, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.1, 20]} />
          <meshStandardMaterial color="#3A3F45" roughness={0.6} />
        </mesh>
      </group>
      {/* kabel probe multimeter ke terminal aki */}
      <FlowDots x1={1.0} y1={2.3} x2={-0.35} y2={2.75} local={local} n={5} z={1.15} />
      {/* kuas membersihkan terminal */}
      {frame >= 1020 && (
        <group
          position={[-0.9 + Math.sin(local * 0.3) * 0.55, 3.0, 1.25]}
          rotation={[0.4, 0, Math.sin(local * 0.3) * 0.4]}
        >
          <mesh position={[0, 0.42, 0]}>
            <capsuleGeometry args={[0.11, 0.55, 6, 10]} />
            <meshStandardMaterial color="#B07A55" roughness={0.85} />
          </mesh>
          <mesh position={[0, -0.12, 0]}>
            <boxGeometry args={[0.42, 0.42, 0.3]} />
            <meshStandardMaterial color="#E3D5B8" roughness={1} />
          </mesh>
        </group>
      )}
      {/* lampu aksesori tambahan di meja (L13) */}
      <group position={[2.1, 1.5, 0.5]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.36, 0.45, 18]} />
          <meshStandardMaterial color="#3A3F45" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0, 0.26]}>
          <sphereGeometry args={[0.24, 14, 10]} />
          <meshBasicMaterial color="#FFE9A8" />
        </mesh>
      </group>
      <Tree x={-5.9} z={-2.4} s={0.95} sway={local} />
      <LampPost x={5.6} z={-1.6} />
      <ContactShadow x={0} z={1.0} r={3.2} o={0.3} />
    </group>
  );
};

// S6: starter langsung nyala, motor jalan, penutup
const MorningRideScene: React.FC<SceneProps> = ({ local, sceneLen, bike, asphalt }) => {
  const p = clamp01(local / Math.max(sceneLen - 1, 1));
  const bikeX = -1.45 + easeIO(p) * 3.0;
  const bob = Math.sin(local * 0.16) * 0.02;
  return (
    <group>
      <MorningRoad local={local} asphalt={asphalt} />
      <group position={[bikeX, bob, 1.0]}>
        <BikeWithRider bike={bike} shake={0} local={local} lampOn={1} />
      </group>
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
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>AKI BARU</div>
      <div style={{ fontFamily: FONT, fontSize: 72, fontWeight: 900, color: AMBER, textShadow: TEXT_SHADOW, lineHeight: 1.05 }}>KOK TEKOR</div>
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
  if (frame < 1215) return null;
  return (
    <div style={{ position: "absolute", top: 590, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 20, padding: "20px 30px", fontFamily: FONT, fontSize: 54, fontWeight: 900, color: WHITE, textShadow: TEXT_SHADOW, lineHeight: 1.2 }}>
        Aki lo pernah<br />tekor juga?
      </div>
      {frame >= 1260 && (
        <div style={{ textAlign: "center" }}><div style={{ marginTop: 22, display: "inline-block", background: "rgba(20, 24, 28, 0.78)", borderRadius: 14, padding: "8px 22px", fontFamily: FONT, fontSize: 36, fontWeight: 700, color: AMBER, textShadow: TEXT_SHADOW }}>Ceritain di komen</div></div>
      )}
    </div>
  );
};

export const AkiBaruTekorExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [bike, setBike] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading GLB motor aki-baru-tekor"));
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
  else if (scene === 1) { camPos = lerp3([1.7, 3.4, 9.6], [-1.2, 3.1, 9.2], p); camTarget = [0, 2.35, 0]; }
  else if (scene === 2) { camPos = lerp3([-1.6, 3.6, 9.4], [1.2, 3.3, 9.0], p); camTarget = [0.2, 2.35, 0]; }
  else if (scene === 3) { camPos = lerp3([3.2, 2.9, 11.0], [2.6, 2.6, 10.2], p); camTarget = [0.3, 1.1, 0.6]; }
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
        {scene === 0 && <TekStartScene {...sp} />}
        {scene === 1 && <ChargingScene {...sp} />}
        {scene === 2 && <WeakRectifierScene {...sp} />}
        {scene === 3 && <ShortTripScene {...sp} />}
        {scene === 4 && <WorkshopScene {...sp} />}
        {scene === 5 && <MorningRideScene {...sp} />}
      </ThreeCanvas>

      <HookTitle frame={frame} />
      <Subtitle frame={frame} />
      <Chip show={frame >= 85 && frame < 161} text="STARTER CUMA BUNYI TEK" bg={ORANGE} color={WHITE} size={44} />
      <Chip show={frame >= 161 && frame < 234} text="SERINGNYA BUKAN SALAH AKINYA" bg={WHITE} size={40} />
      <Chip show={frame >= 234 && frame < 309} text="YANG RUSAK SISTEM PENGISIANNYA" bg={AMBER} size={38} />
      <Chip show={frame >= 309 && frame < 384} text="SPUL DAN KIPROK NGISI AKI" bg={WHITE} size={42} />
      <Chip show={frame >= 384 && frame < 461} text="MESIN NYALA, AKI DIISI ULANG" bg={AMBER} size={42} />
      <Chip show={frame >= 461 && frame < 541} text="KIPROK LEMAH, ISI NGGAK CUKUP" bg={ORANGE} color={WHITE} size={40} />
      <Chip show={frame >= 541 && frame < 619} text="AKI BARU PUN LAMA-LAMA KOSONG" bg={WHITE} size={40} />
      <Chip show={frame >= 619 && frame < 695} text="JARAK PENDEK JUGA BIKIN TEKOR" bg={AMBER} size={40} />
      <Chip show={frame >= 695 && frame < 771} text="STARTER NYEDOT ARUS GEDE" bg={WHITE} size={44} />
      <Chip show={frame >= 771 && frame < 848} text="KE WARUNG DOANG NGGAK CUKUP" bg={AMBER} size={42} />
      <Chip show={frame >= 848 && frame < 930} text="DAYA BELUM BALIK, UDAH MATI" bg={ORANGE} color={WHITE} size={42} />
      <Chip show={frame >= 930 && frame < 1020} text="AKSESORI MAKIN NGURAS LISTRIK" bg={WHITE} size={40} />
      <Chip show={frame >= 1020 && frame < 1112} text="TERMINAL KOTOR MENGHAMBAT ARUS" bg={AMBER} size={40} />
      <Chip show={frame >= 1112 && frame < 1215} text="CEK PENGISIAN DULU, BARU GANTI AKI" bg={WHITE} size={38} />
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
