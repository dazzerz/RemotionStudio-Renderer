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
  ContinuousCostAndDebrisScene,
  ContinuousOrbitToNorwayScene,
} from "./SpaceDataCenterVisuals";
import {
  ORBIT_PALETTE,
  SPACE_DC_BEAT_SEC,
  SPACE_DC_FPS,
  SPACE_DC_FRAMES,
  SPACE_DC_SUBTITLE_GROUPS,
} from "./spaceDataCenterTimings";

export { SPACE_DC_FPS, SPACE_DC_FRAMES };

const s2f = (sec: number) => Math.round(sec * SPACE_DC_FPS);

/**
 * Identity Motif: Solid Orbital Signal Curtain Wipe (#E13C19)
 */
const SignalOrbitalWipe: React.FC<{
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
          backgroundColor: ORBIT_PALETTE.signal,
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
        backgroundColor: ORBIT_PALETTE.signal,
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * Floating Word-Synced Kinetic Subtitles (NO boxes, mobile safe zone bottom >= 268px)
 */
const OrbitKineticSubtitle: React.FC<{
  groups: SubtitleGroup[];
  surface: "paper" | "ink";
}> = ({ groups, surface }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const activeGroup = groups.find((g) => t >= g.startSec && t <= g.endSec);
  if (!activeGroup) return null;

  const isLight = surface === "paper";
  const baseColor = isLight ? ORBIT_PALETTE.ink : ORBIT_PALETTE.white;
  const activeColor = ORBIT_PALETTE.signal;

  const shadow = isLight
    ? "0 2px 10px rgba(244, 241, 234, 0.96)"
    : "0 4px 16px rgba(14, 17, 23, 0.92)";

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
 * CHAPTER 1 (Beat 1): "1,000,000" / "IN ORBIT" + FCC Stamp "NOV 25: APPROVED"
 */
const Beat1HookOrbit: React.FC<{ stampFrame: number }> = ({ stampFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.7 },
  });

  const camDown = interpolate(
    frame,
    [stampFrame - 12, stampFrame + 6],
    [0, -70],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  const stampReveal = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 14, stiffness: 240 },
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
          fontSize: 218,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: ORBIT_PALETTE.signal,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        1,000,000
      </div>

      <div style={{ marginTop: 12 }}>
        <MaskedKineticLine
          words={["AI", "DATA", "CENTERS"]}
          startFrame={5}
          staggerFrames={3}
          fontSize={132}
          color={ORBIT_PALETTE.ink}
          align="left"
        />
        <MaskedKineticLine
          words={["IN", "ORBIT"]}
          startFrame={14}
          staggerFrames={3}
          fontSize={154}
          color={ORBIT_PALETTE.ink}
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
          backgroundColor: ORBIT_PALETTE.ink,
          marginTop: 48,
          marginBottom: 42,
        }}
      />

      {/* FCC Nov 25 Authorization Callout (Zero rounded pill, clean left hairline) */}
      <div
        style={{
          opacity: stampReveal,
          transform: `translateY(${interpolate(stampReveal, [0, 1], [35, 0])}px)`,
          borderLeft: `8px solid ${ORBIT_PALETTE.signal}`,
          paddingLeft: 28,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 0.94,
            color: ORBIT_PALETTE.ink,
          }}
        >
          FCC SAID YES
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: ORBIT_PALETTE.steel,
          }}
        >
          November 25, 2026: First orbital compute license granted
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 4 OUTRO (Beat 6): Full-Bleed Architectural Split Shutter ("FUTURE" vs "DISASTER")
 * Zero rounded cards/pills. Two stark edge-to-edge typographic slabs locking into place.
 */
const Beat6FullBleedVerdict: React.FC<{ startFrame: number }> = ({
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
      {/* Top Full-Bleed Deep Space Ink Slab: FUTURE */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: ORBIT_PALETTE.ink,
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
            fontSize: 210,
            fontWeight: 800,
            lineHeight: 0.88,
            color: ORBIT_PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          FUTURE
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: ORBIT_PALETTE.steelLight,
          }}
        >
          Endless solar power without draining Earth's grids
        </div>
      </div>

      {/* Bottom Full-Bleed Orbital Signal Slab: DISASTER */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: ORBIT_PALETTE.signal,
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
            fontSize: 196,
            fontWeight: 800,
            lineHeight: 0.88,
            color: ORBIT_PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          DISASTER
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: ORBIT_PALETTE.paper,
          }}
        >
          100x cost, 60x orbital clutter, unapproved debris plan
        </div>
      </div>

      <div
        style={{
          marginTop: 48,
          paddingLeft: 80,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 32,
          fontWeight: 700,
          color: ORBIT_PALETTE.ink,
          opacity: promptOp,
        }}
      >
        Comment FUTURE or DISASTER.
      </div>
    </AbsoluteFill>
  );
};

