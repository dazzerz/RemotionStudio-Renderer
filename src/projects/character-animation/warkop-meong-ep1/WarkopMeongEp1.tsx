// Warkop Meong — Episode 1: "Warung Ini Mau Ditutup"
// Serial kucing realistis, warung kopi kecil pinggir sawah.
// TANPA VO (perintah Maya 4 Des 03:23 WIB: tanpa AI Studio, tanpa layanan
// eksternal ber-login). Cerita dibawa teks kinetik + BGM + SFX.
// Visual: foto fotorealistik dari artifact kartu-karakter-kucing (hero +
// 6 potret karakter) sebagai plat foto + Ken Burns deterministik.
// Audio: bgm_chill.mp3 (sudah ada di repo) + whoosh/chime/heartbeat lokal.
// Profil: A cinematic (realistis) — BUKAN Profil B toy.
// Naskah: ~/workspace/video-warkop-meong-ep1/RESEARCH-SCRIPT.md (18 kalimat).
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  EDITORIAL_FONTS,
  useEditorialFonts,
} from "../../motion-graphics/editorial-kit/EditorialPrimitives";

export const FPS = 30;
export const DURATION_SEC = 56;
export const TOTAL_FRAMES = DURATION_SEC * FPS;

const IMG = "images/warkop-meong-ep1";
const TEXT_SHADOW = "0 6px 18px rgba(0, 0, 0, 0.92)";
const ACCENT = "#FFC53D";
const ACCENT_HOT = "#FFE600";

type CameraMove = "push_in" | "tilt_up" | "pan_right" | "shock_zoom" | "pull_back";

interface Plate {
  id: number;
  image: string;
  startSec: number;
  endSec: number;
  cameraMove: CameraMove;
  /** tinggi panel contain (px) — hero landscape 720, potret square 1080 */
  panelH: number;
}

const PLATES: Plate[] = [
  { id: 1, image: `${IMG}/hero.jpg`, startSec: 0, endSec: 6, cameraMove: "push_in", panelH: 720 },
  { id: 2, image: `${IMG}/moka.jpg`, startSec: 6, endSec: 9, cameraMove: "pan_right", panelH: 1080 },
  { id: 3, image: `${IMG}/kopi.jpg`, startSec: 9, endSec: 12.5, cameraMove: "tilt_up", panelH: 1080 },
  { id: 4, image: `${IMG}/hero.jpg`, startSec: 12.5, endSec: 18.5, cameraMove: "pull_back", panelH: 720 },
  { id: 5, image: `${IMG}/kopi.jpg`, startSec: 18.5, endSec: 24.5, cameraMove: "shock_zoom", panelH: 1080 },
  { id: 6, image: `${IMG}/hero.jpg`, startSec: 24.5, endSec: 27.5, cameraMove: "pan_right", panelH: 720 },
  { id: 7, image: `${IMG}/susu.jpg`, startSec: 27.5, endSec: 30.5, cameraMove: "push_in", panelH: 1080 },
  { id: 8, image: `${IMG}/gula.jpg`, startSec: 30.5, endSec: 36.5, cameraMove: "tilt_up", panelH: 1080 },
  { id: 9, image: `${IMG}/roti.jpg`, startSec: 36.5, endSec: 39.5, cameraMove: "pull_back", panelH: 1080 },
  { id: 10, image: `${IMG}/susu.jpg`, startSec: 39.5, endSec: 42, cameraMove: "pan_right", panelH: 1080 },
  { id: 11, image: `${IMG}/hero.jpg`, startSec: 42, endSec: 44.5, cameraMove: "push_in", panelH: 720 },
  { id: 12, image: `${IMG}/pahit.jpg`, startSec: 44.5, endSec: 51, cameraMove: "pull_back", panelH: 1080 },
  { id: 13, image: `${IMG}/hero.jpg`, startSec: 51, endSec: 56, cameraMove: "push_in", panelH: 720 },
];

interface Sub {
  startSec: number;
  endSec: number;
  text: string;
  highlight: string;
  accentColor: string;
}

