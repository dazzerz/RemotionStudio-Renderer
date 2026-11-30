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
  ACCENT_LIME,
  ACCENT_LIME_LIGHT,
  ACCENT_LIME_PALE,
  Beat1HookCatl,
  Beat12Verdict,
  CapacityScene,
  LockStationsScene,
  PayoffScene,
  PowerScene,
  WaitScene,
} from "./CatlVisuals";
import {
  BEAT_SEC,
  CATL_FPS,
  CATL_FRAMES,
  SUBTITLE_GROUPS,
} from "./catlTimings";

export { CATL_FPS, CATL_FRAMES };

const s2f = (sec: number) => Math.round(sec * CATL_FPS);

export const CatlNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(BEAT_SEC.b1Hook);
  const f2 = s2f(BEAT_SEC.b2Wait);
  const f3 = s2f(BEAT_SEC.b3Payoff);
  const f4 = s2f(BEAT_SEC.b4Capacity);
  const f5 = s2f(BEAT_SEC.b5Range);
  const f6 = s2f(BEAT_SEC.b6Miles);
  const f7 = s2f(BEAT_SEC.b7Charge);
  const f8 = s2f(BEAT_SEC.b8Power);
  const f9 = s2f(BEAT_SEC.b9Accel);
  const f10 = s2f(BEAT_SEC.b10Lock);
  const f11 = s2f(BEAT_SEC.b11Stations);
  const f12 = s2f(BEAT_SEC.b12DebateOutro);

  // === CONTINUOUS SMOOTH SURFACE COLOR CHOREOGRAPHY (ZERO 1-frame color jumps!) ===
  // Paper -> Lime (curtain f3) -> Paper (whip f4) -> Ink (curtain f10)
  // -> Paper (f12 slabs)
  const bgColor = interpolateColors(
    frame,
    [
      0,
      f3 - 6,
      f3 + 8,
      f4 - 6,
      f4 + 8,
      f10 - 4,
      f10 + 12,
      f12 - 6,
      f12 + 10,
      durationInFrames,
    ],
    [
      PALETTE.paper,
      PALETTE.paper,
      ACCENT_LIME,
      ACCENT_LIME,
      PALETTE.paper,
      PALETTE.paper,
      PALETTE.ink,
      PALETTE.ink,
      PALETTE.paper,
      PALETTE.paper,
    ]
  );

  // Active subtitle surface contrast mode
  // The ink window ends AT the outro start (unlike UBTECH/NASA, where it
  // ran 0.34s past): the verdict scene covers the full screen with paper
  // from f12-2, so an ink-surface subtitle would be white-on-paper and
  // unreadable for the first ~10 frames of the outro.
  const t = frame / fps;
  let subSurface: "paper" | "ink" | "rust" | "teal" = "paper";
  if (
    t >= BEAT_SEC.b10Lock &&
    t < BEAT_SEC.b12DebateOutro
  ) {
    subSurface = "ink";
  }
  const inPayoff = t >= BEAT_SEC.b3Payoff && t < BEAT_SEC.b4Capacity;

  // === OVERLAPPED PHYSICAL CAMERA TRANSITIONS ===
  // 1. Beat 1 -> Beat 2: Vertical Whip-Pan UP (16 frames overlap)
  const whip12 = interpolate(frame, [f2 - 8, f2 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Beat 2 -> Beat 3 payoff: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip23 = interpolate(frame, [f3 - 8, f3 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 3. Beat 3 payoff -> Beat 4 capacity: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip34 = interpolate(frame, [f4 - 8, f4 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 4. Capacity canvas pan: panel A (100 kWh) -> panel B (700 km CLTC) at f5
  const pan45 = interpolate(frame, [f5 - 8, f5 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 5. Beats 4-6 -> Beats 7-9: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip67 = interpolate(frame, [f7 - 8, f7 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 6. Beats 7-9 -> Beats 10-11: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip910 = interpolate(frame, [f10 - 8, f10 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 7. Beat 10-11 exit subtle pull-back as Beat 12 full-bleed slabs lock in
  const exit1012 = interpolate(frame, [f12 - 2, f12 + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // Payoff scene: enters from the right at f3, exits left at f4
  const payoffEnterX = interpolate(whip23, [0, 1], [1080, 0]);
  const payoffExitX = interpolate(whip34, [0, 1], [0, -1080]);
  // Wait scene: exits left at f3
  const waitExitX = interpolate(whip23, [0, 1], [0, -1080]);
  // Capacity canvas: enters from the right at f4, pans left at f5, exits left at f7
  const capEnterX = interpolate(whip34, [0, 1], [1080, 0]);
  const capPanX = interpolate(pan45, [0, 1], [0, -1080]);
  const capExitX = interpolate(whip67, [0, 1], [0, -1080]);
  // Power scene: enters from the right at f7, exits left at f10
  const powerEnterX = interpolate(whip67, [0, 1], [1080, 0]);
  const powerExitX = interpolate(whip910, [0, 1], [0, -1080]);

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
        progressFillColor={inPayoff ? PALETTE.white : ACCENT_LIME}
      />

      {/* === ORGANIC STUDIO AUDIO (ZERO synthetic "ctung-ctung" sine chimes!) === */}
      <Audio src={staticFile("audio/catl/vo_en.mp3")} volume={1.0} />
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
      <Sequence from={f4 - 4} durationInFrames={30}>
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
          <Beat1HookCatl />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beat 2: Wait) whips LEFT off screen at f3 === */}
      {frame >= f2 - 9 && frame < f3 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${waitExitX}px)`,
          }}
        >
          <WaitScene beat2StartFrame={f2} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beat 3: Core Payoff, lime flood) === */}
      {frame >= f3 - 9 && frame < f4 + 10 && (
        <AbsoluteFill
          style={{
            transform: `translateX(${payoffEnterX + payoffExitX}px)`,
          }}
        >
          <PayoffScene
            beat3StartFrame={f3}
            beat4StartFrame={f4}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beats 4-6: Capacity + range, 2160px canvas) === */}
      {frame >= f4 - 10 && frame < f7 + 10 && (
        <AbsoluteFill
          style={{
            transform: `translateX(${capEnterX + capPanX + capExitX}px)`,
          }}
        >
          <CapacityScene
            beat4StartFrame={f4}
            beat5StartFrame={f5}
            beat6StartFrame={f6}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 5 (Beats 7-9: Charge + power + accel) === */}
      {frame >= f7 - 10 && frame < f10 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${powerEnterX + powerExitX}px)`,
          }}
        >
          <PowerScene
            beat7StartFrame={f7}
            beat8StartFrame={f8}
            beat9StartFrame={f9}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 6 (Beats 10-11: Lock + stations, ink canvas) === */}
      {frame >= f10 - 9 && frame < f12 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.ink,
            transform: `translateX(${interpolate(whip910, [0, 1], [1080, 0])}px) scale(${interpolate(exit1012, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit1012, [0, 1], [1, 0]),
          }}
        >
          <LockStationsScene
            beat10StartFrame={f10}
            beat11StartFrame={f11}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 7 (Beat 12: Full-Bleed Split Shutter Verdict) === */}
      {frame >= f12 - 2 && <Beat12Verdict startFrame={f12} />}

      {/* === IDENTITY MOTIF: Physical Volt-Lime Curtain Wipes === */}
      {/* Sweep left-to-right bridging the wait scene -> the payoff flood */}
      <RustCurtainWipe
        triggerFrame={f3 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_LIME}
      />
      {/* Sweep left-to-right bridging the power bars -> the ink lock */}
      <RustCurtainWipe
        triggerFrame={f10 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_LIME}
      />
      {/* Continuous loop sweep bottom-to-top in final 12 frames back into frame 0 */}
      <RustCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
        color={ACCENT_LIME}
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
            backgroundColor: inPayoff ? PALETTE.white : ACCENT_LIME,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles (NO box, safe zone bottom >= 268px) */}
      {inPayoff ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_LIME_PALE}
        />
      ) : subSurface === "ink" ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_LIME_LIGHT}
        />
      ) : (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface={subSurface}
          accentColor={ACCENT_LIME}
        />
      )}
    </AbsoluteFill>
  );
};
