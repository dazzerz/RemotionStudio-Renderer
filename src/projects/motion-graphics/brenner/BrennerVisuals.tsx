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
 * Brenner: "A 2,600-Ton Machine Just Finished Europe's Longest Tunnel"
 * Design Read: a 2,600-ton machine bored through solid rock under the
 * Alps, because the longest tunnel on Earth is a hole, not a tower.
 * The cross-section cutaway and the 64 km number ARE the story.
 * One thematic accent only: alpine slate (rock and steel, distinct from
 * Anthropic business blue, Fed green, Yuanchu teal, Nvidia violet,
 * NASA amber, Stocks gold).
 */
export const ACCENT_SLATE = "#355070";
export const ACCENT_SLATE_LIGHT = "#7C9CBF";
export const ACCENT_SLATE_PALE = "#DCE8F2";

// Verified facts (Herrenknecht press release Nov 24 2026, International
// Railway Journal, Tunnels & Tunnelling, Tunnelling Journal; see
// ~/workspace/atlas-of-the-globe/video-brenner/script.md).
// TBM Olga broke through Nov 24 2026, eastern main tunnel, Lot H53
// Pfons-Brenner, Austrian side. Olga: 2,600-tonne double-shield TBM,
// 183 m long, 10.33 m cutterhead, bored 7.6 km, peak over 600 m/month.
// Wilma finished the western main tunnel Aug 25 2026 (7.45 km).
// Eight Herrenknecht TBMs excavated approx. 90 km total. Base tunnel
// 55 km; with the Innsbruck bypass a 64 km underground rail link, the
// world's longest. Trains up to 250 km/h; Innsbruck-Fortezza 80 min
// down to 25 min. Opening delayed 2032 to 2034 (announced Oct 20 2026);
// forecast cost up from 10.5B euros to 11.7B euros.

/**
 * BEAT 1 (0.00s - 2.14s): Asymmetric Editorial Hook ("64 KM UNDER THE ALPS")
 * The opening text is the hero; the stopped machine is the evidence.
 */
export const Beat1HookBrenner: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "64 KM UNDER THE ALPS" */}
      <MaskedKineticLine
        words={["64", "KM", "UNDER", "THE"]}
        startFrame={0}
        staggerFrames={3}
        fontSize={118}
        color={ACCENT_SLATE}
        align="left"
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 218,
          fontWeight: 800,
          lineHeight: 0.85,
          letterSpacing: "-0.03em",
          color: PALETTE.ink,
          transform: `scale(${interpolate(heroSpring, [0, 1], [1.24, 1])})`,
          transformOrigin: "left center",
        }}
      >
        ALPS
      </div>
      <div
        style={{
          width: interpolate(heroSpring, [0, 1], [0, 880]),
          height: 6,
          backgroundColor: ACCENT_SLATE,
          marginTop: 34,
          marginBottom: 30,
        }}
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
          opacity: interpolate(frame, [8, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Under the Alps, a machine just stopped.
      </div>
    </AbsoluteFill>
  );
};

/**
 * Animated comparison bar. The value label sits OUTSIDE the animated fill
 * (Fed bar-overflow defect: text inside a narrowing bar collides with the
 * side label). The fill div contains colour only and has overflow hidden.
 */
