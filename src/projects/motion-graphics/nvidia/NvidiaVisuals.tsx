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
 * Nvidia: "Wall Street Gave Up on Nvidia. Then Nvidia Made $115.8 Billion"
 * Design Read: Wall Street quit on the stock in three days, then the numbers
 * answered. The target cut and the revenue beat ARE the story.
 * One thematic accent only: deep chip violet (tech, distinct from Anthropic
 * business blue, Fed green, Yuanchu teal).
 */
export const ACCENT_VIOLET = "#6D28D9";
export const ACCENT_VIOLET_LIGHT = "#A78BFA";
export const ACCENT_VIOLET_PALE = "#DDD6FE";

// Verified facts (Motley Fool Nov 11 2026, Benzinga analyst ratings via Webull,
// Tikr; see ~/workspace/atlas-of-the-globe/video-nvidia/script.md).
// Baird cut to Neutral Nov 11, target $500 to $200 (-60%). Ten banks downgraded
// Nov 11-13. Huang resigned Nov 12 after a board investigation; CFO Colette
// Kress interim CEO. Stock: Oct 6 close $239.24, Nov 18 close $150.96 (-37%).
// Q3 revenue $115.8B, up 103% YoY, reported Nov 17; outlook raised to ~75%
// from 70%. Prior quarter revenue $96.2B.

/**
 * BEAT 1 (0.00s - 2.64s): Asymmetric Editorial Hook ("$500 TO $200")
 * The target cut itself is the betrayal visual: Wall Street's verdict,
 * against a $115.8 billion quarter.
 */
export const Beat1HookNvidia: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "$500 TO $200" */}
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 168,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: ACCENT_VIOLET,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        $500 TO $200
      </div>

      <div style={{ marginTop: 12 }}>
        <MaskedKineticLine
          words={["NVIDIA", "MADE"]}
          startFrame={5}
          staggerFrames={4}
          fontSize={96}
          color={PALETTE.ink}
          align="left"
        />
        <MaskedKineticLine
          words={["ALMOST", "$116", "BILLION"]}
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

      {/* Scale facts: Q3 revenue $115.8B */}
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 128,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          color: ACCENT_VIOLET,
          opacity: interpolate(frame, [30, 44], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        $115.8B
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
        Third-quarter revenue. Reported Nov 17, 2026.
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
        Wall Street had just given up.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 2 (2.64s - 4.86s): CORE PAYOFF. Solid chip-violet flood:
 * "+103% IN ONE QUARTER", with the Q2 vs Q3 revenue bars as the anchor.
 */
export const PayoffScene: React.FC<{
  beat2StartFrame: number;
}> = ({ beat2StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f2 = Math.max(0, frame - beat2StartFrame);

  const payoffSpring = spring({
    frame: Math.max(0, f2 - 2),
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.7 },
  });

  const q3P = spring({
    frame: Math.max(0, f2 - 18),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });
  const q2P = spring({
    frame: Math.max(0, f2 - 30),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_VIOLET,
        paddingTop: 340,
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
        +103%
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
        words={["IN", "ONE", "QUARTER"]}
        startFrame={beat2StartFrame + 5}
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
          opacity: interpolate(f2, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Q3 revenue: $115.8 billion. Up one hundred three percent.
      </div>

      {/* Q3 vs Q2 revenue bars (proportional, verified) */}
      <div style={{ marginTop: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 640 * q3P,
              height: 64,
              backgroundColor: PALETTE.white,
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
                color: ACCENT_VIOLET,
                whiteSpace: "nowrap",
              }}
            >
              Q3 $115.8B
            </span>
          </div>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.paper,
              whiteSpace: "nowrap",
            }}
          >
            This quarter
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
              width: 532 * q2P,
              height: 64,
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
                fontSize: 44,
                fontWeight: 800,
                color: PALETTE.white,
                whiteSpace: "nowrap",
              }}
            >
              Q2 $96.2B
            </span>
          </div>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.paper,
              whiteSpace: "nowrap",
            }}
          >
            Prior quarter
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Four biggest target cuts, from the Benzinga analyst ratings table.
const BANK_CUTS = [
  { bank: "EVERCORE", cut: "$465 TO $186" },
  { bank: "BERNSTEIN", cut: "$400 TO $200" },
  { bank: "MELIUS", cut: "$315 TO $185" },
  { bank: "TRUIST", cut: "$346 TO $174" },
] as const;

/**
 * BEATS 3-5 (4.86s - 12.92s): Wall Street gave up. Ten banks in three days.
 * Single 2160px editorial canvas panning right at beat 5 (Baird).
 * Zero cartoon icons, zero slide cuts.
 */
