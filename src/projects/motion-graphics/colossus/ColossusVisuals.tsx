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
 * Colossus 2: "One AI Computer Just Plugged Into a Power Grid Like a City"
 * Design Read: one computer drew as much power as a city, because the
 * limit on AI is no longer chips or code. It is the grid. The 500 kV
 * line and the almost-one-gigawatt number ARE the story.
 * One thematic accent only: power copper (hot metal, distinct from
 * Anthropic business blue, Fed green, Yuanchu teal, Nvidia violet,
 * NASA amber, Stocks gold, Brenner slate, DeepMind cyan).
 *
 * Attribution: "almost a gigawatt" is Elon Musk's claim (Nov 29, 2026);
 * no TVA confirmation was found as of Nov 29. Every on-screen use of
 * the figure carries a MUSK SAYS tag. The 750,000-homes equivalence
 * is a general fact (1 GW powers about 750,000 average US homes).
 */
export const ACCENT_COPPER = "#9A3412";
export const ACCENT_COPPER_LIGHT = "#C2410C";
export const ACCENT_COPPER_PALE = "#FFEDD5";

// Verified facts (SpaceX Form S-1 May 2026, Elon Musk on X Nov 29 2026,
// TVA records, Epoch AI; see ~/workspace/atlas-of-the-globe/video-colossus/script.md).
// Musk: SpaceX is connecting Colossus 2 to the TVA grid at 500 kV
// ("half a megavolt"), "almost a gigawatt" of additional power.
// Colossus 2: Memphis, Tennessee (between Memphis and Southaven, MS),
// trains Grok, Nvidia Blackwell GB200/GB300, target ~1.2M Blackwell
// GPUs by end of 2026. S-1: ~110,000 GB200 (~210 MW) online in 91 days,
// then ~110,000 GB300 (~220 MW) in 64 days. Colossus 1: ~100,000 H100,
// ~130 MW in 122 days. TVA approvals total 300 MW (two 150 MW steps,
// Nov 7 2024 + Feb 11 2026) + >100 MW additional firm power in 2026.
// Epoch AI: ~946 MW IT power, ~1.112M H100-equivalents, ~$35.8B capex.
// 1 GW ~ a large nuclear reactor, ~750,000 US homes. Memphis peak
// demand ~2 GW. On site: 41 gas turbines permitted Mar 2026 (~1.24 GW
// nameplate), 3.3 GWh Tesla Megapack battery.

/**
 * BEAT 1 (0.00s - 1.88s): Asymmetric Editorial Hook ("ALMOST ONE GIGAWATT")
 * The opening text is the hero; the plugged-in computer is the evidence.
 */
