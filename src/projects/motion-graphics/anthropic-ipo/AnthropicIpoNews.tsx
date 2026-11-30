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
  ACCENT_BLUE,
  ACCENT_BLUE_PALE,
  ArkAndContextScene,
  Beat10Verdict,
  Beat1HookAnthropic,
  IpoAndOpenScene,
  PayoffScene,
  PriceFallChartScene,
} from "./AnthropicVisuals";
import {
  ANTHROPIC_FPS,
  ANTHROPIC_FRAMES,
  BEAT_SEC,
  SUBTITLE_GROUPS,
} from "./anthropicTimings";

export { ANTHROPIC_FPS, ANTHROPIC_FRAMES };

const s2f = (sec: number) => Math.round(sec * ANTHROPIC_FPS);

export const AnthropicIpoNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(BEAT_SEC.b1Hook);
  const f2 = s2f(BEAT_SEC.b2IpoPrice);
  const f3 = s2f(BEAT_SEC.b3Open);
  const f4 = s2f(BEAT_SEC.b4Slide);
  const f5 = s2f(BEAT_SEC.b5BelowPrice);
  const f6 = s2f(BEAT_SEC.b6Low);
  const f7 = s2f(BEAT_SEC.b7Turn);
  const f8 = s2f(BEAT_SEC.b8Payoff);
  const f9 = s2f(BEAT_SEC.b9Ark);
  const f10 = s2f(BEAT_SEC.b10DebateOutro);

  // === CONTINUOUS SMOOTH SURFACE COLOR CHOREOGRAPHY (ZERO 1-frame color jumps!) ===
  // Paper -> Ink (whip-pan f2) -> Paper (curtain f4) -> Ink (in-place inversion f5)
  // -> Blue (payoff curtain f8) -> Paper (whip-pan f9) -> Paper (f10 slabs)
  const bgColor = interpolateColors(
    frame,
    [
      0,
      f2 - 6,
      f2 + 8,
      f4 - 6,
      f4 + 8,
      f5 - 4,
      f5 + 12,
      f8 - 4,
      f8 + 8,
      f9 - 6,
      f9 + 10,
      durationInFrames,
    ],
    [
      PALETTE.paper,
      PALETTE.paper,
      PALETTE.ink,
      PALETTE.ink,
      PALETTE.paper,
      PALETTE.paper,
      PALETTE.ink,
      PALETTE.ink,
      ACCENT_BLUE,
      ACCENT_BLUE,
      PALETTE.paper,
      PALETTE.paper,
    ]
  );

  // Active subtitle surface contrast mode
  const t = frame / fps;
  let subSurface: "paper" | "ink" | "rust" | "teal" = "paper";
  if (
    (t >= BEAT_SEC.b2IpoPrice && t < BEAT_SEC.b4Slide) ||
    (t >= BEAT_SEC.b5BelowPrice && t < BEAT_SEC.b8Payoff)
  ) {
    subSurface = "ink";
  }
  const inPayoff = t >= BEAT_SEC.b8Payoff && t < BEAT_SEC.b9Ark;

  // === OVERLAPPED PHYSICAL CAMERA TRANSITIONS ===
  // 1. Beat 1 -> Beat 2+3: Vertical Whip-Pan UP (16 frames overlap)
  const whip12 = interpolate(frame, [f2 - 8, f2 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Beat 7+8 -> Beat 9: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip89 = interpolate(frame, [f9 - 8, f9 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 3. Beat 9 exit subtle pull-back as Beat 10 full-bleed slabs lock in
  const exit910 = interpolate(frame, [f10 - 2, f10 + 14], [0, 1], {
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
        progressFillColor={inPayoff ? PALETTE.ink : ACCENT_BLUE}
      />

      {/* === ORGANIC STUDIO AUDIO (ZERO synthetic "ctung-ctung" sine chimes!) === */}
      <Audio src={staticFile("audio/anthropic/vo_en.mp3")} volume={1.0} />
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
      <Sequence from={f5} durationInFrames={16}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_cut.mp3")}
          volume={0.55}
        />
      </Sequence>
      <Sequence from={f8 - 4} durationInFrames={30}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_thump.mp3")}
          volume={0.52}
        />
      </Sequence>
      <Sequence from={f10 - 4} durationInFrames={24}>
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
          <Beat1HookAnthropic />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beats 2 + 3: IPO $83 -> Open $111.50 -> Close $97.17) === */}
      {frame >= f2 - 10 && frame < f4 + 2 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.ink,
            transform: `translateY(${interpolate(whip12, [0, 1], [1920, 0])}px)`,
          }}
        >
          <IpoAndOpenScene beat2StartFrame={f2} beat3StartFrame={f3} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beats 4-6: The slide chart, in-place inversion at f5) === */}
      {frame >= f4 - 1 && frame < f8 + 8 && (
        <AbsoluteFill
          style={{
            backgroundColor: "transparent",
            transform: `scale(${interpolate(frame, [f8 - 8, f8 + 8], [1, 1.12], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.76, 0, 0.24, 1),
            })})`,
            opacity: interpolate(frame, [f8 - 4, f8 + 8], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <PriceFallChartScene
            beat4StartFrame={f4}
            beat5StartFrame={f5}
            beat6StartFrame={f6}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beats 7 + 8: Turn + Core Payoff +11% blue flood) === */}
      {frame >= f8 - 9 && frame < f9 + 10 && (
        <AbsoluteFill
          style={{
            transform: `translateX(${interpolate(whip89, [0, 1], [0, -1080])}px)`,
          }}
        >
          <PayoffScene beat7StartFrame={f7} beat8StartFrame={f8} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 5 (Beat 9: Ark $26M + $83 / $91.88 / $97.17 bars) === */}
      {frame >= f9 - 10 && frame < f10 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip89, [0, 1], [1080, 0])}px) scale(${interpolate(exit910, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit910, [0, 1], [1, 0]),
          }}
        >
          <ArkAndContextScene beat9StartFrame={f9} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 6 (Beat 10: Full-Bleed Split Shutter Verdict) === */}
      {frame >= f10 - 2 && <Beat10Verdict startFrame={f10} />}

      {/* === IDENTITY MOTIF: Physical Business-Blue Curtain Wipes === */}
      {/* Sweep left-to-right bridging Beat 3 open -> Beat 4 slide chart */}
      <RustCurtainWipe
        triggerFrame={f4 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_BLUE}
      />
      {/* Sweep left-to-right bridging the slide -> the +11% payoff flood */}
      <RustCurtainWipe
        triggerFrame={f8 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_BLUE}
      />
      {/* Continuous loop sweep bottom-to-top in final 12 frames back into frame 0 */}
      <RustCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
        color={ACCENT_BLUE}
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
            backgroundColor: inPayoff ? PALETTE.ink : ACCENT_BLUE,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles (NO box, safe zone bottom >= 268px) */}
      {inPayoff ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_BLUE_PALE}
        />
      ) : (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface={subSurface}
          accentColor={ACCENT_BLUE}
        />
      )}
    </AbsoluteFill>
  );
};
