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
  ACCENT_GREEN,
  ACCENT_GREEN_PALE,
  Beat12Verdict,
  Beat1HookFed,
  InflationChartScene,
  MarketsScene,
  MinutesScene,
  PayoffScene,
  VoteScene,
} from "./FedVisuals";
import {
  BEAT_SEC,
  FED_FPS,
  FED_FRAMES,
  SUBTITLE_GROUPS,
} from "./fedTimings";

export { FED_FPS, FED_FRAMES };

const s2f = (sec: number) => Math.round(sec * FED_FPS);

export const FedNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(BEAT_SEC.b1Hook);
  const f3 = s2f(BEAT_SEC.b3Minutes);
  const f4 = s2f(BEAT_SEC.b4Shock);
  const f5 = s2f(BEAT_SEC.b5Payoff);
  const f6 = s2f(BEAT_SEC.b6Hikes);
  const f7 = s2f(BEAT_SEC.b7Vote);
  const f8 = s2f(BEAT_SEC.b8Inflation);
  const f9 = s2f(BEAT_SEC.b9January);
  const f10 = s2f(BEAT_SEC.b10Markets);
  const f11 = s2f(BEAT_SEC.b11Decision);
  const f12 = s2f(BEAT_SEC.b12DebateOutro);
  // In-place inversion inside the inflation chart: "That is 3.6 percent a year"
  // lands at 20.30s.
  const fInv = s2f(20.3);

  // === CONTINUOUS SMOOTH SURFACE COLOR CHOREOGRAPHY (ZERO 1-frame color jumps!) ===
  // Paper -> Ink (whip-pan f3) -> Green (curtain f5) -> Paper (whip-pan f6)
  // -> Ink (in-place inversion f609) -> Paper (whip-pan f9) -> Paper (f12 slabs)
  const bgColor = interpolateColors(
    frame,
    [
      0,
      f3 - 6,
      f3 + 8,
      f5 - 4,
      f5 + 8,
      f6 - 6,
      f6 + 10,
      fInv - 4,
      fInv + 12,
      f9 - 6,
      f9 + 10,
      durationInFrames,
    ],
    [
      PALETTE.paper,
      PALETTE.paper,
      PALETTE.ink,
      PALETTE.ink,
      ACCENT_GREEN,
      ACCENT_GREEN,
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
    (t >= BEAT_SEC.b3Minutes && t < BEAT_SEC.b5Payoff) ||
    (t >= 20.3 && t < BEAT_SEC.b9January)
  ) {
    subSurface = "ink";
  }
  const inPayoff = t >= BEAT_SEC.b5Payoff && t < BEAT_SEC.b6Hikes;

  // === OVERLAPPED PHYSICAL CAMERA TRANSITIONS ===
  // 1. Beat 1+2 -> Beats 3+4: Vertical Whip-Pan UP (16 frames overlap)
  const whip13 = interpolate(frame, [f3 - 8, f3 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Beat 5 payoff -> Beats 6+7: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip56 = interpolate(frame, [f6 - 8, f6 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 3. Beat 8 -> Beats 9-11: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip89 = interpolate(frame, [f9 - 8, f9 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 4. Beats 9-11 exit subtle pull-back as Beat 12 full-bleed slabs lock in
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
        progressFillColor={inPayoff ? PALETTE.ink : ACCENT_GREEN}
      />

      {/* === ORGANIC STUDIO AUDIO (ZERO synthetic "ctung-ctung" sine chimes!) === */}
      <Audio src={staticFile("audio/fed/vo_en.mp3")} volume={1.0} />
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
      <Sequence from={f3 - 2} durationInFrames={24}>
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
      <Sequence from={f7} durationInFrames={16}>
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

      {/* === CHAPTER 1 (Beats 1+2: Hook) whips UP off screen at f3 === */}
      {frame < f3 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateY(${interpolate(whip13, [0, 1], [0, -1920])}px)`,
          }}
        >
          <Beat1HookFed />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beats 3+4: Minutes -> Shock move) === */}
      {frame >= f3 - 10 && frame < f5 + 2 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.ink,
            transform: `translateY(${interpolate(whip13, [0, 1], [1920, 0])}px)`,
          }}
        >
          <MinutesScene beat3StartFrame={f3} beat4StartFrame={f4} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beat 5: Core Payoff, green flood) === */}
      {frame >= f5 - 9 && frame < f6 + 10 && (
        <AbsoluteFill
          style={{
            transform: `translateX(${interpolate(whip56, [0, 1], [0, -1080])}px)`,
          }}
        >
          <PayoffScene beat5StartFrame={f5} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beats 6+7: Hikes + 10-2 vote split) === */}
      {frame >= f6 - 10 && frame < f8 + 2 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip56, [0, 1], [1080, 0])}px)`,
          }}
        >
          <VoteScene beat6StartFrame={f6} beat7StartFrame={f7} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 5 (Beat 8: Inflation chart, in-place inversion at f609) === */}
      {frame >= f8 - 1 && frame < f9 + 8 && (
        <AbsoluteFill
          style={{
            backgroundColor: "transparent",
            transform: `scale(${interpolate(frame, [f9 - 8, f9 + 8], [1, 1.12], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.76, 0, 0.24, 1),
            })})`,
            opacity: interpolate(frame, [f9 - 4, f9 + 8], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <InflationChartScene beat8StartFrame={f8} invertFrame={fInv} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 6 (Beats 9-11: January promise + Markets + Decision) === */}
      {frame >= f9 - 10 && frame < f12 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip89, [0, 1], [1080, 0])}px) scale(${interpolate(exit1112, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit1112, [0, 1], [1, 0]),
          }}
        >
          <MarketsScene
            beat9StartFrame={f9}
            beat10StartFrame={f10}
            beat11StartFrame={f11}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 7 (Beat 12: Full-Bleed Split Shutter Verdict) === */}
      {frame >= f12 - 2 && <Beat12Verdict startFrame={f12} />}

      {/* === IDENTITY MOTIF: Physical Fed-Green Curtain Wipes === */}
      {/* Sweep left-to-right bridging the minutes -> the 50-point payoff flood */}
      <RustCurtainWipe
        triggerFrame={f5 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_GREEN}
      />
      {/* Sweep left-to-right bridging the vote -> the inflation chart */}
      <RustCurtainWipe
        triggerFrame={f8 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_GREEN}
      />
      {/* Continuous loop sweep bottom-to-top in final 12 frames back into frame 0 */}
      <RustCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
        color={ACCENT_GREEN}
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
            backgroundColor: inPayoff ? PALETTE.ink : ACCENT_GREEN,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles (NO box, safe zone bottom >= 268px) */}
      {inPayoff ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_GREEN_PALE}
        />
      ) : (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface={subSurface}
          accentColor={ACCENT_GREEN}
        />
      )}
    </AbsoluteFill>
  );
};
