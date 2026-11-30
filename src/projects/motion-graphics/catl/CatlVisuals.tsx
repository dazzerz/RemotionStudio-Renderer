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
 * CATL 30# Chocolate Battery: "Your EV Battery Just Got Swapped in 99 Seconds"
 * Design Read: a pit stop, not a plug. The 99-second swap IS the story, so
 * the payoff is a lime flood with a 0-to-99 second timeline running under it.
 * One thematic accent only: volt lime (electric lime, distinct from Anthropic
 * business blue, Fed green, Yuanchu teal, Nvidia violet, NASA amber, Stocks
 * gold, Brenner slate, DeepMind cyan, Colossus copper, UBTECH orange).
 *
 * Attribution: the 700 km range is CLTC (Chinese test cycle, more generous
 * than European WLTP); cell chemistry was not stated; no confirmed model for
 * the 30# has been announced. The range bar is labelled CLTC on screen and
 * no model is named anywhere in the video.
 */
export const ACCENT_LIME = "#65A30D";
export const ACCENT_LIME_LIGHT = "#A3E635";
export const ACCENT_LIME_PALE = "#ECFCCB";

// Verified facts (CATL unveiling Nov 26 2026, CarNewsChina, Interesting
// Engineering, karlobag, battery-tech, ventureatlas;
// see ~/workspace/atlas-of-the-globe/video-catl/script.md).
// 30# Chocolate Battery: 100 kWh, about 700 km (435 miles) CLTC range,
// swaps in 99 seconds, fast charging adds 400 km in 10 minutes, 600 kW peak
// discharge, 0-100 km/h in the 3-second range, lock designed for daily swaps
// with a theoretical 27-year lifespan, lifetime warranty in network,
// "Chocolate Battery Butler" 24/7 monitoring. CATL runs 2,500+ swap stations
// in China, long-term target 30,000 (plans 6,000 in 297 cities for 2027).
// Follows Chocolate 20# and 25# packs (Dec 2024); 30# is about 43% bigger
// than the largest previous configuration.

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
 * BEAT 1 (0.00s - 2.16s): Asymmetric Editorial Hook ("99-SECOND BATTERY SWAP")
 * The opening text is the hero; the wait is the evidence.
 */
