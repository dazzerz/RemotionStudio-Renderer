import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  interpolateColors,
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
 * Anthropic IPO — "The Biggest IPO in History Fell Below Its Price in 5 Days"
 * Design Read: a market ticker that falls off a cliff, then snaps back.
 * The price chart IS the story. One thematic accent only: business blue.
 */
export const ACCENT_BLUE = "#1D4ED8";
export const ACCENT_BLUE_LIGHT = "#60A5FA";
export const ACCENT_BLUE_PALE = "#BFDBFE";

// Price history (verified vs Nasdaq daily data, Nov 2026).
// IPO $83 (Nov 18) -> open $111.50 -> day-one close $97.17 -> Nov 20 $88.91
// -> Nov 23 $87.64 -> Nov 24 $81.91 (below IPO price) -> Nov 25 low $73.85
// -> Nov 25 close $82.79 -> Nov 27 close $91.88 (+10.98%).
export const PRICE_POINTS = [
  { price: 83, label: "$83" },
  { price: 111.5, label: "$111.50" },
  { price: 97.17, label: "$97.17" },
  { price: 88.91, label: "$88.91" },
  { price: 87.64, label: "$87.64" },
  { price: 81.91, label: "$81.91" },
  { price: 73.85, label: "$73.85" },
] as const;

/**
 * BEAT 1 (0.00s - 5.00s): Asymmetric Editorial Hook ("$83 TO $73")
 * The fall itself is the betrayal visual: priced at $83, five days later $73.
 */
