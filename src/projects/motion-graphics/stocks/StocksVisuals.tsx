import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  EDITORIAL_FONTS,
  MaskedKineticLine,
  PALETTE,
} from "../editorial-kit/EditorialPrimitives";

/**
 * Stocks: "Stocks Just Had Their Best Week in Years. China Beat Them."
 * Design Read: the best week in years is the setup; China beating them all
 * in ONE day is the betrayal. The numbers ARE the story: 5.46 / 5.6 / 6.68
 * for the US week, 15.07 for STAR 50 in a single day.
 * One thematic accent only: rally gold (market, distinct from Anthropic
 * business blue, Fed green, Yuanchu teal, Nvidia violet, NASA amber).
 */
export const ACCENT_GOLD = "#B45309";
export const ACCENT_GOLD_LIGHT = "#D97706";
export const ACCENT_GOLD_PALE = "#FDE68A";

/**
 * Animated bar row. The fill container has overflow hidden so the value
 * label never collides with the row label while the bar is narrow
 * (the Fed bar-overflow defect: fixed by design here).
 */
const BarRow: React.FC<{
  label: string;
  value: number;
  max: number;
  startFrame: number;
  durationFrames?: number;
  barColor?: string;
  labelColor?: string;
  valueColor?: string;
  trackColor?: string;
}> = ({
  label,
  value,
  max,
  startFrame,
  durationFrames = 24,
  barColor = ACCENT_GOLD,
  labelColor = PALETTE.ink,
  valueColor = PALETTE.ink,
  trackColor = "rgba(18, 19, 22, 0.12)",
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);
  const p = interpolate(local, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const pct = (value / max) * 100;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 40,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: labelColor,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.015em",
            color: valueColor,
            opacity: interpolate(local, [0, 6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          +{value.toFixed(2)}%
        </span>
      </div>
      <div
        style={{
          position: "relative",
          height: 34,
          backgroundColor: trackColor,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: `${pct * p}%`,
            backgroundColor: barColor,
            overflow: "hidden",
          }}
        />
      </div>
    </div>
  );
};

/**
 * BEAT 1 (0.00s - 2.16s): Asymmetric Editorial Hook ("BEST WEEK IN YEARS")
 * The opening text is the hero; the week itself is the evidence.
 */
export const Beat1HookStocks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 168,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: ACCENT_GOLD,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        BEST WEEK
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 168,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: ACCENT_GOLD,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        IN YEARS
      </div>

      <div style={{ marginTop: 16 }}>
        <MaskedKineticLine
          words={["THE", "MARKET", "JUST", "HAD"]}
          startFrame={8}
          staggerFrames={4}
          fontSize={88}
          color={PALETTE.ink}
          align="left"
        />
      </div>

      <div
        style={{
          width: interpolate(frame, [10, 28], [0, 932], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.22, 1, 0.36, 1),
          }),
          height: 5,
          backgroundColor: PALETTE.ink,
          marginTop: 48,
          marginBottom: 40,
        }}
      />

      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 40,
          fontWeight: 700,
          color: PALETTE.steel,
          opacity: interpolate(frame, [18, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Week ending Friday, November 27, 2026
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 2-4 (2.16s - 9.78s): The US week, three bars in sync with the VO.
 * Dow +5.46% (best since Oct 2022), S&P +5.6% (best since Apr 2025),
 * Nasdaq +6.68% (best Thanksgiving week since 2008).
 */
export const UsWeekBars: React.FC<{
  beat2StartFrame: number;
  beat3StartFrame: number;
  beat4StartFrame: number;
}> = ({ beat2StartFrame, beat3StartFrame, beat4StartFrame }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        paddingTop: 260,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 96,
          fontWeight: 800,
          lineHeight: 0.92,
          letterSpacing: "-0.02em",
          color: PALETTE.ink,
          marginBottom: 56,
        }}
      >
        THE WEEK, IN
        <br />
        THREE NUMBERS
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <BarRow
          label="DOW"
          value={5.46}
          max={7}
          startFrame={beat2StartFrame}
        />
        <BarRow
          label="S&P 500"
          value={5.6}
          max={7}
          startFrame={beat3StartFrame}
        />
        <BarRow
          label="NASDAQ"
          value={6.68}
          max={7}
          startFrame={beat4StartFrame}
        />
      </div>

      <div
        style={{
          marginTop: 56,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 36,
          fontWeight: 700,
          color: PALETTE.steel,
          opacity: interpolate(frame, [beat4StartFrame + 10, beat4StartFrame + 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Dow: best since 2022. Nasdaq: best Thanksgiving week since 2008.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 5-6 (9.78s - 12.88s): Chips led the rally.
 * SanDisk +16% hero number; Micron and Marvell +7% each.
 */
export const ChipsScene: React.FC<{
  beat5StartFrame: number;
  beat6StartFrame: number;
}> = ({ beat5StartFrame, beat6StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({
    frame: Math.max(0, frame - beat6StartFrame),
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 260,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <div style={{ marginBottom: 12 }}>
        <MaskedKineticLine
          words={["CHIPS", "LED"]}
          startFrame={beat5StartFrame}
          staggerFrames={4}
          fontSize={104}
          color={PALETTE.ink}
          align="left"
        />
        <MaskedKineticLine
          words={["THE", "RALLY"]}
          startFrame={beat5StartFrame + 10}
          staggerFrames={4}
          fontSize={104}
          color={PALETTE.ink}
          align="left"
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 24,
          marginTop: 36,
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 240,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 0.9,
            color: ACCENT_GOLD,
            transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
            opacity: heroSpring,
          }}
        >
          +16%
        </span>
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 88,
            fontWeight: 800,
            letterSpacing: "-0.015em",
            color: PALETTE.ink,
            opacity: heroSpring,
          }}
        >
          SANDISK
        </span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 36,
          marginTop: 64,
        }}
      >
        <BarRow
          label="MICRON"
          value={7}
          max={17}
          startFrame={beat6StartFrame + 18}
        />
        <BarRow
          label="MARVELL"
          value={7}
          max={17}
          startFrame={beat6StartFrame + 30}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 7-9 (12.88s - 19.20s): Core Payoff, gold flood.
 * "Then China beat them all." STAR 50 +15.07% in ONE day dwarfs the
 * Nasdaq's whole-week +6.68%. Shanghai +3.73%, CSI 300 +4.17%.
 */
export const PayoffScene: React.FC<{
  beat7StartFrame: number;
  beat8StartFrame: number;
  beat9StartFrame: number;
}> = ({ beat7StartFrame, beat8StartFrame, beat9StartFrame }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_GOLD,
        paddingTop: 260,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <div>
        <MaskedKineticLine
          words={["CHINA", "BEAT"]}
          startFrame={beat7StartFrame}
          staggerFrames={4}
          fontSize={120}
          color={PALETTE.white}
          align="left"
        />
        <MaskedKineticLine
          words={["THEM", "ALL"]}
          startFrame={beat7StartFrame + 10}
          staggerFrames={4}
          fontSize={120}
          color={PALETTE.ink}
          align="left"
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 24,
          marginTop: 40,
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 200,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 0.9,
            color: PALETTE.white,
            opacity: interpolate(frame, [beat8StartFrame, beat8StartFrame + 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          +15.07%
        </span>
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: "-0.015em",
            color: PALETTE.ink,
            opacity: interpolate(frame, [beat8StartFrame + 6, beat8StartFrame + 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          STAR 50
        </span>
      </div>

      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 38,
          fontWeight: 700,
          color: PALETTE.white,
          marginTop: 8,
          opacity: interpolate(frame, [beat9StartFrame, beat9StartFrame + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        In one day. Biggest gain in two years.
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 32,
          marginTop: 56,
          opacity: interpolate(frame, [beat9StartFrame + 8, beat9StartFrame + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <BarRow
          label="SHANGHAI"
          value={3.73}
          max={16}
          startFrame={beat9StartFrame + 8}
          barColor={PALETTE.ink}
          labelColor={PALETTE.white}
          valueColor={PALETTE.white}
          trackColor="rgba(255, 255, 255, 0.25)"
        />
        <BarRow
          label="CSI 300"
          value={4.17}
          max={16}
          startFrame={beat9StartFrame + 16}
          barColor={PALETTE.ink}
          labelColor={PALETTE.white}
          valueColor={PALETTE.white}
          trackColor="rgba(255, 255, 255, 0.25)"
        />
        <BarRow
          label="NASDAQ WEEK"
          value={6.68}
          max={16}
          startFrame={beat9StartFrame + 24}
          barColor={PALETTE.white}
          labelColor={PALETTE.white}
          valueColor={PALETTE.white}
          trackColor="rgba(255, 255, 255, 0.25)"
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 10 (19.20s - 22.40s): The trigger, one promise.
 * State Council: Central Huijin acts as a quasi-stabilisation fund.
 */
export const TriggerScene: React.FC<{
  beat10StartFrame: number;
}> = ({ beat10StartFrame }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        paddingTop: 280,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <div>
        <MaskedKineticLine
          words={["ONE", "PROMISE"]}
          startFrame={beat10StartFrame}
          staggerFrames={4}
          fontSize={128}
          color={ACCENT_GOLD}
          align="left"
        />
      </div>

      <div style={{ marginTop: 24 }}>
        <MaskedKineticLine
          words={["BEIJING", "WILL", "BACK"]}
          startFrame={beat10StartFrame + 16}
          staggerFrames={4}
          fontSize={96}
          color={PALETTE.ink}
          align="left"
        />
        <MaskedKineticLine
          words={["ITS", "OWN", "MARKET"]}
          startFrame={beat10StartFrame + 30}
          staggerFrames={4}
          fontSize={96}
          color={PALETTE.ink}
          align="left"
        />
      </div>

      <div
        style={{
          width: interpolate(
            frame,
            [beat10StartFrame + 34, beat10StartFrame + 52],
            [0, 932],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            }
          ),
          height: 5,
          backgroundColor: PALETTE.ink,
          marginTop: 48,
          marginBottom: 40,
        }}
      />

      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 38,
          fontWeight: 700,
          lineHeight: 1.35,
          color: PALETTE.steel,
          opacity: interpolate(
            frame,
            [beat10StartFrame + 44, beat10StartFrame + 58],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          ),
        }}
      >
        Central Huijin to act as a quasi-stabilisation fund.
        <br />
        Industrial profits up 20.1% in October.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 11 (22.40s - 26.72s): The caveat, on ink (in-place inversion).
 * November is still the worst month since 2008; the S&P sits 3.49%
 * below its November 13 close.
 */
export const CaveatScene: React.FC<{
  beat11StartFrame: number;
}> = ({ beat11StartFrame }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.ink,
        paddingTop: 280,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <div>
        <MaskedKineticLine
          words={["BUT", "NOVEMBER"]}
          startFrame={beat11StartFrame}
          staggerFrames={4}
          fontSize={120}
          color={PALETTE.white}
          align="left"
        />
        <MaskedKineticLine
          words={["IS", "STILL", "THE"]}
          startFrame={beat11StartFrame + 12}
          staggerFrames={4}
          fontSize={120}
          color={PALETTE.white}
          align="left"
        />
        <MaskedKineticLine
          words={["WORST", "MONTH"]}
          startFrame={beat11StartFrame + 24}
          staggerFrames={4}
          fontSize={120}
          color={ACCENT_GOLD_LIGHT}
          align="left"
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 20,
          marginTop: 44,
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 120,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: ACCENT_GOLD_LIGHT,
            opacity: interpolate(frame, [beat11StartFrame + 40, beat11StartFrame + 52], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          SINCE 2008
        </span>
      </div>

      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 38,
          fontWeight: 700,
          lineHeight: 1.35,
          color: "rgba(255, 255, 255, 0.75)",
          marginTop: 36,
          opacity: interpolate(frame, [beat11StartFrame + 52, beat11StartFrame + 66], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        S&P still 3.49% below its November 13 close.
        <br />
        One week does not erase a month.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 12 (26.72s - end): Full-bleed split verdict slabs.
 * RALLY (gold) vs TRAP (ink).
 */
export const Beat12Verdict: React.FC<{
  startFrame: number;
}> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);

  const rallyW = interpolate(local, [0, 14], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  const trapW = interpolate(local, [6, 20], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.paper }}>
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 0,
          right: 0,
          height: 460,
          backgroundColor: ACCENT_GOLD,
          overflow: "hidden",
          transform: `translateX(${interpolate(rallyW, [0, 100], [-1080, 0])}px)`,
        }}
      >
        <div
          style={{
            paddingTop: 120,
            paddingLeft: 74,
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 200,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 0.9,
            color: PALETTE.white,
          }}
        >
          RALLY
        </div>
        <div
          style={{
            paddingLeft: 74,
            paddingTop: 16,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 38,
            fontWeight: 700,
            color: PALETTE.white,
          }}
        >
          Best week in years. China all in.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 740,
          left: 0,
          right: 0,
          height: 460,
          backgroundColor: PALETTE.ink,
          overflow: "hidden",
          transform: `translateX(${interpolate(trapW, [0, 100], [1080, 0])}px)`,
        }}
      >
        <div
          style={{
            paddingTop: 120,
            paddingRight: 74,
            textAlign: "right",
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 200,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 0.9,
            color: PALETTE.white,
          }}
        >
          TRAP
        </div>
        <div
          style={{
            paddingRight: 74,
            paddingTop: 16,
            textAlign: "right",
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 38,
            fontWeight: 700,
            color: "rgba(255, 255, 255, 0.75)",
          }}
        >
          Worst month since 2008. One week only.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1280,
          left: 74,
          right: 74,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 38,
          fontWeight: 700,
          color: PALETTE.ink,
          opacity: interpolate(local, [22, 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Drop one word in the comments: RALLY or TRAP.
      </div>
    </AbsoluteFill>
  );
};
