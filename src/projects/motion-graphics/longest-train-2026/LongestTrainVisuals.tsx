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
} from "../editorial-kit/EditorialPrimitives";
import { RAIL_PALETTE } from "./longestTrainTimings";

/**
 * CHAPTER 2 (Beat 2 + Beat 3):
 * Single 2160px Continuous Horizontal Pan.
 * Left Station: 696 Steel Wagons moving + 7,602 m vs 7,353 m (Australia 682) scale comparison.
 * Right Station: Camera pans -1080px along the same track into 0 / 19 Passing Loops Fit.
 */
export const ContinuousTrainAndPassingLoopsScene: React.FC<{
  beat2StartFrame: number;
  beat3StartFrame: number;
}> = ({ beat2StartFrame, beat3StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f2 = Math.max(0, frame - beat2StartFrame);
  const f3 = Math.max(0, frame - beat3StartFrame);

  // Smooth physical horizontal camera pan (-1080px) at beat3StartFrame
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

  // Subtle living vertical drift
  const driftY = interpolate(f2, [0, 260], [0, -12], {
    extrapolateRight: "clamp",
  });

  // Animated 696 counter & scale bars
  const wagonCount = Math.round(
    interpolate(f2, [6, 54], [120, 696], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );

  const transnetBar = interpolate(f2, [28, 72], [0, 860], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const australiaBar = interpolate(f2, [44, 86], [0, 832], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Continuous moving train wagons along the shared track
  const wagonScroll = -((f2 * 4.5) % 44);

  // Beat 3: Train protruding past both ends of passing loop
  const loopDraw = interpolate(f3, [4, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const overhangPulse = interpolate(
    Math.sin(f3 * 0.14),
    [-1, 1],
    [0.75, 1]
  );
  const badgePop = spring({
    frame: Math.max(0, f3 - 20),
    fps,
    config: { damping: 14, stiffness: 250 },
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
        {/* === LEFT STATION (x: 0..1080): 696 STEEL WAGONS & RECORD SCALE === */}
        <div
          style={{
            position: "absolute",
            left: 74,
            top: 230,
            width: 932,
          }}
        >
          <MaskedKineticLine
            words={[`${wagonCount}`, "STEEL"]}
            startFrame={beat2StartFrame}
            staggerFrames={3}
            fontSize={148}
            color={RAIL_PALETTE.white}
            accentWord={`${wagonCount}`}
            accentColor={RAIL_PALETTE.red}
            align="left"
          />
          <MaskedKineticLine
            words={["WAGONS"]}
            startFrame={beat2StartFrame + 6}
            staggerFrames={3}
            fontSize={148}
            color={RAIL_PALETTE.white}
            align="left"
          />
          <div
            style={{
              marginTop: 18,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: RAIL_PALETTE.steelLight,
            }}
          >
            Transnet Freight Rail, South Africa
          </div>
        </div>

        {/* === RIGHT STATION (x: 1080..2160): 0 / 19 PASSING LOOPS FIT === */}
        <div
          style={{
            position: "absolute",
            left: 1080 + 74,
            top: 230,
            width: 932,
          }}
        >
          <MaskedKineticLine
            words={["0", "/", "19", "LOOPS"]}
            startFrame={beat3StartFrame + 2}
            staggerFrames={3}
            fontSize={142}
            color={RAIL_PALETTE.white}
            accentWord="0"
            accentColor={RAIL_PALETTE.red}
            align="left"
          />
          <MaskedKineticLine
            words={["COULD", "FIT", "IT"]}
            startFrame={beat3StartFrame + 8}
            staggerFrames={3}
            fontSize={132}
            color={RAIL_PALETTE.red}
            align="left"
          />
          <div
            style={{
              marginTop: 18,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: RAIL_PALETTE.steelLight,
            }}
          >
            Train length exceeds every single siding on the corridor
          </div>
        </div>

        {/* === CONTINUOUS 2160px RAIL TRACK & MOVING FREIGHT WAGONS (y: 660..840) === */}
        <svg
          viewBox="0 0 2160 220"
          width="2160"
          height="220"
          style={{ position: "absolute", left: 0, top: 645 }}
        >
          {/* Main rail line */}
          <line
            x1="0"
            y1="145"
            x2="2160"
            y2="145"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="4"
          />
          {/* Continuous moving steel wagons across left station into bridge */}
          <g clipPath="url(#left-track-clip)">
            {Array.from({ length: 30 }).map((_, idx) => {
              const wx = idx * 44 + wagonScroll;
              return (
                <rect
                  key={idx}
                  x={wx}
                  y="105"
                  width="36"
                  height="32"
                  fill={idx % 9 === 0 ? RAIL_PALETTE.red : RAIL_PALETTE.white}
                  opacity={idx % 9 === 0 ? 1 : 0.85}
                />
              );
            })}
          </g>
          <defs>
            <clipPath id="left-track-clip">
              <rect x="74" y="90" width="950" height="70" />
            </clipPath>
          </defs>

          {/* RIGHT STATION (x: 1154..2086): Passing Loop Siding Geometry */}
          {/* Siding loop diverging above main line (too short!) */}
          <path
            d="M 1340 145 L 1410 70 L 1820 70 L 1890 145"
            fill="none"
            stroke={RAIL_PALETTE.steelLight}
            strokeWidth="5"
            strokeDasharray="680"
            strokeDashoffset={680 * (1 - loopDraw)}
          />
          <text
            x="1615"
            y="46"
            textAnchor="middle"
            fill={RAIL_PALETTE.steelLight}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="24"
            fontWeight="700"
          >
            PASSING LOOP SIDING (MAX CAPACITY)
          </text>

          {/* Red 7.6 km train sticking out BOTH ends of the siding */}
          <rect
            x="1160"
            y="112"
            width={910 * loopDraw}
            height="24"
            fill={RAIL_PALETTE.red}
          />
          {/* Overhang markers on both ends */}
          <g opacity={loopDraw > 0.7 ? overhangPulse : 0}>
            <line
              x1="1160"
              y1="95"
              x2="1160"
              y2="175"
              stroke={RAIL_PALETTE.red}
              strokeWidth="4"
            />
            <line
              x1="1340"
              y1="95"
              x2="1340"
              y2="175"
              stroke={RAIL_PALETTE.white}
              strokeWidth="3"
              strokeDasharray="6 6"
            />
            <line
              x1="1890"
              y1="95"
              x2="1890"
              y2="175"
              stroke={RAIL_PALETTE.white}
              strokeWidth="3"
              strokeDasharray="6 6"
            />
            <line
              x1="2070"
              y1="95"
              x2="2070"
              y2="175"
              stroke={RAIL_PALETTE.red}
              strokeWidth="4"
            />
            <text
              x="1250"
              y="202"
              textAnchor="middle"
              fill={RAIL_PALETTE.red}
              fontFamily={EDITORIAL_FONTS.sans}
              fontSize="22"
              fontWeight="700"
            >
              OVERHANG
            </text>
            <text
              x="1980"
              y="202"
              textAnchor="middle"
              fill={RAIL_PALETTE.red}
              fontFamily={EDITORIAL_FONTS.sans}
              fontSize="22"
              fontWeight="700"
            >
              OVERHANG
            </text>
          </g>
        </svg>

        {/* === LEFT STATION LOWER COMPARISON: 7,602 m vs 7,353 m (y: 920..1400) === */}
        <div
          style={{
            position: "absolute",
            left: 74,
            top: 930,
            width: 932,
          }}
        >
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: RAIL_PALETTE.steelLight,
              marginBottom: 14,
            }}
          >
            TRANSNET SOUTH AFRICA (696 WAGONS)
          </div>
          <div
            style={{
              width: transnetBar,
              height: 54,
              backgroundColor: RAIL_PALETTE.red,
              display: "flex",
              alignItems: "center",
              paddingLeft: 18,
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 42,
                fontWeight: 800,
                color: RAIL_PALETTE.white,
              }}
            >
              7,602 M (4.7 MI)
            </span>
          </div>

          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: RAIL_PALETTE.steelLight,
              marginTop: 42,
              marginBottom: 14,
            }}
          >
            OLD BHP AUSTRALIA RECORD (682 WAGONS)
          </div>
          <div
            style={{
              width: australiaBar,
              height: 54,
              backgroundColor: RAIL_PALETTE.steel,
              display: "flex",
              alignItems: "center",
              paddingLeft: 18,
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 42,
                fontWeight: 800,
                color: RAIL_PALETTE.white,
              }}
            >
              ~7,353 M
            </span>
          </div>
        </div>

        {/* === RIGHT STATION LOWER CALLOUT: NO PASSING CLEARANCE (y: 960..1360) === */}
        <div
          style={{
            position: "absolute",
            left: 1080 + 74,
            top: 950,
            width: 932,
            opacity: badgePop,
            transform: `translateY(${interpolate(badgePop, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              borderLeft: `8px solid ${RAIL_PALETTE.red}`,
              paddingLeft: 32,
            }}
          >
            <div
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 96,
                fontWeight: 800,
                lineHeight: 0.95,
                color: RAIL_PALETTE.white,
              }}
            >
              MAINLINE LOCKED
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 32,
                color: RAIL_PALETTE.steelLight,
                lineHeight: 1.35,
              }}
            >
              Too long for all 19 passing loops along the 782 km iron-ore line
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 3 (Beat 4 + Beat 5):
 * Single Locked Engineering Schematic (no slide change!).
 * Beat 4 (Warm Paper #F4F1EA): Front-only pull strains steel couplers to snap risk.
 * Beat 5 (Smooth in-place inversion to Carbon Ink #111318): Distributed Power spreads
 * locomotives along Front + Mid + Rear so pulling and braking happen everywhere at once.
 */
export const ContinuousCouplerAndDistributedScene: React.FC<{
  beat4StartFrame: number;
  beat5StartFrame: number;
}> = ({ beat4StartFrame, beat5StartFrame }) => {
  const frame = useCurrentFrame();
  const f4 = Math.max(0, frame - beat4StartFrame);
  const f5 = Math.max(0, frame - beat5StartFrame);

  // Smooth in-place color inversion (Paper -> Carbon Ink)
  const invertP = interpolate(
    frame,
    [beat5StartFrame - 4, beat5StartFrame + 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    }
  );

  const mainTextCol = interpolateColors(
    invertP,
    [0, 1],
    [RAIL_PALETTE.ink, RAIL_PALETTE.white]
  );
  const subTextCol = interpolateColors(
    invertP,
    [0, 1],
    [RAIL_PALETTE.steel, RAIL_PALETTE.steelLight]
  );
  const wagonFill = interpolateColors(
    invertP,
    [0, 1],
    [RAIL_PALETTE.paperDim, "#232732"]
  );
  const trackStroke = interpolateColors(
    invertP,
    [0, 1],
    ["rgba(17,19,24,0.28)", "rgba(255,255,255,0.28)"]
  );

  // Beat 4 tension vibration on front coupler
  const stressShake =
    invertP < 0.5 ? Math.sin(f4 * 1.35) * 4 * (1 - invertP * 2) : 0;

  // Beat 5 distributed engines activation
  const distPop = interpolate(f5, [4, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Braking wave across all segments
  const brakeDash = -(f5 * 5);

  return (
    <AbsoluteFill
      style={{
        paddingTop: 230,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      {/* Dynamic Headline swapped cleanly at Beat 5 inversion */}
      {invertP < 0.5 ? (
        <div style={{ opacity: 1 - invertP * 2 }}>
          <MaskedKineticLine
            words={["WHY", "DIDN'T"]}
            startFrame={beat4StartFrame}
            staggerFrames={3}
            fontSize={128}
            color={RAIL_PALETTE.ink}
            align="left"
          />
          <MaskedKineticLine
            words={["COUPLERS", "SNAP?"]}
            startFrame={beat4StartFrame + 6}
            staggerFrames={3}
            fontSize={128}
            color={RAIL_PALETTE.red}
            align="left"
          />
          <div
            style={{
              marginTop: 16,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: RAIL_PALETTE.steel,
            }}
          >
            Pulling 696 loaded wagons from the front alone overloads steel links
          </div>
        </div>
      ) : (
        <div style={{ opacity: (invertP - 0.5) * 2 }}>
          <MaskedKineticLine
            words={["DISTRIBUTED", "POWER"]}
            startFrame={beat5StartFrame}
            staggerFrames={3}
            fontSize={118}
            color={RAIL_PALETTE.white}
            accentWord="DISTRIBUTED"
            accentColor={RAIL_PALETTE.red}
            align="left"
          />
          <MaskedKineticLine
            words={["EVERYWHERE", "AT", "ONCE"]}
            startFrame={beat5StartFrame + 6}
            staggerFrames={3}
            fontSize={106}
            color={RAIL_PALETTE.white}
            align="left"
          />
          <div
            style={{
              marginTop: 16,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: RAIL_PALETTE.steelLight,
            }}
          >
            Locomotives and braking signals spread along the entire train
          </div>
        </div>
      )}

      {/* === LOCKED SINGLE ENGINEERING SCHEMATIC (y: 740..1380) === */}
      <div style={{ marginTop: 64 }}>
        <svg
          viewBox="0 0 932 580"
          width="932"
          height="580"
          style={{ overflow: "visible" }}
        >
          {/* Rail Track Baseline */}
          <line
            x1="0"
            y1="280"
            x2="932"
            y2="280"
            stroke={trackStroke}
            strokeWidth="5"
          />

          {/* 9 Wagon Blocks along the train schematic */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
            const bx = 24 + idx * 100;
            const isFrontLoco = idx === 0;
            const isMidLoco = idx === 4;
            const isRearLoco = idx === 8;
            const isDistributedActive =
              (isMidLoco || isRearLoco) && distPop > 0.1;

            const blockFill = isFrontLoco
              ? RAIL_PALETTE.red
              : isDistributedActive
                ? RAIL_PALETTE.red
                : wagonFill;

            const blockStroke =
              isFrontLoco || isDistributedActive
                ? RAIL_PALETTE.red
                : mainTextCol;

            return (
              <g
                key={idx}
                transform={`translate(${idx === 0 ? stressShake : 0}, 0)`}
              >
                {/* Coupler link between cars */}
                {idx < 8 && (
                  <line
                    x1={bx + 82}
                    y1="242"
                    x2={bx + 100}
                    y2="242"
                    stroke={
                      idx === 0 && invertP < 0.5
                        ? RAIL_PALETTE.red
                        : mainTextCol
                    }
                    strokeWidth={idx === 0 && invertP < 0.5 ? "8" : "4"}
                  />
                )}
                {/* Car / Locomotive Body */}
                <rect
                  x={bx}
                  y="206"
                  width="82"
                  height="64"
                  fill={blockFill}
                  stroke={blockStroke}
                  strokeWidth="3.5"
                />
                {/* Label inside Loco blocks */}
                {(isFrontLoco || isMidLoco || isRearLoco) && (
                  <text
                    x={bx + 41}
                    y="246"
                    textAnchor="middle"
                    fill={
                      isFrontLoco || isDistributedActive
                        ? RAIL_PALETTE.white
                        : subTextCol
                    }
                    fontFamily={EDITORIAL_FONTS.sans}
                    fontSize="20"
                    fontWeight="700"
                  >
                    {isFrontLoco ? "LOCO" : isMidLoco ? "MID" : "REAR"}
                  </text>
                )}
              </g>
            );
          })}

          {/* BEAT 4 OVERLAY: High Tension Spike on Front Coupler */}
          {invertP < 0.8 && (
            <g opacity={1 - invertP}>
              <line
                x1="115"
                y1="196"
                x2="115"
                y2="92"
                stroke={RAIL_PALETTE.red}
                strokeWidth="4"
              />
              <circle cx="115" cy="242" r="12" fill={RAIL_PALETTE.red} />
              <text
                x="115"
                y="72"
                textAnchor="start"
                fill={RAIL_PALETTE.red}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="56"
                fontWeight="800"
              >
                PEAK COUPLER TENSION
              </text>
              <text
                x="115"
                y="348"
                textAnchor="start"
                fill={subTextCol}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="26"
                fontWeight="700"
              >
                Front-only pull concentrates entire 696-wagon load on link #1
              </text>
            </g>
          )}

          {/* BEAT 5 OVERLAY: Distributed Power & Synced Braking */}
          {invertP > 0.2 && (
            <g opacity={Math.min(1, (invertP - 0.2) * 1.3)}>
              {/* Synced telemetry signal line connecting Front + Mid + Rear */}
              <path
                d="M 65 186 L 65 110 L 865 110 L 865 186 M 465 110 L 465 186"
                fill="none"
                stroke={RAIL_PALETTE.red}
                strokeWidth="5"
                strokeDasharray="16 10"
                strokeDashoffset={brakeDash}
              />
              <circle cx="65" cy="110" r="9" fill={RAIL_PALETTE.red} />
              <circle cx="465" cy="110" r="9" fill={RAIL_PALETTE.red} />
              <circle cx="865" cy="110" r="9" fill={RAIL_PALETTE.red} />
              <text
                x="465"
                y="76"
                textAnchor="middle"
                fill={RAIL_PALETTE.white}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="54"
                fontWeight="800"
              >
                SYNCED POWER + BRAKING
              </text>

              {/* Bottom 3-point force balance indicators */}
              {[
                { x: 65, label: "FRONT" },
                { x: 465, label: "MIDDLE" },
                { x: 865, label: "REAR" },
              ].map((pt) => (
                <g key={pt.label}>
                  <line
                    x1={pt.x}
                    y1="295"
                    x2={pt.x}
                    y2="345"
                    stroke={RAIL_PALETTE.red}
                    strokeWidth="4"
                  />
                  <text
                    x={pt.x}
                    y="382"
                    textAnchor="middle"
                    fill={RAIL_PALETTE.white}
                    fontFamily={EDITORIAL_FONTS.sans}
                    fontSize="24"
                    fontWeight="700"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 4 (Beat 6 + Beat 7):
 * Single 2160px Horizontal Route Pan.
 * Left Station (Beat 6): SALDANHA -> 782 KM -> NORTHERN CAPE Ore Export Line.
 * Right Station (Beat 7): 52 MILLION TONS / YEAR + Guinness review pending + Source CNN/TFR.
 */
export const ContinuousRouteToTonnageScene: React.FC<{
  beat6StartFrame: number;
  beat7StartFrame: number;
}> = ({ beat6StartFrame, beat7StartFrame }) => {
  const frame = useCurrentFrame();
  const f6 = Math.max(0, frame - beat6StartFrame);
  const f7 = Math.max(0, frame - beat7StartFrame);

  const panP = interpolate(
    frame,
    [beat7StartFrame - 4, beat7StartFrame + 14],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const panX = interpolate(panP, [0, 1], [0, -1080]);

  const routeProgress = interpolate(f6, [6, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const tonCount = Math.round(
    interpolate(f7, [4, 42], [10, 52], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );

  const statusOp = interpolate(f7, [38, 56], [0, 1], {
    extrapolateLeft: "clamp",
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
          transform: `translate3d(${panX}px, 0, 0)`,
        }}
      >
        {/* === LEFT STATION (Beat 6): 782 KM ORE EXPORT LINE === */}
        <div
          style={{
            position: "absolute",
            left: 74,
            top: 230,
            width: 932,
          }}
        >
          <MaskedKineticLine
            words={["782", "KM", "CORRIDOR"]}
            startFrame={beat6StartFrame}
            staggerFrames={3}
            fontSize={132}
            color={RAIL_PALETTE.ink}
            accentWord="782"
            accentColor={RAIL_PALETTE.red}
            align="left"
          />
          <div
            style={{
              marginTop: 14,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: RAIL_PALETTE.steel,
            }}
          >
            Saldanha Port to Northern Cape iron-ore mines (496 miles)
          </div>

          {/* Route Elevation / Distance Diagram */}
          <div style={{ marginTop: 72 }}>
            <svg viewBox="0 0 932 480" width="932" height="480">
              {/* Baseline */}
              <line
                x1="40"
                y1="320"
                x2="892"
                y2="320"
                stroke="rgba(17,19,24,0.16)"
                strokeWidth="3"
              />
              {/* Route Path from Saldanha Coast (low) to Northern Cape (inland plateau) */}
              <path
                d="M 60 300 C 260 295, 380 210, 560 170 C 700 140, 800 120, 872 115"
                fill="none"
                stroke={RAIL_PALETTE.red}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="920"
                strokeDashoffset={920 * (1 - routeProgress)}
              />
              {/* Start & End Anchor Dots */}
              <circle cx="60" cy="300" r="12" fill={RAIL_PALETTE.ink} />
              <circle
                cx="872"
                cy="115"
                r={12 * routeProgress}
                fill={RAIL_PALETTE.red}
              />

              <text
                x="60"
                y="372"
                textAnchor="start"
                fill={RAIL_PALETTE.ink}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="44"
                fontWeight="800"
              >
                SALDANHA
              </text>
              <text
                x="872"
                y="84"
                textAnchor="end"
                fill={RAIL_PALETTE.red}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="44"
                fontWeight="800"
              >
                NORTHERN CAPE
              </text>
              <text
                x="466"
                y="420"
                textAnchor="middle"
                fill={RAIL_PALETTE.steel}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="28"
                fontWeight="700"
              >
                ORE EXPORT LINE RECOVERY TEST
              </text>
            </svg>
          </div>
        </div>

        {/* === RIGHT STATION (Beat 7): 52 MILLION TONS / YEAR + GUINNESS PENDING === */}
        <div
          style={{
            position: "absolute",
            left: 1080 + 74,
            top: 230,
            width: 932,
          }}
        >
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 224,
              fontWeight: 800,
              lineHeight: 0.84,
              letterSpacing: "-0.025em",
              color: RAIL_PALETTE.red,
            }}
          >
            {tonCount}M TONS
          </div>
          <MaskedKineticLine
            words={["PER", "YEAR"]}
            startFrame={beat7StartFrame + 6}
            staggerFrames={3}
            fontSize={128}
            color={RAIL_PALETTE.ink}
            align="left"
          />

          <div
            style={{
              width: 932,
              height: 4,
              backgroundColor: RAIL_PALETTE.ink,
              marginTop: 46,
              marginBottom: 42,
            }}
          />

          {/* Honest Guinness Status & Source Credit (No cards, hairline accent only) */}
          <div
            style={{
              opacity: statusOp,
              borderLeft: `8px solid ${RAIL_PALETTE.red}`,
              paddingLeft: 30,
            }}
          >
            <div
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.0,
                color: RAIL_PALETTE.ink,
              }}
            >
              GUINNESS REVIEW PENDING
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 30,
                color: RAIL_PALETTE.steel,
                lineHeight: 1.35,
              }}
            >
              Official world record certification is still awaiting verification
            </div>
            <div
              style={{
                marginTop: 34,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 24,
                fontWeight: 700,
                color: RAIL_PALETTE.ink,
              }}
            >
              Source: CNN / Transnet Freight Rail (Nov 2026)
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