export const Beat1HookAnthropic: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "$83 TO $73" */}
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 190,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: ACCENT_BLUE,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        $83 TO $73
      </div>

      <div style={{ marginTop: 12 }}>
        <MaskedKineticLine
          words={["THE", "BIGGEST", "IPO", "IN"]}
          startFrame={5}
          staggerFrames={4}
          fontSize={96}
          color={PALETTE.ink}
          align="left"
        />
        <MaskedKineticLine
          words={["HISTORY"]}
          startFrame={21}
          staggerFrames={4}
          fontSize={96}
          color={PALETTE.ink}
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
          backgroundColor: PALETTE.ink,
          marginTop: 44,
          marginBottom: 44,
        }}
      />

      {/* Scale facts: $93.5B largest IPO ever, 1.1B shares */}
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 128,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          color: ACCENT_BLUE,
          opacity: interpolate(frame, [30, 44], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        $93.5B
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
          opacity: interpolate(frame, [36, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        The largest IPO in history. 1.1 billion shares sold.
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          fontWeight: 700,
          color: PALETTE.ink,
          opacity: interpolate(frame, [44, 58], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Priced at $83. Five days later, $73.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 2 + 3 (5.00s - 10.30s): IPO price -> Open -> Day-one close.
 * Single 2160px editorial canvas panning right at beat 3.
 * Zero cartoon icons, zero slide cuts.
 */
export const IpoAndOpenScene: React.FC<{
  beat2StartFrame: number;
  beat3StartFrame: number;
}> = ({ beat2StartFrame, beat3StartFrame }) => {
  const frame = useCurrentFrame();

  const f2 = Math.max(0, frame - beat2StartFrame);
  const f3 = Math.max(0, frame - beat3StartFrame);

  const panProgress = interpolate(
    frame,
    [beat3StartFrame - 4, beat3StartFrame + 14],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const panX = interpolate(panProgress, [0, 1], [0, -1080]);

  const driftY = interpolate(f2, [0, 180], [0, -14], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 2160,
          height: 1920,
          transform: `translate3d(${panX}px, ${driftY}px, 0)`,
        }}
      >
        {/* === LEFT STATION (x: 0..1080) Beat 2: IPO price $83 === */}
        <div
          style={{
            position: "absolute",
            left: 74,
            top: 295,
            width: 932,
          }}
        >
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 204,
              fontWeight: 800,
              lineHeight: 0.88,
              letterSpacing: "-0.02em",
              color: ACCENT_BLUE_LIGHT,
            }}
          >
            $83
          </div>
          <MaskedKineticLine
            words={["IPO", "PRICE"]}
            startFrame={beat2StartFrame + 4}
            staggerFrames={3}
            fontSize={118}
            color={PALETTE.white}
            align="left"
          />
          <div
            style={{
              marginTop: 22,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steelLight,
            }}
          >
            Anthropic priced above the $70 to $78 range. Nov 18, 2026.
          </div>
          <div
            style={{
              width: interpolate(f2, [8, 26], [0, 932], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              }),
              height: 5,
              backgroundColor: ACCENT_BLUE_LIGHT,
              marginTop: 52,
            }}
          />
        </div>

        {/* === RIGHT STATION (x: 1080..2160) Beat 3: Open + Day-one close === */}
        <div
          style={{
            position: "absolute",
            left: 1080 + 74,
            top: 295,
            width: 932,
          }}
        >
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 204,
              fontWeight: 800,
              lineHeight: 0.88,
              letterSpacing: "-0.02em",
              color: ACCENT_BLUE_LIGHT,
            }}
          >
            $111.50
          </div>
          <MaskedKineticLine
            words={["OPEN"]}
            startFrame={beat3StartFrame + 2}
            staggerFrames={3}
            fontSize={118}
            color={PALETTE.white}
            align="left"
          />
          <div
            style={{
              marginTop: 22,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steelLight,
            }}
          >
            Listed Nov 19 on Nasdaq. Ticker ANT.
          </div>

          {/* Day-one close row */}
          <div
            style={{
              marginTop: 56,
              display: "flex",
              alignItems: "baseline",
              gap: 28,
              opacity: interpolate(f3, [14, 26], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 120,
                fontWeight: 800,
                lineHeight: 0.9,
                color: PALETTE.white,
              }}
            >
              $97.17
            </span>
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 30,
                fontWeight: 700,
                color: PALETTE.steelLight,
              }}
            >
              Day-one close, +17%
            </span>
          </div>
          {/* Rising stub: 83 -> 111.50 -> 97.17 */}
          <svg
            viewBox="0 0 920 220"
            width="920"
            height="220"
            style={{ marginTop: 48 }}
          >
            <polyline
              points="40,180 460,30 880,110"
              fill="none"
              stroke={ACCENT_BLUE_LIGHT}
              strokeWidth="10"
              strokeLinejoin="round"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={
                1 -
                interpolate(f3, [4, 40], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.22, 1, 0.36, 1),
                })
              }
            />
            <text
              x="40"
              y="210"
              fill={PALETTE.steelLight}
              fontFamily={EDITORIAL_FONTS.sans}
              fontSize="26"
              fontWeight="700"
            >
              $83 IPO
            </text>
            <text
              x="460"
              y="210"
              textAnchor="middle"
              fill={PALETTE.steelLight}
              fontFamily={EDITORIAL_FONTS.sans}
              fontSize="26"
              fontWeight="700"
            >
              OPEN $111.50
            </text>
            <text
              x="880"
              y="210"
              textAnchor="end"
              fill={PALETTE.steelLight}
              fontFamily={EDITORIAL_FONTS.sans}
              fontSize="26"
              fontWeight="700"
            >
              CLOSE $97.17
            </text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Price chart geometry (viewBox 0 0 920 600) ---