export const DowngradeScene: React.FC<{
  beat3StartFrame: number;
  beat4StartFrame: number;
  beat5StartFrame: number;
}> = ({ beat3StartFrame, beat4StartFrame, beat5StartFrame }) => {
  const frame = useCurrentFrame();

  const f3 = Math.max(0, frame - beat3StartFrame);
  const f4 = Math.max(0, frame - beat4StartFrame);
  const f5 = Math.max(0, frame - beat5StartFrame);

  const panProgress = interpolate(
    frame,
    [beat5StartFrame - 4, beat5StartFrame + 14],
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

  // Baird target-cut stub: $500 (top left) falls to $200 (bottom right).
  const bairdP = interpolate(f5, [4, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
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
        {/* === LEFT STATION (x: 0..1080) Beats 3+4: Wall Street gave up === */}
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
              color: ACCENT_VIOLET,
            }}
          >
            10 BANKS
          </div>
          <MaskedKineticLine
            words={["IN", "THREE", "DAYS"]}
            startFrame={beat4StartFrame + 2}
            staggerFrames={3}
            fontSize={118}
            color={PALETTE.ink}
            align="left"
          />
          <div
            style={{
              marginTop: 22,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
            }}
          >
            Wall Street gave up. Nov 11 to 13, 2026.
          </div>
          <div
            style={{
              width: interpolate(f3, [8, 26], [0, 932], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              }),
              height: 5,
              backgroundColor: ACCENT_VIOLET,
              marginTop: 52,
            }}
          />

          {/* Four biggest target cuts (verified, Benzinga table) */}
          <div style={{ marginTop: 40 }}>
            {BANK_CUTS.map((row, i) => (
              <div
                key={row.bank}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  paddingTop: 18,
                  paddingBottom: 18,
                  borderBottom: "2px solid rgba(18,19,22,0.14)",
                  opacity: interpolate(f4, [20 + i * 8, 32 + i * 8], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span
                  style={{
                    fontFamily: EDITORIAL_FONTS.sans,
                    fontSize: 30,
                    fontWeight: 700,
                    color: PALETTE.ink,
                  }}
                >
                  {row.bank}
                </span>
                <span
                  style={{
                    fontFamily: EDITORIAL_FONTS.display,
                    fontSize: 36,
                    fontWeight: 800,
                    color: ACCENT_VIOLET,
                  }}
                >
                  {row.cut}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* === RIGHT STATION (x: 1080..2160) Beat 5: Baird slashed 60% === */}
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
              color: ACCENT_VIOLET,
            }}
          >
            BAIRD
          </div>
          <MaskedKineticLine
            words={["SLASHED", "60%"]}
            startFrame={beat5StartFrame + 2}
            staggerFrames={3}
            fontSize={118}
            color={PALETTE.ink}
            align="left"
          />
          <div
            style={{
              marginTop: 22,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
            }}
          >
            Cut to Neutral from Outperform. Nov 11, 2026.
          </div>

          {/* Target-cut stub: $500 falls to $200 */}
          <svg
            viewBox="0 0 920 220"
            width="920"
            height="220"
            style={{ marginTop: 48 }}
          >
            <polyline
              points="40,42 880,178"
              fill="none"
              stroke={ACCENT_VIOLET}
              strokeWidth="10"
              strokeLinejoin="round"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - bairdP}
            />
            <text
              x="40"
              y="30"
              fill={PALETTE.ink}
              fontFamily={EDITORIAL_FONTS.display}
              fontSize="44"
              fontWeight="800"
            >
              $500
            </text>
            <text
              x="880"
              y="212"
              textAnchor="end"
              fill={ACCENT_VIOLET}
              fontFamily={EDITORIAL_FONTS.display}
              fontSize="44"
              fontWeight="800"
            >
              $200
            </text>
          </svg>
          <div
            style={{
              marginTop: 28,
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 120,
              fontWeight: 800,
              lineHeight: 0.9,
              color: ACCENT_VIOLET,
              opacity: interpolate(f5, [30, 44], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            -60%
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.ink,
              opacity: interpolate(f5, [38, 52], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Sixty percent of the target, gone in one call.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 6-8 (12.92s - 21.18s): The reason was not demand. The reason was
 * leadership. Single 2160px editorial canvas on ink, panning right at beat 7.
 */
export const DemandLeadershipScene: React.FC<{
  beat6StartFrame: number;
  beat7StartFrame: number;
  beat8StartFrame: number;
}> = ({ beat6StartFrame, beat7StartFrame, beat8StartFrame }) => {
  const frame = useCurrentFrame();

  const f6 = Math.max(0, frame - beat6StartFrame);
  const f7 = Math.max(0, frame - beat7StartFrame);
  const f8 = Math.max(0, frame - beat8StartFrame);

  const panProgress = interpolate(
    frame,
    [beat7StartFrame - 4, beat7StartFrame + 14],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const panX = interpolate(panProgress, [0, 1], [0, -1080]);

  const driftY = interpolate(f6, [0, 180], [0, -14], {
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
        {/* === LEFT STATION (x: 0..1080) Beat 6: Not demand === */}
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
              color: ACCENT_VIOLET_LIGHT,
            }}
          >
            NOT
          </div>
          <MaskedKineticLine
            words={["DEMAND"]}
            startFrame={beat6StartFrame + 4}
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
            The reason was not demand.
          </div>
          <div
            style={{
              width: interpolate(f6, [8, 26], [0, 932], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              }),
              height: 5,
              backgroundColor: ACCENT_VIOLET_LIGHT,
              marginTop: 52,
            }}
          />
          <div
            style={{
              marginTop: 40,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.25,
              color: PALETTE.white,
              opacity: interpolate(f6, [30, 44], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Demand still beats supply.
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steelLight,
              opacity: interpolate(f6, [38, 52], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Lead times for the newest chips remain stretched. Baird&rsquo;s own
            analyst said so.
          </div>
        </div>

        {/* === RIGHT STATION (x: 1080..2160) Beats 7+8: Leadership === */}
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
              color: ACCENT_VIOLET_LIGHT,
            }}
          >
            LEADERSHIP
          </div>
          <MaskedKineticLine
            words={["HUANG", "RESIGNED"]}
            startFrame={beat8StartFrame + 2}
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
            The reason was leadership.
          </div>
          <div
            style={{
              marginTop: 56,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.25,
              color: PALETTE.white,
              opacity: interpolate(f7, [14, 26], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Jensen Huang resigned Nov 12, 2026.
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steelLight,
              opacity: interpolate(f8, [10, 22], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            After a board investigation.
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steelLight,
              opacity: interpolate(f8, [18, 30], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            CFO Colette Kress, interim CEO.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Stock slide geometry (viewBox 0 0 920 470) ---
// Two verified points only: Oct 6 close $239.24, Nov 18 close $150.96 (-37%).
// Y: $130 -> 400, $250 -> 60. X: Oct 6 -> 60, Nov 18 -> 860.
const SLIDE_Y = (price: number) => 400 - ((price - 130) / 120) * 340;
const SLIDE_START = { x: 60, y: SLIDE_Y(239.24) };
const SLIDE_END = { x: 860, y: SLIDE_Y(150.96) };

/**
 * BEAT 9 (21.18s - 24.66s): The stock had already fallen 37 percent.
 * A single honest line from the October high to the November close.
 * The scene inverts paper to ink in place as the 37 percent lands (f659).
 */
export const SlideChartScene: React.FC<{
  beat9StartFrame: number;
  invertFrame: number;
}> = ({ beat9StartFrame, invertFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f9 = Math.max(0, frame - beat9StartFrame);

  // In-place inversion: paper to ink as "fallen thirty-seven percent" lands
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
  const lineCol = interpolateColors(invertP, [0, 1], [ACCENT_VIOLET, ACCENT_VIOLET_LIGHT]);
  const gridCol = interpolateColors(
    invertP,
    [0, 1],
    ["rgba(18,19,22,0.14)", "rgba(255,255,255,0.14)"]
  );

  // Line draws as "fallen thirty-seven percent" is spoken (f9+24 to f9+54)
  const drawP = interpolate(f9, [20, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const endOp = interpolate(f9, [52, 62], [0, 1], {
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
        words={["THE", "STOCK", "HAD"]}
        startFrame={beat9StartFrame}
        staggerFrames={3}
        fontSize={96}
        color={inkCol}
        align="left"
      />
      <MaskedKineticLine
        words={["ALREADY", "FALLEN"]}
        startFrame={beat9StartFrame + 9}
        staggerFrames={3}
        fontSize={96}
        color={inkCol}
        accentWord="FALLEN"
        accentColor={ACCENT_VIOLET}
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
        From its October high. Oct 6 to Nov 18, 2026.
      </div>

      {/* Stock slide line: $239.24 to $150.96 */}
      <svg viewBox="0 0 920 470" width="920" height="470" style={{ marginTop: 28 }}>
        {[150, 200, 250].map((v) => {
          const y = SLIDE_Y(v);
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
        <polyline
          points={`${SLIDE_START.x},${SLIDE_START.y} ${SLIDE_END.x},${SLIDE_END.y}`}
          fill="none"
          stroke={lineCol}
          strokeWidth="10"
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - drawP}
        />
        <circle cx={SLIDE_START.x} cy={SLIDE_START.y} r="10" fill={lineCol} />
        <circle
          cx={SLIDE_END.x}
          cy={SLIDE_END.y}
          r="10"
          fill={lineCol}
          opacity={endOp}
        />
        <text
          x={SLIDE_START.x + 8}
          y={SLIDE_START.y - 22}
          fill={inkCol}
          fontFamily={EDITORIAL_FONTS.display}
          fontSize="44"
          fontWeight="800"
        >
          $239.24
        </text>
        <text
          x={SLIDE_START.x + 8}
          y={SLIDE_START.y + 52}
          fill={subCol}
          fontFamily={EDITORIAL_FONTS.sans}
          fontSize="26"
          fontWeight="700"
        >
          OCT 6
        </text>
        <text
          x={SLIDE_END.x - 8}
          y={SLIDE_END.y + 58}
          textAnchor="end"
          fill={inkCol}
          fontFamily={EDITORIAL_FONTS.display}
          fontSize="44"
          fontWeight="800"
          opacity={endOp}
        >
          $150.96
        </text>
        <text
          x={SLIDE_END.x - 8}
          y={SLIDE_END.y + 92}
          textAnchor="end"
          fill={subCol}
          fontFamily={EDITORIAL_FONTS.sans}
          fontSize="26"
          fontWeight="700"
          opacity={endOp}
        >
          NOV 18
        </text>
      </svg>

      {/* -37% payoff number */}
      <div
        style={{
          marginTop: 20,
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 150,
          fontWeight: 800,
          lineHeight: 0.9,
          color: lineCol,
          opacity: endOp,
        }}
      >
        -37%
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 10-11 (24.66s - 28.92s): Yet Nvidia raised its outlook.
 * The downgrades came first. The numbers came second.
 * Outlook bars: 70% old vs 75% new growth outlook (verified).
 */
export const OutlookScene: React.FC<{
  beat10StartFrame: number;
  beat11StartFrame: number;
}> = ({ beat10StartFrame, beat11StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f10 = Math.max(0, frame - beat10StartFrame);
  const f11 = Math.max(0, frame - beat11StartFrame);

  const newP = spring({
    frame: Math.max(0, f10 - 8),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });
  const oldP = spring({
    frame: Math.max(0, f10 - 20),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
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
        words={["OUTLOOK", "RAISED"]}
        startFrame={beat10StartFrame}
        staggerFrames={3}
        fontSize={108}
        color={PALETTE.ink}
        accentWord="RAISED"
        accentColor={ACCENT_VIOLET}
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
        Yet Nvidia raised its outlook. Nov 17, 2026.
      </div>

      {/* Growth outlook bars: 70% old vs 75% new */}
      <div style={{ marginTop: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 640 * newP,
              height: 72,
              backgroundColor: ACCENT_VIOLET,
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
              75% NEW OUTLOOK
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
            Growth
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
              width: 597 * oldP,
              height: 72,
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
                fontSize: 46,
                fontWeight: 800,
                color: PALETTE.white,
                whiteSpace: "nowrap",
              }}
            >
              70% OLD OUTLOOK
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
            Before
          </span>
        </div>
      </div>

      {/* Vindication lines */}
      <div style={{ marginTop: 64 }}>
        <MaskedKineticLine
          words={["DOWNGRADES", "CAME", "FIRST"]}
          startFrame={beat11StartFrame}
          staggerFrames={3}
          fontSize={96}
          color={PALETTE.ink}
          accentWord="FIRST"
          accentColor={ACCENT_VIOLET}
          align="left"
        />
        <MaskedKineticLine
          words={["NUMBERS", "CAME", "SECOND"]}
          startFrame={beat11StartFrame + 12}
          staggerFrames={3}
          fontSize={96}
          color={PALETTE.ink}
          accentWord="SECOND"
          accentColor={ACCENT_VIOLET}
          align="left"
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 12 (28.92s - 31.95s): Full-Bleed Split Shutter verdict ("DUMP" vs "DEAL").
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
      {/* Top Full-Bleed Carbon Ink Slab: DUMP */}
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
          DUMP
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.steelLight,
          }}
        >
          Ten banks downgraded the stock.
        </div>
      </div>

      {/* Bottom Full-Bleed Chip Violet Slab: DEAL */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: ACCENT_VIOLET,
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
          DEAL
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.paper,
          }}
        >
          Then revenue rose 103 percent.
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
        Drop one word in the comments: DUMP or DEAL.
      </div>
    </AbsoluteFill>
  );
};
