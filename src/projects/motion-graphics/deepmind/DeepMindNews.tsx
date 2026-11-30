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
  ACCENT_CYAN,
  ACCENT_CYAN_LIGHT,
  ACCENT_CYAN_PALE,
  AgentsScene,
  Beat12Verdict,
  Beat1HookDeepMind,
  ChiefScene,
  FarOffScene,
  ModelsScene,
  PayoffScene,
  SuccessorScene,
} from "./DeepMindVisuals";
import {
  BEAT_SEC,
  DEEPMIND_FPS,
  DEEPMIND_FRAMES,
  SUBTITLE_GROUPS,
} from "./deepmindTimings";

export { DEEPMIND_FPS, DEEPMIND_FRAMES };

const s2f = (sec: number) => Math.round(sec * DEEPMIND_FPS);

export const DeepMindNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(BEAT_SEC.b1Hook);
  const f2 = s2f(BEAT_SEC.b2Successor);
  const f3 = s2f(BEAT_SEC.b3Chief);
  const f4 = s2f(BEAT_SEC.b4Payoff);
  const f5 = s2f(BEAT_SEC.b5Models);
  const f6 = s2f(BEAT_SEC.b6List);
  const f7 = s2f(BEAT_SEC.b7Neon);
  const f8 = s2f(BEAT_SEC.b8Agents);
  const f9 = s2f(BEAT_SEC.b9Compute);
  const f10 = s2f(BEAT_SEC.b10FarOff);
  const f11 = s2f(BEAT_SEC.b11Loop);
  const f12 = s2f(BEAT_SEC.b12DebateOutro);

  // === CONTINUOUS SMOOTH SURFACE COLOR CHOREOGRAPHY (ZERO 1-frame color jumps!) ===
  // Paper -> Cyan (curtain f4) -> Paper (whip f5) -> Ink (curtain f10)
  // -> Paper (f12 slabs)
  const bgColor = interpolateColors(
    frame,
    [
      0,
      f4 - 6,
      f4 + 8,
      f5 - 6,
      f5 + 8,
      f10 - 4,
      f10 + 12,
      f12 - 6,
      f12 + 10,
      durationInFrames,
    ],
    [
      PALETTE.paper,
      PALETTE.paper,
      ACCENT_CYAN,
      ACCENT_CYAN,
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
    t >= BEAT_SEC.b10FarOff &&
    t < BEAT_SEC.b12DebateOutro + 0.34
  ) {
    subSurface = "ink";
  }
  const inPayoff = t >= BEAT_SEC.b4Payoff && t < BEAT_SEC.b5Models;

  // === OVERLAPPED PHYSICAL CAMERA TRANSITIONS ===
  // 1. Beat 1 -> Beat 2: Vertical Whip-Pan UP (16 frames overlap)
  const whip12 = interpolate(frame, [f2 - 8, f2 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Beats 1-2 -> Beat 3: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip23 = interpolate(frame, [f3 - 8, f3 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 3. Beat 3 -> Beat 4 payoff: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip34 = interpolate(frame, [f4 - 8, f4 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 4. Beat 4 payoff -> Beats 5-7: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip45 = interpolate(frame, [f5 - 8, f5 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 5. Beats 5-7 -> Beats 8-9: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip58 = interpolate(frame, [f8 - 8, f8 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 6. Beats 8-9 -> Beats 10-11: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip810 = interpolate(frame, [f10 - 8, f10 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 7. Beats 10-11 exit subtle pull-back as Beat 12 full-bleed slabs lock in
  const exit1112 = interpolate(frame, [f12 - 2, f12 + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // Chief scene: 2160px canvas pan across beats 3 (pan 0 -> 1)
  const chiefPan = interpolate(frame, [f3 + 30, f4 - 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // Payoff scene: enters from the right at f4, exits left at f5
  const payoffEnterX = interpolate(whip34, [0, 1], [1080, 0]);
  const payoffExitX = interpolate(whip45, [0, 1], [0, -1080]);
  // Models scene: enters from the right at f5, exits left at f8
  const modelsEnterX = interpolate(whip45, [0, 1], [1080, 0]);
  const modelsExitX = interpolate(whip58, [0, 1], [0, -1080]);
  // Agents scene: enters from the right at f8, exits left at f10
  const agentsEnterX = interpolate(whip58, [0, 1], [1080, 0]);
  const agentsExitX = interpolate(whip810, [0, 1], [0, -1080]);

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
        progressFillColor={inPayoff ? PALETTE.white : ACCENT_CYAN}
      />

      {/* === ORGANIC STUDIO AUDIO (ZERO synthetic "ctung-ctung" sine chimes!) === */}
      <Audio src={staticFile("audio/deepmind/vo_en.mp3")} volume={1.0} />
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
      <Sequence from={f4 - 2} durationInFrames={24}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_whoosh_soft.mp3")}
          volume={0.36}
        />
      </Sequence>
      <Sequence from={f7 - 4} durationInFrames={30}>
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
          <Beat1HookDeepMind />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 1b (Beat 2: Successor) whips LEFT at f3 === */}
      {frame >= f2 - 9 && frame < f3 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateY(${interpolate(whip12, [0, 1], [1920, 0])}px) translateX(${interpolate(whip23, [0, 1], [0, -1080])}px)`,
          }}
        >
          <SuccessorScene beat2StartFrame={f2} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beat 3: Chief, 2160px canvas) === */}
      {frame >= f3 - 9 && frame < f4 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${interpolate(whip23, [0, 1], [1080, 0])}px) translateX(${interpolate(whip34, [0, 1], [0, -1080])}px)`,
          }}
        >
          <ChiefScene beat3StartFrame={f3} panProgress={chiefPan} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beat 4: Core Payoff, cyan flood) === */}
      {frame >= f4 - 9 && frame < f5 + 10 && (
        <AbsoluteFill
          style={{
            transform: `translateX(${payoffEnterX + payoffExitX}px)`,
          }}
        >
          <PayoffScene beat4StartFrame={f4} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beats 5-7: Models timeline + Neon records) === */}
      {frame >= f5 - 10 && frame < f8 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${modelsEnterX + modelsExitX}px)`,
          }}
        >
          <ModelsScene
            beat5StartFrame={f5}
            beat6StartFrame={f6}
            beat7StartFrame={f7}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 5 (Beats 8-9: Agents + compute) === */}
      {frame >= f8 - 10 && frame < f10 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.paper,
            transform: `translateX(${agentsEnterX + agentsExitX}px)`,
          }}
        >
          <AgentsScene
            beat8StartFrame={f8}
            beat9StartFrame={f9}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 6 (Beats 10-11: Far off + loop closing, ink canvas) === */}
      {frame >= f10 - 9 && frame < f12 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.ink,
            transform: `translateX(${interpolate(whip810, [0, 1], [1080, 0])}px) scale(${interpolate(exit1112, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit1112, [0, 1], [1, 0]),
          }}
        >
          <FarOffScene
            beat10StartFrame={f10}
            beat11StartFrame={f11}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 7 (Beat 12: Full-Bleed Split Shutter Verdict) === */}
      {frame >= f12 - 2 && <Beat12Verdict startFrame={f12} />}

      {/* === IDENTITY MOTIF: Physical Neon-Cyan Curtain Wipes === */}
      {/* Sweep left-to-right bridging the chief canvas -> the payoff flood */}
      <RustCurtainWipe
        triggerFrame={f4 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_CYAN}
      />
      {/* Sweep left-to-right bridging the agents -> the ink far-off chapter */}
      <RustCurtainWipe
        triggerFrame={f10 - 9}
        durationFrames={18}
        direction="left-to-right"
        color={ACCENT_CYAN}
      />
      {/* Continuous loop sweep bottom-to-top in final 12 frames back into frame 0 */}
      <RustCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
        color={ACCENT_CYAN}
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
            backgroundColor: inPayoff ? PALETTE.white : ACCENT_CYAN,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles (NO box, safe zone bottom >= 268px) */}
      {inPayoff ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_CYAN_PALE}
        />
      ) : subSurface === "ink" ? (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface="ink"
          accentColor={ACCENT_CYAN_LIGHT}
        />
      ) : (
        <SyncedKineticSubtitle
          groups={SUBTITLE_GROUPS}
          surface={subSurface}
          accentColor={ACCENT_CYAN}
        />
      )}
    </AbsoluteFill>
  );
};