const BarRow: React.FC<{
  label: string;
  value: string;
  pct: number;
  color: string;
  trackColor: string;
  labelColor: string;
  valueColor: string;
  startFrame: number;
  delayFrames?: number;
}> = ({
  label,
  value,
  pct,
  color,
  trackColor,
  labelColor,
  valueColor,
  startFrame,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - (startFrame + delayFrames));
  const p = interpolate(local, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  return (
    <div style={{ marginBottom: 44 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 14,
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            fontWeight: 700,
            color: labelColor,
            letterSpacing: "0.02em",
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 56,
            fontWeight: 800,
            color: valueColor,
            letterSpacing: "-0.01em",
          }}
        >
          {value}
        </span>
      </div>
      <div
        style={{
          width: "100%",
          height: 26,
          backgroundColor: trackColor,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.max(0, Math.min(100, pct * p))}%`,
            height: "100%",
            backgroundColor: color,
            overflow: "hidden",
          }}
        />
      </div>
    </div>
  );
};

/**
 * CHAPTER 2 (Beats 2-3: Olga, 2160px continuous canvas pan)
 * Panel A: the machine (2,600 tons, 183 m, 10.33 m cutterhead).
 * Panel B: the work (7.6 km bored, 600 m/month peak).
 */
export const OlgaScene: React.FC<{
  beat2StartFrame: number;
  beat3StartFrame: number;
}> = ({ beat2StartFrame, beat3StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pan = interpolate(
    frame,
    [beat3StartFrame - 8, beat3StartFrame + 8],
    [0, -1080],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const tonsSpring = spring({
    frame: Math.max(0, frame - beat2StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });
  const kmSpring = spring({
    frame: Math.max(0, frame - beat3StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  const panelStyle: React.CSSProperties = {
    width: 1080,
    height: 1920,
    paddingTop: 300,
    paddingLeft: 74,
    paddingRight: 74,
    flexShrink: 0,
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          width: 2160,
          transform: `translateX(${pan}px)`,
        }}
      >
        {/* Panel A: the machine */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["OLGA"]}
            startFrame={beat2StartFrame}
            staggerFrames={3}
            fontSize={150}
            color={ACCENT_SLATE}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 250,
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: "-0.03em",
              color: PALETTE.ink,
              paddingBottom: 40,
              transform: `scale(${interpolate(tonsSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            2,600
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.95,
              color: ACCENT_SLATE,
              marginTop: 12,
            }}
          >
            TONS
          </div>
          <div
            style={{
              width: interpolate(tonsSpring, [0, 1], [0, 880]),
              height: 6,
              backgroundColor: ACCENT_SLATE,
              marginTop: 36,
              marginBottom: 30,
            }}
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              lineHeight: 1.5,
            }}
          >
            183 metres long. A 10.33-metre cutterhead.
            <br />
            A double-shield tunnel boring machine.
          </div>
        </div>

        {/* Panel B: the work */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["SHE", "BORED"]}
            startFrame={beat3StartFrame}
            staggerFrames={3}
            fontSize={118}
            color={ACCENT_SLATE}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 250,
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: "-0.03em",
              color: PALETTE.ink,
              transform: `scale(${interpolate(kmSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            7.6 KM
          </div>
          <div
            style={{
              width: interpolate(kmSpring, [0, 1], [0, 880]),
              height: 6,
              backgroundColor: ACCENT_SLATE,
              marginTop: 36,
              marginBottom: 30,
            }}
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              lineHeight: 1.5,
            }}
          >
            Through solid rock. Peak advance:
            <br />
            over 600 metres in a single month.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 3 (Beats 4-6: Alps cross-section cutaway)
 * A schematic mountain profile with the twin-tube tunnel line drawn
 * through it. Beat 4 pops the NOV 24 breakthrough marker; beat 5
 * completes the line; beat 6 lands the 64 KM number.
 */
export const CrossSectionScene: React.FC<{
  beat4StartFrame: number;
  beat5StartFrame: number;
  beat6StartFrame: number;
}> = ({ beat4StartFrame, beat5StartFrame, beat6StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tunnel line draws from Innsbruck (left) to Fortezza (right) across
  // beats 4-5, then holds.
  const drawP = interpolate(
    frame,
    [beat4StartFrame, beat5StartFrame + 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const markerP = spring({
    frame: Math.max(0, frame - beat4StartFrame - 6),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.6 },
  });

  const kmSpring = spring({
    frame: Math.max(0, frame - beat6StartFrame - 2),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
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
        words={["THE", "TUNNEL", "IS", "DONE"]}
        startFrame={beat5StartFrame}
        staggerFrames={3}
        fontSize={104}
        color={PALETTE.ink}
        align="left"
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
          marginTop: 18,
          marginBottom: 40,
        }}
      >
        November 24. Olga broke through.
      </div>

      {/* Alps cross-section: schematic mountain profile, twin-tube tunnel */}
      <svg
        width="932"
        height="560"
        viewBox="0 0 932 560"
        style={{ display: "block" }}
      >
        {/* Mountain mass (ink, flat print silhouette, no gradient) */}
        <polygon
          points="0,560 0,420 120,300 260,180 380,260 520,120 640,240 760,170 932,380 932,560"
          fill={PALETTE.ink}
        />
        {/* Snow caps (paper, flat) */}
        <polygon points="460,180 520,120 580,185 540,205 500,180 480,205" fill={PALETTE.paper} />
        <polygon points="200,240 260,180 320,245 280,262 240,238" fill={PALETTE.paper} />
        {/* Twin tunnel tubes through the mountain */}
        <line
          x1="40"
          y1="470"
          x2={40 + 852 * drawP}
          y2="470"
          stroke={ACCENT_SLATE}
          strokeWidth="16"
          strokeLinecap="round"
        />
        <line
          x1="40"
          y1="500"
          x2={40 + 852 * drawP}
          y2="500"
          stroke={ACCENT_SLATE_LIGHT}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Breakthrough marker at the eastern end */}
        <g
          style={{
            opacity: interpolate(markerP, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(markerP, [0, 1], [24, 0])}px)`,
          }}
        >
          <line x1="860" y1="420" x2="860" y2="452" stroke={ACCENT_SLATE} strokeWidth="5" />
          <circle cx="860" cy="462" r="10" fill={ACCENT_SLATE} />
        </g>
        {/* Endpoints */}
        <text
          x="40"
          y="545"
          fill={PALETTE.paper}
          fontSize="26"
          fontWeight="700"
          fontFamily="SpaceEditorial, sans-serif"
        >
          INNSBRUCK
        </text>
        <text
          x="892"
          y="545"
          fill={PALETTE.paper}
          fontSize="26"
          fontWeight="700"
          fontFamily="SpaceEditorial, sans-serif"
          textAnchor="end"
        >
          FORTEZZA
        </text>
      </svg>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginTop: 44,
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 28,
            fontWeight: 700,
            color: PALETTE.steel,
          }}
        >
          NOV 24 BREAKTHROUGH
        </span>
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 110,
            fontWeight: 800,
            color: ACCENT_SLATE,
            letterSpacing: "-0.02em",
            transform: `scale(${interpolate(kmSpring, [0, 1], [1.25, 1])})`,
            transformOrigin: "right center",
          }}
        >
          64 KM
        </span>
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 28,
          color: PALETTE.steel,
          marginTop: 8,
          opacity: interpolate(frame, [beat6StartFrame + 6, beat6StartFrame + 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        55 km base tunnel, plus the Innsbruck bypass.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 4 (Beat 7: Core Payoff, alpine-slate flood)
 */
export const PayoffScene: React.FC<{
  beat7StartFrame: number;
}> = ({ beat7StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f7 = Math.max(0, frame - beat7StartFrame);

  const payoffSpring = spring({
    frame: Math.max(0, f7 - 2),
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.7 },
  });

  const earthP = spring({
    frame: Math.max(0, f7 - 16),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_SLATE,
        paddingTop: 340,
        paddingLeft: 80,
        paddingRight: 80,
      }}
    >
      <MaskedKineticLine
        words={["THE", "LONGEST", "RAIL"]}
        startFrame={beat7StartFrame + 2}
        staggerFrames={3}
        fontSize={106}
        color={PALETTE.white}
        align="left"
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 250,
          fontWeight: 800,
          lineHeight: 0.85,
          letterSpacing: "-0.03em",
          color: PALETTE.white,
          transform: `scale(${interpolate(payoffSpring, [0, 1], [1.24, 1])})`,
          transformOrigin: "left center",
        }}
      >
        TUNNEL
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 250,
          fontWeight: 800,
          lineHeight: 0.85,
          letterSpacing: "-0.03em",
          color: ACCENT_SLATE_PALE,
          transform: `scale(${interpolate(earthP, [0, 1], [1.24, 1])})`,
          transformOrigin: "left center",
        }}
      >
        ON EARTH
      </div>
      <div
        style={{
          width: interpolate(payoffSpring, [0, 1], [0, 880]),
          height: 6,
          backgroundColor: PALETTE.white,
          marginTop: 34,
          marginBottom: 30,
        }}
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.paper,
          opacity: interpolate(f7, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Brenner Base Tunnel. Innsbruck to Fortezza.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 5 (Beats 8-9: Speed + time, paper)
 * 250 km/h hero, then the 80-to-25 minute bars.
 */
export const SpeedTimeScene: React.FC<{
  beat8StartFrame: number;
  beat9StartFrame: number;
}> = ({ beat8StartFrame, beat9StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const speedSpring = spring({
    frame: Math.max(0, frame - beat8StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["TRAINS", "WILL", "RUN", "AT"]}
        startFrame={beat8StartFrame}
        staggerFrames={3}
        fontSize={96}
        color={PALETTE.ink}
        align="left"
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 240,
          fontWeight: 800,
          lineHeight: 0.85,
          letterSpacing: "-0.03em",
          color: ACCENT_SLATE,
          transform: `scale(${interpolate(speedSpring, [0, 1], [1.22, 1])})`,
          transformOrigin: "left center",
        }}
      >
        250
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 96,
          fontWeight: 800,
          lineHeight: 0.95,
          color: PALETTE.ink,
          marginTop: 4,
        }}
      >
        KM/H
      </div>
      <div
        style={{
          width: interpolate(speedSpring, [0, 1], [0, 880]),
          height: 6,
          backgroundColor: ACCENT_SLATE,
          marginTop: 36,
          marginBottom: 44,
        }}
      />
      <BarRow
        label="TODAY"
        value="80 MIN"
        pct={100}
        color={PALETTE.ink}
        trackColor="rgba(18, 19, 22, 0.12)"
        labelColor={PALETTE.ink}
        valueColor={PALETTE.ink}
        startFrame={beat9StartFrame}
        delayFrames={0}
      />
      <BarRow
        label="AFTER 2034"
        value="25 MIN"
        pct={31}
        color={ACCENT_SLATE}
        trackColor="rgba(18, 19, 22, 0.12)"
        labelColor={PALETTE.ink}
        valueColor={ACCENT_SLATE}
        startFrame={beat9StartFrame}
        delayFrames={10}
      />
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 6 (Beats 10-11: Delay + cost, INK canvas, in-place inversion)
 * 2032 becomes 2034; the cost bars climb from 10.5 to 11.7 billion euros.
 */
export const DelayCostScene: React.FC<{
  beat10StartFrame: number;
  beat11StartFrame: number;
}> = ({ beat10StartFrame, beat11StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const yearSpring = spring({
    frame: Math.max(0, frame - beat10StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  // 2032 slides out left, 2034 slides in from the right (in-place inversion)
  const oldYearX = interpolate(
    frame,
    [beat11StartFrame - 14, beat11StartFrame + 2],
    [0, -1080],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const newYearX = interpolate(
    frame,
    [beat11StartFrame - 14, beat11StartFrame + 2],
    [1080, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.ink,
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["BUT", "THE", "OPENING", "IS"]}
        startFrame={beat10StartFrame}
        staggerFrames={3}
        fontSize={96}
        color={PALETTE.white}
        align="left"
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 150,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          color: ACCENT_SLATE_LIGHT,
          marginTop: 10,
          transform: `scale(${interpolate(yearSpring, [0, 1], [1.2, 1])})`,
          transformOrigin: "left center",
        }}
      >
        DELAYED
      </div>

      {/* Year inversion: 2032 out, 2034 in */}
      <div
        style={{
          position: "relative",
          height: 190,
          marginTop: 30,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 170,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: PALETTE.steelLight,
            transform: `translateX(${oldYearX}px)`,
            textDecoration: "line-through",
            textDecorationThickness: 8,
          }}
        >
          2032
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 170,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: PALETTE.white,
            transform: `translateX(${newYearX}px)`,
          }}
        >
          2034
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <BarRow
          label="FORECAST 2024"
          value="10.5 BN"
          pct={90}
          color={PALETTE.steel}
          trackColor="rgba(255, 255, 255, 0.14)"
          labelColor={PALETTE.white}
          valueColor={PALETTE.steelLight}
          startFrame={beat11StartFrame}
          delayFrames={6}
        />
        <BarRow
          label="FORECAST NOW"
          value="11.7 BN"
          pct={100}
          color={ACCENT_SLATE_LIGHT}
          trackColor="rgba(255, 255, 255, 0.14)"
          labelColor={PALETTE.white}
          valueColor={ACCENT_SLATE_PALE}
          startFrame={beat11StartFrame}
          delayFrames={16}
        />
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 28,
          color: PALETTE.steelLight,
          marginTop: 6,
        }}
      >
        Billion euros. Announced October 20, 2026.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 7 (Beat 12: Full-Bleed Split Shutter Verdict)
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
      {/* Top Full-Bleed Carbon Ink Slab: WORTH IT */}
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
            fontSize: 190,
            fontWeight: 800,
            lineHeight: 0.88,
            color: PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          WORTH IT
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.steelLight,
          }}
        >
          The longest tunnel on Earth.
        </div>
      </div>

      {/* Bottom Full-Bleed Alpine Slate Slab: WASTE */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: ACCENT_SLATE,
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
            fontSize: 190,
            fontWeight: 800,
            lineHeight: 0.88,
            color: PALETTE.white,
            letterSpacing: "-0.02em",
          }}
        >
          WASTE
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.paper,
          }}
        >
          Four years late. 11.7 billion euros.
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
        Drop one word in the comments: WORTH IT or WASTE.
      </div>
    </AbsoluteFill>
  );
};
