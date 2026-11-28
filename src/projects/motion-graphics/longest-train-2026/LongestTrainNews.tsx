import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  interpolateColors,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  EDITORIAL_FONTS,
  EditorialSurface,
  MaskedKineticLine,
  SubtitleGroup,
  useEditorialFonts,
} from "../editorial-kit/EditorialPrimitives";
import {
  ContinuousCouplerAndDistributedScene,
  ContinuousRouteToTonnageScene,
  ContinuousTrainAndPassingLoopsScene,
} from "./LongestTrainVisuals";
import {
  LONGEST_TRAIN_FPS,
  LONGEST_TRAIN_FRAMES,
  RAIL_PALETTE,
  TRAIN_BEAT_SEC,
  TRAIN_SUBTITLE_GROUPS,
} from "./longestTrainTimings";

export { LONGEST_TRAIN_FPS, LONGEST_TRAIN_FRAMES };

const s2f = (sec: number) => Math.round(sec * LONGEST_TRAIN_FPS);

// Flip to true once public/audio/longest-train-2026/vo_en.mp3 is generated on instabox-1
const VO_AUDIO_READY = true;

/**
 * Identity Motif: Solid Railway Signal-Red Curtain Wipe (#C81E1E)
 */
const SignalRedCurtainWipe: React.FC<{
  triggerFrame: number;
  durationFrames?: number;
  direction?: "left-to-right" | "bottom-to-top";
}> = ({ triggerFrame, durationFrames = 18, direction = "left-to-right" }) => {
  const frame = useCurrentFrame();
  const f = frame - triggerFrame;
  if (f < 0 || f > durationFrames) return null;

  const half = durationFrames / 2;
  const inP = interpolate(f, [0, half], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  const outP = interpolate(f, [half, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  if (direction === "bottom-to-top") {
    const topPct = interpolate(inP, [0, 1], [100, 0]);
    const botPct = interpolate(outP, [0, 1], [0, 100]);
    return (
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${topPct}%`,
          bottom: `${botPct}%`,
          backgroundColor: RAIL_PALETTE.red,
          zIndex: 50,
          pointerEvents: "none",
        }}
      />
    );
  }

  const leftPct = interpolate(outP, [0, 1], [0, 100]);
  const rightPct = interpolate(inP, [0, 1], [100, 0]);
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: `${leftPct}%`,
        right: `${rightPct}%`,
        backgroundColor: RAIL_PALETTE.red,
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * Floating Word-Synced Kinetic Subtitles (NO boxes, mobile safe zone bottom >= 268px)
 */
const RailKineticSubtitle: React.FC<{
  groups: SubtitleGroup[];
  surface: "paper" | "ink";
}> = ({ groups, surface }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const activeGroup = groups.find((g) => t >= g.startSec && t <= g.endSec);
  if (!activeGroup) return null;

  const isLight = surface === "paper";
  const baseColor = isLight ? RAIL_PALETTE.ink : RAIL_PALETTE.white;
  const activeColor = RAIL_PALETTE.red;

  const shadow = isLight
    ? "0 2px 10px rgba(244, 241, 234, 0.96)"
    : "0 4px 16px rgba(17, 19, 24, 0.92)";

  return (
    <div
      style={{
        position: "absolute",
        left: 76,
        right: 76,
        bottom: 268,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "baseline",
        columnGap: 24,
        rowGap: 10,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {activeGroup.words.map((w, idx) => {
        const isCurrent = t >= w.startSec && t <= w.endSec + 0.08;
        const isPast = t > w.endSec + 0.08;
        const popLocal = Math.max(0, (t - w.startSec) * fps);
        const popSpring = isCurrent
          ? spring({
              frame: popLocal,
              fps,
              config: { damping: 16, stiffness: 300, mass: 0.55 },
            })
          : 0;
        const sc = isCurrent ? interpolate(popSpring, [0, 1], [1.0, 1.06]) : 1;
        const op = isCurrent ? 1 : isPast ? 0.9 : 0.45;

        return (
          <span
            key={`${w.word}-${idx}`}
            style={{
              display: "inline-block",
              padding: "0 3px",
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: w.emphasis ? 48 : 44,
              fontWeight: 700,
              letterSpacing: "-0.015em",
              color: isCurrent
                ? activeColor
                : w.emphasis && isPast
                  ? activeColor
                  : baseColor,
              opacity: op,
              transform: `scale(${sc})`,
              textShadow: shadow,
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};

/**
 * CHAPTER 1 (Beat 1): "4.7 MILES" / "ONE TRAIN" + Signal-Red Crossing Barrier slicing "15:00" timer
 */
const Beat1HookRail: React.FC<{ cutFrame: number }> = ({ cutFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.7 },
  });

  const camDown = interpolate(frame, [cutFrame - 14, cutFrame + 6], [0, -70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const timerReveal = spring({
    frame: Math.max(0, frame - (cutFrame - 14)),
    fps,
    config: { damping: 16, stiffness: 220 },
  });

  const slashP = interpolate(frame, [cutFrame, cutFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 290,
        paddingLeft: 74,
        paddingRight: 74,
        transform: `translateY(${camDown}px)`,
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 230,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: RAIL_PALETTE.red,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        4.7 MILES
      </div>

      <div style={{ marginTop: 12 }}>
        <MaskedKineticLine
          words={["ONE", "TRAIN"]}
          startFrame={5}
          staggerFrames={4}
          fontSize={164}
          color={RAIL_PALETTE.ink}
          align="left"
        />
      </div>

      {/* Structural Ink Rule */}
      <div
        style={{
          width: interpolate(frame, [8, 26], [0, 932], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.22, 1, 0.36, 1),
          }),
          height: 5,
          backgroundColor: RAIL_PALETTE.ink,
          marginTop: 52,
          marginBottom: 48,
        }}
      />

      {/* Crossing Wait Timer 15:00 sliced by diagonal Railway Signal-Red barrier */}
      <div
        style={{
          position: "relative",
          opacity: timerReveal,
          transform: `translateY(${interpolate(timerReveal, [0, 1], [40, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: RAIL_PALETTE.steel,
            marginBottom: 14,
          }}
        >
          Road crossing wait time
        </div>

        <div style={{ position: "relative", height: 170, width: 660 }}>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 184,
              fontWeight: 800,
              lineHeight: 0.9,
              color: RAIL_PALETTE.ink,
              opacity: interpolate(slashP, [0, 1], [1, 0.52]),
            }}
          >
            15:00
          </div>

          {/* Diagonal Signal-Red Crossing Barrier Bar */}
          <svg
            viewBox="0 0 660 170"
            width="660"
            height="170"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <line
              x1="-16"
              y1="138"
              x2="560"
              y2="24"
              stroke={RAIL_PALETTE.red}
              strokeWidth="16"
              strokeDasharray="640"
              strokeDashoffset={640 * (1 - slashP)}
            />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 4 OUTRO (Beat 8): Full-Bleed Architectural Split Shutter ("TRIUMPH" vs "CHAOS")
 * Zero rounded cards/pills. Two stark edge-to-edge typographic slabs locking into place.
 */
const Beat8FullBleedVerdict: React.FC<{ startFrame: number }> = ({
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - startFrame);

  const leftSlide = interpolate(f, [0, 14], [-1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  const rightSlide = interpolate(f, [6, 20], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  const promptOp = interpolate(f, [18, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", paddingTop: 290 }}>
      {/* Top Full-Bleed Carbon Ink Slab: TRIUMPH */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: RAIL_PALETTE.ink,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 80,
          transform: `translateX(${leftSlide}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 204,
            fontWeight: 800,
            lineHeight: 0.88,
            color: RAIL_PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          TRIUMPH
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: RAIL_PALETTE.steelLight,
          }}
        >
          696 wagons pulled cleanly with distributed power
        </div>
      </div>

      {/* Bottom Full-Bleed Signal-Red Slab: CHAOS */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: RAIL_PALETTE.red,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-end",
          paddingRight: 80,
          transform: `translateX(${rightSlide}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 204,
            fontWeight: 800,
            lineHeight: 0.88,
            color: RAIL_PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          CHAOS
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: RAIL_PALETTE.paper,
          }}
        >
          15-minute road delays and zero passing loops fit
        </div>
      </div>

      <div
        style={{
          marginTop: 48,
          paddingLeft: 80,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 32,
          fontWeight: 700,
          color: RAIL_PALETTE.ink,
          opacity: promptOp,
        }}
      >
        Comment TRIUMPH or CHAOS.
      </div>
    </AbsoluteFill>
  );
};

export const LongestTrainNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(TRAIN_BEAT_SEC.b1Hook);
  const f1Cut = s2f(TRAIN_BEAT_SEC.b1TimerCut);
  const f2 = s2f(TRAIN_BEAT_SEC.b2WagonsScale);
  const f3 = s2f(TRAIN_BEAT_SEC.b3PassingLoops);
  const f4 = s2f(TRAIN_BEAT_SEC.b4CouplerStress);
  const f5 = s2f(TRAIN_BEAT_SEC.b5DistributedPower);
  const f6 = s2f(TRAIN_BEAT_SEC.b6RouteProfile);
  const f7 = s2f(TRAIN_BEAT_SEC.b7TonnageGuinness);
  const f8 = s2f(TRAIN_BEAT_SEC.b8VerdictOutro);

  // Continuous smooth surface color choreography (zero 1-frame jumps)
  const bgColor = interpolateColors(
    frame,
    [
      0,
      f2 - 6,
      f2 + 8,
      f4 - 1,
      f4 + 1,
      f5 - 4,
      f5 + 12,
      f6 - 6,
      f6 + 10,
      durationInFrames,
    ],
    [
      RAIL_PALETTE.paper,
      RAIL_PALETTE.paper,
      RAIL_PALETTE.ink,
      RAIL_PALETTE.ink,
      RAIL_PALETTE.paper,
      RAIL_PALETTE.paper,
      RAIL_PALETTE.ink,
      RAIL_PALETTE.ink,
      RAIL_PALETTE.paper,
      RAIL_PALETTE.paper,
    ]
  );

  const t = frame / fps;
  let subSurface: "paper" | "ink" = "paper";
  if (
    (t >= TRAIN_BEAT_SEC.b2WagonsScale && t < TRAIN_BEAT_SEC.b4CouplerStress) ||
    (t >= TRAIN_BEAT_SEC.b5DistributedPower &&
      t < TRAIN_BEAT_SEC.b6RouteProfile)
  ) {
    subSurface = "ink";
  }

  // 1. Chapter 1 -> Chapter 2: Vertical Whip-Pan UP (16 frames overlap)
  const whip12 = interpolate(frame, [f2 - 8, f2 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Chapter 3 -> Chapter 4: Horizontal Camera Whip-Pan LEFT (16 frames overlap)
  const whip56 = interpolate(frame, [f6 - 8, f6 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 3. Chapter 4 Route -> Verdict split shutter pull-back
  const exit78 = interpolate(frame, [f8 - 2, f8 + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: RAIL_PALETTE.paper }}>
      <EditorialSurface
        bgColor={bgColor}
        progress={frame / Math.max(1, durationInFrames - 1)}
        progressTrackColor={
          subSurface === "paper"
            ? "rgba(17, 19, 24, 0.14)"
            : "rgba(255, 255, 255, 0.2)"
        }
        progressFillColor={RAIL_PALETTE.red}
      />

      {/* Organic studio audio (ZERO synthetic sine chimes) */}
      {VO_AUDIO_READY && (
        <Audio
          src={staticFile("audio/longest-train-2026/vo_en.mp3")}
          volume={1.0}
        />
      )}
      <Audio
        src={staticFile("audio/google-rust-battery/bgm_doc.mp3")}
        volume={0.09}
      />

      {/* Restrained organic SFX on 5 key physical moments only */}
      <Sequence from={f1} durationInFrames={30}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_thump.mp3")}
          volume={0.42}
        />
      </Sequence>
      <Sequence from={f1Cut} durationInFrames={16}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_cut.mp3")}
          volume={0.55}
        />
      </Sequence>
      <Sequence from={f4 - 8} durationInFrames={24}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_whoosh_soft.mp3")}
          volume={0.36}
        />
      </Sequence>
      <Sequence from={f5} durationInFrames={30}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_thump.mp3")}
          volume={0.48}
        />
      </Sequence>
      <Sequence from={f8 - 4} durationInFrames={24}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_whoosh_soft.mp3")}
          volume={0.34}
        />
      </Sequence>

      {/* === CHAPTER 1 (Beat 1: Hook) whips UP off screen at f2 === */}
      {frame < f2 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: RAIL_PALETTE.paper,
            transform: `translateY(${interpolate(whip12, [0, 1], [0, -1920])}px)`,
          }}
        >
          <Beat1HookRail cutFrame={f1Cut} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beat 2 + 3: Single 2160px Horizontal Pan: 696 Wagons -> 0/19 Loops) === */}
      {frame >= f2 - 10 && frame < f4 + 2 && (
        <AbsoluteFill
          style={{
            backgroundColor: RAIL_PALETTE.ink,
            transform: `translateY(${interpolate(whip12, [0, 1], [1920, 0])}px)`,
          }}
        >
          <ContinuousTrainAndPassingLoopsScene
            beat2StartFrame={f2}
            beat3StartFrame={f3}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beat 4 + 5: Single Locked Schematic: Coupler Stress -> Distributed Power) === */}
      {frame >= f4 - 1 && frame < f6 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: "transparent",
            transform: `translateX(${interpolate(whip56, [0, 1], [0, -1080])}px)`,
          }}
        >
          <ContinuousCouplerAndDistributedScene
            beat4StartFrame={f4}
            beat5StartFrame={f5}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beat 6 + 7: Single 2160px Route Pan: Saldanha 782 km -> 52M Tons + Guinness Pending) === */}
      {frame >= f6 - 10 && frame < f8 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: RAIL_PALETTE.paper,
            transform: `translateX(${interpolate(whip56, [0, 1], [1080, 0])}px) scale(${interpolate(exit78, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit78, [0, 1], [1, 0]),
          }}
        >
          <ContinuousRouteToTonnageScene
            beat6StartFrame={f6}
            beat7StartFrame={f7}
          />
        </AbsoluteFill>
      )}

      {/* === VERDICT OUTRO (Beat 8: Full-Bleed Split Shutter TRIUMPH vs CHAOS) === */}
      {frame >= f8 - 2 && <Beat8FullBleedVerdict startFrame={f8} />}

      {/* === IDENTITY MOTIF: Railway Signal-Red Curtain Wipes === */}
      <SignalRedCurtainWipe
        triggerFrame={f4 - 9}
        durationFrames={18}
        direction="left-to-right"
      />
      <SignalRedCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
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
            subSurface === "paper"
              ? "rgba(17, 19, 24, 0.14)"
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
            backgroundColor: RAIL_PALETTE.red,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles (NO box, safe zone bottom >= 268px) */}
      <RailKineticSubtitle
        groups={TRAIN_SUBTITLE_GROUPS}
        surface={subSurface}
      />
    </AbsoluteFill>
  );
};
