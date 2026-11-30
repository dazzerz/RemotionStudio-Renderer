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
 * UBTECH Walker S3: "This Robot Works 8-Hour Shifts and Changes Its Own Battery in 30 Seconds"
 * Design Read: a factory robot that clocks in like a worker, because the
 * story is a shift worker made of metal. The 30-second battery swap and
 * the 2,070 TOPS brain ARE the story.
 * One thematic accent only: industrial orange (KUKA-robot safety orange,
 * distinct from Anthropic business blue, Fed green, Yuanchu teal, Nvidia
 * violet, NASA amber, Stocks gold, Brenner slate, DeepMind cyan, Colossus
 * copper).
 *
 * Attribution: every figure in this video is UBTECH's own claim (launch
 * Nov 29, 2026). No price, payload, delivery date or first customers were
 * announced, and no independent tests have been published. The promise
 * chapter carries the label "UBTECH'S OWN CLAIMS" on screen.
 */
export const ACCENT_ORANGE = "#EA580C";
export const ACCENT_ORANGE_LIGHT = "#FB923C";
export const ACCENT_ORANGE_PALE = "#FFEDD5";

// Verified facts (UBTech launch Nov 29 2026, MLQ.ai, Unite.AI, betabriefing.ai;
// see ~/workspace/atlas-of-the-globe/video-ubtech/script.md).
// Walker S3: 174 cm tall, 59.3 kg (about 14% lighter than Walker S2),
// 51 degrees of freedom, 332-degree waist rotation, walks up to 2 m/s.
// Onboard compute 2,070 TOPS (500% increase over prior models), VLA model,
// nine-camera panoramic 3MP stereo vision, recognition accuracy up 46%.
// 30-second hot-swappable dual batteries, 3,000 charge cycles, 8-hour shifts.
// Quick-release arms cut repair time 76%; 66% fewer cable harnesses,
// 50% fewer screws. 93% of supply chain domestic to China; open SDK.
// S2 mass deliveries to auto/logistics customers earlier in Nov 2026.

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
 * BEAT 1 (0.00s - 1.84s): Asymmetric Editorial Hook ("30-SECOND BATTERY SWAP")
 * The opening text is the hero; the clocked-in robot is the evidence.
 */
