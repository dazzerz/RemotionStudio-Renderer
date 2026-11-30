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
 * Fed: "One Fed Governor Wants a 50-Point December Hike"
 * Design Read: a central bank that paused, then its own minutes revealed the
 * hawkish turn. The choice is 25 or 50, and the decision lands December 9.
 * The rate chart and the vote split ARE the story. One thematic accent only:
 * deep Fed green (money / economy).
 */
export const ACCENT_GREEN = "#166534";
export const ACCENT_GREEN_LIGHT = "#22C55E";
export const ACCENT_GREEN_PALE = "#BBF7D0";

// Verified facts (FOMC minutes Oct 27-28 2026, BLS Oct CPI, Waller Nov 10 + 18).
// Rates HELD 3.75-4.00%, vote 10-2 (Cook + Hammack dissented for +25).
// Core CPI +0.3% MoM for Aug, Sep, Oct (third month in a row) = 3.6% annualised.
// Target 2%. Markets price ~90-95% odds of 25 bps, ~5% for 50 bps.
// A 50 bp move lifts the range to 4.25-4.50%. Decision Dec 9, 2026.

/**
 * BEAT 1 (0.00s - 2.14s): Asymmetric Editorial Hook ("50 OR 25")
 * The choice itself is the betrayal visual: markets expect 25, Waller wants 50.
 */
