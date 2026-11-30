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
 * DeepMind: "Google's AI Is Now Building Its Own Successor"
 * Design Read: the AI is no longer just the tool, it is now part of the
 * team that builds the next AI. The closing loop IS the story: agents
 * pick the experiments, compute follows, the next model arrives faster.
 * One thematic accent only: neon cyan (Gemini's own glow, distinct from
 * Anthropic business blue, Fed green, Yuanchu teal, Nvidia violet,
 * NASA amber, Stocks gold, Brenner slate).
 */
export const ACCENT_CYAN = "#0891B2";
export const ACCENT_CYAN_LIGHT = "#22D3EE";
export const ACCENT_CYAN_PALE = "#CFFAFE";

// Verified facts (Financial Times interview Nov 29 2026; Google DeepMind;
// see ~/workspace/atlas-of-the-globe/video-deepmind/script.md).
// DeepMind chief Koray Kavukcuoglu told the FT that recursive
// self-improvement is behind Gemini's recent capability jump and faster
// release cadence. Four Gemini 4 models shipped in a compressed window:
// Argon, Carbon, Hydrogen, Neon. Gemini 4 Neon sets daily usage records
// in Antigravity and the Gemini app since mid-November. AI agents now
// decide how part of DeepMind's compute is used for Gemini experiments.
// Full recursive self-improvement is still far off; Google will not
// remove human oversight. AlphaEvolve found a faster matrix-multiplication
// breakdown: kernel +23% performance, Gemini training time cut about 1%.

/**
 * BEAT 1 (0.00s - 1.82s): Asymmetric Editorial Hook ("AI BUILDING AI")
 * The opening text is the hero; the admission is the evidence.
 */