export const Beat1HookCatl: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "99-SECOND BATTERY SWAP" */}
      <MaskedKineticLine
        words={["99-SECOND"]}
        startFrame={0}
        staggerFrames={3}
        fontSize={118}
        color={ACCENT_LIME}
      />
      <MaskedKineticLine
        words={["BATTERY", "SWAP"]}
        startFrame={3}
        staggerFrames={3}
        fontSize={118}
        color={PALETTE.ink}
      />
      <div
        style={{
          marginTop: 56,
          width: 932,
          height: 4,
          backgroundColor: PALETTE.ink,
          transform: `scaleX(${interpolate(heroSpring, [0, 1], [0, 1])})`,
          transformOrigin: "left center",
        }}
      />
      <div
        style={{
          marginTop: 28,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 34,
          fontWeight: 700,
          color: PALETTE.steel,
          letterSpacing: "0.02em",
          opacity: interpolate(frame, [18, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        CATL 30# CHOCOLATE BATTERY
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          fontWeight: 700,
          color: PALETTE.steel,
          letterSpacing: "0.02em",
          opacity: interpolate(frame, [24, 36], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        NOV 26, 2026, GUANGZHOU
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 2-3 (2.16s - 6.12s): The wait is killed, then the payoff flood.
 * 2160px continuous canvas: left panel "CATL JUST KILLED THE WAIT",
 * right panel is the lime payoff (rendered as its own flood scene).
 */
export const WaitScene: React.FC<{
  beat2StartFrame: number;
}> = ({ beat2StartFrame }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - beat2StartFrame);
  return (
    <AbsoluteFill
      style={{
        paddingTop: 340,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["CATL", "JUST"]}
        startFrame={beat2StartFrame}
        staggerFrames={3}
        fontSize={118}
        color={PALETTE.ink}
      />
      <MaskedKineticLine
        words={["KILLED", "THE", "WAIT"]}
        startFrame={beat2StartFrame + 6}
        staggerFrames={3}
        fontSize={118}
        color={ACCENT_LIME}
      />
      <div
        style={{
          marginTop: 64,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 36,
          fontWeight: 700,
          color: PALETTE.steel,
          letterSpacing: "0.02em",
          opacity: interpolate(local, [24, 36], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Charging takes too long. Not anymore.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 3 payoff flood: solid lime, the swap timeline running under the claim.
 * The fill sweeps 0 to 99 seconds across the beat so the number is seen,
 * not just heard.
 */
export const PayoffScene: React.FC<{
  beat3StartFrame: number;
  beat4StartFrame: number;
}> = ({ beat3StartFrame, beat4StartFrame }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - beat3StartFrame);
  const sweep = interpolate(local, [6, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  const seconds = Math.round(sweep * 99);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_LIME,
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["A", "NEW", "BATTERY"]}
        startFrame={beat3StartFrame}
        staggerFrames={3}
        fontSize={104}
        color={PALETTE.white}
      />
      <MaskedKineticLine
        words={["SWAPS", "IN"]}
        startFrame={beat3StartFrame + 9}
        staggerFrames={3}
        fontSize={104}
        color={PALETTE.ink}
      />
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          marginTop: 12,
        }}
      >
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 200,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.015em",
            color: PALETTE.white,
            opacity: interpolate(local, [18, 24], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          99
        </span>
        <span
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.01em",
            color: PALETTE.ink,
            marginLeft: 24,
            opacity: interpolate(local, [22, 28], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          SECONDS
        </span>
      </div>
      {/* 0-to-99 second swap timeline */}
      <div style={{ marginTop: 96 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 28,
            fontWeight: 700,
            color: PALETTE.white,
            marginBottom: 12,
            opacity: interpolate(local, [30, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span>0s</span>
          <span>33s</span>
          <span>66s</span>
          <span>99s</span>
        </div>
        <div
          style={{
            width: "100%",
            height: 30,
            backgroundColor: "rgba(255, 255, 255, 0.35)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${sweep * 100}%`,
              height: "100%",
              backgroundColor: PALETTE.white,
              overflow: "hidden",
            }}
          />
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 32,
            fontWeight: 700,
            color: PALETTE.white,
            opacity: interpolate(local, [30, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {seconds}s: battery out, battery in.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 4-6 (6.12s - 11.40s): Capacity and range, 2160px continuous canvas.
 * Panel A: 100 kWh. Panel B: 700 km CLTC, with the 435-mile conversion
 * animating in at beat 6. The CLTC label is on screen: the range is a
 * Chinese-cycle claim, not a WLTP figure.
 */
export const CapacityScene: React.FC<{
  beat4StartFrame: number;
  beat5StartFrame: number;
  beat6StartFrame: number;
}> = ({ beat4StartFrame, beat5StartFrame, beat6StartFrame }) => {
  const frame = useCurrentFrame();
  const milesIn = interpolate(frame, [beat6StartFrame, beat6StartFrame + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  return (
    <div
      style={{
        display: "flex",
        width: 2160,
        height: 1920,
        backgroundColor: PALETTE.paper,
      }}
    >
      {/* Panel A: 100 kWh */}
      <div
        style={{
          width: 1080,
          height: 1920,
          paddingTop: 320,
          paddingLeft: 74,
          paddingRight: 74,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 32,
            fontWeight: 700,
            color: PALETTE.steel,
            letterSpacing: "0.06em",
            marginBottom: 24,
          }}
        >
          CAPACITY
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
          }}
        >
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 210,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.015em",
              color: ACCENT_LIME,
            }}
          >
            100
          </span>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 0.96,
              color: PALETTE.ink,
              marginLeft: 20,
            }}
          >
            kWh
          </span>
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 34,
            fontWeight: 700,
            color: PALETTE.steel,
          }}
        >
          One hundred kilowatt hours in one pack.
        </div>
        <div style={{ marginTop: 72 }}>
          <BarRow
            label="30# PACK vs 25# PACK"
            value="+43% BIGGER"
            pct={100}
            color={ACCENT_LIME}
            trackColor="rgba(18, 19, 22, 0.14)"
            labelColor={PALETTE.ink}
            valueColor={ACCENT_LIME}
            startFrame={beat4StartFrame + 12}
          />
        </div>
      </div>
      {/* Panel B: 700 km CLTC */}
      <div
        style={{
          width: 1080,
          height: 1920,
          paddingTop: 320,
          paddingLeft: 74,
          paddingRight: 74,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 32,
            fontWeight: 700,
            color: PALETTE.steel,
            letterSpacing: "0.06em",
            marginBottom: 24,
          }}
        >
          RANGE: CLTC
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
          }}
        >
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 210,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.015em",
              color: ACCENT_LIME,
            }}
          >
            700
          </span>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 0.96,
              color: PALETTE.ink,
              marginLeft: 20,
            }}
          >
            km
          </span>
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 34,
            fontWeight: 700,
            color: PALETTE.steel,
          }}
        >
          Seven hundred kilometers of range.
        </div>
        <div
          style={{
            marginTop: 40,
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.96,
            color: PALETTE.ink,
            opacity: milesIn,
            transform: `translateY(${interpolate(milesIn, [0, 1], [24, 0])}px)`,
          }}
        >
          435 MILES
        </div>
        <div
          style={{
            marginTop: 20,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 28,
            fontWeight: 700,
            color: PALETTE.steel,
            opacity: milesIn,
          }}
        >
          CLTC is the Chinese test cycle, more generous than WLTP.
        </div>
      </div>
    </div>
  );
};

/**
 * BEATS 7-9 (11.40s - 17.46s): Fast charge, peak power, acceleration.
 */
export const PowerScene: React.FC<{
  beat7StartFrame: number;
  beat8StartFrame: number;
  beat9StartFrame: number;
}> = ({ beat7StartFrame, beat8StartFrame, beat9StartFrame }) => {
  return (
    <AbsoluteFill
      style={{
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["400", "KM"]}
        startFrame={beat7StartFrame}
        staggerFrames={3}
        fontSize={150}
        color={ACCENT_LIME}
      />
      <MaskedKineticLine
        words={["IN", "10", "MINUTES"]}
        startFrame={beat7StartFrame + 6}
        staggerFrames={3}
        fontSize={96}
        color={PALETTE.ink}
      />
      <div style={{ marginTop: 72 }}>
        <BarRow
          label="PEAK DISCHARGE"
          value="600 kW"
          pct={100}
          color={ACCENT_LIME}
          trackColor="rgba(18, 19, 22, 0.14)"
          labelColor={PALETTE.ink}
          valueColor={PALETTE.ink}
          startFrame={beat8StartFrame}
        />
        <BarRow
          label="ZERO TO 100 KM/H"
          value="3 SEC"
          pct={100}
          color={PALETTE.ink}
          trackColor="rgba(18, 19, 22, 0.14)"
          labelColor={PALETTE.ink}
          valueColor={PALETTE.ink}
          startFrame={beat9StartFrame}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 10-11 (17.46s - 24.56s): The lock and the network, ink canvas.
 * In-place inversion: paper flips to ink at the curtain wipe.
 */
export const LockStationsScene: React.FC<{
  beat10StartFrame: number;
  beat11StartFrame: number;
}> = ({ beat10StartFrame, beat11StartFrame }) => {
  const frame = useCurrentFrame();
  const stationsIn = interpolate(
    frame,
    [beat11StartFrame, beat11StartFrame + 12],
    [0, 1],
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
        words={["THE", "LOCK"]}
        startFrame={beat10StartFrame}
        staggerFrames={3}
        fontSize={104}
        color={PALETTE.white}
      />
      <MaskedKineticLine
        words={["LASTS", "27", "YEARS"]}
        startFrame={beat10StartFrame + 9}
        staggerFrames={3}
        fontSize={104}
        color={ACCENT_LIME_LIGHT}
      />
      <div
        style={{
          marginTop: 28,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 34,
          fontWeight: 700,
          color: "rgba(255, 255, 255, 0.75)",
          opacity: interpolate(frame, [beat10StartFrame + 24, beat10StartFrame + 36], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Daily swaps. Built to be swapped every day.
      </div>
      <div
        style={{
          marginTop: 72,
          opacity: stationsIn,
          transform: `translateY(${interpolate(stationsIn, [0, 1], [24, 0])}px)`,
        }}
      >
        <BarRow
          label="SWAP STATIONS TODAY"
          value="2,500"
          pct={8}
          color={PALETTE.white}
          trackColor="rgba(255, 255, 255, 0.16)"
          labelColor={PALETTE.white}
          valueColor={PALETTE.white}
          startFrame={beat11StartFrame}
        />
        <BarRow
          label="THE GOAL"
          value="30,000"
          pct={100}
          color={ACCENT_LIME_LIGHT}
          trackColor="rgba(255, 255, 255, 0.16)"
          labelColor={PALETTE.white}
          valueColor={ACCENT_LIME_LIGHT}
          startFrame={beat11StartFrame + 10}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 12 (24.56s - 27.17s): Full-Bleed Split Shutter Verdict.
 * SWAP slab (lime) vs PLUG slab (ink).
 */
export const Beat12Verdict: React.FC<{
  startFrame: number;
}> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);
  const swapIn = interpolate(local, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  const plugIn = interpolate(local, [6, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.76, 0, 0.24, 1),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.paper }}>
      {/* SWAP slab */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          height: 560,
          backgroundColor: ACCENT_LIME,
          paddingLeft: 74,
          paddingRight: 74,
          paddingTop: 72,
          opacity: swapIn,
          transform: `translateX(${interpolate(swapIn, [0, 1], [-60, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 150,
            fontWeight: 800,
            lineHeight: 0.96,
            color: PALETTE.white,
          }}
        >
          SWAP
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 34,
            fontWeight: 700,
            color: PALETTE.white,
          }}
        >
          A new battery in 99 seconds.
        </div>
      </div>
      {/* PLUG slab */}
      <div
        style={{
          position: "absolute",
          top: 860,
          left: 0,
          right: 0,
          height: 560,
          backgroundColor: PALETTE.ink,
          paddingLeft: 74,
          paddingRight: 74,
          paddingTop: 72,
          opacity: plugIn,
          transform: `translateX(${interpolate(plugIn, [0, 1], [60, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 150,
            fontWeight: 800,
            lineHeight: 0.96,
            color: PALETTE.white,
            textAlign: "right",
          }}
        >
          PLUG
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 34,
            fontWeight: 700,
            color: "rgba(255, 255, 255, 0.8)",
            textAlign: "right",
          }}
        >
          Ten minutes adds 400 kilometers.
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1480,
          left: 74,
          right: 74,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 34,
          fontWeight: 700,
          color: PALETTE.ink,
          textAlign: "center",
          opacity: interpolate(local, [18, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Drop one word in the comments: SWAP or PLUG.
      </div>
    </AbsoluteFill>
  );
};