export const Beat1HookUbtech: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "30-SECOND BATTERY SWAP" */}
      <MaskedKineticLine
        words={["30-SECOND"]}
        startFrame={0}
        staggerFrames={3}
        fontSize={118}
        color={ACCENT_ORANGE}
        align="left"
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 208,
          fontWeight: 800,
          lineHeight: 0.85,
          letterSpacing: "-0.03em",
          color: PALETTE.ink,
          transform: `scale(${interpolate(heroSpring, [0, 1], [1.24, 1])})`,
          transformOrigin: "left center",
        }}
      >
        BATTERY
        <br />
        SWAP
      </div>
      <div
        style={{
          width: interpolate(heroSpring, [0, 1], [0, 880]),
          height: 6,
          backgroundColor: ACCENT_ORANGE,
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
        A robot just clocked in for work.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 2 (Beats 2-3: shifts + launch, 2160px continuous canvas pan)
 * Panel A: the eight-hour shift (24-block day strip, 8 hours on).
 * Panel B: the launch (UBTech Walker S3).
 */
export const ClockInScene: React.FC<{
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

  const shiftSpring = spring({
    frame: Math.max(0, frame - beat2StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });
  const launchSpring = spring({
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

  // 24 hour-blocks: the first 8 are the shift, filled orange one by one.
  const blocks = Array.from({ length: 24 }, (_, i) => {
    const on = i < 8;
    const local = Math.max(0, frame - (beat2StartFrame + 10 + i * 2));
    const op = on
      ? interpolate(local, [0, 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
    return (
      <div
        key={i}
        style={{
          width: 30,
          height: 64,
          backgroundColor: on ? ACCENT_ORANGE : "transparent",
          border: on ? "none" : "2px solid rgba(18, 19, 22, 0.25)",
          opacity: op,
          flexShrink: 0,
        }}
      />
    );
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          width: 2160,
          transform: `translateX(${pan}px)`,
        }}
      >
        {/* Panel A: eight hour shifts */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["EIGHT", "HOUR"]}
            startFrame={beat2StartFrame}
            staggerFrames={3}
            fontSize={118}
            color={ACCENT_ORANGE}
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
              marginTop: 26,
              transform: `scale(${interpolate(shiftSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            SHIFTS
          </div>
          <div
            style={{
              display: "flex",
              gap: 6,
              marginTop: 60,
            }}
          >
            {blocks}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 18,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.steel,
            }}
          >
            <span>8 HOURS ON</span>
            <span>NO LUNCH BREAK</span>
          </div>
        </div>

        {/* Panel B: the launch */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["UBTECH"]}
            startFrame={beat3StartFrame}
            staggerFrames={3}
            fontSize={118}
            color={ACCENT_ORANGE}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 190,
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: "-0.03em",
              color: PALETTE.ink,
              marginTop: 26,
              transform: `scale(${interpolate(launchSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            WALKER
            <br />
            S3
          </div>
          <div
            style={{
              width: interpolate(launchSpring, [0, 1], [0, 880]),
              height: 6,
              backgroundColor: ACCENT_ORANGE,
              marginTop: 34,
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
            Launched November 29.
            <br />
            The factory humanoid.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 3 (Beats 4-5: the spec sheet, 2160px continuous canvas pan)
 * Panel A: 174 cm tall, 59.3 kg (lighter than the S2).
 * Panel B: 51 joints, stick-figure joint map, 332-degree waist rotation.
 */
export const SpecsScene: React.FC<{
  beat4StartFrame: number;
  beat5StartFrame: number;
}> = ({ beat4StartFrame, beat5StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pan = interpolate(
    frame,
    [beat5StartFrame - 8, beat5StartFrame + 8],
    [0, -1080],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const heightSpring = spring({
    frame: Math.max(0, frame - beat4StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });
  const jointsSpring = spring({
    frame: Math.max(0, frame - beat5StartFrame - 4),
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

  // Stick-figure joint map: 9 visible joint dots on a flat print figure.
  const joint = (left: number, top: number): React.CSSProperties => ({
    position: "absolute",
    left,
    top,
    width: 22,
    height: 22,
    borderRadius: "50%",
    backgroundColor: ACCENT_ORANGE,
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          width: 2160,
          transform: `translateX(${pan}px)`,
        }}
      >
        {/* Panel A: height and weight */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["ONE", "HUNDRED", "SEVENTY", "FOUR"]}
            startFrame={beat4StartFrame}
            staggerFrames={3}
            fontSize={104}
            color={ACCENT_ORANGE}
            align="left"
          />
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              marginTop: 20,
              transform: `scale(${interpolate(heightSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 260,
                fontWeight: 800,
                lineHeight: 0.85,
                letterSpacing: "-0.03em",
                color: PALETTE.ink,
              }}
            >
              174
            </span>
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 96,
                fontWeight: 800,
                color: ACCENT_ORANGE,
              }}
            >
              CM
            </span>
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              marginTop: 10,
            }}
          >
            Centimetres tall.
          </div>
          <div style={{ marginTop: 64 }}>
            <BarRow
              label="WALKER S3"
              value="59.3 KG"
              pct={86}
              color={ACCENT_ORANGE}
              trackColor="rgba(18, 19, 22, 0.12)"
              labelColor={PALETTE.ink}
              valueColor={PALETTE.ink}
              startFrame={beat4StartFrame + 24}
            />
            <BarRow
              label="WALKER S2"
              value="69 KG"
              pct={100}
              color={PALETTE.steel}
              trackColor="rgba(18, 19, 22, 0.12)"
              labelColor={PALETTE.ink}
              valueColor={PALETTE.ink}
              startFrame={beat4StartFrame + 36}
            />
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: ACCENT_ORANGE,
            }}
          >
            14% LIGHTER THAN THE LAST MODEL
          </div>
        </div>

        {/* Panel B: 51 joints */}
        <div style={panelStyle}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              transform: `scale(${interpolate(jointsSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 260,
                fontWeight: 800,
                lineHeight: 0.85,
                letterSpacing: "-0.03em",
                color: ACCENT_ORANGE,
              }}
            >
              51
            </span>
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 96,
                fontWeight: 800,
                color: PALETTE.ink,
              }}
            >
              JOINTS
            </span>
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              marginTop: 10,
            }}
          >
            Fifty one joints that move.
          </div>
          {/* Flat print stick figure with joint dots */}
          <div
            style={{
              position: "relative",
              width: 360,
              height: 520,
              marginTop: 40,
              marginLeft: 20,
            }}
          >
            {/* Head */}
            <div
              style={{
                position: "absolute",
                left: 145,
                top: 0,
                width: 70,
                height: 70,
                borderRadius: "50%",
                border: `10px solid ${PALETTE.ink}`,
              }}
            />
            {/* Torso */}
            <div
              style={{
                position: "absolute",
                left: 176,
                top: 84,
                width: 10,
                height: 190,
                backgroundColor: PALETTE.ink,
              }}
            />
            {/* Arms */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 130,
                width: 240,
                height: 10,
                backgroundColor: PALETTE.ink,
                transform: "rotate(-18deg)",
                transformOrigin: "center",
              }}
            />
            {/* Legs */}
            <div
              style={{
                position: "absolute",
                left: 120,
                top: 280,
                width: 10,
                height: 220,
                backgroundColor: PALETTE.ink,
                transform: "rotate(14deg)",
                transformOrigin: "top center",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 228,
                top: 280,
                width: 10,
                height: 220,
                backgroundColor: PALETTE.ink,
                transform: "rotate(-14deg)",
                transformOrigin: "top center",
              }}
            />
            {/* Joint dots */}
            <div style={joint(169, 66)} />
            <div style={joint(55, 161)} />
            <div style={joint(283, 87)} />
            <div style={joint(169, 150)} />
            <div style={joint(169, 262)} />
            <div style={joint(143, 385)} />
            <div style={joint(193, 385)} />
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: ACCENT_ORANGE,
              marginTop: 24,
            }}
          >
            332-DEGREE WAIST ROTATION
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 4 (Beat 6: walk speed + vision, single panel)
 * 2 metres per second, nine cameras.
 */
export const WalkScene: React.FC<{
  beat6StartFrame: number;
}> = ({ beat6StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const speedSpring = spring({
    frame: Math.max(0, frame - beat6StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  // Speed lines sweep left to right across the beat.
  const lineX = interpolate(
    frame,
    [beat6StartFrame, beat6StartFrame + 40],
    [-400, 932],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const cameras = Array.from({ length: 9 }, (_, i) => {
    const local = Math.max(0, frame - (beat6StartFrame + 30 + i * 3));
    const op = interpolate(local, [0, 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        key={i}
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          backgroundColor: ACCENT_ORANGE,
          opacity: op,
          flexShrink: 0,
        }}
      />
    );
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
        words={["IT", "WALKS"]}
        startFrame={beat6StartFrame}
        staggerFrames={3}
        fontSize={118}
        color={ACCENT_ORANGE}
        align="left"
      />
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 20,
          marginTop: 20,
          transform: `scale(${interpolate(speedSpring, [0, 1], [1.2, 1])})`,
          transformOrigin: "left center",
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 260,
            fontWeight: 800,
            lineHeight: 0.85,
            letterSpacing: "-0.03em",
            color: PALETTE.ink,
          }}
        >
          2
        </span>
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 96,
            fontWeight: 800,
            color: ACCENT_ORANGE,
          }}
        >
          M/S
        </span>
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
          marginTop: 10,
        }}
      >
        Two metres per second.
      </div>
      {/* Speed lines */}
      <svg
        width="932"
        height="120"
        viewBox="0 0 932 120"
        style={{ display: "block", marginTop: 44 }}
      >
        <line
          x1={lineX - 320}
          y1="30"
          x2={lineX}
          y2="30"
          stroke={ACCENT_ORANGE}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1={lineX - 260}
          y1="60"
          x2={lineX + 60}
          y2="60"
          stroke={PALETTE.ink}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1={lineX - 380}
          y1="90"
          x2={lineX - 60}
          y2="90"
          stroke={ACCENT_ORANGE}
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>
      <div
        style={{
          display: "flex",
          gap: 18,
          marginTop: 56,
        }}
      >
        {cameras}
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 28,
          fontWeight: 700,
          color: PALETTE.ink,
          marginTop: 20,
        }}
      >
        NINE CAMERAS. PANORAMIC 3MP STEREO VISION.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 5 (Beats 7-8: Core Payoff, industrial-orange flood)
 * 2,070 TOPS, five times the last model.
 */
export const PayoffScene: React.FC<{
  beat7StartFrame: number;
  beat8StartFrame: number;
}> = ({ beat7StartFrame, beat8StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topsSpring = spring({
    frame: Math.max(0, frame - beat7StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_ORANGE,
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["ITS", "BRAIN", "RUNS"]}
        startFrame={beat7StartFrame}
        staggerFrames={3}
        fontSize={104}
        color={PALETTE.white}
        align="left"
      />
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 24,
          marginTop: 20,
          transform: `scale(${interpolate(topsSpring, [0, 1], [1.2, 1])})`,
          transformOrigin: "left center",
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 250,
            fontWeight: 800,
            lineHeight: 0.85,
            letterSpacing: "-0.03em",
            color: PALETTE.white,
          }}
        >
          2,070
        </span>
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 96,
            fontWeight: 800,
            color: PALETTE.ink,
          }}
        >
          TOPS
        </span>
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 84,
          fontWeight: 800,
          lineHeight: 0.95,
          color: PALETTE.white,
          marginTop: 44,
        }}
      >
        FIVE TIMES
        <br />
        THE LAST MODEL
      </div>
      <div style={{ marginTop: 56 }}>
        <BarRow
          label="WALKER S3"
          value="2,070 TOPS"
          pct={100}
          color={PALETTE.white}
          trackColor="rgba(255, 255, 255, 0.25)"
          labelColor={PALETTE.white}
          valueColor={PALETTE.white}
          startFrame={beat8StartFrame}
        />
        <BarRow
          label="WALKER S2"
          value="414 TOPS"
          pct={20}
          color={PALETTE.ink}
          trackColor="rgba(255, 255, 255, 0.25)"
          labelColor={PALETTE.white}
          valueColor={PALETTE.white}
          startFrame={beat8StartFrame + 10}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 6 (Beats 9-10: the swap + the second shift, 2160px canvas pan)
 * Panel A: 30-second swap timeline.
 * Panel B: another eight hours.
 */
export const SwapScene: React.FC<{
  beat9StartFrame: number;
  beat10StartFrame: number;
}> = ({ beat9StartFrame, beat10StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pan = interpolate(
    frame,
    [beat10StartFrame - 8, beat10StartFrame + 8],
    [0, -1080],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const swapSpring = spring({
    frame: Math.max(0, frame - beat9StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });
  const hoursSpring = spring({
    frame: Math.max(0, frame - beat10StartFrame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  // Swap marker travels the 30-second timeline across the beat.
  const markerX = interpolate(
    frame,
    [beat9StartFrame, beat9StartFrame + 42],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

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
        {/* Panel A: the 30-second swap */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["THE", "BATTERY", "SWAPS"]}
            startFrame={beat9StartFrame}
            staggerFrames={3}
            fontSize={104}
            color={ACCENT_ORANGE}
            align="left"
          />
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              marginTop: 20,
              transform: `scale(${interpolate(swapSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 260,
                fontWeight: 800,
                lineHeight: 0.85,
                letterSpacing: "-0.03em",
                color: PALETTE.ink,
              }}
            >
              30
            </span>
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 96,
                fontWeight: 800,
                color: ACCENT_ORANGE,
              }}
            >
              SECONDS
            </span>
          </div>
          {/* Swap timeline */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 26,
              backgroundColor: "rgba(18, 19, 22, 0.12)",
              marginTop: 64,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${markerX}%`,
                height: "100%",
                backgroundColor: ACCENT_ORANGE,
                overflow: "hidden",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 18,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.steel,
            }}
          >
            <span>0 SECONDS</span>
            <span>30 SECONDS</span>
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.ink,
              marginTop: 44,
            }}
          >
            HOT-SWAPPABLE DUAL BATTERIES.
            <br />
            3,000 CHARGE CYCLES.
          </div>
        </div>

        {/* Panel B: another eight hours */}
        <div style={panelStyle}>
          <MaskedKineticLine
            words={["THEN", "IT", "WORKS"]}
            startFrame={beat10StartFrame}
            staggerFrames={3}
            fontSize={118}
            color={ACCENT_ORANGE}
            align="left"
          />
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              marginTop: 20,
              transform: `scale(${interpolate(hoursSpring, [0, 1], [1.2, 1])})`,
              transformOrigin: "left center",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 200,
                fontWeight: 800,
                lineHeight: 0.85,
                letterSpacing: "-0.03em",
                color: PALETTE.ink,
              }}
            >
              ANOTHER
            </span>
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 200,
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: "-0.03em",
              color: ACCENT_ORANGE,
            }}
          >
            8 HOURS
          </div>
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 60,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 120,
                backgroundColor: ACCENT_ORANGE,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 48,
                fontWeight: 800,
                color: PALETTE.white,
              }}
            >
              SHIFT 1
            </div>
            <div
              style={{
                flex: 1,
                height: 120,
                backgroundColor: PALETTE.ink,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 48,
                fontWeight: 800,
                color: PALETTE.white,
              }}
            >
              SHIFT 2
            </div>
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              marginTop: 30,
              lineHeight: 1.5,
            }}
          >
            One swap. Two shifts.
            <br />
            Sixteen hours on the floor.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 7 (Beat 11: the promise, ink canvas)
 * No price, no delivery date, just a promise. All figures are UBTech's
 * own claims: no independent tests have been published.
 */
export const PromiseScene: React.FC<{
  beat11StartFrame: number;
}> = ({ beat11StartFrame }) => {
  const frame = useCurrentFrame();

  const line = (delay: number) =>
    interpolate(frame, [beat11StartFrame + delay, beat11StartFrame + delay + 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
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
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: "-0.02em",
          color: PALETTE.white,
          opacity: line(0),
        }}
      >
        NO PRICE YET.
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: "-0.02em",
          color: PALETTE.white,
          marginTop: 24,
          opacity: line(14),
        }}
      >
        NO DELIVERY
        <br />
        DATE YET.
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: "-0.02em",
          color: ACCENT_ORANGE_LIGHT,
          marginTop: 24,
          opacity: line(28),
        }}
      >
        JUST A<br />
        PROMISE.
      </div>
      <div
        style={{
          width: 880,
          height: 6,
          backgroundColor: ACCENT_ORANGE,
          marginTop: 56,
          opacity: line(40),
        }}
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 28,
          fontWeight: 700,
          color: PALETTE.steelLight,
          marginTop: 28,
          lineHeight: 1.5,
          opacity: line(48),
        }}
      >
        EVERY NUMBER IS UBTECH'S OWN CLAIM.
        <br />
        NO INDEPENDENT TESTS PUBLISHED.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 8 (Beat 12: Full-Bleed Split Shutter Verdict)
 * COWORKER (ink) vs REPLACEMENT (orange).
 */
export const Beat12Verdict: React.FC<{
  startFrame: number;
}> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill>
      {/* Top slab: COWORKER */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          height: 560,
          backgroundColor: PALETTE.ink,
          paddingLeft: 74,
          paddingRight: 74,
          paddingTop: 64,
          transform: `translateY(${interpolate(enter, [0, 1], [-40, 0])}px)`,
          opacity: enter,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 150,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            color: PALETTE.white,
          }}
        >
          COWORKER
        </div>
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.steelLight,
            marginTop: 20,
          }}
        >
          Eight hour shifts. No lunch break.
        </div>
      </div>
      {/* Bottom slab: REPLACEMENT */}
      <div
        style={{
          position: "absolute",
          top: 860,
          left: 0,
          right: 0,
          height: 560,
          backgroundColor: ACCENT_ORANGE,
          paddingLeft: 74,
          paddingRight: 74,
          paddingTop: 64,
          transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
          opacity: enter,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 150,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            color: PALETTE.white,
          }}
        >
          REPLACEMENT
        </div>
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: "rgba(255, 255, 255, 0.85)",
            marginTop: 20,
          }}
        >
          No price. No date. Just a promise.
        </div>
      </div>
    </AbsoluteFill>
  );
};