export const Beat1HookColossus: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "ALMOST ONE GIGAWATT" */}
      <MaskedKineticLine
        words={["ALMOST", "ONE"]}
        startFrame={0}
        staggerFrames={3}
        fontSize={118}
        color={ACCENT_COPPER}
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
        GIGAWATT
      </div>
      <div
        style={{
          width: interpolate(heroSpring, [0, 1], [0, 880]),
          height: 6,
          backgroundColor: ACCENT_COPPER,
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
        One computer just plugged into the grid.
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
 * CHAPTER 2 (Beats 2-3: Grid city, 2160px continuous canvas pan)
 * Panel A: the plug (one computer into the grid).
 * Panel B: the city (the same demand as a whole city).
 */
export const GridCityScene: React.FC<{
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

  const plugSpring = spring({
    frame: Math.max(0, frame - beat2StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });
  const citySpring = spring({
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
        {/* Panel A: one computer, plugged in */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["ONE", "COMPUTER"]}
            startFrame={beat2StartFrame}
            staggerFrames={3}
            fontSize={118}
            color={ACCENT_COPPER}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 150,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              color: PALETTE.ink,
              marginTop: 26,
              transform: `scale(${interpolate(plugSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            PLUGGED INTO
            <br />
            THE GRID
          </div>
          {/* Plug and cable: flat print schematic */}
          <svg
            width="932"
            height="220"
            viewBox="0 0 932 220"
            style={{ display: "block", marginTop: 44 }}
          >
            {/* Cable */}
            <line
              x1="0"
              y1="110"
              x2={interpolate(plugSpring, [0, 1], [0, 640])}
              y2="110"
              stroke={ACCENT_COPPER}
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Plug body */}
            <rect
              x="640"
              y="70"
              width="150"
              height="80"
              rx="10"
              fill={PALETTE.ink}
              opacity={interpolate(plugSpring, [0, 1], [0, 1])}
            />
            {/* Plug prongs */}
            <line x1="790" y1="90" x2="880" y2="90" stroke={PALETTE.ink} strokeWidth="12" strokeLinecap="round" />
            <line x1="790" y1="130" x2="880" y2="130" stroke={PALETTE.ink} strokeWidth="12" strokeLinecap="round" />
          </svg>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              lineHeight: 1.5,
              marginTop: 20,
            }}
          >
            SpaceX connected Colossus Two to TVA.
            <br />
            At half a megavolt.
          </div>
        </div>

        {/* Panel B: like a whole city */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["LIKE", "A", "WHOLE"]}
            startFrame={beat3StartFrame}
            staggerFrames={3}
            fontSize={118}
            color={ACCENT_COPPER}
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
              transform: `scale(${interpolate(citySpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            CITY
          </div>
          <div
            style={{
              width: interpolate(citySpring, [0, 1], [0, 880]),
              height: 6,
              backgroundColor: ACCENT_COPPER,
              marginTop: 12,
              marginBottom: 30,
            }}
          />
          {/* City skyline: flat print silhouette */}
          <svg
            width="932"
            height="300"
            viewBox="0 0 932 300"
            style={{ display: "block" }}
          >
            <rect x="0" y="180" width="110" height="120" fill={PALETTE.ink} />
            <rect x="130" y="120" width="90" height="180" fill={ACCENT_COPPER} />
            <rect x="240" y="200" width="120" height="100" fill={PALETTE.ink} />
            <rect x="380" y="80" width="100" height="220" fill={PALETTE.ink} />
            <rect x="500" y="160" width="110" height="140" fill={ACCENT_COPPER} />
            <rect x="630" y="110" width="90" height="190" fill={PALETTE.ink} />
            <rect x="740" y="190" width="120" height="110" fill={PALETTE.ink} />
            <rect x="880" y="150" width="52" height="150" fill={ACCENT_COPPER} />
            {/* Lit windows */}
            <rect x="410" y="110" width="14" height="14" fill={PALETTE.paper} />
            <rect x="440" y="150" width="14" height="14" fill={PALETTE.paper} />
            <rect x="410" y="200" width="14" height="14" fill={PALETTE.paper} />
            <rect x="160" y="150" width="14" height="14" fill={PALETTE.paper} />
            <rect x="660" y="140" width="14" height="14" fill={PALETTE.paper} />
          </svg>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              lineHeight: 1.5,
              marginTop: 24,
            }}
          >
            One campus. The same demand as a city.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 3 (Beats 4-5: 500 kV line + almost-one-gigawatt bars)
 * A schematic transmission line from the TVA grid to the Memphis campus,
 * then the demand bars. The almost-1-GW bar carries a MUSK SAYS tag:
 * the figure is Musk's claim, not a confirmed TVA figure.
 */
export const VoltScene: React.FC<{
  beat4StartFrame: number;
  beat5StartFrame: number;
}> = ({ beat4StartFrame, beat5StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Line draws from the TVA substation (left) to the campus (right)
  const drawP = interpolate(
    frame,
    [beat4StartFrame, beat5StartFrame + 4],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const kvSpring = spring({
    frame: Math.max(0, frame - beat4StartFrame - 4),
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
        words={["AT", "HALF", "A", "MEGAVOLT"]}
        startFrame={beat4StartFrame}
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
          color: ACCENT_COPPER,
          marginTop: 10,
          transform: `scale(${interpolate(kvSpring, [0, 1], [1.22, 1])})`,
          transformOrigin: "left center",
        }}
      >
        500 kV
      </div>

      {/* Transmission line: TVA substation to Memphis campus */}
      <svg
        width="932"
        height="300"
        viewBox="0 0 932 300"
        style={{ display: "block", marginTop: 36 }}
      >
        {/* Pylon left (TVA) */}
        <g stroke={PALETTE.ink} strokeWidth="10" strokeLinecap="round">
          <line x1="70" y1="260" x2="110" y2="90" />
          <line x1="150" y1="260" x2="110" y2="90" />
          <line x1="60" y1="130" x2="160" y2="130" />
        </g>
        {/* Pylon right (campus) */}
        <g stroke={PALETTE.ink} strokeWidth="10" strokeLinecap="round">
          <line x1="782" y1="260" x2="822" y2="90" />
          <line x1="862" y1="260" x2="822" y2="90" />
          <line x1="772" y1="130" x2="872" y2="130" />
        </g>
        {/* The line itself, drawn across beats 4-5 */}
        <line
          x1="110"
          y1="110"
          x2={110 + 712 * drawP}
          y2="110"
          stroke={ACCENT_COPPER}
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Campus block at the right end */}
        <rect
          x="800"
          y="200"
          width="90"
          height="60"
          fill={ACCENT_COPPER}
          opacity={interpolate(drawP, [0.9, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
        <text
          x="110"
          y="290"
          fill={PALETTE.steel}
          fontSize="26"
          fontWeight="700"
          fontFamily="SpaceEditorial, sans-serif"
        >
          TVA GRID
        </text>
        <text
          x="822"
          y="290"
          fill={PALETTE.steel}
          fontSize="26"
          fontWeight="700"
          fontFamily="SpaceEditorial, sans-serif"
          textAnchor="middle"
        >
          MEMPHIS
        </text>
      </svg>

      <div style={{ marginTop: 40 }}>
        <BarRow
          label="COLOSSUS 2"
          value="ALMOST 1 GW"
          pct={50}
          color={ACCENT_COPPER}
          trackColor="rgba(18, 19, 22, 0.12)"
          labelColor={PALETTE.ink}
          valueColor={ACCENT_COPPER}
          startFrame={beat5StartFrame}
          delayFrames={0}
        />
        <BarRow
          label="MEMPHIS PEAK DEMAND"
          value="~2 GW"
          pct={100}
          color={PALETTE.ink}
          trackColor="rgba(18, 19, 22, 0.12)"
          labelColor={PALETTE.ink}
          valueColor={PALETTE.ink}
          startFrame={beat5StartFrame}
          delayFrames={10}
        />
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 26,
          fontWeight: 700,
          color: ACCENT_COPPER,
          marginTop: 4,
          opacity: interpolate(frame, [beat5StartFrame + 14, beat5StartFrame + 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        MUSK SAYS: almost one gigawatt. No TVA confirmation yet.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 4 (Beat 6: Core Payoff, power-copper flood)
 * "One gigawatt runs 750,000 homes." The number is the hero; the
 * attribution line keeps the claim honest.
 */
export const PayoffScene: React.FC<{
  beat6StartFrame: number;
}> = ({ beat6StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f6 = Math.max(0, frame - beat6StartFrame);

  const payoffSpring = spring({
    frame: Math.max(0, f6 - 2),
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.7 },
  });

  const homesSpring = spring({
    frame: Math.max(0, f6 - 16),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_COPPER,
        paddingTop: 340,
        paddingLeft: 80,
        paddingRight: 80,
      }}
    >
      <MaskedKineticLine
        words={["ONE", "GIGAWATT"]}
        startFrame={beat6StartFrame + 2}
        staggerFrames={3}
        fontSize={106}
        color={PALETTE.white}
        align="left"
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 200,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          color: PALETTE.white,
          paddingBottom: 24,
          transform: `scale(${interpolate(payoffSpring, [0, 1], [1.24, 1])})`,
          transformOrigin: "left center",
        }}
      >
        RUNS
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 200,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          color: ACCENT_COPPER_PALE,
          paddingBottom: 40,
          transform: `scale(${interpolate(homesSpring, [0, 1], [1.24, 1])})`,
          transformOrigin: "left center",
        }}
      >
        750,000 HOMES
      </div>
      <div
        style={{
          width: interpolate(payoffSpring, [0, 1], [0, 880]),
          height: 6,
          backgroundColor: PALETTE.white,
          marginTop: 12,
          marginBottom: 30,
        }}
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.paper,
          opacity: interpolate(f6, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Musk says Colossus 2 adds almost one gigawatt.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 5 (Beats 7-9: Campus + chips, 2160px continuous canvas pan)
 * Panel A: the Memphis campus. Panel B: 220,000 Blackwell chips and
 * the bring-up bars (weeks, not years).
 */
export const CampusChipsScene: React.FC<{
  beat7StartFrame: number;
  beat8StartFrame: number;
  beat9StartFrame: number;
}> = ({ beat7StartFrame, beat8StartFrame, beat9StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pan = interpolate(
    frame,
    [beat9StartFrame - 8, beat9StartFrame + 8],
    [0, -1080],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const campusSpring = spring({
    frame: Math.max(0, frame - beat7StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });
  const chipsSpring = spring({
    frame: Math.max(0, frame - beat9StartFrame - 4),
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
        {/* Panel A: the Memphis campus */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["THIS", "IS", "ONE"]}
            startFrame={beat7StartFrame}
            staggerFrames={3}
            fontSize={118}
            color={ACCENT_COPPER}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 200,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              color: PALETTE.ink,
              marginTop: 10,
              transform: `scale(${interpolate(campusSpring, [0, 1], [1.22, 1])})`,
              transformOrigin: "left center",
            }}
          >
            CAMPUS
          </div>
          <div
            style={{
              width: interpolate(campusSpring, [0, 1], [0, 880]),
              height: 6,
              backgroundColor: ACCENT_COPPER,
              marginTop: 36,
              marginBottom: 30,
            }}
          />
          {/* Memphis marker: flat map pin on a schematic grid */}
          <svg
            width="932"
            height="340"
            viewBox="0 0 932 340"
            style={{ display: "block" }}
          >
            {/* Schematic streets */}
            <g stroke="rgba(18, 19, 22, 0.16)" strokeWidth="8">
              <line x1="0" y1="90" x2="932" y2="90" />
              <line x1="0" y1="200" x2="932" y2="200" />
              <line x1="0" y1="300" x2="932" y2="300" />
              <line x1="200" y1="0" x2="200" y2="340" />
              <line x1="480" y1="0" x2="480" y2="340" />
              <line x1="760" y1="0" x2="760" y2="340" />
            </g>
            {/* Campus block */}
            <rect x="420" y="130" width="180" height="140" fill={ACCENT_COPPER} />
            {/* Map pin */}
            <circle cx="510" cy="110" r="34" fill={ACCENT_COPPER} />
            <circle cx="510" cy="110" r="14" fill={PALETTE.paper} />
            <text
              x="510"
              y="320"
              fill={PALETTE.ink}
              fontSize="40"
              fontWeight="800"
              fontFamily="BarlowEditorial, sans-serif"
              textAnchor="middle"
            >
              MEMPHIS
            </text>
          </svg>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              lineHeight: 1.5,
              marginTop: 24,
            }}
          >
            Memphis, Tennessee. Between Memphis
            <br />
            and Southaven, Mississippi.
          </div>
        </div>

        {/* Panel B: 220,000 Blackwell chips + bring-up bars */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["IT", "TRAINS", "GROK"]}
            startFrame={beat8StartFrame}
            staggerFrames={3}
            fontSize={96}
            color={ACCENT_COPPER}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 200,
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: "-0.03em",
              color: PALETTE.ink,
              paddingBottom: 40,
              marginTop: 10,
              transform: `scale(${interpolate(chipsSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            220,000
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 0.95,
              color: ACCENT_COPPER,
              marginTop: 12,
            }}
          >
            BLACKWELL CHIPS
          </div>
          <div
            style={{
              width: interpolate(chipsSpring, [0, 1], [0, 880]),
              height: 6,
              backgroundColor: ACCENT_COPPER,
              marginTop: 36,
              marginBottom: 44,
            }}
          />
          <BarRow
            label="GB200, 210 MW"
            value="91 DAYS"
            pct={75}
            color={ACCENT_COPPER}
            trackColor="rgba(18, 19, 22, 0.12)"
            labelColor={PALETTE.ink}
            valueColor={ACCENT_COPPER}
            startFrame={beat9StartFrame}
            delayFrames={0}
          />
          <BarRow
            label="GB300, 220 MW"
            value="64 DAYS"
            pct={52}
            color={ACCENT_COPPER}
            trackColor="rgba(18, 19, 22, 0.12)"
            labelColor={PALETTE.ink}
            valueColor={ACCENT_COPPER}
            startFrame={beat9StartFrame}
            delayFrames={10}
          />
          <BarRow
            label="H100, COLOSSUS 1, 130 MW"
            value="122 DAYS"
            pct={100}
            color={PALETTE.ink}
            trackColor="rgba(18, 19, 22, 0.12)"
            labelColor={PALETTE.ink}
            valueColor={PALETTE.ink}
            startFrame={beat9StartFrame}
            delayFrames={20}
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              color: PALETTE.steel,
              marginTop: 6,
            }}
          >
            The filing says they came online in weeks. Not years.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 6 (Beats 10-11: The limit, INK canvas, in-place inversion)
 * "The grid is now the limit." Chips and code are struck through;
 * THE POWER lands in copper light.
 */
export const LimitScene: React.FC<{
  beat10StartFrame: number;
  beat11StartFrame: number;
}> = ({ beat10StartFrame, beat11StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const limitSpring = spring({
    frame: Math.max(0, frame - beat10StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  // "Not the chips" / "Not the code" strike lines draw in, then THE POWER
  const chipsStrike = interpolate(
    frame,
    [beat10StartFrame + 47, beat10StartFrame + 63],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const codeStrike = interpolate(
    frame,
    [beat11StartFrame - 28, beat11StartFrame - 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const powerSpring = spring({
    frame: Math.max(0, frame - beat11StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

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
        words={["THE", "GRID", "IS", "NOW"]}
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
          color: ACCENT_COPPER_LIGHT,
          marginTop: 10,
          transform: `scale(${interpolate(limitSpring, [0, 1], [1.2, 1])})`,
          transformOrigin: "left center",
        }}
      >
        THE LIMIT
      </div>

      {/* Struck-through limits: chips, then code */}
      <div style={{ marginTop: 60 }}>
        <div
          style={{
            position: "relative",
            display: "inline-block",
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 110,
            fontWeight: 800,
            lineHeight: 1.05,
            color: PALETTE.steelLight,
          }}
        >
          NOT THE CHIPS
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "52%",
              height: 10,
              width: `${chipsStrike * 100}%`,
              backgroundColor: ACCENT_COPPER_LIGHT,
              overflow: "hidden",
            }}
          />
        </div>
        <div
          style={{
            position: "relative",
            display: "inline-block",
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 110,
            fontWeight: 800,
            lineHeight: 1.05,
            color: PALETTE.steelLight,
            marginTop: 16,
          }}
        >
          NOT THE CODE
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "52%",
              height: 10,
              width: `${codeStrike * 100}%`,
              backgroundColor: ACCENT_COPPER_LIGHT,
              overflow: "hidden",
            }}
          />
        </div>
      </div>

      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 190,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          color: PALETTE.white,
          marginTop: 60,
          transform: `scale(${interpolate(powerSpring, [0, 1], [1.2, 1])})`,
          transformOrigin: "left center",
        }}
      >
        THE POWER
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
      {/* Top Full-Bleed Carbon Ink Slab: GRID */}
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
          GRID
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.steelLight,
          }}
        >
          The grid is now the limit.
        </div>
      </div>

      {/* Bottom Full-Bleed Power Copper Slab: GAS */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: ACCENT_COPPER,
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
          GAS
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.paper,
          }}
        >
          41 turbines already on site.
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
        Drop one word in the comments: GRID or GAS.
      </div>
    </AbsoluteFill>
  );
};