// Y: $70 -> 540, $115 -> 60. X: 7 points, 60 + i * 133.33.
const CHART_Y = (price: number) => 540 - ((price - 70) / 45) * 480;
const CHART_X = (i: number) => 60 + i * (800 / 6);
const CHART_POINTS = PRICE_POINTS.map((p, i) => ({
  x: CHART_X(i),
  y: CHART_Y(p.price),
  price: p.price,
  label: p.label,
}));
const CHART_PATH = CHART_POINTS.map((p, i) =>
  i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`
).join(" ");
const SEG_LENGTHS = CHART_POINTS.slice(1).map((p, i) => {
  const q = CHART_POINTS[i];
  return Math.hypot(p.x - q.x, p.y - q.y);
});
const TOTAL_LENGTH = SEG_LENGTHS.reduce((a, b) => a + b, 0);
function pointOnChart(progress: number): { x: number; y: number } {
  const target = Math.max(0, Math.min(1, progress)) * TOTAL_LENGTH;
  let acc = 0;
  for (let i = 0; i < SEG_LENGTHS.length; i++) {
    if (target <= acc + SEG_LENGTHS[i] || i === SEG_LENGTHS.length - 1) {
      const segP = SEG_LENGTHS[i] === 0 ? 0 : (target - acc) / SEG_LENGTHS[i];
      const a = CHART_POINTS[i];
      const b = CHART_POINTS[i + 1];
      return {
        x: a.x + (b.x - a.x) * segP,
        y: a.y + (b.y - a.y) * segP,
      };
    }
    acc += SEG_LENGTHS[i];
  }
  const last = CHART_POINTS[CHART_POINTS.length - 1];
  return { x: last.x, y: last.y };
}

/**
 * BEATS 4-6 (10.30s - 17.70s): The slide. Full price chart drawn in sync
 * with the VO; the line crosses the dashed $83 IPO line exactly as
 * "Below the price" lands, and the scene inverts paper -> ink in place.
 */
export const PriceFallChartScene: React.FC<{
  beat4StartFrame: number;
  beat5StartFrame: number;
  beat6StartFrame: number;
}> = ({ beat4StartFrame, beat5StartFrame, beat6StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // In-place inversion: paper -> ink as the line crosses below $83 (beat 5)
  const invertP = interpolate(
    frame,
    [beat5StartFrame - 4, beat5StartFrame + 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.65, 0, 0.35, 1),
    }
  );

  // Chart draw progress, keyed to the VO words:
  // f4 rise (83->111.50->97.17) in 30f, then one segment per spoken price.
  const chartP = interpolate(
    frame,
    [
      beat4StartFrame,
      beat4StartFrame + 30,
      beat4StartFrame + 53,
      beat4StartFrame + 92,
      beat4StartFrame + 140,
      beat4StartFrame + 175,
    ],
    [0, 0.33, 0.5, 0.67, 0.83, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );
  const dot = pointOnChart(chartP);

  const inkCol = interpolateColors(
    invertP,
    [0, 1],
    [PALETTE.ink, PALETTE.white]
  );
  const subCol = interpolateColors(
    invertP,
    [0, 1],
    [PALETTE.steel, PALETTE.steelLight]
  );
  const lineCol = interpolateColors(
    invertP,
    [0, 1],
    [ACCENT_BLUE, ACCENT_BLUE_LIGHT]
  );
  const gridCol = interpolateColors(
    invertP,
    [0, 1],
    ["rgba(18,19,22,0.14)", "rgba(255,255,255,0.14)"]
  );
  const refCol = interpolateColors(
    invertP,
    [0, 1],
    [PALETTE.steel, PALETTE.steelLight]
  );

  // Low label pops when "Seventy-three at the low" lands (beat 6)
  const lowPop = spring({
    frame: Math.max(0, frame - beat6StartFrame),
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.7 },
  });
  const lowOp = interpolate(frame, [beat6StartFrame, beat6StartFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Per-point label visibility: label appears once the dot passes the point
  const labelOp = (pointIdx: number) => {
    const thresholds = [0.02, 0.18, 0.34, 0.51, 0.68, 0.84, 0.94];
    return interpolate(chartP, [thresholds[pointIdx], thresholds[pointIdx] + 0.04], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  return (
    <AbsoluteFill
      style={{
        paddingTop: 290,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["THEN", "THE", "SLIDE", "BEGAN"]}
        startFrame={beat4StartFrame}
        staggerFrames={3}
        fontSize={96}
        color={inkCol}
        align="left"
      />
      <div
        style={{
          marginTop: 12,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: subCol,
        }}
      >
        Five days of selling. One direction: down.
      </div>

      {/* Full price chart: IPO -> open -> close -> the fall to $73.85 */}
      <svg
        viewBox="0 0 920 600"
        width="920"
        height="600"
        style={{ marginTop: 40 }}
      >
        {/* Horizontal gridlines $70 / $90 / $110 */}
        {[70, 90, 110].map((v) => {
          const y = CHART_Y(v);
          return (
            <g key={v}>
              <line x1="64" y1={y} x2="880" y2={y} stroke={gridCol} strokeWidth="2" />
              <text
                x="56"
                y={y + 8}
                textAnchor="end"
                fill={subCol}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="22"
                fontWeight="700"
              >
                ${v}
              </text>
            </g>
          );
        })}

        {/* Dashed $83 IPO reference line */}
        <line
          x1="64"
          y1={CHART_Y(83)}
          x2="880"
          y2={CHART_Y(83)}
          stroke={refCol}
          strokeWidth="3"
          strokeDasharray="12 10"
        />
        <text
          x="880"
          y={CHART_Y(83) - 14}
          textAnchor="end"
          fill={refCol}
          fontFamily={EDITORIAL_FONTS.sans}
          fontSize="24"
          fontWeight="700"
        >
          $83 IPO PRICE
        </text>

        {/* Price line, drawn in sync with the VO */}
        <path
          d={CHART_PATH}
          fill="none"
          stroke={lineCol}
          strokeWidth="9"
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - chartP}
        />

        {/* Moving price dot at the line tip */}
        {chartP > 0.01 && (
          <g>
            <circle cx={dot.x} cy={dot.y} r="20" fill={lineCol} opacity="0.25" />
            <circle
              cx={dot.x}
              cy={dot.y}
              r="13"
              fill={lineCol}
              stroke={inkCol}
              strokeWidth="4"
            />
          </g>
        )}

        {/* Key price labels, revealed as the dot passes */}
        <text
          x={CHART_POINTS[0].x}
          y={CHART_POINTS[0].y - 22}
          fill={inkCol}
          fontFamily={EDITORIAL_FONTS.sans}
          fontSize="26"
          fontWeight="700"
          opacity={labelOp(0)}
        >
          $83
        </text>
        <text
          x={CHART_POINTS[1].x}
          y={CHART_POINTS[1].y - 22}
          textAnchor="middle"
          fill={inkCol}
          fontFamily={EDITORIAL_FONTS.sans}
          fontSize="26"
          fontWeight="700"
          opacity={labelOp(1)}
        >
          $111.50
        </text>
        <text
          x={CHART_POINTS[2].x}
          y={CHART_POINTS[2].y - 22}
          textAnchor="middle"
          fill={inkCol}
          fontFamily={EDITORIAL_FONTS.sans}
          fontSize="26"
          fontWeight="700"
          opacity={labelOp(2)}
        >
          $97.17
        </text>
        <text
          x={CHART_POINTS[6].x}
          y={CHART_POINTS[6].y - 24}
          textAnchor="end"
          fill={lineCol}
          fontFamily={EDITORIAL_FONTS.display}
          fontSize="44"
          fontWeight="800"
          opacity={labelOp(6)}
        >
          $73.85
        </text>
      </svg>

      {/* Low callout: pops when the low lands */}
      <div
        style={{
          marginTop: 28,
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 0.9,
          color: lineCol,
          opacity: lowOp,
          transform: `scale(${interpolate(lowPop, [0, 1], [1.18, 1])})`,
          transformOrigin: "left center",
        }}
      >
        11% BELOW THE IPO PRICE
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 28,
          color: subCol,
          opacity: lowOp,
        }}
      >
        Nov 25 intraday low. The stock closed that day at $82.79.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 7 + 8 (17.70s - 22.90s): The turn + CORE PAYOFF.
 * Solid business-blue flood: "+11% IN ONE SESSION", $91.88 at the close,
 * with the V-recovery stub (low $73.85 -> $82.79 -> $91.88).
 */
export const PayoffScene: React.FC<{
  beat7StartFrame: number;
  beat8StartFrame: number;
}> = ({ beat7StartFrame, beat8StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f8 = Math.max(0, frame - beat8StartFrame);

  const payoffSpring = spring({
    frame: Math.max(0, f8 - 2),
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.7 },
  });

  // Rebound stub draws across the payoff beat
  const reboundP = interpolate(f8, [6, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_BLUE,
        paddingTop: 360,
        paddingLeft: 80,
        paddingRight: 80,
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 280,
          fontWeight: 800,
          lineHeight: 0.85,
          letterSpacing: "-0.03em",
          color: PALETTE.white,
          transform: `scale(${interpolate(payoffSpring, [0, 1], [1.24, 1])})`,
          transformOrigin: "left center",
        }}
      >
        +11%
      </div>
      <div
        style={{
          width: interpolate(payoffSpring, [0, 1], [0, 880]),
          height: 6,
          backgroundColor: PALETTE.ink,
          marginTop: 34,
          marginBottom: 30,
        }}
      />
      <MaskedKineticLine
        words={["IN", "ONE", "SESSION"]}
        startFrame={beat8StartFrame + 5}
        staggerFrames={3}
        fontSize={106}
        color={PALETTE.white}
        align="left"
      />
      <div
        style={{
          marginTop: 26,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.paper,
          opacity: interpolate(f8, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Friday morning changed everything. $91.88 at the close.
      </div>

      {/* V-recovery stub: $73.85 low -> $82.79 -> $91.88 close */}
      <svg
        viewBox="0 0 920 260"
        width="920"
        height="260"
        style={{ marginTop: 56 }}
      >
        <polyline
          points="60,210 480,150 860,40"
          fill="none"
          stroke={PALETTE.white}
          strokeWidth="10"
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - reboundP}
        />
        <circle cx="60" cy="210" r="12" fill={PALETTE.ink} opacity={reboundP > 0.02 ? 1 : 0} />
        <circle cx="860" cy="40" r="12" fill={PALETTE.ink} opacity={reboundP > 0.9 ? 1 : 0} />
        <text
          x="60"
          y="248"
          fill={PALETTE.paper}
          fontFamily={EDITORIAL_FONTS.sans}
          fontSize="26"
          fontWeight="700"
          opacity={reboundP > 0.02 ? 1 : 0}
        >
          LOW $73.85
        </text>
        <text
          x="860"
          y="248"
          textAnchor="end"
          fill={PALETTE.white}
          fontFamily={EDITORIAL_FONTS.display}
          fontSize="40"
          fontWeight="800"
          opacity={reboundP > 0.9 ? 1 : 0}
        >
          $91.88
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * BEAT 9 (22.90s - 27.90s): Ark bought the dip + the honest context.
 * Three proportional bars: IPO $83 vs close $91.88 vs day-one $97.17.
 * Above the IPO price again — but still below day one.
 */
export const ArkAndContextScene: React.FC<{
  beat9StartFrame: number;
}> = ({ beat9StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f9 = Math.max(0, frame - beat9StartFrame);

  // Bars scale: $0-$100 -> 0-540px
  const barH = (price: number) => (price / 100) * 540;
  const ipoBar = spring({ frame: f9, fps, config: { damping: 16, stiffness: 220 } });
  const closeBar = spring({ frame: Math.max(0, f9 - 6), fps, config: { damping: 14, stiffness: 165, mass: 0.85 } });
  const dayOneBar = spring({ frame: Math.max(0, f9 - 12), fps, config: { damping: 14, stiffness: 165, mass: 0.85 } });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 290,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["ARK", "BOUGHT", "$26M"]}
        startFrame={beat9StartFrame}
        staggerFrames={3}
        fontSize={108}
        color={PALETTE.ink}
        accentWord="$26M"
        accentColor={ACCENT_BLUE}
        align="left"
      />
      <div
        style={{
          marginTop: 12,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
        }}
      >
        In the dip. Below the IPO price. Ark Invest bought more.
      </div>

      <div style={{ marginTop: 48 }}>
        <svg viewBox="0 0 920 700" width="920" height="700">
          {[0, 25, 50, 75, 100].map((v) => {
            const y = 640 - (v / 100) * 540;
            return (
              <g key={v}>
                <line x1="80" y1={y} x2="880" y2={y} stroke="rgba(18,19,22,0.14)" strokeWidth="2" />
                <text
                  x="64"
                  y={y + 8}
                  textAnchor="end"
                  fill={PALETTE.steel}
                  fontFamily={EDITORIAL_FONTS.sans}
                  fontSize="24"
                  fontWeight="700"
                >
                  ${v}
                </text>
              </g>
            );
          })}

          {/* IPO $83 */}
          <rect
            x="140"
            y={640 - barH(83) * ipoBar}
            width="180"
            height={barH(83) * ipoBar}
            fill={PALETTE.steel}
          />
          <text
            x="230"
            y={640 - barH(83) * ipoBar - 20}
            textAnchor="middle"
            fill={PALETTE.steel}
            fontFamily={EDITORIAL_FONTS.display}
            fontSize="52"
            fontWeight="800"
          >
            $83
          </text>
          <text x="230" y="694" textAnchor="middle" fill={PALETTE.steel} fontFamily={EDITORIAL_FONTS.sans} fontSize="26" fontWeight="700">
            IPO price
          </text>

          {/* Close $91.88 */}
          <rect
            x="380"
            y={640 - barH(91.88) * closeBar}
            width="180"
            height={barH(91.88) * closeBar}
            fill={ACCENT_BLUE}
          />
          <text
            x="470"
            y={640 - barH(91.88) * closeBar - 20}
            textAnchor="middle"
            fill={ACCENT_BLUE}
            fontFamily={EDITORIAL_FONTS.display}
            fontSize="52"
            fontWeight="800"
          >
            $91.88
          </text>
          <text x="470" y="694" textAnchor="middle" fill={PALETTE.ink} fontFamily={EDITORIAL_FONTS.sans} fontSize="26" fontWeight="700">
            Friday close
          </text>

          {/* Day-one close $97.17 */}
          <rect
            x="620"
            y={640 - barH(97.17) * dayOneBar}
            width="180"
            height={barH(97.17) * dayOneBar}
            fill={PALETTE.ink}
          />
          <text
            x="710"
            y={640 - barH(97.17) * dayOneBar - 20}
            textAnchor="middle"
            fill={PALETTE.ink}
            fontFamily={EDITORIAL_FONTS.display}
            fontSize="52"
            fontWeight="800"
          >
            $97.17
          </text>
          <text x="710" y="694" textAnchor="middle" fill={PALETTE.ink} fontFamily={EDITORIAL_FONTS.sans} fontSize="26" fontWeight="700">
            Day-one close
          </text>
        </svg>
      </div>

      <div
        style={{
          marginTop: 36,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          fontWeight: 700,
          color: PALETTE.ink,
          opacity: interpolate(f9, [30, 44], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Above the IPO price again. But still below day one.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 10 (27.90s - 30.47s): Full-Bleed Split Shutter verdict ("BUST" vs "BOUNCE").
 * Two stark edge-to-edge typographic slabs locking into place.
 */
export const Beat10Verdict: React.FC<{ startFrame: number }> = ({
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
    <AbsoluteFill style={{ justifyContent: "flex-start", paddingTop: 310 }}>
      {/* Top Full-Bleed Carbon Ink Slab: BUST */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: PALETTE.ink,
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
            fontSize: 214,
            fontWeight: 800,
            lineHeight: 0.88,
            color: PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          BUST
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.steelLight,
          }}
        >
          Below the IPO price for five days
        </div>
      </div>

      {/* Bottom Full-Bleed Business Blue Slab: BOUNCE */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: ACCENT_BLUE,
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
            fontSize: 214,
            fontWeight: 800,
            lineHeight: 0.88,
            color: PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          BOUNCE
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.paper,
          }}
        >
          Back above $83, up 11% in one session
        </div>
      </div>

      <div
        style={{
          marginTop: 52,
          paddingLeft: 80,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 32,
          fontWeight: 700,
          color: PALETTE.ink,
          opacity: promptOp,
        }}
      >
        Drop one word in the comments: BUST or BOUNCE.
      </div>
    </AbsoluteFill>
  );
};