export const Beat1HookDeepMind: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "AI BUILDING AI" */}
      <MaskedKineticLine
        words={["AI", "BUILDING"]}
        startFrame={0}
        staggerFrames={3}
        fontSize={118}
        color={ACCENT_CYAN}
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
        AI
      </div>
      <div
        style={{
          width: interpolate(heroSpring, [0, 1], [0, 880]),
          height: 6,
          backgroundColor: ACCENT_CYAN,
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
        Google just admitted something big.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 2 (1.82s - 3.88s): The successor.
 * "ITS AI IS BUILDING ITS OWN SUCCESSOR" with a small three-step
 * chain: AI builds AI builds AI.
 */
export const SuccessorScene: React.FC<{ beat2StartFrame: number }> = ({
  beat2StartFrame,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - beat2StartFrame);

  const step = (i: number) =>
    interpolate(local - i * 6, [0, 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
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
        words={["ITS", "AI", "IS", "BUILDING"]}
        startFrame={beat2StartFrame}
        staggerFrames={3}
        fontSize={104}
        color={PALETTE.ink}
        align="left"
      />
      <MaskedKineticLine
        words={["ITS", "OWN", "SUCCESSOR"]}
        startFrame={beat2StartFrame + 9}
        staggerFrames={3}
        fontSize={104}
        color={ACCENT_CYAN}
        align="left"
      />
      {/* Three-step chain: AI -> AI -> AI */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginTop: 64,
        }}
      >
        {["AI", "AI", "AI"].map((label, i) => (
          <React.Fragment key={i}>
            {i > 0 && (
              <span
                style={{
                  fontFamily: EDITORIAL_FONTS.display,
                  fontSize: 64,
                  fontWeight: 800,
                  color: ACCENT_CYAN,
                  opacity: step(i),
                }}
              >
                {"->"}
              </span>
            )}
            <div
              style={{
                border: `4px solid ${i === 2 ? ACCENT_CYAN : PALETTE.ink}`,
                padding: "18px 34px",
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 64,
                fontWeight: 800,
                color: i === 2 ? ACCENT_CYAN : PALETTE.ink,
                opacity: step(i),
                transform: `translateY(${interpolate(step(i), [0, 1], [24, 0])}px)`,
              }}
            >
              {label}
            </div>
          </React.Fragment>
        ))}
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
          marginTop: 44,
          opacity: interpolate(local, [24, 36], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        The tool is now part of the team.
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 2 (Beat 3: Chief, 2160px continuous canvas pan)
 * Panel A: the man (DeepMind chief Koray Kavukcuoglu).
 * Panel B: the venue (told the Financial Times) + the quote.
 */
export const ChiefScene: React.FC<{
  beat3StartFrame: number;
  panProgress: number; // 0..1 across the chapter
}> = ({ beat3StartFrame, panProgress }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: 2160,
          transform: `translateX(${interpolate(panProgress, [0, 1], [0, -1080])}px)`,
        }}
      >
        {/* Panel A: the chief */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: "100%",
            paddingTop: 300,
            paddingLeft: 74,
            paddingRight: 74,
          }}
        >
          <MaskedKineticLine
            words={["DEEPMIND", "CHIEF"]}
            startFrame={beat3StartFrame}
            staggerFrames={3}
            fontSize={104}
            color={ACCENT_CYAN}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 150,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
              color: PALETTE.ink,
              marginTop: 12,
            }}
          >
            KORAY
            <br />
            KAVUKCUOGLU
          </div>
          <div
            style={{
              width: 880,
              height: 6,
              backgroundColor: ACCENT_CYAN,
              marginTop: 34,
              marginBottom: 30,
            }}
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: PALETTE.steel,
              opacity: interpolate(frame - beat3StartFrame, [14, 26], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Operational chief since August 2026.
          </div>
        </div>

        {/* Panel B: the venue + the quote */}
        <div
          style={{
            position: "absolute",
            left: 1080,
            top: 0,
            width: 1080,
            height: "100%",
            paddingTop: 300,
            paddingLeft: 74,
            paddingRight: 74,
          }}
        >
          <MaskedKineticLine
            words={["TOLD", "THE", "FINANCIAL", "TIMES"]}
            startFrame={beat3StartFrame + 30}
            staggerFrames={3}
            fontSize={96}
            color={PALETTE.ink}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 40,
              fontWeight: 700,
              lineHeight: 1.25,
              color: ACCENT_CYAN,
              marginTop: 48,
              opacity: interpolate(frame - beat3StartFrame, [44, 56], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {"\u201CBeing at the frontier is priority zero and Google is executing.\u201D"}
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              color: PALETTE.steel,
              marginTop: 28,
              opacity: interpolate(frame - beat3StartFrame, [52, 64], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Interview, November 29, 2026.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Rotating loop ring: a circular arrow. `arcDeg` sets how much of the
 * circle is drawn (270 = open loop, 330 = nearly closed).
 */
const LoopRing: React.FC<{
  size: number;
  color: string;
  arcDeg: number;
  rotationDeg: number;
  strokeWidth?: number;
}> = ({ size, color, arcDeg, rotationDeg, strokeWidth = 12 }) => {
  const r = size / 2 - strokeWidth;
  const c = 2 * Math.PI * r;
  const endAngle = (arcDeg * Math.PI) / 180;
  const tipX = size / 2 + r * Math.sin(endAngle);
  const tipY = size / 2 - r * Math.cos(endAngle);
  const tangent = endAngle + Math.PI / 2;
  const arrowLen = 34;
  const arrowW = 26;
  const ax = Math.sin(tangent);
  const ay = -Math.cos(tangent);
  const nx = Math.cos(tangent);
  const ny = Math.sin(tangent);
  const p1 = `${tipX + ax * arrowLen},${tipY + ay * arrowLen}`;
  const p2 = `${tipX + nx * (arrowW / 2)},${tipY + ny * (arrowW / 2)}`;
  const p3 = `${tipX - nx * (arrowW / 2)},${tipY - ny * (arrowW / 2)}`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <g transform={`rotate(${rotationDeg} ${size / 2} ${size / 2})`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${(arcDeg / 360) * c} ${c}`}
          strokeLinecap="butt"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <polygon points={`${p1} ${p2} ${p3}`} fill={color} />
      </g>
    </svg>
  );
};

/**
 * BEAT 4 (6.78s - 8.72s): Core Payoff, cyan flood.
 * "RECURSIVE SELF IMPROVEMENT DRIVES THE LEAP" + the loop ring.
 */
export const PayoffScene: React.FC<{ beat4StartFrame: number }> = ({
  beat4StartFrame,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - beat4StartFrame);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_CYAN,
        paddingTop: 260,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["RECURSIVE"]}
        startFrame={beat4StartFrame}
        staggerFrames={3}
        fontSize={128}
        color={PALETTE.white}
        align="left"
      />
      <MaskedKineticLine
        words={["SELF", "IMPROVEMENT"]}
        startFrame={beat4StartFrame + 6}
        staggerFrames={3}
        fontSize={128}
        color={PALETTE.ink}
        align="left"
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 40,
          marginTop: 44,
        }}
      >
        <div
          style={{
            opacity: interpolate(local, [10, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <LoopRing
            size={220}
            color={PALETTE.white}
            arcDeg={270}
            rotationDeg={local * 0.9}
          />
        </div>
        <div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.95,
              color: PALETTE.white,
            }}
          >
            DRIVES
            <br />
            THE LEAP
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              color: ACCENT_CYAN_PALE,
              marginTop: 20,
              opacity: interpolate(local, [22, 34], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            The AI improves the AI.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 4 (Beats 5-7: Models timeline + Neon records, paper)
 * Four Gemini 4 model blocks in release order, Neon filled accent.
 * Then the Neon daily-records sparkline (shape only, no invented numbers).
 */
export const ModelsScene: React.FC<{
  beat5StartFrame: number;
  beat6StartFrame: number;
  beat7StartFrame: number;
}> = ({ beat5StartFrame, beat6StartFrame, beat7StartFrame }) => {
  const frame = useCurrentFrame();
  const models = ["ARGON", "CARBON", "HYDROGEN", "NEON"];
  const neonOn = frame >= beat7StartFrame;

  return (
    <AbsoluteFill
      style={{
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["FOUR", "GEMINI", "MODELS"]}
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
          opacity: interpolate(frame - beat5StartFrame, [16, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        In a few months. One family, four releases.
      </div>

      {/* Four-model timeline */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginTop: 56,
        }}
      >
        {models.map((m, i) => {
          const on = interpolate(
            frame - (beat6StartFrame + i * 9),
            [0, 10],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.76, 0, 0.24, 1),
            }
          );
          const isNeon = m === "NEON";
          return (
            <div
              key={m}
              style={{
                flex: 1,
                backgroundColor: isNeon ? ACCENT_CYAN : PALETTE.paperDim,
                padding: "26px 10px",
                opacity: on,
                transform: `translateY(${interpolate(on, [0, 1], [28, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: EDITORIAL_FONTS.display,
                  fontSize: 44,
                  fontWeight: 800,
                  color: isNeon ? PALETTE.white : PALETTE.ink,
                  textAlign: "center",
                  letterSpacing: "-0.01em",
                }}
              >
                {m}
              </div>
              <div
                style={{
                  fontFamily: EDITORIAL_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 700,
                  color: isNeon ? ACCENT_CYAN_PALE : PALETTE.steel,
                  textAlign: "center",
                  marginTop: 6,
                }}
              >
                {isNeon ? "LATEST" : "GEMINI 4"}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          height: 4,
          backgroundColor: PALETTE.ink,
          marginTop: 18,
          opacity: interpolate(frame - beat6StartFrame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Neon daily records: rising sparkline, shape only, no numbers */}
      <div
        style={{
          marginTop: 64,
          opacity: interpolate(frame - beat7StartFrame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 64,
            fontWeight: 800,
            color: neonOn ? ACCENT_CYAN : PALETTE.ink,
          }}
        >
          NEON SETS DAILY USAGE RECORDS
        </div>
        <svg
          width={932}
          height={180}
          viewBox="0 0 932 180"
          style={{ marginTop: 24 }}
        >
          <polyline
            points="0,150 155,138 310,142 465,118 620,96 775,58 918,18"
            fill="none"
            stroke={ACCENT_CYAN}
            strokeWidth={8}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx={918} cy={18} r={12} fill={ACCENT_CYAN} />
        </svg>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 16,
          }}
        >
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.ink,
            }}
          >
            ANTIGRAVITY
          </span>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.ink,
            }}
          >
            GEMINI APP
          </span>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: ACCENT_CYAN,
            }}
          >
            NEW DAILY HIGH
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 5 (Beats 8-9: Agents choose experiments, paper)
 * Process diagram (no invented numbers): COMPUTE -> AGENTS CHOOSE ->
 * EXPERIMENTS RUN. Three experiment rows, each agent-picked.
 */
export const AgentsScene: React.FC<{
  beat8StartFrame: number;
  beat9StartFrame: number;
}> = ({ beat8StartFrame, beat9StartFrame }) => {
  const frame = useCurrentFrame();
  const flow = ["COMPUTE", "AGENTS CHOOSE", "EXPERIMENTS RUN"];

  return (
    <AbsoluteFill
      style={{
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      <MaskedKineticLine
        words={["AI", "AGENTS", "NOW", "CHOOSE"]}
        startFrame={beat8StartFrame}
        staggerFrames={3}
        fontSize={100}
        color={PALETTE.ink}
        align="left"
      />
      <MaskedKineticLine
        words={["THE", "EXPERIMENTS"]}
        startFrame={beat8StartFrame + 9}
        staggerFrames={3}
        fontSize={100}
        color={ACCENT_CYAN}
        align="left"
      />

      {/* Process flow: compute -> agents choose -> experiments run */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginTop: 52,
        }}
      >
        {flow.map((label, i) => {
          const on = interpolate(
            frame - (beat8StartFrame + 18 + i * 10),
            [0, 10],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.76, 0, 0.24, 1),
            }
          );
          return (
            <React.Fragment key={label}>
              {i > 0 && (
                <span
                  style={{
                    fontFamily: EDITORIAL_FONTS.display,
                    fontSize: 48,
                    fontWeight: 800,
                    color: ACCENT_CYAN,
                    opacity: on,
                  }}
                >
                  {"->"}
                </span>
              )}
              <div
                style={{
                  flex: 1,
                  border: `4px solid ${i === 1 ? ACCENT_CYAN : PALETTE.ink}`,
                  padding: "20px 12px",
                  opacity: on,
                }}
              >
                <div
                  style={{
                    fontFamily: EDITORIAL_FONTS.display,
                    fontSize: 34,
                    fontWeight: 800,
                    color: i === 1 ? ACCENT_CYAN : PALETTE.ink,
                    textAlign: "center",
                    lineHeight: 1.05,
                  }}
                >
                  {label}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* Three experiment rows, agent-picked */}
      <div style={{ marginTop: 56 }}>
        {["MATRIX MATH", "TRAINING RUN", "MODEL SEARCH"].map((label, i) => {
          const on = interpolate(
            frame - (beat9StartFrame + i * 9),
            [0, 10],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.76, 0, 0.24, 1),
            }
          );
          return (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                paddingBottom: 22,
                marginBottom: 22,
                borderBottom: `3px solid ${PALETTE.paperDim}`,
                opacity: on,
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_FONTS.display,
                  fontSize: 52,
                  fontWeight: 800,
                  color: PALETTE.ink,
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: EDITORIAL_FONTS.sans,
                  fontSize: 26,
                  fontWeight: 700,
                  color: ACCENT_CYAN,
                }}
              >
                AGENT PICKED
              </span>
            </div>
          );
        })}
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 28,
            color: PALETTE.steel,
            marginTop: 8,
            opacity: interpolate(frame - beat9StartFrame, [20, 32], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          AlphaEvolve already found a faster way to multiply matrices.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 6 (Beats 10-11: Far off + the loop closes, ink canvas)
 * "FULL SELF IMPROVEMENT STILL FAR OFF" then "HUMANS STAY IN CHARGE.
 * FOR NOW." then the ring nearly closed: "THE LOOP IS CLOSING".
 */
export const FarOffScene: React.FC<{
  beat10StartFrame: number;
  beat11StartFrame: number;
}> = ({ beat10StartFrame, beat11StartFrame }) => {
  const frame = useCurrentFrame();
  const loopOn = frame >= beat11StartFrame;
  const local11 = Math.max(0, frame - beat11StartFrame);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.ink,
        paddingTop: 300,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      {!loopOn && (
        <>
          <MaskedKineticLine
            words={["FULL", "SELF", "IMPROVEMENT"]}
            startFrame={beat10StartFrame}
            staggerFrames={3}
            fontSize={100}
            color={PALETTE.white}
            align="left"
          />
          <MaskedKineticLine
            words={["STILL", "FAR", "OFF"]}
            startFrame={beat10StartFrame + 9}
            staggerFrames={3}
            fontSize={100}
            color={ACCENT_CYAN_LIGHT}
            align="left"
          />
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 34,
              fontWeight: 700,
              lineHeight: 1.3,
              color: PALETTE.white,
              marginTop: 48,
              opacity: interpolate(frame - beat10StartFrame, [60, 72], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Humans stay in charge.
            <br />
            For now.
          </div>
        </>
      )}
      {loopOn && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 60,
          }}
        >
          <div
            style={{
              opacity: interpolate(local11, [0, 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <LoopRing
              size={300}
              color={ACCENT_CYAN_LIGHT}
              arcDeg={330}
              rotationDeg={local11 * 0.6}
            />
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: 110,
              fontWeight: 800,
              lineHeight: 0.95,
              color: PALETTE.white,
              textAlign: "center",
              marginTop: 44,
            }}
          >
            THE LOOP
            <br />
            IS CLOSING
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * BEAT 12 (26.68s - 29.26s): Full-Bleed Split Shutter Verdict.
 * LOOP (ink, "The AI builds the next AI.") vs LEASH (cyan, "Humans hold
 * the leash. For now.").
 */
export const Beat12Verdict: React.FC<{ startFrame: number }> = ({
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);
  const enter = (delay: number) =>
    interpolate(local - delay, [0, 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    });

  return (
    <AbsoluteFill>
      {/* Top slab: LOOP on ink */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "34%",
          backgroundColor: PALETTE.ink,
          paddingLeft: 74,
          paddingRight: 74,
          paddingTop: 190,
          opacity: enter(0),
          transform: `translateY(${interpolate(enter(0), [0, 1], [-40, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 150,
            fontWeight: 800,
            lineHeight: 0.9,
            color: PALETTE.white,
          }}
        >
          LOOP
        </div>
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: ACCENT_CYAN_LIGHT,
            marginTop: 14,
          }}
        >
          The AI builds the next AI.
        </div>
      </div>
      {/* Bottom slab: LEASH on cyan */}
      <div
        style={{
          position: "absolute",
          top: "34%",
          left: 0,
          right: 0,
          height: "34%",
          backgroundColor: ACCENT_CYAN,
          paddingLeft: 74,
          paddingRight: 74,
          paddingTop: 60,
          opacity: enter(8),
          transform: `translateY(${interpolate(enter(8), [0, 1], [40, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.display,
            fontSize: 150,
            fontWeight: 800,
            lineHeight: 0.9,
            color: PALETTE.white,
          }}
        >
          LEASH
        </div>
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: ACCENT_CYAN_PALE,
            marginTop: 14,
          }}
        >
          Humans hold the leash. For now.
        </div>
      </div>
      {/* Bottom paper strip: the debate prompt.
          Aligned to the TOP of the strip (paddingTop 48): the floating
          subtitle sits at bottom 268 (y ~1560-1650), and a vertically
          centered prompt would collide with "That is why..." in the
          final ~1.2s. Top-aligned prompt sits at y ~1355, clear. */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "32%",
          backgroundColor: PALETTE.paper,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingLeft: 74,
          paddingRight: 74,
          paddingTop: 48,
          opacity: enter(14),
        }}
      >
        <div
          style={{
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 34,
            fontWeight: 700,
            color: PALETTE.ink,
            textAlign: "center",
          }}
        >
          Drop one word in the comments: LOOP or LEASH.
        </div>
      </div>
    </AbsoluteFill>
  );
};
