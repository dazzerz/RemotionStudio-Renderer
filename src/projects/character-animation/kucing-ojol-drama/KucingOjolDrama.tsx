import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DramaScene,
  DramaSubtitle,
  HAS_VEO_CLIPS,
  HAS_VO_AUDIO,
  SCENES,
  SUBTITLES,
} from "./scenes";

const FONT_STACK = "'Montserrat', 'Inter', Arial, sans-serif";
const TEXT_SHADOW = "0 6px 18px rgba(0, 0, 0, 0.92)";

const hash = (n: number): number => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

interface RainDrop {
  x: number;
  yOffset: number;
  speed: number;
  length: number;
  opacity: number;
  width: number;
}

const RAIN_DROPS: RainDrop[] = Array.from({ length: 64 }, (_, i) => ({
  x: hash(i * 3 + 1) * 1080,
  yOffset: hash(i * 3 + 2) * 1920,
  speed: 28 + hash(i * 3 + 3) * 32,
  length: 34 + hash(i * 3 + 4) * 58,
  opacity: 0.14 + hash(i * 3 + 5) * 0.24,
  width: i % 4 === 0 ? 2.5 : 1.5,
}));

const RainLayer: React.FC<{ density: number }> = ({ density }) => {
  const frame = useCurrentFrame();
  const count = Math.max(8, Math.round(RAIN_DROPS.length * density));

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {RAIN_DROPS.slice(0, count).map((d, idx) => {
        const y = ((d.yOffset + frame * d.speed) % 2100) - 140;
        const x = (d.x - frame * (d.speed * 0.14) + 1200) % 1160 - 40;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: d.width,
              height: d.length,
              background:
                "linear-gradient(180deg, rgba(195,228,255,0) 0%, rgba(215,240,255,0.85) 100%)",
              opacity: d.opacity,
              rotate: "8deg",
              borderRadius: 2,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const ScenePlate: React.FC<{
  scene: DramaScene;
  durationFrames: number;
  isFirst: boolean;
}> = ({ scene, durationFrames, isFirst }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [0, durationFrames], [0, 1], {
    easing: Easing.bezier(0.22, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let scaleStart = 1.02;
  let scaleEnd = 1.12;
  let xStart = 0;
  let xEnd = 0;
  let yStart = 0;
  let yEnd = 0;

  if (scene.cameraMove === "push_in") {
    scaleStart = 1.02;
    scaleEnd = 1.13;
    yStart = 8;
    yEnd = -14;
  } else if (scene.cameraMove === "tilt_up") {
    scaleStart = 1.12;
    scaleEnd = 1.04;
    yStart = 28;
    yEnd = -24;
  } else if (scene.cameraMove === "pan_right") {
    scaleStart = 1.08;
    scaleEnd = 1.13;
    xStart = -22;
    xEnd = 20;
  } else if (scene.cameraMove === "shock_zoom") {
    scaleStart = 1.0;
    scaleEnd = 1.15;
    xStart = 10;
    xEnd = -10;
  } else if (scene.cameraMove === "pull_back") {
    scaleStart = 1.14;
    scaleEnd = 1.02;
    yStart = -14;
    yEnd = 10;
  }

  let shakeX = 0;
  let shakeY = 0;
  if (scene.impactShakeAtSec !== undefined) {
    const impactLocalFrame = (scene.impactShakeAtSec - scene.startSec) * fps;
    const dt = frame - impactLocalFrame;
    if (dt >= 0 && dt < 12) {
      const decay = 1 - dt / 12;
      shakeX = Math.sin(dt * 2.6) * 14 * decay;
      shakeY = Math.cos(dt * 3.1) * 10 * decay;
    }
  }

  const curScale = interpolate(progress, [0, 1], [scaleStart, scaleEnd]);
  const curX = interpolate(progress, [0, 1], [xStart, xEnd]) + shakeX;
  const curY = interpolate(progress, [0, 1], [yStart, yEnd]) + shakeY;

  const fadeIn = isFirst
    ? 1
    : interpolate(frame, [0, Math.round(0.3 * fps)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  let lightningOpacity = 0;
  if (scene.lightningAtSec !== undefined) {
    const lf = (scene.lightningAtSec - scene.startSec) * fps;
    const d1 = frame - lf;
    if (d1 >= 0 && d1 < 8) {
      lightningOpacity = d1 < 3 ? 0.32 : interpolate(d1, [3, 8], [0.22, 0]);
    }
  }

  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: HAS_VEO_CLIPS ? 1.02 : curScale,
          translate: HAS_VEO_CLIPS ? "0px 0px" : `${curX}px ${curY}px`,
        }}
      >
        {HAS_VEO_CLIPS ? (
          <OffthreadVideo
            src={staticFile(scene.videoPath)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <Img
            src={staticFile(scene.imagePath)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        )}
      </AbsoluteFill>

      {!HAS_VEO_CLIPS ? <RainLayer density={scene.rainDensity} /> : null}

      {scene.warmGlow ? (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 30% 42%, rgba(255, 200, 110, 0.14) 0%, rgba(0, 0, 0, 0) 65%)",
            pointerEvents: "none",
          }}
        />
      ) : null}

      {lightningOpacity > 0 ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#DCEEFF",
            opacity: lightningOpacity,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

const HookOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const visibleFrames = Math.round(3.8 * fps);
  if (frame > visibleFrames) return null;

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const fadeOut = interpolate(
    frame,
    [visibleFrames - 10, visibleFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 155,
        left: 68,
        right: 68,
        textAlign: "center",
        pointerEvents: "none",
        opacity: fadeOut,
        scale: interpolate(pop, [0, 1], [0.92, 1]),
        translate: `0px ${interpolate(pop, [0, 1], [-12, 0])}px`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_STACK,
          fontSize: 44,
          fontWeight: 900,
          lineHeight: 1.15,
          letterSpacing: "0.02em",
          color: "#FFFFFF",
          WebkitTextStroke: "8px #000000",
          paintOrder: "stroke fill",
          textShadow: TEXT_SHADOW,
        }}
      >
        KUCING OJOL DIHINA
      </div>
      <div
        style={{
          marginTop: 6,
          fontFamily: FONT_STACK,
          fontSize: 54,
          fontWeight: 900,
          lineHeight: 1.12,
          letterSpacing: "0.01em",
          color: "#FFE600",
          WebkitTextStroke: "10px #000000",
          paintOrder: "stroke fill",
          textShadow: TEXT_SHADOW,
        }}
      >
        ORDERAN DIBUANG KE HUJAN
      </div>
    </div>
  );
};

const KineticSubtitleCue: React.FC<{
  cue: DramaSubtitle;
  durationFrames: number;
}> = ({ cue, durationFrames }) => {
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
    [Math.max(1, durationFrames - 6), durationFrames],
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
          (idx / Math.max(1, words.length)) * durationFrames * 0.68
        );
        const localF = Math.max(0, frame - wordStart);
        const reveal = spring({
          frame: localF,
          fps,
          config: { damping: 16, stiffness: 220 },
        });
        const cleanWord = word.replace(/[.,!?]/g, "").toLowerCase();
        const isHighlighted =
          cleanWord.length > 0 && hlWords.indexOf(cleanWord) !== -1;

        const yOffset = interpolate(reveal, [0, 1], [18, 0]);
        const wordOpacity = interpolate(localF, [0, 4], [0, 1], {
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
                fontFamily: FONT_STACK,
                fontSize: isHighlighted ? 48 : 44,
                fontWeight: 900,
                lineHeight: 1.24,
                color: isHighlighted ? cue.accentColor : "#FFFFFF",
                WebkitTextStroke: "9px #000000",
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

export const KucingOjolDrama: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#060B14" }}>
      <Audio
        src={staticFile("audio/sudut-ganjil/bgm_chill.mp3")}
        volume={HAS_VO_AUDIO ? 0.12 : 0.24}
        loop
      />

      <Audio
        src={staticFile("audio/kucing-ojol-drama/rain_ambience_32s.wav")}
        volume={0.42}
      />

      {HAS_VO_AUDIO ? (
        <Audio src={staticFile("audio/kucing-ojol-drama/vo_riko.mp3")} volume={1} />
      ) : null}

      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={Math.round(2.2 * fps)} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx_heartbeat.mp3")} volume={0.75} />
      </Sequence>
      <Sequence from={Math.round(12.0 * fps)} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx_whoosh.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={Math.round(19.2 * fps)} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx_heartbeat.mp3")} volume={0.85} />
      </Sequence>
      <Sequence from={Math.round(26.0 * fps)} durationInFrames={60}>
        <Audio src={staticFile("audio/sfx_chime.mp3")} volume={0.45} />
      </Sequence>

      {SCENES.map((scene, idx) => {
        const from = Math.round(scene.startSec * fps);
        const dur = Math.max(1, Math.round((scene.endSec - scene.startSec) * fps));
        return (
          <Sequence key={scene.id} from={from} durationInFrames={dur}>
            <ScenePlate scene={scene} durationFrames={dur} isFirst={idx === 0} />
          </Sequence>
        );
      })}

      {/* Subtle top/bottom gradient scrims so floating typography pops cleanly */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,8,16,0.55) 0%, rgba(4,8,16,0) 26%, rgba(4,8,16,0) 64%, rgba(4,8,16,0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      <HookOverlay />

      {SUBTITLES.map((cue, idx) => {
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
