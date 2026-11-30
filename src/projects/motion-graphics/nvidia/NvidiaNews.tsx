import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  interpolateColors,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  EDITORIAL_FONTS,
  EditorialSurface,
  PALETTE,
  RustCurtainWipe,
  SyncedKineticSubtitle,
  useEditorialFonts,
} from "../editorial-kit/EditorialPrimitives";
import {
  ACCENT_VIOLET,
  ACCENT_VIOLET_PALE,
  Beat12Verdict,
  Beat1HookNvidia,
  DemandLeadershipScene,
  DowngradeScene,
  OutlookScene,
  PayoffScene,
  SlideChartScene,
} from "./NvidiaVisuals";
import {
  BEAT_SEC,
  NVIDIA_FPS,
  NVIDIA_FRAMES,
  SUBTITLE_GROUPS,
} from "./nvidiaTimings";

export { NVIDIA_FPS, NVIDIA_FRAMES };

const s2f = (sec: number) => Math.round(sec * NVIDIA_FPS);

export const NvidiaNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(BEAT_SEC.b1Hook);
  const f2 = s2f(BEAT_SEC.b2Payoff);
  const f3 = s2f(BEAT_SEC.b3Downgrade);
  const f4 = s2f(BEAT_SEC.b4TenBanks);
  const f5 = s2f(BEAT_SEC.b5Baird);
  const f6 = s2f(BEAT_SEC.b6Demand);
  const f7 = s2f(BEAT_SEC.b7Leadership);
  const f8 = s2f(BEAT_SEC.b8Resigned);
  const f9 = s2f(BEAT_SEC.b9Slide);
  const f10 = s2f(BEAT_SEC.b10Outlook);
  const f11 = s2f(BEAT_SEC.b11Vindication);
  const f12 = s2f(BEAT_SEC.b12DebateOutro);
  // In-place inversion inside the slide chart: "fallen thirty-seven percent"
  // lands at 21.96s.
  const fInv = s2f(21.96);

  // === CONTINUOUS SMOOTH SURFACE COLOR CHOREOGRAPHY (ZERO 1-frame color jumps!) ===
  // Paper -> Violet (curtain f2) -> Paper (whip f3) -> Ink (curtain f6)
  // -> Paper (whip f9) -> Ink (in-place inversion f659) -> Paper (whip f10)
  // -> Paper (f12 slabs)
  const bgColor = interpolateColors(
    frame,
    [
      0,
      f2 - 6,
      f2 + 8,
      f3 - 6,
      f3 + 8,
      f6 - 4,
      f6 + 12,
      f9 - 6,
      f9 + 10,
      fInv - 4,
      fInv + 12,
      f10 - 6,
      f10 + 10,
      durationInFrames,
    ],
    [
      PALETTE.paper,
      PALETTE.paper,
      ACCENT_VIOLET,
      ACCENT_VIOLET,
      PALETTE.paper,
      PALETTE.paper,
      PALETTE.ink,
      PALETTE.ink,
      PALETTE.paper,
      PALETTE.paper,
      PALETTE.ink,
      PALETTE.ink,
      PALETTE.paper,
      PALETTE.paper,
    ]
  );

  // Active subtitle surface contrast mode
  const t = frame / fps;
  let subSurface: "paper" | "ink" | "rust" | "teal" = "paper";
  if (
    (t >= BEAT_SEC.b6Demand && t < BEAT_SEC.b9Slide) ||
    (t >= 21.96 && t < BEAT_SEC.b10Outlook)
  ) {
    subSurface = "ink";
  }
  const inPayoff = t >= BEAT_SEC.b2Payoff && t < BEAT_SEC.b3Downgrade;

  // === OVERLAPPED PHYSICAL CAMERA TRANSITIONS ===
  // 1. Beat 1 -> Beat 2 payoff: Vertical Whip-Pan UP (16 frames overlap)
  const whip12 = interpolate(frame, [f2 - 8, f2 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Beat 2 payoff -> Beats 3-5: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip23 = interpolate(frame, [f3 - 8, f3 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 3. Beats 6-8 -> Beat 9 slide chart: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip69 = interpolate(frame, [f9 - 8, f9 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 4. Beats 10-11 exit subtle pull-back as Beat 12 full-bleed slabs lock in
  const exit1112 = interpolate(frame, [f12 - 2, f12 + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.paper }}>
      {/* Clean Print-Editorial Surface (ZERO blueprint grids, ZERO radial glows) */}
      <EditorialSurface
        bgColor={bgColor}
        progress={frame / Math.max(1, durationInFrames - 1)}
        progressTrackColor={
          subSurface === "paper" && !inPayoff
            ? "rgba(18, 19, 22, 0.14)"
            : "rgba(255, 255, 255, 0.2)"
        }
        progressFillColor={inPayoff ? PALETTE.ink : ACCENT_VIOLET}
      />

      {/* === ORGANIC STUDIO AUDIO (ZERO synthetic "ctung-ctung" sine chimes!) === */}
      <Audio src={staticFile("audio/nvidia/vo_en.mp3")} volume={1.0} />
      <Audio
        src={staticFile("audio/google-rust-battery/bgm_doc.mp3")}
        volume={0.09}
      />

      {/* Restrained, organic SFX on 5 key physical moments only */}
      <Sequence from={f1} durationInFrames={30}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_thump.mp3")}
          volume={0.42}
        />
      </Sequence>
      <Sequence from={f2 - 2} durationInFrames={24}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_whoosh_soft.mp3")}
          volume={0.36}
        />
      </Sequence>
      <Sequence from={f5 - 4} durationInFrames={30}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_thump.mp3")}
          volume={0.52}
        />
      </Sequence>
      <Sequence from={f9} durationInFrames={16}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_cut.mp3")}
          volume={0.55}
        />
      </Sequence>
      <Sequence from={f12 - 4} durationInFrames={24}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_whoosh_soft.mp3")}
          volume={0.34}
        />
      </Sequence>

      {/* === CHAPTER 1 (Beat 1: Hook) whips UP off screen at f2 === */}
      {frame < f2 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateY(${interpolate(whip12, [0, 1], [0, -1920])}px)`,
          }}
        >
          <Beat1HookNvidia />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beat 2: Core Payoff, violet flood) === */}
      {frame >= f2 - 9 && frame < f3 + 10 && (
        <AbsoluteFill
          style={{
            transform: `translateX(${interpolate(whip23, [0, 1], [0, -1080])}px)`,
          }}
        >
          <PayoffScene beat2StartFrame={f2} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beats 3-5: Downgrade wave, 2160px canvas) === */}
      {frame >= f3 - 10 && frame < f6 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip23, [0, 1], [1080, 0])}px)`,
          }}
        >
          <DowngradeScene
            beat3StartFrame={f3}
            beat4StartFrame={f4}
            beat5StartFrame={f5}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beats 6-8: Demand vs leadership, ink canvas) === */}
      {frame >= f6 - 9 && frame < f9 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.ink,
            transform: `translateX(${interpolate(whip69, [0, 1], [0, -1080])}px)`,
          }}
        >
          <DemandLeadershipScene
            beat6StartFrame={f6}
            beat7StartFrame={f7}
            beat8StartFrame={f8}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 5 (Beat 9: Slide chart, in-place inversion at f659) === */}
      {frame >= f9 - 1 && frame < f10 + 8 && (
        <AbsoluteFill
          style={{
            backgroundColor: "transparent",
            transform: `scale(${interpolate(frame, [f10 - 8, f10 + 8], [1, 1.12], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.76, 0, 0.24, 1),
            })})`,
            opacity: interpolate(frame, [f10 - 4, f10 + 8], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <SlideChartScene beat9StartFrame={f9} invertFrame={fInv} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 6 (Beats 10-11: Outlook raised + vindication) === */}
      {frame >= f10 - 10 && frame < f12 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip69, [0, 1], [1080, 0])}px) scale(${interpolate(exit1112, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit1112, [0, 1], [1, 0]),
          }}
        >
          <OutlookScene beat10StartFrame={f10} beat11StartFrame={f11} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 7 (Beat 12: Full-Bleed Split Shutter Verdict) === */}
      {frame >= f12 - 2 && <Beat12Verdict startFrame={f12} />}

      {/* === IDENTITY MOTIF: Physical Chip-Violet Curtain Wipes === */}
      {/* Sweep left-to-right bridging the hook -> the +103% payoff flood */}
      <RustCurtainWipe
        triggerFrame={f2 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_VIOLET}
      />
      {/* Sweep left-to-right bridging the downgrade wave -> the ink chapter */}
      <RustCurtainWipe
        triggerFrame={f6 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_VIOLET}
      />
      {/* Continuous loop sweep bottom-to-top in final 12 frames back into frame 0 */}
      <RustCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
        color={ACCENT_VIOLET}
      />

      {/* Minimal top progress hairline kept above solid whip-pan sheets (y=152) */}
      <div
        style={{
          position: "absolute",
          top: 152,
          left: 74,
          right: 74,
          height: 3,
          backgroundColor:
            subSurface === "paper" && !inPayoff
              ? "rgba(18, 19, 22, 0.14)"
              : "rgba(255, 255, 255, 0.2)",
          overflow: "hidden",
          zIndex: 35,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: `${Math.max(0, Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100))}%`,
            height: "100%",
            backgroundColor: inPayoff ? PALETTE.ink : ACCENT_VIOLET,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles (NO box, safe zone bottom >= 268px) */}
      {inPayoff ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_VIOLET_PALE}
        />
      ) : (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface={subSurface}
          accentColor={ACCENT_VIOLET}
        />
      )}
    </AbsoluteFill>
  );
};
