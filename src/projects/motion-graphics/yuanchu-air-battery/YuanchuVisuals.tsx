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
 * CONTINUOUS ENGINE 1 (Beat 2 + Beat 3: 6.75s -> 12.75s)
 * Single 2160px editorial canvas panning horizontally from
 * Nov 16 Grid Connection -> 110m Underground Cavern Cross-Section.
 * Zero cartoon icons (R-04), zero slide cuts (MOTION 3).
 */
export const ContinuousGridAndCavernScene: React.FC<{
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

  const driftY = interpolate(f2, [0, 180], [0, -14], {
    extrapolateRight: "clamp",
  });

  // Beat 2: grid connection pulse (0..1)
  const connectDraw = interpolate(f2, [6, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const dashShift = -(f2 * 6);

  // Beat 3: caverns rise out of the ground line
  const cavernRise = interpolate(f3, [4, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 1, 0.5, 1),
  });
  const stampPop = spring({
    frame: Math.max(0, f3 - 18),
    fps,
    config: { damping: 14, stiffness: 260 },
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
        {/* === LEFT STATION (x: 0..1080) Beat 2: Nov 16 Grid Connection === */}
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
              color: PALETTE.teal,
            }}
          >
            NOV 16
          </div>
          <MaskedKineticLine
            words={["JOINED", "THE", "GRID"]}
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
            Yumen, Gansu, China. First grid connection.
          </div>

          {/* Live grid feed line: power flows from the plant into the grid */}
          <svg
            viewBox="0 0 920 300"
            width="920"
            height="300"
            style={{ marginTop: 90 }}
          >
            <line
              x1="20"
              y1="60"
              x2="900"
              y2="60"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="10"
            />
            <line
              x1="20"
              y1="60"
              x2="900"
              y2="60"
              stroke={PALETTE.teal}
              strokeWidth="10"
              strokeDasharray="34 22"
              strokeDashoffset={dashShift}
              strokeLinecap="round"
              opacity={connectDraw}
            />
            <circle
              cx={20 + 880 * connectDraw}
              cy="60"
              r={16}
              fill={PALETTE.teal}
              opacity={connectDraw}
            />
            <text
              x="20"
              y="140"
              fill={PALETTE.steelLight}
              fontFamily={EDITORIAL_FONTS.sans}
              fontSize="28"
              fontWeight="700"
            >
              300 MW FEEDING THE GRID
            </text>
            <text
              x="20"
              y="196"
              fill={PALETTE.white}
              fontFamily={EDITORIAL_FONTS.display}
              fontSize="64"
              fontWeight="800"
            >
              WORLD FIRST AT THIS SCALE
            </text>
          </svg>
        </div>

        {/* === RIGHT STATION (x: 1080..2160) Beat 3: Cavern Cross-Section === */}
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
              color: PALETTE.teal,
            }}
          >
            110 M
          </div>
          <MaskedKineticLine
            words={["METERS", "DOWN"]}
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
            Four artificial rock caverns, 200,000 m3 combined
          </div>

          {/* True architectural cross-section: ground line, shaft, 4 caverns */}
          <svg
            viewBox="0 0 920 600"
            width="920"
            height="600"
            style={{ marginTop: 56 }}
          >
            {/* Ground surface */}
            <line
              x1="20"
              y1="70"
              x2="900"
              y2="70"
              stroke={PALETTE.white}
              strokeWidth="6"
            />
            <text
              x="20"
              y="48"
              fill={PALETTE.steelLight}
              fontFamily={EDITORIAL_FONTS.sans}
              fontSize="26"
              fontWeight="700"
            >
              GROUND LEVEL
            </text>
            {/* Depth ruler */}
            <line
              x1="60"
              y1="70"
              x2="60"
              y2="470"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="3"
              strokeDasharray="8 8"
            />
            <text
              x="76"
              y="470"
              fill={PALETTE.teal}
              fontFamily={EDITORIAL_FONTS.sans}
              fontSize="26"
              fontWeight="700"
            >
              110 M
            </text>
            {/* Vertical shaft */}
            <rect
              x="420"
              y="70"
              width="80"
              height={340 * cavernRise}
              fill="rgba(255,255,255,0.14)"
            />
            {/* Four caverns rising out of the rock */}
            {[
              { x: 150, y: 300, w: 240, h: 110 },
              { x: 430, y: 330, w: 240, h: 110 },
              { x: 690, y: 300, w: 180, h: 110 },
              { x: 280, y: 440, w: 360, h: 70 },
            ].map((c, i) => (
              <g key={i} opacity={cavernRise}>
                <rect
                  x={c.x}
                  y={c.y + (1 - cavernRise) * 40}
                  width={c.w}
                  height={c.h}
                  rx="36"
                  fill={i === 1 ? PALETTE.teal : "rgba(255,255,255,0.10)"}
                  stroke={PALETTE.teal}
                  strokeWidth="4"
                />
              </g>
            ))}
            <text
              x="460"
              y="578"
              textAnchor="middle"
              fill={PALETTE.white}
              fontFamily={EDITORIAL_FONTS.display}
              fontSize="52"
              fontWeight="800"
              opacity={stampPop}
            >
              4 CAVERNS, 200,000 m3
            </text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CONTINUOUS ENGINE 2 (Beat 4 + Beat 5: 12.75s -> 22.25s)
 * 300 MW stat -> Zoom-Through Dive INTO the teal flood for the 1,800 MWh payoff
 * -> True proportional 6 HRS vs 4 HRS duration bars.
 */