const SUBS: Sub[] = [
  { startSec: 0, endSec: 3, text: "Pagi ini Kopi dapat surat.", highlight: "surat", accentColor: ACCENT },
  { startSec: 3, endSec: 6, text: "Isinya: warung ini mau ditutup.", highlight: "ditutup", accentColor: ACCENT },
  { startSec: 6, endSec: 9, text: "Moka yang bawa kabar buruk itu.", highlight: "kabar buruk", accentColor: ACCENT },
  { startSec: 9, endSec: 12.5, text: "Sewa tanah naik, tenggat tiga puluh hari.", highlight: "tiga puluh hari", accentColor: ACCENT },
  { startSec: 12.5, endSec: 15.5, text: "Kopi panik, dia ngitung celengan kaleng.", highlight: "celengan", accentColor: ACCENT },
  { startSec: 15.5, endSec: 18.5, text: "Isinya cuma cukup buat seminggu.", highlight: "seminggu", accentColor: ACCENT },
  { startSec: 18.5, endSec: 21, text: "Kopi menarik napas, lalu bilang begini.", highlight: "bilang", accentColor: ACCENT },
  { startSec: 21, endSec: 24.5, text: "Mulai besok, warung harus rame lagi.", highlight: "rame lagi", accentColor: ACCENT_HOT },
  { startSec: 24.5, endSec: 27.5, text: "Kopi ngelap meja yang sama tiga kali.", highlight: "tiga kali", accentColor: ACCENT },
  { startSec: 27.5, endSec: 30.5, text: "Susu meniup busa latte, tetap tenang.", highlight: "tenang", accentColor: ACCENT },
  { startSec: 30.5, endSec: 33.5, text: "Gula ngintip dari balik etalase, takut dimarahi.", highlight: "takut", accentColor: ACCENT },
  { startSec: 33.5, endSec: 36.5, text: "Gula malah numpahin kopi ke meja.", highlight: "numpahin", accentColor: ACCENT },
  { startSec: 36.5, endSec: 39.5, text: "Roti bangun sebentar, lalu tidur lagi.", highlight: "tidur lagi", accentColor: ACCENT },
  { startSec: 39.5, endSec: 42, text: "Susu tersenyum, Gula mengangguk semangat.", highlight: "semangat", accentColor: ACCENT },
  { startSec: 42, endSec: 44.5, text: "Semua kru setuju, tanpa kecuali.", highlight: "setuju", accentColor: ACCENT },
  { startSec: 44.5, endSec: 47.5, text: "Tapi Pahit yang di pojok nyeletuk pelan.", highlight: "Pahit", accentColor: ACCENT },
  { startSec: 47.5, endSec: 51, text: "Tanya kakekmu. Suratnya masih ada, kan?", highlight: "Suratnya", accentColor: ACCENT },
  { startSec: 51, endSec: 56, text: "Menurutmu, surat kakek itu isinya apa?", highlight: "isinya apa", accentColor: ACCENT_HOT },
];

const WHOOSH_AT_SEC = [0, 6, 9, 12.5, 18.5, 24.5, 27.5, 30.5, 36.5, 39.5, 42, 44.5, 51];