export const SpaceDataCentersNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const f1 = s2f(SPACE_DC_BEAT_SEC.b1Hook);
  const f1Stamp = s2f(SPACE_DC_BEAT_SEC.b1FccStamp);
  const f2 = s2f(SPACE_DC_BEAT_SEC.b2OrbitalScale);
  const f3 = s2f(SPACE_DC_BEAT_SEC.b3NorwayGrid);
  const f4 = s2f(SPACE_DC_BEAT_SEC.b4CostCatch);
  const f5 = s2f(SPACE_DC_BEAT_SEC.b5DebrisPhysics);
  const f6 = s2f(SPACE_DC_BEAT_SEC.b6VerdictOutro);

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
      f6 + 8,
      durationInFrames,
    ],
    [
      ORBIT_PALETTE.paper,
      ORBIT_PALETTE.paper,
      ORBIT_PALETTE.ink,
      ORBIT_PALETTE.ink,
      ORBIT_PALETTE.paper,
      ORBIT_PALETTE.paper,
      ORBIT_PALETTE.ink,
      ORBIT_PALETTE.ink,
      ORBIT_PALETTE.paper,
      ORBIT_PALETTE.paper,
    ]
  );

  const t = frame / fps;
  let subSurface: "paper" | "ink" = "paper";
  if (
    (t >= SPACE_DC_BEAT_SEC.b2OrbitalScale &&
      t < SPACE_DC_BEAT_SEC.b4CostCatch) ||
    (t >= SPACE_DC_BEAT_SEC.b5DebrisPhysics &&
      t < SPACE_DC_BEAT_SEC.b6VerdictOutro)
  ) {
    subSurface = "ink";
  }

  // 1. Chapter 1 -> Chapter 2: Vertical Whip-Pan UP (16 frames overlap)
  const whip12 = interpolate(frame, [f2 - 8, f2 + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  // 2. Chapter 3 -> Chapter 4: Exit pull-back into Split Shutter Verdict
  const exit56 = interpolate(frame, [f6 - 2, f6 + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: ORBIT_PALETTE.paper }}>
      <EditorialSurface
        bgColor={bgColor}
        progress={frame / Math.max(1, durationInFrames - 1)}
        progressTrackColor={
          subSurface === "paper"
            ? "rgba(14, 17, 23, 0.14)"
            : "rgba(255, 255, 255, 0.2)"
        }
        progressFillColor={ORBIT_PALETTE.signal}
      />

      {/* Organic studio audio */}
      <Audio
        src={staticFile("audio/space-data-centers-2026/vo_en.mp3")}
        volume={1.0}
      />
      <Audio
        src={staticFile("audio/google-rust-battery/bgm_doc.mp3")}
        volume={0.09}
      />

      {/* Restrained organic SFX on 5 key physical moments */}
      <Sequence from={f1} durationInFrames={30}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_thump.mp3")}
          volume={0.42}
        />
      </Sequence>
      <Sequence from={f1Stamp} durationInFrames={16}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_cut.mp3")}
          volume={0.5}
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
      <Sequence from={f6 - 4} durationInFrames={24}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_whoosh_soft.mp3")}
          volume={0.34}
        />
      </Sequence>

      {/* === CHAPTER 1 (Beat 1: Hook) whips UP off screen at f2 === */}
      {frame < f2 + 10 && (
        <AbsoluteFill
          style={{
            backgroundColor: ORBIT_PALETTE.paper,
            transform: `translateY(${interpolate(whip12, [0, 1], [0, -1920])}px)`,
          }}
        >
          <Beat1HookOrbit stampFrame={f1Stamp} />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 2 (Beat 2 + 3: Single 2160px Horizontal Pan: 60x Orbit -> Norway 34 GW) === */}
      {frame >= f2 - 10 && frame < f4 + 2 && (
        <AbsoluteFill
          style={{
            backgroundColor: ORBIT_PALETTE.ink,
            transform: `translateY(${interpolate(whip12, [0, 1], [1920, 0])}px)`,
          }}
        >
          <ContinuousOrbitToNorwayScene
            beat2StartFrame={f2}
            beat3StartFrame={f3}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 3 (Beat 4 + 5: Single Locked Schematic: 100x Cost -> >600km Debris) === */}
      {frame >= f4 - 1 && frame < f6 + 16 && (
        <AbsoluteFill
          style={{
            backgroundColor: "transparent",
            transform: `scale(${interpolate(exit56, [0, 1], [1, 0.94])})`,
            opacity: interpolate(exit56, [0, 1], [1, 0]),
          }}
        >
          <ContinuousCostAndDebrisScene
            beat4StartFrame={f4}
            beat5StartFrame={f5}
          />
        </AbsoluteFill>
      )}

      {/* === CHAPTER 4 (Beat 6: Full-Bleed Split Shutter FUTURE vs DISASTER) === */}
      {frame >= f6 - 2 && <Beat6FullBleedVerdict startFrame={f6} />}

      {/* === IDENTITY MOTIF: Orbital Signal Curtain Wipes === */}
      <SignalOrbitalWipe
        triggerFrame={f4 - 9}
        durationFrames={18}
        direction="left-to-right"
      />
      <SignalOrbitalWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
      />

      {/* Minimal top progress hairline */}
      <div
        style={{
          position: "absolute",
          top: 152,
          left: 74,
          right: 74,
          height: 3,
          backgroundColor:
            subSurface === "paper"
              ? "rgba(14, 17, 23, 0.14)"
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
            backgroundColor: ORBIT_PALETTE.signal,
          }}
        />
      </div>

      {/* Floating Word-Synced Kinetic Subtitles */}
      <OrbitKineticSubtitle
        groups={SPACE_DC_SUBTITLE_GROUPS}
        surface={subSurface}
      />
    </AbsoluteFill>
  );
};