export const CavernToPayoffDiveScene: React.FC<{
  beat4StartFrame: number;
  beat4bStartFrame: number;
  beat5StartFrame: number;
}> = ({ beat4StartFrame, beat4bStartFrame, beat5StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f4 = Math.max(0, frame - beat4StartFrame);
  const f4b = Math.max(0, frame - beat4bStartFrame);
  const f5 = Math.max(0, frame - beat5StartFrame);

  // Phase 1 -> 2: zoom straight INTO the 300 MW stat to flood the screen teal
  const diveP = interpolate(
    frame,
    [beat4bStartFrame - 8, beat4bStartFrame + 10],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  // Phase 2 -> 3: teal payoff sheet lifts away to reveal the duration bars
  const toBarP = interpolate(
    frame,
    [beat5StartFrame - 8, beat5StartFrame + 10],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const statOp = interpolate(diveP, [0, 0.7], [1, 0], {
    extrapolateRight: "clamp",
  });
  const statScale = interpolate(diveP, [0, 1], [1.0, 1.6]);

  const payoffSpring = spring({
    frame: Math.max(0, f4b - 2),
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.7 },
  });
  const payoffOp = interpolate(diveP, [0.5, 0.95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Payoff sheet fades out as the duration bars fade in (toBarP)
  const payoffExit = interpolate(toBarP, [0, 0.7], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const yuanchuBar = spring({
    frame: f5,
    fps,
    config: { damping: 16, stiffness: 220 },
  });
  const lithBar = spring({
    frame: Math.max(0, f5 - 6),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.85 },
  });
  const barStageOp =
    interpolate(toBarP, [0.25, 1], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(diveP, [0, 1], [1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* === LAYER A: Beat 4 (300 MW giant stat) === */}
      {statOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: statOp,
            transform: `scale(${statScale})`,
            transformOrigin: "50% 45%",
            paddingTop: 290,
            paddingLeft: 74,
            paddingRight: 74,
          }}
        >
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 300,
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: "-0.03em",
              color: PALETTE.teal,
            }}
          >
            300
          </div>
          <MaskedKineticLine
            words={["MEGAWATTS"]}
            startFrame={beat4StartFrame + 4}
            staggerFrames={3}
            fontSize={128}
            color={PALETTE.ink}
            align="left"
          />
          <div
            style={{
              marginTop: 18,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
            }}
          >
            One plant. Four caverns. Buried underground.
          </div>
          <div
            style={{
              width: interpolate(f4, [8, 26], [0, 932], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              }),
              height: 5,
              backgroundColor: PALETTE.teal,
              marginTop: 52,
            }}
          />
        </AbsoluteFill>
      )}

      {/* === LAYER B: Beat 4B (Core Payoff: solid teal flood "1,800 MWh") === */}
      {payoffOp * payoffExit > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: payoffOp * payoffExit,
            backgroundColor: PALETTE.teal,
            justifyContent: "flex-start",
            alignItems: "flex-start",
            paddingTop: 420,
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
            1,800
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
            words={["MEGAWATT", "HOURS"]}
            startFrame={beat4bStartFrame + 5}
            staggerFrames={3}
            fontSize={106}
            color={PALETTE.ink}
            align="left"
          />
          <div
            style={{
              marginTop: 26,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.paper,
            }}
          >
            Enough stored energy for six hours at full power
          </div>
        </AbsoluteFill>
      )}

      {/* === LAYER C: Beat 5 (6 HRS vs 4 HRS true proportional bars) === */}
      {barStageOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: barStageOp,
            backgroundColor: PALETTE.ink,
            paddingTop: 290,
            paddingLeft: 74,
            paddingRight: 74,
          }}
        >
          <MaskedKineticLine
            words={["6", "HOURS", "OF", "FULL", "POWER"]}
            startFrame={beat5StartFrame}
            staggerFrames={3}
            fontSize={108}
            color={PALETTE.white}
            accentWord="6"
            accentColor={PALETTE.teal}
            align="left"
          />
          <div
            style={{
              marginTop: 12,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steelLight,
            }}
          >
            Most lithium plants stop at four hours
          </div>

          <div style={{ marginTop: 48 }}>
            <svg viewBox="0 0 920 740" width="920" height="740">
              {[0, 2, 4, 6].map((v) => {
                const y = 640 - (v / 6) * 540;
                return (
                  <g key={v}>
                    <line
                      x1="80"
                      y1={y}
                      x2="880"
                      y2={y}
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="2"
                    />
                    <text
                      x="64"
                      y={y + 8}
                      textAnchor="end"
                      fill={PALETTE.steelLight}
                      fontFamily={EDITORIAL_FONTS.sans}
                      fontSize="24"
                      fontWeight="700"
                    >
                      {v}h
                    </text>
                  </g>
                );
              })}

              {/* 4 HRS lithium stub (proportional: 4/6 of the tall bar) */}
              <rect
                x="170"
                y={640 - 360 * lithBar}
                width="190"
                height={360 * lithBar}
                fill={PALETTE.steel}
              />
              <text
                x="265"
                y={640 - 360 * lithBar - 20}
                textAnchor="middle"
                fill={PALETTE.steelLight}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="58"
                fontWeight="800"
              >
                4 HRS
              </text>
              <text
                x="265"
                y="694"
                textAnchor="middle"
                fill={PALETTE.steelLight}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="26"
                fontWeight="700"
              >
                Typical lithium
              </text>

              {/* 6 HRS Yuanchu air column */}
              <rect
                x="510"
                y={640 - 540 * yuanchuBar}
                width="260"
                height={540 * yuanchuBar}
                fill={PALETTE.teal}
              />
              <text
                x="640"
                y={640 - 540 * yuanchuBar - 22}
                textAnchor="middle"
                fill={PALETTE.white}
                fontFamily={EDITORIAL_FONTS.display}
                fontSize="106"
                fontWeight="800"
              >
                {Math.round(6 * Math.min(1, yuanchuBar))} HRS
              </text>
              <text
                x="640"
                y="694"
                textAnchor="middle"
                fill={PALETTE.white}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="28"
                fontWeight="700"
              >
                Yuanchu air battery
              </text>
            </svg>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * CONTINUOUS ENGINE 3 (Beat 6 + Beat 7: 22.25s -> 33.00s)
 * SINGLE LOCKED PHYSICAL CROSS-SECTION: ZERO SLIDE CUT between Charge and Discharge!
 * Cavern pressure fills during charge, drains during discharge, lighting inverts in place.
 */