const PhotoPlate: React.FC<{ plate: Plate; durationFrames: number }> = ({
  plate,
  durationFrames,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, durationFrames], [0, 1], {
    easing: Easing.bezier(0.22, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let scaleStart = 1.02;
  let scaleEnd = 1.08;
  let xStart = 0;
  let xEnd = 0;
  let yStart = 0;
  let yEnd = 0;

  if (plate.cameraMove === "push_in") {
    scaleStart = 1.0;
    scaleEnd = 1.09;
    yStart = 10;
    yEnd = -12;
  } else if (plate.cameraMove === "tilt_up") {
    scaleStart = 1.09;
    scaleEnd = 1.03;
    yStart = 26;
    yEnd = -22;
  } else if (plate.cameraMove === "pan_right") {
    scaleStart = 1.05;
    scaleEnd = 1.09;
    xStart = -20;
    xEnd = 18;
  } else if (plate.cameraMove === "shock_zoom") {
    scaleStart = 1.0;
    scaleEnd = 1.14;
    xStart = 8;
    xEnd = -8;
  } else if (plate.cameraMove === "pull_back") {
    scaleStart = 1.11;
    scaleEnd = 1.02;
    yStart = -12;
    yEnd = 8;
  }

  // Micro-handheld breathing deterministik (Antigravity): sin(frame*0.06)*0.05
  const breatheX = Math.sin(frame * 0.06) * 3;
  const breatheY = Math.cos(frame * 0.045) * 2;

  const curScale = interpolate(progress, [0, 1], [scaleStart, scaleEnd]);
  const curX = interpolate(progress, [0, 1], [xStart, xEnd]) + breatheX;
  const curY = interpolate(progress, [0, 1], [yStart, yEnd]) + breatheY;

  const fadeIn = interpolate(frame, [0, Math.round(0.3 * 30)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panelTop = Math.round((1920 - plate.panelH) / 2);

  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: "hidden", backgroundColor: "#1A120B" }}>
      {/* Backdrop blur full-bleed dari foto yang sama */}
      <Img
        src={staticFile(plate.image)}
        style={{
          position: "absolute",
          inset: -60,
          width: 1200,
          height: 2040,
          objectFit: "cover",
          filter: "blur(28px) brightness(0.5)",
        }}
      />
      {/* Panel foto tajam, contain, drift Ken Burns */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: panelTop,
          width: 1080,
          height: plate.panelH,
          overflow: "hidden",
          scale: curScale,
          translate: `${curX}px ${curY}px`,
        }}
      >
        <Img
          src={staticFile(plate.image)}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
      {/* Warm glow golden-hour */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 72% 18%, rgba(255, 196, 110, 0.16) 0%, rgba(0, 0, 0, 0) 60%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const HookOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const visibleFrames = Math.round(3.5 * fps);
  if (frame > visibleFrames) return null;

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });
  const fadeOut = interpolate(frame, [visibleFrames - 10, visibleFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 165,
        left: 60,
        right: 60,
        textAlign: "center",
        pointerEvents: "none",
        opacity: fadeOut,
        scale: interpolate(pop, [0, 1], [0.92, 1]),
        translate: `0px ${interpolate(pop, [0, 1], [-12, 0])}px`,
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 88,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "0.01em",
          color: "#FFFFFF",
          WebkitTextStroke: "10px #000000",
          paintOrder: "stroke fill",
          textShadow: TEXT_SHADOW,
        }}
      >
        WARUNG INI
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 96,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "0.01em",
          color: ACCENT,
          WebkitTextStroke: "10px #000000",
          paintOrder: "stroke fill",
          textShadow: TEXT_SHADOW,
        }}
      >
        MAU DITUTUP
      </div>
    </div>
  );
};

const PayoffOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Tampil selama kalimat 8 (21.0–24.5 dtk), di atas panel (zona aman atas)
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });
  const fadeOut = interpolate(frame, [100, 105], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 170,
        left: 60,
        right: 60,
        textAlign: "center",
        pointerEvents: "none",
        opacity: fadeOut,
        scale: interpolate(pop, [0, 1], [0.92, 1]),
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 84,
          fontWeight: 800,
          lineHeight: 1.08,
          color: ACCENT_HOT,
          WebkitTextStroke: "10px #000000",
          paintOrder: "stroke fill",
          textShadow: TEXT_SHADOW,
        }}
      >
        WARUNG HARUS
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 84,
          fontWeight: 800,
          lineHeight: 1.08,
          color: "#FFFFFF",
          WebkitTextStroke: "10px #000000",
          paintOrder: "stroke fill",
          textShadow: TEXT_SHADOW,
        }}
      >
        RAME LAGI
      </div>
    </div>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });
  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 175,
        left: 60,
        right: 60,
        textAlign: "center",
        pointerEvents: "none",
        opacity: fadeIn,
        scale: interpolate(pop, [0, 1], [0.94, 1]),
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 80,
          fontWeight: 800,
          lineHeight: 1.08,
          color: ACCENT_HOT,
          WebkitTextStroke: "10px #000000",
          paintOrder: "stroke fill",
          textShadow: TEXT_SHADOW,
        }}
      >
        LANJUT
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 80,
          fontWeight: 800,
          lineHeight: 1.08,
          color: "#FFFFFF",
          WebkitTextStroke: "10px #000000",
          paintOrder: "stroke fill",
          textShadow: TEXT_SHADOW,
        }}
      >
        EPISODE 2
      </div>
    </div>
  );
};

