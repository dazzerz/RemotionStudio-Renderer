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
  EditorialSurface,
  PALETTE,
  RustCurtainWipe,
  SyncedKineticSubtitle,
  useEditorialFonts,
} from "../editorial-kit/EditorialPrimitives";
import {
  ACCENT_SLATE,
  ACCENT_SLATE_LIGHT,
  ACCENT_SLATE_PALE,
  Beat12Verdict,
  Beat1HookBrenner,
  CrossSectionScene,
  DelayCostScene,
  OlgaScene,
  PayoffScene,
  SpeedTimeScene,
} from "./BrennerVisuals";
import {
  BEAT_SEC,
  BRENNER_FPS,
  BRENNER_FRAMES,
  SUBTITLE_GROUPS,
} from "./brennerTimings";

export { BRENNER_FPS, BRENNER_FRAMES };

const s2f = (sec: number) => Math.round(sec * BRENNER_FPS);

export const BrennerNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(BEAT_SEC.b1Hook);
  const f2 = s2f(BEAT_SEC.b2Olga);
  const f3 = s2f(BEAT_SEC.b3Bored);
  const f4 = s2f(BEAT_SEC.b4Breakthrough);
  const f5 = s2f(BEAT_SEC.b5DoneDigging);
  const f6 = s2f(BEAT_SEC.b6SixtyFour);
  const f7 = s2f(BEAT_SEC.b7Payoff);
  const f8 = s2f(BEAT_SEC.b8Speed);
  const f9 = s2f(BEAT_SEC.b9Time);
  const f10 = s2f(BEAT_SEC.b10Delayed);
  const f11 = s2f(BEAT_SEC.b11Cost);
  const f12 = s2f(BEAT_SEC.b12DebateOutro);

  // === CONTINUOUS SMOOTH SURFACE COLOR CHOREOGRAPHY (ZERO 1-frame color jumps!) ===
  // Paper -> Slate (curtain f7) -> Paper (whip f8) -> Ink (curtain f10)
  // -> Paper (f12 slabs)
  const bgColor = interpolateColors(
    frame,
    [
      0,
      f7 - 6,
      f7 + 8,
      f8 - 6,
      f8 + 8,
      f10 - 4,
      f10 + 12,
      f12 - 6,
      f12 + 10,
      durationInFrames,
    ],
    [
      PALETTE.paper,
      PALETTE.paper,
      ACCENT_SLATE,
      ACCENT_SLATE,
      PALETTE.paper,
      PALETTE.paper,
      PALETTE.ink,
      PALETTE.ink,
      PALETTE.paper,
      PALETTE.paper,
    ]
  );

  // Active subtitle surface contrast mode
  // Ink surface runs 0.34s past the outro start: the background is still
  // ink until the verdict slabs land (f12+10), so a paper-surface subtitle
  // would be unreadable for the first ~10 frames of the outro.
  const t = frame / fps;
  let subSurface: "paper" | "ink" | "rust" | "teal" = "paper";
  if (
    t >= BEAT_SEC.b10Delayed &&
    t < BEAT_SEC.b12DebateOutro + 0.34
  ) {
    subSurface = "ink";
  }
  const inPayoff = t >= BEAT_SEC.b7Payoff && t < BEAT_SEC.b8Speed;

  // === OVERLAPPED PHYSICAL CAMERA TRANSITIONS ===
  // 1. Beat 1 -> Beat 2: Vertical Whip-Pan UP (16 frames overlap)
  const whip12 = interpolate(frame, [f2 - 8, f2 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Beats 2-3 -> Beats 4-6: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip34 = interpolate(frame, [f4 - 8, f4 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 3. Beats 4-6 -> Beat 7 payoff: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip47 = interpolate(frame, [f7 - 8, f7 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 4. Beat 7 payoff -> Beats 8-9: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip78 = interpolate(frame, [f8 - 8, f8 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 5. Beats 8-9 -> Beats 10-11: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip810 = interpolate(frame, [f10 - 8, f10 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 6. Beats 10-11 exit subtle pull-back as Beat 12 full-bleed slabs lock in
  const exit1112 = interpolate(frame, [f12 - 2, f12 + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // Payoff scene: enters from the right at f7, exits left at f8
  const payoffEnterX = interpolate(whip47, [0, 1], [1080, 0]);
  const payoffExitX = interpolate(whip78, [0, 1], [0, -1080]);
  // Speed scene: enters from the right at f8, exits left at f10
  const speedEnterX = interpolate(whip78, [0, 1], [1080, 0]);
  const speedExitX = interpolate(whip810, [0, 1], [0, -1080]);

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
        progressFillColor={inPayoff ? PALETTE.white : ACCENT_SLATE}
      />

      {/* === ORGANIC STUDIO AUDIO (ZERO synthetic "ctung-ctung" sine chimes!) === */}
      <Audio src={staticFile("audio/brenner/vo_en.mp3")} volume={1.0} />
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
      <Sequence from={f7 - 2} durationInFrames={24}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_whoosh_soft.mp3")}
          volume={0.36}
        />
      </Sequence>
      <Sequence from={f9 - 4} durationInFrames={30}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_thump.mp3")}
          volume={0.52}
        />
      </Sequence>
      <Sequence from={f10} durationInFrames={16}>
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
          <Beat1HookBrenner />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beats 2-3: Olga, 2160px canvas) === */}
      {frame >= f2 - 9 && frame < f4 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip34, [0, 1], [0, -1080])}px)`,
          }}
        >
          <OlgaScene
            beat2StartFrame={f2}
            beat3StartFrame={f3}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beats 4-6: Alps cross-section cutaway) === */}
      {frame >= f4 - 10 && frame < f7 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip34, [0, 1], [1080, 0])}px) translateX(${interpolate(whip47, [0, 1], [0, -1080])}px)`,
          }}
        >
          <CrossSectionScene
            beat4StartFrame={f4}
            beat5StartFrame={f5}
            beat6StartFrame={f6}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beat 7: Core Payoff, slate flood) === */}
      {frame >= f7 - 9 && frame < f8 + 10 && (
        <AbsoluteFill
          style={{
            transform: `translateX(${payoffEnterX + payoffExitX}px)`,
          }}
        >
          <PayoffScene beat7StartFrame={f7} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 5 (Beats 8-9: Speed + time) === */}
      {frame >= f8 - 10 && frame < f10 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${speedEnterX + speedExitX}px)`,
          }}
        >
          <SpeedTimeScene
            beat8StartFrame={f8}
            beat9StartFrame={f9}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 6 (Beats 10-11: Delay + cost, ink canvas) === */}
      {frame >= f10 - 9 && frame < f12 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.ink,
            transform: `translateX(${interpolate(whip810, [0, 1], [1080, 0])}px) scale(${interpolate(exit1112, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit1112, [0, 1], [1, 0]),
          }}
        >
          <DelayCostScene
            beat10StartFrame={f10}
            beat11StartFrame={f11}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 7 (Beat 12: Full-Bleed Split Shutter Verdict) === */}
      {frame >= f12 - 2 && <Beat12Verdict startFrame={f12} />}

      {/* === IDENTITY MOTIF: Physical Alpine-Slate Curtain Wipes === */}
      {/* Sweep left-to-right bridging the cross-section -> the payoff flood */}
      <RustCurtainWipe
        triggerFrame={f7 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_SLATE}
      />
      {/* Sweep left-to-right bridging the speed bars -> the ink delay/cost */}
      <RustCurtainWipe
        triggerFrame={f10 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_SLATE}
      />
      {/* Continuous loop sweep bottom-to-top in final 12 frames back into frame 0 */}
      <RustCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
        color={ACCENT_SLATE}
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
            backgroundColor: inPayoff ? PALETTE.white : ACCENT_SLATE,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles (NO box, safe zone bottom >= 268px) */}
      {inPayoff ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_SLATE_PALE}
        />
      ) : subSurface === "ink" ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_SLATE_LIGHT}
        />
      ) : (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface={subSurface}
          accentColor={ACCENT_SLATE}
        />
      )}
    </AbsoluteFill>
  );
};