export const ContinuousChargeDischargeChamber: React.FC<{
  beat6StartFrame: number;
  beat7StartFrame: number;
}> = ({ beat6StartFrame, beat7StartFrame }) => {
  const frame = useCurrentFrame();
  const f6 = Math.max(0, frame - beat6StartFrame);
  const f7 = Math.max(0, frame - beat7StartFrame);

  // Smooth 16-frame in-place inversion from Charge (0) -> Discharge (1)
  const invertP = interpolate(
    frame,
    [beat7StartFrame - 4, beat7StartFrame + 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.65, 0, 0.35, 1),
    }
  );

  // Cavern pressure: fills 0 -> 1 during charge, drains 1 -> 0 during discharge
  const fillProgress = interpolate(f6, [18, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 1, 0.5, 1),
  });
  const drainProgress = interpolate(f7, [6, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 1, 0.5, 1),
  });
  const pressure =
    frame < beat7StartFrame ? fillProgress : Math.max(0, 1 - drainProgress);

  const strokeCol = interpolateColors(
    invertP,
    [0, 1],
    [PALETTE.ink, PALETTE.white]
  );
  const chamberFill = interpolateColors(
    invertP,
    [0, 1],
    [PALETTE.paperDim, "#1B1E24"]
  );
  const subTextColor = interpolateColors(
    invertP,
    [0, 1],
    [PALETTE.steel, PALETTE.steelLight]
  );

  const flowShift = frame < beat7StartFrame ? -(f6 * 7) : f7 * 7;

  return (
    <AbsoluteFill
      style={{
        paddingTop: 295,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      {/* Dynamic In-Place Headline Swapping Cleanly via Mask */}
      <div style={{ height: 260, position: "relative" }}>
        {invertP < 0.95 && (
          <div style={{ position: "absolute", inset: 0, opacity: 1 - invertP }}>
            <MaskedKineticLine
              words={["NO", "RARE", "METALS"]}
              startFrame={beat6StartFrame}
              staggerFrames={3}
              fontSize={112}
              color={PALETTE.ink}
              accentWord="METALS"
              accentColor={PALETTE.teal}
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
              No chemical waste. Just rock and air.
            </div>
          </div>
        )}
        {invertP > 0.05 && (
          <div style={{ position: "absolute", inset: 0, opacity: invertP }}>
            <MaskedKineticLine
              words={["CHARGE", "8", "HOURS"]}
              startFrame={beat7StartFrame + 2}
              staggerFrames={3}
              fontSize={112}
              color={PALETTE.white}
              accentWord="8"
              accentColor={PALETTE.teal}
              align="left"
            />
            <div
              style={{
                marginTop: 14,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 30,
                color: PALETTE.steelLight,
              }}
            >
              Compressors push air in. Release it, turbines spin for six.
            </div>
          </div>
        )}
      </div>

      {/* SINGLE LOCKED ARCHITECTURAL CUTAWAY: caverns + compressor + turbine */}
      <div style={{ marginTop: 40, display: "flex", justifyContent: "center" }}>
        <svg viewBox="0 0 920 620" width="920" height="620">
          {/* Ground line above the caverns */}
          <line
            x1="120"
            y1="60"
            x2="800"
            y2="60"
            stroke={strokeCol}
            strokeWidth="5"
          />
          <text
            x="120"
            y="44"
            fill={subTextColor}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="24"
            fontWeight="700"
          >
            GROUND LEVEL
          </text>

          {/* Outer rock casing (sharp architectural radius, no cartoon bubble) */}
          <rect
            x="230"
            y="90"
            width="460"
            height="370"
            rx="14"
            fill={chamberFill}
            stroke={strokeCol}
            strokeWidth="6"
          />

          {/* 4 caverns filling with pressurised air, then draining */}
          {[
            { x: 260, y: 130, w: 190, h: 90 },
            { x: 470, y: 130, w: 190, h: 90 },
            { x: 260, y: 250, w: 190, h: 90 },
            { x: 470, y: 250, w: 190, h: 90 },
          ].map((c, i) => {
            const localP = Math.max(
              0,
              Math.min(1, pressure * 1.3 - i * 0.1)
            );
            return (
              <g key={i}>
                <rect
                  x={c.x}
                  y={c.y}
                  width={c.w}
                  height={c.h}
                  rx="30"
                  fill="none"
                  stroke={strokeCol}
                  strokeWidth="3.5"
                />
                <rect
                  x={c.x + 8}
                  y={c.y + c.h - 8 - (c.h - 16) * localP}
                  width={c.w - 16}
                  height={(c.h - 16) * localP}
                  rx="24"
                  fill={PALETTE.teal}
                  opacity={0.35 + 0.65 * localP}
                />
              </g>
            );
          })}
          {/* Cavern row labels */}
          <text
            x="460"
            y="400"
            textAnchor="middle"
            fill={subTextColor}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="24"
            fontWeight="700"
          >
            4 CAVERNS AT 180 BAR
          </text>

          {/* Left channel: compressor + air stream (direction reverses) */}
          <rect
            x="96"
            y="180"
            width="104"
            height="120"
            rx="10"
            fill="none"
            stroke={strokeCol}
            strokeWidth="4"
          />
          <text
            x="148"
            y="228"
            textAnchor="middle"
            fill={strokeCol}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="22"
            fontWeight="700"
          >
            AIR
          </text>
          <text
            x="148"
            y="258"
            textAnchor="middle"
            fill={strokeCol}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="22"
            fontWeight="700"
          >
            {frame < beat7StartFrame ? "IN" : "OUT"}
          </text>
          {[0, 1, 2].map((i) => {
            const phase =
              (((frame - beat6StartFrame) * 2.5 + i * 33) % 100) / 100;
            const px =
              frame < beat7StartFrame
                ? interpolate(phase, [0, 1], [204, 226])
                : interpolate(phase, [0, 1], [226, 204]);
            const py = 205 + i * 40;
            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r="9"
                fill={PALETTE.teal}
                opacity={Math.sin(phase * Math.PI)}
              />
            );
          })}
          <text
            x="148"
            y="330"
            textAnchor="middle"
            fill={subTextColor}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="24"
            fontWeight="700"
          >
            {frame < beat7StartFrame ? "Compressor" : "Air released"}
          </text>

          {/* Right channel: turbine busbar (no cartoon lightning bolt R-04!) */}
          <line
            x1="696"
            y1="270"
            x2="890"
            y2="270"
            stroke={PALETTE.teal}
            strokeWidth="12"
            strokeDasharray="24 14"
            strokeDashoffset={flowShift}
            strokeLinecap="round"
          />
          <polygon
            points={
              frame < beat7StartFrame
                ? "700,270 734,248 734,292"
                : "894,270 860,248 860,292"
            }
            fill={PALETTE.teal}
          />
          <circle
            cx="795"
            cy="180"
            r="52"
            fill="none"
            stroke={strokeCol}
            strokeWidth="4"
          />
          <circle
            cx="795"
            cy="180"
            r="34"
            fill="none"
            stroke={PALETTE.teal}
            strokeWidth="3"
            strokeDasharray="10 8"
            strokeDashoffset={frame < beat7StartFrame ? 0 : -f7 * 4}
          />
          <text
            x="795"
            y="188"
            textAnchor="middle"
            fill={strokeCol}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="20"
            fontWeight="700"
          >
            MW
          </text>
          <text
            x="795"
            y="335"
            textAnchor="middle"
            fill={PALETTE.teal}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="26"
            fontWeight="700"
          >
            {frame < beat7StartFrame ? "Charging" : "Turbine spins"}
          </text>

          {/* Bottom live state equation */}
          <text
            x="460"
            y="538"
            textAnchor="middle"
            fill={strokeCol}
            fontFamily={EDITORIAL_FONTS.display}
            fontSize="48"
            fontWeight="800"
            letterSpacing="0.02em"
          >
            {frame < beat7StartFrame
              ? "AIR IN  +  PRESSURE  =  STORED"
              : "RELEASED AIR  =  TURBINE POWER"}
          </text>
          {/* Cavern pressure meter */}
          <rect
            x="230"
            y="568"
            width="460"
            height="8"
            fill="rgba(128,128,128,0.22)"
          />
          <rect
            x="230"
            y="568"
            width={460 * pressure}
            height="8"
            fill={PALETTE.teal}
          />
          <text
            x="700"
            y="576"
            fill={subTextColor}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="22"
            fontWeight="700"
          >
            {Math.round(pressure * 100)}%
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CONTINUOUS ENGINE 4 (Beat 8 + Beat 9: 33.00s -> 38.55s)
 * Single 2160px horizontal canvas panning right from
 * 72% Developer-Reported Efficiency Gauge -> 600 GWh/Year Projection + Sources.
 * Both figures are developer claims: attribution is printed on the canvas itself.
 */
export const ContinuousEfficiencyToYearlyScene: React.FC<{
  beat8StartFrame: number;
  beat9StartFrame: number;
}> = ({ beat8StartFrame, beat9StartFrame }) => {
  const frame = useCurrentFrame();
  const f8 = Math.max(0, frame - beat8StartFrame);
  const f9 = Math.max(0, frame - beat9StartFrame);

  const panP = interpolate(
    frame,
    [beat9StartFrame - 4, beat9StartFrame + 16],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );
  const panX = interpolate(panP, [0, 1], [0, -1080]);

  const gaugeW = interpolate(f8, [6, 42], [0, 662], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const pctVal = Math.round(interpolate(gaugeW, [0, 662], [0, 72]));

  const gwhCount = Math.round(
    interpolate(f9, [4, 42], [0, 600], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );
  const dash = -(f8 * 8);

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
        {/* === LEFT STATION (Beat 8): 72% Efficiency Gauge === */}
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
              fontSize: 220,
              fontWeight: 800,
              lineHeight: 0.88,
              letterSpacing: "-0.02em",
              color: PALETTE.teal,
            }}
          >
            {pctVal}%
          </div>
          <MaskedKineticLine
            words={["EFFICIENCY"]}
            startFrame={beat8StartFrame + 4}
            staggerFrames={3}
            fontSize={118}
            color={PALETTE.ink}
            align="left"
          />
          <div
            style={{
              marginTop: 16,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.ink,
            }}
          >
            Developers report. Not yet independently confirmed.
          </div>

          {/* True proportional efficiency gauge (0-100%) */}
          <div style={{ marginTop: 84 }}>
            <svg viewBox="0 0 920 260" width="920" height="260">
              {[0, 25, 50, 75, 100].map((v) => {
                const x = 20 + (v / 100) * 880;
                return (
                  <g key={v}>
                    <line
                      x1={x}
                      y1="10"
                      x2={x}
                      y2="26"
                      stroke={PALETTE.steel}
                      strokeWidth="3"
                    />
                    <text
                      x={x}
                      y="58"
                      textAnchor="middle"
                      fill={PALETTE.steel}
                      fontFamily={EDITORIAL_FONTS.sans}
                      fontSize="24"
                      fontWeight="700"
                    >
                      {v}%
                    </text>
                  </g>
                );
              })}
              <rect
                x="20"
                y="90"
                width="880"
                height="64"
                fill={PALETTE.paperDim}
              />
              <rect
                x="20"
                y="90"
                width={gaugeW}
                height="64"
                fill={PALETTE.teal}
              />
              <text
                x="20"
                y="210"
                fill={PALETTE.steel}
                fontFamily={EDITORIAL_FONTS.sans}
                fontSize="28"
                fontWeight="700"
              >
                Round-trip efficiency, developer figure
              </text>
            </svg>
          </div>
        </div>

        {/* === RIGHT STATION (Beat 9): 600 GWh/Year Projection === */}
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
              fontSize: 220,
              fontWeight: 800,
              lineHeight: 0.88,
              letterSpacing: "-0.02em",
              color: PALETTE.teal,
            }}
          >
            {gwhCount}
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 84,
              fontWeight: 800,
              color: PALETTE.ink,
              textTransform: "uppercase",
            }}
          >
            GIGAWATT HOURS
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              color: PALETTE.steel,
            }}
          >
            Projected output every year. Developers project.
          </div>

          {/* Yearly output bar vs one full charge cycle */}
          <div style={{ marginTop: 84, display: "flex", flexDirection: "column", gap: 46 }}>
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: EDITORIAL_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 700,
                  color: PALETTE.ink,
                  marginBottom: 14,
                }}
              >
                <span>One full discharge</span>
                <span>1,800 MWh</span>
              </div>
              <div style={{ width: 920, height: 64, backgroundColor: PALETTE.paperDim }}>
                <div
                  style={{
                    width: interpolate(f9, [10, 30], [0, 28], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    height: 64,
                    backgroundColor: PALETTE.steel,
                  }}
                />
              </div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: EDITORIAL_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 700,
                  color: PALETTE.ink,
                  marginBottom: 14,
                }}
              >
                <span>Projected yearly output</span>
                <span>600 GWh</span>
              </div>
              <div style={{ width: 920, height: 64, backgroundColor: PALETTE.paperDim }}>
                <div
                  style={{
                    width: interpolate(f9, [16, 44], [0, 920], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.bezier(0.16, 1, 0.3, 1),
                    }),
                    height: 64,
                    backgroundColor: PALETTE.teal,
                  }}
                />
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 60,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 24,
              color: PALETTE.steel,
            }}
          >
            Sources: pv magazine, China Energy Engineering Corporation, CCTV
            (Nov 2026)
          </div>
        </div>

        {/* === CONTINUOUS LIVE BUSBAR LINKING BEAT 8 -> BEAT 9 (y=1185) === */}
        <svg
          viewBox="0 0 2160 120"
          width="2160"
          height="120"
          style={{ position: "absolute", left: 0, top: 1140 }}
        >
          <line
            x1="74"
            y1="60"
            x2="2086"
            y2="60"
            stroke={PALETTE.paperDim}
            strokeWidth="10"
          />
          <line
            x1="74"
            y1="60"
            x2="2086"
            y2="60"
            stroke={PALETTE.teal}
            strokeWidth="10"
            strokeDasharray="34 22"
            strokeDashoffset={dash}
          />
          <text
            x="74"
            y="108"
            fill={PALETTE.teal}
            fontFamily={EDITORIAL_FONTS.sans}
            fontSize="26"
            fontWeight="700"
          >
            300 MW / 1,800 MWh compressed-air storage, Yumen, Gansu
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