const KineticSubtitleCue: React.FC<{ cue: Sub; durationFrames: number }> = ({
  cue,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = cue.text.split(/\s+/).filter(Boolean);
  const hlWords = cue.highlight
    .toLowerCase()
    .replace(/[.,!?]/g, "")
    .split(/\s+/)
    .filter(Boolean);

  const fadeOut = interpolate(
    frame,
    [Math.max(1, durationFrames - 3), durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 245,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "baseline",
        textAlign: "center",
        pointerEvents: "none",
        opacity: fadeOut,
      }}
    >
      {words.map((word, idx) => {
        const wordStart = Math.floor(
          (idx / Math.max(1, words.length)) * durationFrames * 0.48
        );
        const localF = Math.max(0, frame - wordStart);
        const reveal = spring({
          frame: localF,
          fps,
          config: { damping: 16, stiffness: 240 },
        });
        const cleanWord = word.replace(/[.,!?]/g, "").toLowerCase();
        const isHighlighted =
          cleanWord.length > 0 && hlWords.indexOf(cleanWord) !== -1;

        const yOffset = interpolate(reveal, [0, 1], [16, 0]);
        const wordOpacity = interpolate(localF, [0, 3], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span
            key={idx}
            style={{
              display: "inline-block",
              overflow: "hidden",
              marginRight: 12,
              marginBottom: 4,
              verticalAlign: "baseline",
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: isHighlighted ? 50 : 46,
                fontWeight: 700,
                lineHeight: 1.28,
                color: isHighlighted ? cue.accentColor : "#FFFFFF",
                WebkitTextStroke: "7px #000000",
                paintOrder: "stroke fill",
                textShadow: TEXT_SHADOW,
                opacity: wordOpacity,
                translate: `0px ${yOffset}px`,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};

export const WarkopMeongEp1: React.FC = () => {
  const { fps } = useVideoConfig();
  useEditorialFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: "#1A120B" }}>
      {/* BGM: chill, tanpa VO jadi volume lebih tinggi (pola KucingOjolDrama) */}
      <Audio src={staticFile("audio/sudut-ganjil/bgm_chill.mp3")} volume={0.24} loop />

      {/* Whoosh di tiap ganti plat */}
      {WHOOSH_AT_SEC.map((sec, idx) => (
        <Sequence key={idx} from={Math.round(sec * fps)} durationInFrames={30}>
          <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.35} />
        </Sequence>
      ))}
      {/* Heartbeat saat kata "ditutup" (detik 3) */}
      <Sequence from={Math.round(3.0 * fps)} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx_heartbeat.mp3")} volume={0.6} />
      </Sequence>
      {/* Chime di gantungan Pahit (detik 47.5) + end card (detik 51) */}
      <Sequence from={Math.round(47.5 * fps)} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx_chime.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={Math.round(51 * fps)} durationInFrames={60}>
        <Audio src={staticFile("audio/sfx_chime.mp3")} volume={0.45} />
      </Sequence>

      {PLATES.map((plate) => {
        const from = Math.round(plate.startSec * fps);
        const dur = Math.max(
          1,
          Math.round((plate.endSec - plate.startSec) * fps)
        );
        return (
          <Sequence key={plate.id} from={from} durationInFrames={dur}>
            <PhotoPlate plate={plate} durationFrames={dur} />
          </Sequence>
        );
      })}

      {/* Scrim atas/bawah supaya tipografi melayang terbaca */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(10,6,3,0.55) 0%, rgba(10,6,3,0) 26%, rgba(10,6,3,0) 62%, rgba(10,6,3,0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      <HookOverlay />

      <Sequence from={Math.round(21 * fps)} durationInFrames={Math.round(3.5 * fps)}>
        <PayoffOverlay />
      </Sequence>

      <Sequence from={Math.round(51 * fps)} durationInFrames={Math.round(5 * fps)}>
        <EndCard />
      </Sequence>

      {SUBS.map((cue, idx) => {
        const from = Math.round(cue.startSec * fps);
        const dur = Math.max(1, Math.round((cue.endSec - cue.startSec) * fps));
        return (
          <Sequence key={idx} from={from} durationInFrames={dur}>
            <KineticSubtitleCue cue={cue} durationFrames={dur} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
