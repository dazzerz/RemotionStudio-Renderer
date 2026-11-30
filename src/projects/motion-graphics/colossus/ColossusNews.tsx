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
  ACCENT_COPPER,
  ACCENT_COPPER_LIGHT,
  ACCENT_COPPER_PALE,
  Beat1HookColossus,
  Beat12Verdict,
  CampusChipsScene,
  GridCityScene,
  LimitScene,
  PayoffScene,
  VoltScene,
} from "./ColossusVisuals";
import {
  BEAT_SEC,
  COLOSSUS_FPS,
  COLOSSUS_FRAMES,
  SUBTITLE_GROUPS,
} from "./colossusTimings";

export { COLOSSUS_FPS, COLOSSUS_FRAMES };

const s2f = (sec: number) => Math.round(sec * COLOSSUS_FPS);

export const ColossusNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(BEAT_SEC.b1Hook);
  const f2 = s2f(BEAT_SEC.b2City);
  const f3 = s2f(BEAT_SEC.b3Connect);
  const f4 = s2f(BEAT_SEC.b4Megavolt);
  const f5 = s2f(BEAT_SEC.b5Almost);
  const f6 = s2f(BEAT_SEC.b6Payoff);
  const f7 = s2f(BEAT_SEC.b7Campus);
  const f8 = s2f(BEAT_SEC.b8Chips);
  const f9 = s2f(BEAT_SEC.b9Weeks);
  const f10 = s2f(BEAT_SEC.b10Limit);
  const f11 = s2f(BEAT_SEC.b11Power);
  const f12 = s2f(BEAT_SEC.b12DebateOutro);

  // === CONTINUOUS SMOOTH SURFACE COLOR CHOREOGRAPHY (ZERO 1-frame color jumps!) ===
  // Paper -> Copper (curtain f6) -> Paper (whip f7) -> Ink (curtain f10)
  // -> Paper (f12 slabs)
  const bgColor = interpolateColors(
    frame,
    [
      0,
      f6 - 6,
      f6 + 8,
      f7 - 6,
      f7 + 8,
      f10 - 4,
      f10 + 12,
      f12 - 6,
      f12 + 10,
      durationInFrames,
    ],
    [
      PALETTE.paper,
      PALETTE.paper,
      ACCENT_COPPER,
      ACCENT_COPPER,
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
    t >= BEAT_SEC.b10Limit &&
    t < BEAT_SEC.b12DebateOutro + 0.34
  ) {
    subSurface = "ink";
  }
  const inPayoff = t >= BEAT_SEC.b6Payoff && t < BEAT_SEC.b7Campus;

  // === OVERLAPPED PHYSICAL CAMERA TRANSITIONS ===
  // 1. Beat 1 -> Beat 2: Vertical Whip-Pan UP (16 frames overlap)
  const whip12 = interpolate(frame, [f2 - 8, f2 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Beats 2-3 -> Beats 4-5: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip34 = interpolate(frame, [f4 - 8, f4 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 3. Beats 4-5 -> Beat 6 payoff: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip46 = interpolate(frame, [f6 - 8, f6 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 4. Beat 6 payoff -> Beats 7-9: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip67 = interpolate(frame, [f7 - 8, f7 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 5. Beats 7-9 -> Beats 10-11: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip910 = interpolate(frame, [f10 - 8, f10 + 8], [0, 1], {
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

  // Payoff scene: enters from the right at f6, exits left at f7
  const payoffEnterX = interpolate(whip46, [0, 1], [1080, 0]);
  const payoffExitX = interpolate(whip67, [0, 1], [0, -1080]);
  // Campus scene: enters from the right at f7, exits left at f10
  const campusEnterX = interpolate(whip67, [0, 1], [1080, 0]);
  const campusExitX = interpolate(whip910, [0, 1], [0, -1080]);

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
        progressFillColor={inPayoff ? PALETTE.white : ACCENT_COPPER}
      />

      {/* === ORGANIC STUDIO AUDIO (ZERO synthetic "ctung-ctung" sine chimes!) === */}
      <Audio src={staticFile("audio/colossus/vo_en.mp3")} volume={1.0} />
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
      <Sequence from={f6 - 2} durationInFrames={24}>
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
          <Beat1HookColossus />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beats 2-3: Grid city, 2160px canvas) === */}
      {frame >= f2 - 9 && frame < f4 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip34, [0, 1], [0, -1080])}px)`,
          }}
        >
          <GridCityScene
            beat2StartFrame={f2}
            beat3StartFrame={f3}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beats 4-5: 500 kV line + GW bars) === */}
      {frame >= f4 - 10 && frame < f6 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip34, [0, 1], [1080, 0])}px) translateX(${interpolate(whip46, [0, 1], [0, -1080])}px)`,
          }}
        >
          <VoltScene
            beat4StartFrame={f4}
            beat5StartFrame={f5}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beat 6: Core Payoff, copper flood) === */}
      {frame >= f6 - 9 && frame < f7 + 10 && (
        <AbsoluteFill
          style={{
            transform: `translateX(${payoffEnterX + payoffExitX}px)`,
          }}
        >
          <PayoffScene beat6StartFrame={f6} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 5 (Beats 7-9: Campus + chips, 2160px canvas) === */}
      {frame >= f7 - 10 && frame < f10 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${campusEnterX + campusExitX}px)`,
          }}
        >
          <CampusChipsScene
            beat7StartFrame={f7}
            beat8StartFrame={f8}
            beat9StartFrame={f9}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 6 (Beats 10-11: The limit, ink canvas) === */}
      {frame >= f10 - 9 && frame < f12 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.ink,
            transform: `translateX(${interpolate(whip910, [0, 1], [1080, 0])}px) scale(${interpolate(exit1112, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit1112, [0, 1], [1, 0]),
          }}
        >
          <LimitScene
            beat10StartFrame={f10}
            beat11StartFrame={f11}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 7 (Beat 12: Full-Bleed Split Shutter Verdict) === */}
      {frame >= f12 - 2 && <Beat12Verdict startFrame={f12} />}

      {/* === IDENTITY MOTIF: Physical Power-Copper Curtain Wipes === */}
      {/* Sweep left-to-right bridging the volt bars -> the payoff flood */}
      <RustCurtainWipe
        triggerFrame={f6 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_COPPER}
      />
      {/* Sweep left-to-right bridging the chips bars -> the ink limit */}
      <RustCurtainWipe
        triggerFrame={f10 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_COPPER}
      />
      {/* Continuous loop sweep bottom-to-top in final 12 frames back into frame 0 */}
      <RustCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
        color={ACCENT_COPPER}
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
            backgroundColor: inPayoff ? PALETTE.white : ACCENT_COPPER,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles (NO box, safe zone bottom >= 268px) */}
      {inPayoff ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_COPPER_PALE}
        />
      ) : subSurface === "ink" ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_COPPER_LIGHT}
        />
      ) : (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface={subSurface}
          accentColor={ACCENT_COPPER}
        />
      )}
    </AbsoluteFill>
  );
};
