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
import { ORBIT_PALETTE } from "./spaceDataCenterTimings";

/**
 * CHAPTER 2 (Beat 2 + Beat 3):
 * Single 2160px Continuous Horizontal Pan.
 * Left Station: 17,000 active satellites today -> 1,000,000 Starmind (60x orbital traffic).
 * Right Station: Camera pans -1080px into Norway Grid Freeze (34 GW demanded vs 25 GW peak).
 */
export const ContinuousOrbitToNorwayScene: React.FC<{
  beat2StartFrame: number;
  beat3StartFrame: number;
}> = ({ beat2StartFrame, beat3StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f2 = Math.max(0, frame - beat2StartFrame);
  const f3 = Math.max(0, frame - beat3StartFrame);

  const panP = interpolate(
    frame,
    [beat3StartFrame - 4, beat3StartFrame + 14],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const panX = interpolate(panP, [0, 1], [0, -1080]);

  const driftY = interpolate(f2, [0, 300], [0, -12], {
    extrapolateRight: "clamp",
  });

  // Animated 60x counter & orbital ring rotation
  const multVal = Math.round(
    interpolate(f2, [10, 85], [1, 60], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );
  const starmindBar = interpolate(f2, [34, 96], [0, 860], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const orbitRot = f2 * 0.45;

  // Beat 3 Norway 34 GW vs 25 GW bars
  const demandBar = interpolate(f3, [12, 54], [0, 860], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const peakBar = interpolate(f3, [20, 62], [0, 632], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const pausePop = spring({
    frame: Math.max(0, f3 - 48),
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
        {/* === LEFT STATION (x: 0..1080): 60X ORBITAL TRAFFIC === */}
        <div
          style={{
            position: "absolute",
            left: 74,
            top: 225,
            width: 932,
          }}
        >
          <MaskedKineticLine
            words={[`${multVal}X`, "ORBITAL"]}
            startFrame={beat2StartFrame}
            staggerFrames={3}
            fontSize={148}
            color={ORBIT_PALETTE.white}
            accentWord={`${multVal}X`}
            accentColor={ORBIT_PALETTE.signal}
            align="left"
          />
          <MaskedKineticLine
            words={["TRAFFIC"]}
            startFrame={beat2StartFrame + 6}
            staggerFrames={3}
            fontSize={148}
            color={ORBIT_PALETTE.white}
            align="left"
          />
          <div
            style={{
              marginTop: 16,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: ORBIT_PALETTE.steelLight,
            }}
          >
            SpaceX Starmind: 1M solar-powered compute satellites
          </div>

          {/* Orbital Ring Geometry + Scale Comparison */}
          <div style={{ marginTop: 48 }}>
            <svg viewBox="0 0 932 420" width="932" height="420">
              {/* Earth Core */}
              <circle
                cx="466"
                cy="210"
                r="66"
                fill="none"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="3"
              />
              <text
                x="466"
                y="218"
                textAnchor="middle"
                fill={ORBIT_PALETTE.steelLight}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="22"
                fontWeight="700"
              >
                EARTH
              </text>

              {/* Rotating Orbital Satellites Band (500-1,002 km) */}
              <g transform={`rotate(${orbitRot}, 466, 210)`}>
                <circle
                  cx="466"
                  cy="210"
                  r="142"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                />
                {Array.from({ length: 36 }).map((_, idx) => {
                  const angle = (idx / 36) * Math.PI * 2;
                  const r = 132 + (idx % 3) * 18;
                  const cx = 466 + Math.cos(angle) * r;
                  const cy = 210 + Math.sin(angle) * r;
                  return (
                    <rect
                      key={idx}
                      x={cx - 4}
                      y={cy - 4}
                      width="8"
                      height="8"
                      fill={
                        idx % 4 === 0
                          ? ORBIT_PALETTE.signal
                          : ORBIT_PALETTE.white
                      }
                      opacity={0.9}
                    />
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Scale Bars: 17,000 vs 1,000,000 */}
          <div style={{ marginTop: 10 }}>
            <div
              style={{
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 24,
                fontWeight: 700,
                color: ORBIT_PALETTE.steelLight,
                marginBottom: 10,
              }}
            >
              TODAY ACTIVE SATELLITES: ~17,000
            </div>
            <div
              style={{
                width: 24,
                height: 36,
                backgroundColor: ORBIT_PALETTE.steel,
              }}
            />

            <div
              style={{
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 24,
                fontWeight: 700,
                color: ORBIT_PALETTE.steelLight,
                marginTop: 28,
                marginBottom: 10,
              }}
            >
              SPACEX STARMIND LICENSE: 1,000,000
            </div>
            <div
              style={{
                width: starmindBar,
                height: 52,
                backgroundColor: ORBIT_PALETTE.signal,
                display: "flex",
                alignItems: "center",
                paddingLeft: 18,
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_FONTS.display,
                  fontSize: 40,
                  fontWeight: 800,
                  color: ORBIT_PALETTE.white,
                }}
              >
                1,000,000 SATELLITES
              </span>
            </div>
          </div>
        </div>

        {/* === RIGHT STATION (x: 1080..2160): NORWAY GRID PAUSE === */}
        <div
          style={{
            position: "absolute",
            left: 1080 + 74,
            top: 225,
            width: 932,
          }}
        >
          <MaskedKineticLine
            words={["WHY", "LEAVE"]}
            startFrame={beat3StartFrame}
            staggerFrames={3}
            fontSize={136}
            color={ORBIT_PALETTE.white}
            align="left"
          />
          <MaskedKineticLine
            words={["EARTH?"]}
            startFrame={beat3StartFrame + 5}
            staggerFrames={3}
            fontSize={136}
            color={ORBIT_PALETTE.signal}
            align="left"
          />
          <div
            style={{
              marginTop: 16,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: ORBIT_PALETTE.steelLight,
            }}
          >
            Norway grid requests outgrew national power capacity
          </div>

          {/* Proportional GW Bars: 34 GW vs 25 GW */}
          <div style={{ marginTop: 72 }}>
            <div
              style={{
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 26,
                fontWeight: 700,
                color: ORBIT_PALETTE.steelLight,
                marginBottom: 12,
              }}
            >
              DATA CENTER GRID REQUESTS
            </div>
            <div
              style={{
                width: demandBar,
                height: 64,
                backgroundColor: ORBIT_PALETTE.signal,
                display: "flex",
                alignItems: "center",
                paddingLeft: 20,
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_FONTS.display,
                  fontSize: 50,
                  fontWeight: 800,
                  color: ORBIT_PALETTE.white,
                }}
              >
                34 GW
              </span>
            </div>

            <div
              style={{
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 26,
                fontWeight: 700,
                color: ORBIT_PALETTE.steelLight,
                marginTop: 42,
                marginBottom: 12,
              }}
            >
              NORWAY ENTIRE NATIONAL PEAK
            </div>
            <div
              style={{
                width: peakBar,
                height: 64,
                backgroundColor: ORBIT_PALETTE.steel,
                display: "flex",
                alignItems: "center",
                paddingLeft: 20,
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_FONTS.display,
                  fontSize: 50,
                  fontWeight: 800,
                  color: ORBIT_PALETTE.white,
                }}
              >
                25 GW
              </span>
            </div>
          </div>

          {/* Callout: Grid Connections Paused */}
          <div
            style={{
              marginTop: 72,
              opacity: pausePop,
              transform: `translateY(${interpolate(pausePop, [0, 1], [30, 0])}px)`,
              borderLeft: `8px solid ${ORBIT_PALETTE.signal}`,
              paddingLeft: 30,
            }}
          >
            <div
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 88,
                fontWeight: 800,
                lineHeight: 0.95,
                color: ORBIT_PALETTE.white,
              }}
            >
              CONNECTIONS PAUSED
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 30,
                color: ORBIT_PALETTE.steelLight,
              }}
            >
              Statnett froze new reservations until at least August 2027
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 3 (Beat 4 + Beat 5):
 * Single Locked Engineering Schematic with Smooth In-Place Color Inversion.
 * Beat 4 (Warm Paper #F4F1EA): 100X Cost Catch (Google Energy Chief + $170B/GW).
 * Beat 5 (Deep Space Ink #0E1117): > 600 KM Debris Plan Still Unapproved.
 */
export const ContinuousCostAndDebrisScene: React.FC<{
  beat4StartFrame: number;
  beat5StartFrame: number;
}> = ({ beat4StartFrame, beat5StartFrame }) => {
  const frame = useCurrentFrame();
  const f4 = Math.max(0, frame - beat4StartFrame);
  const f5 = Math.max(0, frame - beat5StartFrame);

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

  const mainCol = interpolateColors(
    invertP,
    [0, 1],
    [ORBIT_PALETTE.ink, ORBIT_PALETTE.white]
  );
  const subCol = interpolateColors(
    invertP,
    [0, 1],
    [ORBIT_PALETTE.steel, ORBIT_PALETTE.steelLight]
  );
  const ruleCol = interpolateColors(
    invertP,
    [0, 1],
    ["rgba(14,17,23,0.22)", "rgba(255,255,255,0.22)"]
  );

  const costBar = interpolate(f4, [18, 56], [0, 860], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const altProgress = interpolate(f5, [6, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: 225,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      {invertP < 0.5 ? (
        <div style={{ opacity: 1 - invertP * 2 }}>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 220,
              fontWeight: 800,
              lineHeight: 0.84,
              letterSpacing: "-0.025em",
              color: ORBIT_PALETTE.signal,
            }}
          >
            100X COST
          </div>
          <MaskedKineticLine
            words={["IN", "ORBIT"]}
            startFrame={beat4StartFrame + 4}
            staggerFrames={3}
            fontSize={132}
            color={ORBIT_PALETTE.ink}
            align="left"
          />
          <div
            style={{
              marginTop: 16,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: ORBIT_PALETTE.steel,
            }}
          >
            Google's energy chief warns launch and hardware costs dwarf Earth
          </div>
        </div>
      ) : (
        <div style={{ opacity: (invertP - 0.5) * 2 }}>
          <MaskedKineticLine
            words={["DEBRIS", "PLAN"]}
            startFrame={beat5StartFrame}
            staggerFrames={3}
            fontSize={140}
            color={ORBIT_PALETTE.white}
            accentWord="DEBRIS"
            accentColor={ORBIT_PALETTE.signal}
            align="left"
          />
          <MaskedKineticLine
            words={["UNAPPROVED"]}
            startFrame={beat5StartFrame + 5}
            staggerFrames={3}
            fontSize={136}
            color={ORBIT_PALETTE.signal}
            align="left"
          />
          <div
            style={{
              marginTop: 16,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: ORBIT_PALETTE.steelLight,
            }}
          >
            Satellites above 600 km still lack FCC debris clearance
          </div>
        </div>
      )}

      {/* === SHARED ARCHITECTURAL METER AREA (y: 740..1360) === */}
      <div style={{ marginTop: 64 }}>
        {invertP < 0.5 ? (
          <div style={{ opacity: 1 - invertP * 2 }}>
            <div
              style={{
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 26,
                fontWeight: 700,
                color: subCol,
                marginBottom: 12,
              }}
            >
              TERRESTRIAL DATA CENTER (1X BASELINE)
            </div>
            <div
              style={{
                width: 18,
                height: 46,
                backgroundColor: ORBIT_PALETTE.ink,
              }}
            />

            <div
              style={{
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 26,
                fontWeight: 700,
                color: subCol,
                marginTop: 42,
                marginBottom: 12,
              }}
            >
              ORBITAL COMPUTE ESTIMATE (UP TO 100X)
            </div>
            <div
              style={{
                width: costBar,
                height: 62,
                backgroundColor: ORBIT_PALETTE.signal,
                display: "flex",
                alignItems: "center",
                paddingLeft: 20,
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_FONTS.display,
                  fontSize: 44,
                  fontWeight: 800,
                  color: ORBIT_PALETTE.white,
                }}
              >
                ~$170B / GW UPFRONT
              </span>
            </div>

            <div
              style={{
                marginTop: 42,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 26,
                fontWeight: 700,
                color: mainCol,
              }}
            >
              No technicians can swap failed GPUs in low-Earth orbit
            </div>
          </div>
        ) : (
          <div style={{ opacity: (invertP - 0.5) * 2 }}>
            <svg viewBox="0 0 932 480" width="932" height="480">
              {/* Altitude Axis: 500 km to 1,002 km */}
              <line
                x1="40"
                y1="380"
                x2="892"
                y2="380"
                stroke={ruleCol}
                strokeWidth="3"
              />
              <text
                x="40"
                y="420"
                fill={subCol}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="26"
                fontWeight="700"
              >
                500 KM ORBIT
              </text>
              <text
                x="892"
                y="420"
                textAnchor="end"
                fill={subCol}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="26"
                fontWeight="700"
              >
                1,002 KM CEILING
              </text>

              {/* 600 KM Threshold Line */}
              <line
                x1="280"
                y1="80"
                x2="280"
                y2="380"
                stroke={ORBIT_PALETTE.white}
                strokeWidth="4"
                strokeDasharray="10 10"
              />
              <text
                x="280"
                y="54"
                textAnchor="middle"
                fill={ORBIT_PALETTE.white}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="44"
                fontWeight="800"
              >
                600 KM LIMIT
              </text>

              {/* Unapproved Zone > 600 km */}
              <rect
                x="284"
                y="140"
                width={604 * altProgress}
                height="180"
                fill="rgba(225, 60, 25, 0.24)"
                stroke={ORBIT_PALETTE.signal}
                strokeWidth="4"
              />
              <text
                x="586"
                y="222"
                textAnchor="middle"
                fill={ORBIT_PALETTE.white}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="54"
                fontWeight="800"
                opacity={altProgress}
              >
                DEBRIS REVIEW PENDING
              </text>
              <text
                x="586"
                y="268"
                textAnchor="middle"
                fill={ORBIT_PALETTE.steelLight}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="24"
                fontWeight="700"
                opacity={altProgress}
              >
                FCC deadlines: 2033 first launch | 2040 full fleet
              </text>
            </svg>
            <div
              style={{
                marginTop: 12,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 24,
                fontWeight: 700,
                color: subCol,
              }}
            >
              Source: FCC DA 26-1273 / CNN / Rystad Energy (Nov 2026)
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