export const Beat1HookFed: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "50 OR 25" */}
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 190,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: ACCENT_GREEN,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        50 OR 25
      </div>

      <div style={{ marginTop: 12 }}>
        <MaskedKineticLine
          words={["THE", "FED", "PAUSED", "IN"]}
          startFrame={5}
          staggerFrames={4}
          fontSize={96}
          color={PALETTE.ink}
          align="left"
        />
        <MaskedKineticLine
          words={["OCTOBER"]}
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

      {/* Scale facts: the held range, 3.75% to 4.00% */}
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 128,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          color: ACCENT_GREEN,
          opacity: interpolate(frame, [30, 44], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        3.75% TO 4.00%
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
        Rates held at the October meeting. Oct 27-28, 2026.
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
        Then the minutes told another story.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 3 + 4 (3.76s - 7.28s): The minutes -> One governor wants a shock move.
 * Single 2160px editorial canvas panning right at beat 4.
 * Zero cartoon icons, zero slide cuts.
 */
export const MinutesScene: React.FC<{
  beat3StartFrame: number;
  beat4StartFrame: number;
}> = ({ beat3StartFrame, beat4StartFrame }) => {
  const frame = useCurrentFrame();

  const f3 = Math.max(0, frame - beat3StartFrame);
  const f4 = Math.max(0, frame - beat4StartFrame);

  const panProgress = interpolate(
    frame,
    [beat4StartFrame - 4, beat4StartFrame + 14],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const panX = interpolate(panProgress, [0, 1], [0, -1080]);

  const driftY = interpolate(f3, [0, 180], [0, -14], {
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
        {/* === LEFT STATION (x: 0..1080) Beat 3: The minutes === */}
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
              color: ACCENT_GREEN_LIGHT,
            }}
          >
            MINUTES
          </div>
          <MaskedKineticLine
            words={["TELL", "ANOTHER", "STORY"]}
            startFrame={beat3StartFrame + 4}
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
            FOMC minutes, released Nov 18, 2026.
          </div>
          <div
            style={{
              width: interpolate(f3, [8, 26], [0, 932], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              }),
              height: 5,
              backgroundColor: ACCENT_GREEN_LIGHT,
              marginTop: 52,
            }}
          />
          <div
            style={{
              marginTop: 40,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.white,
              opacity: interpolate(f3, [30, 44], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Almost every official wants more hikes.
          </div>
        </div>

        {/* === RIGHT STATION (x: 1080..2160) Beat 4: One governor === */}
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
              color: ACCENT_GREEN_LIGHT,
            }}
          >
            1 GOVERNOR
          </div>
          <MaskedKineticLine
            words={["SHOCK", "MOVE"]}
            startFrame={beat4StartFrame + 2}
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
            Governor Christopher Waller, Nov 10, 2026.
          </div>

          {/* Waller quote row */}
          <div
            style={{
              marginTop: 56,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.25,
              color: PALETTE.white,
              opacity: interpolate(f4, [14, 26], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            &ldquo;You might need to, like, shock people.&rdquo;
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              color: PALETTE.steelLight,
              opacity: interpolate(f4, [20, 32], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            His word for a 50-point December hike.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 5 (7.28s - 9.66s): CORE PAYOFF. Solid Fed-green flood:
 * "50 BASIS POINTS IN DECEMBER", with the range lift as the honest anchor.
 */
export const PayoffScene: React.FC<{
  beat5StartFrame: number;
}> = ({ beat5StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f5 = Math.max(0, frame - beat5StartFrame);

  const payoffSpring = spring({
    frame: Math.max(0, f5 - 2),
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_GREEN,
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
        50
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
        words={["BASIS", "POINTS"]}
        startFrame={beat5StartFrame + 5}
        staggerFrames={3}
        fontSize={106}
        color={PALETTE.white}
        align="left"
      />
      <MaskedKineticLine
        words={["IN", "DECEMBER"]}
        startFrame={beat5StartFrame + 11}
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
          opacity: interpolate(f5, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Waller: a 50-point hike &ldquo;should be considered&rdquo; in December.
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          fontWeight: 700,
          color: PALETTE.white,
          opacity: interpolate(f5, [18, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        50 points lifts the range to 4.25% to 4.50%.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 6 + 7 (9.66s - 16.42s): Almost every official wants more hikes.
 * The 10-2 vote split as a 12-segment bar: 10 voted to hold, 2 wanted a hike.
 */
export const VoteScene: React.FC<{
  beat6StartFrame: number;
  beat7StartFrame: number;
}> = ({ beat6StartFrame, beat7StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f6 = Math.max(0, frame - beat6StartFrame);
  const f7 = Math.max(0, frame - beat7StartFrame);

  const segP = (i: number) =>
    spring({
      frame: Math.max(0, f7 - i * 2),
      fps,
      config: { damping: 16, stiffness: 220 },
    });

  const voteOp = interpolate(f7, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 290,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["ALMOST", "EVERY", "OFFICIAL"]}
        startFrame={beat6StartFrame}
        staggerFrames={3}
        fontSize={96}
        color={PALETTE.ink}
        align="left"
      />
      <MaskedKineticLine
        words={["WANTS", "MORE", "HIKES"]}
        startFrame={beat6StartFrame + 9}
        staggerFrames={3}
        fontSize={96}
        color={PALETTE.ink}
        accentWord="HIKES"
        accentColor={ACCENT_GREEN}
        align="left"
      />
      <div
        style={{
          marginTop: 14,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 32,
          fontWeight: 700,
          color: ACCENT_GREEN,
          opacity: interpolate(f6, [30, 42], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Not cuts. Hikes.
      </div>

      {/* 10-2 vote split: 12 segments */}
      <div
        style={{
          marginTop: 56,
          opacity: voteOp,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 70,
                height: 150,
                backgroundColor: i < 10 ? PALETTE.ink : ACCENT_GREEN,
                transform: `scaleY(${segP(i)})`,
                transformOrigin: "bottom",
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 16,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          <span style={{ color: PALETTE.ink }}>10 voted to hold</span>
          <span style={{ color: ACCENT_GREEN }}>2 wanted a hike then</span>
        </div>
      </div>

      <div
        style={{
          marginTop: 40,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
          opacity: interpolate(f7, [34, 48], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Cook and Hammack dissented, preferring +25 in October.
      </div>
    </AbsoluteFill>
  );
};

// --- CPI chart geometry (viewBox 0 0 920 470) ---
// Monthly bars: Aug/Sep/Oct, all 0.3% (scale 0-0.4% -> 0-300px).
// Baseline y=400, bar height 225 for 0.3%.
const CPI_MONTHS = [
  { label: "AUG", value: 0.3 },
  { label: "SEP", value: 0.3 },
  { label: "OCT", value: 0.3 },
] as const;
const CPI_BAR_H = (v: number) => (v / 0.4) * 300;

/**
 * BEAT 8 (16.42s - 24.00s): Inflation printed 0.3% again, three months in a
 * row. Three equal monthly bars, then the annualised 3.6% vs the 2% target.
 * The scene inverts paper -> ink in place as the 3.6% bar lands (f609).
 */
export const InflationChartScene: React.FC<{
  beat8StartFrame: number;
  invertFrame: number;
}> = ({ beat8StartFrame, invertFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f8 = Math.max(0, frame - beat8StartFrame);

  // In-place inversion: paper -> ink as "That is 3.6 percent a year" lands
  const invertP = interpolate(
    frame,
    [invertFrame - 4, invertFrame + 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.65, 0, 0.35, 1),
    }
  );

  const inkCol = interpolateColors(invertP, [0, 1], [PALETTE.ink, PALETTE.white]);
  const subCol = interpolateColors(invertP, [0, 1], [PALETTE.steel, PALETTE.steelLight]);
  const lineCol = interpolateColors(invertP, [0, 1], [ACCENT_GREEN, ACCENT_GREEN_LIGHT]);
  const gridCol = interpolateColors(
    invertP,
    [0, 1],
    ["rgba(18,19,22,0.14)", "rgba(255,255,255,0.14)"]
  );

  // Monthly bars grow one per spoken month
  const barP = (i: number) =>
    spring({
      frame: Math.max(0, f8 - 10 - i * 14),
      fps,
      config: { damping: 14, stiffness: 200, mass: 0.8 },
    });

  // Annualised bars grow when "3.6 percent a year" lands (~f8+112)
  const annP = spring({
    frame: Math.max(0, f8 - 112),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });
  const tgtP = spring({
    frame: Math.max(0, f8 - 126),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });
  const annOp = interpolate(f8, [112, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 290,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["INFLATION", "PRINTED", "0.3%"]}
        startFrame={beat8StartFrame}
        staggerFrames={3}
        fontSize={96}
        color={inkCol}
        accentWord="0.3%"
        accentColor={ACCENT_GREEN}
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
        Core CPI, month on month. Three months in a row.
      </div>

      {/* Monthly bars: Aug / Sep / Oct, all 0.3% */}
      <svg viewBox="0 0 920 470" width="920" height="470" style={{ marginTop: 28 }}>
        {[0, 0.1, 0.2, 0.3, 0.4].map((v) => {
          const y = 400 - (v / 0.4) * 300;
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
                {v.toFixed(1)}%
              </text>
            </g>
          );
        })}
        {CPI_MONTHS.map((m, i) => {
          const x = 140 + i * 260;
          const h = CPI_BAR_H(m.value) * barP(i);
          return (
            <g key={m.label}>
              <rect x={x} y={400 - h} width="160" height={h} fill={lineCol} />
              <text
                x={x + 80}
                y={400 - CPI_BAR_H(m.value) - 18}
                textAnchor="middle"
                fill={inkCol}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="48"
                fontWeight="800"
                opacity={barP(i)}
              >
                0.3%
              </text>
              <text
                x={x + 80}
                y={436}
                textAnchor="middle"
                fill={subCol}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="26"
                fontWeight="700"
              >
                {m.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Annualised 3.6% vs 2% target (horizontal bars) */}
      <div style={{ marginTop: 26, opacity: annOp }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 640 * annP,
              height: 64,
              backgroundColor: lineCol,
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 44,
                fontWeight: 800,
                color: PALETTE.white,
                whiteSpace: "nowrap",
              }}
            >
              3.6% A YEAR
            </span>
          </div>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: subCol,
              whiteSpace: "nowrap",
            }}
          >
            Annualised
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginTop: 14,
          }}
        >
          <div
            style={{
              width: 355 * tgtP,
              height: 64,
              backgroundColor: PALETTE.steel,
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 44,
                fontWeight: 800,
                color: PALETTE.white,
                whiteSpace: "nowrap",
              }}
            >
              2% TARGET
            </span>
          </div>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: subCol,
              whiteSpace: "nowrap",
            }}
          >
            The Fed&rsquo;s goal
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 9-11 (24.00s - 30.28s): Or a promise of January. Markets price 25.
 * Waller wants 50. The decision lands December 9.
 * Market odds as two proportional bars: ~95% for 25, ~5% for 50.
 */
export const MarketsScene: React.FC<{
  beat9StartFrame: number;
  beat10StartFrame: number;
  beat11StartFrame: number;
}> = ({ beat9StartFrame, beat10StartFrame, beat11StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f10 = Math.max(0, frame - beat10StartFrame);
  const f11 = Math.max(0, frame - beat11StartFrame);

  const odds25 = spring({
    frame: Math.max(0, f10 - 4),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });
  const odds50 = spring({
    frame: Math.max(0, f10 - 16),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });
  const decOp = interpolate(f11, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 290,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["MARKETS", "PRICE", "25"]}
        startFrame={beat10StartFrame}
        staggerFrames={3}
        fontSize={108}
        color={PALETTE.ink}
        accentWord="25"
        accentColor={ACCENT_GREEN}
        align="left"
      />
      <MaskedKineticLine
        words={["WALLER", "WANTS", "50"]}
        startFrame={beat10StartFrame + 12}
        staggerFrames={3}
        fontSize={108}
        color={PALETTE.ink}
        accentWord="50"
        accentColor={ACCENT_GREEN}
        align="left"
      />
      <div
        style={{
          marginTop: 14,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
        }}
      >
        Or a promise of January. Two paths, one meeting.
      </div>

      {/* Market odds bars */}
      <div style={{ marginTop: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 760 * odds25,
              height: 72,
              backgroundColor: PALETTE.ink,
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 46,
                fontWeight: 800,
                color: PALETTE.white,
                whiteSpace: "nowrap",
              }}
            >
              25 BPS: ~95%
            </span>
          </div>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.steel,
              whiteSpace: "nowrap",
            }}
          >
            Markets
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginTop: 16,
          }}
        >
          <div
            style={{
              width: 760 * odds50,
              height: 72,
              backgroundColor: ACCENT_GREEN,
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              minWidth: 150,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 46,
                fontWeight: 800,
                color: PALETTE.white,
                whiteSpace: "nowrap",
              }}
            >
              50 BPS
            </span>
          </div>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.steel,
              whiteSpace: "nowrap",
            }}
          >
            ~5% odds
          </span>
        </div>
      </div>

      {/* Decision countdown */}
      <div
        style={{
          marginTop: 56,
          opacity: decOp,
          transform: `translateY(${interpolate(decOp, [0, 1], [24, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 0.9,
            color: ACCENT_GREEN,
          }}
        >
          DECEMBER 9
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.ink,
          }}
        >
          The decision lands. FOMC meeting Dec 8-9, 2026.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 12 (30.28s - 32.95s): Full-Bleed Split Shutter verdict ("25" vs "50").
 * Two stark edge-to-edge typographic slabs locking into place.
 */
export const Beat12Verdict: React.FC<{ startFrame: number }> = ({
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
      {/* Top Full-Bleed Carbon Ink Slab: 25 */}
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
          25
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.steelLight,
          }}
        >
          What markets expect in December
        </div>
      </div>

      {/* Bottom Full-Bleed Fed Green Slab: 50 */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: ACCENT_GREEN,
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
          50
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.paper,
          }}
        >
          What Waller wants in December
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
        Drop one number in the comments: 25 or 50.
      </div>
    </AbsoluteFill>
  );
};
