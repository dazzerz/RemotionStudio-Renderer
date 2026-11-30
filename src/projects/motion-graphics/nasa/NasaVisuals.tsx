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
 * NASA: "NASA Just Launched a Farm to the Space Station"
 * Design Read: a farm just left Earth in a cargo ship, because no cargo
 * ship can feed a Mars crew. The launch number and the water problem ARE
 * the story.
 * One thematic accent only: warm launch amber (space, distinct from
 * Anthropic business blue, Fed green, Yuanchu teal, Nvidia violet).
 */
export const ACCENT_AMBER = "#D97706";
export const ACCENT_AMBER_LIGHT = "#F59E0B";
export const ACCENT_AMBER_PALE = "#FCD34D";

// Verified facts (NASA mission overview, NASA station blog, NASA news
// release, NASA Spaceflight, Spaceflight Now; see
// ~/workspace/atlas-of-the-globe/video-nasa/script.md).
// Launch Sun Nov 29 2026, 10:47 a.m. EST, Falcon 9, SLC-40 Cape Canaveral.
// Cargo about 11,000 lb. Cygnus XL (CRS-25 / NG-25), S.S. James "Jim" A.
// Lovell. Capture Tue Dec 1 ~2:35 a.m. EST by Watkins + Delaney on
// Canadarm2; berthed until May 2027. Ohalo III: NASA's first operational
// crop production system in space; mostly automated; water recovery and
// air exchange; tests water delivery in microgravity for Moon and Mars.

/**
 * BEAT 1 (0.00s - 2.10s): Asymmetric Editorial Hook ("FARMING IN ORBIT")
 * The opening text is the hero; the launch number is the evidence.
 */
export const Beat1HookNasa: React.FC = () => {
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
      {/* Massive Left-Aligned Print Headline: "FARMING IN ORBIT" */}
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 168,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: ACCENT_AMBER,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        FARMING
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 168,
          fontWeight: 800,
          lineHeight: 0.86,
          letterSpacing: "-0.025em",
          color: ACCENT_AMBER,
          transform: `translateY(${interpolate(heroSpring, [0, 1], [60, 0])}px)`,
          opacity: heroSpring,
        }}
      >
        IN ORBIT
      </div>

      <div style={{ marginTop: 12 }}>
        <MaskedKineticLine
          words={["11,000", "POUNDS"]}
          startFrame={5}
          staggerFrames={4}
          fontSize={96}
          color={PALETTE.ink}
          align="left"
        />
        <MaskedKineticLine
          words={["LEFT", "EARTH"]}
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

      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
          opacity: interpolate(frame, [30, 44], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Sunday, Nov 29, 2026. Falcon 9, Cape Canaveral.
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          fontWeight: 700,
          color: PALETTE.ink,
          opacity: interpolate(frame, [38, 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Northrop Grumman Cygnus XL. About 11,000 pounds of cargo.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 2-3 (2.10s - 7.58s): A farm is riding inside. Astronauts still
 * eat shipped food. Single 2160px editorial canvas panning right at
 * beat 3 (shipped food).
 */
export const ProblemScene: React.FC<{
  beat2StartFrame: number;
  beat3StartFrame: number;
}> = ({ beat2StartFrame, beat3StartFrame }) => {
  const frame = useCurrentFrame();

  const f2 = Math.max(0, frame - beat2StartFrame);
  const f3 = Math.max(0, frame - beat3StartFrame);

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

  const driftY = interpolate(f2, [0, 160], [0, -14], {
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
        {/* === LEFT STATION (x: 0..1080) Beat 2: A farm is riding inside === */}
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
              color: ACCENT_AMBER,
            }}
          >
            A FARM
          </div>
          <MaskedKineticLine
            words={["IS", "RIDING", "INSIDE"]}
            startFrame={beat2StartFrame + 2}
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
            Cygnus XL. The third flight of the stretched cargo ship.
          </div>
          <div
            style={{
              width: interpolate(f2, [8, 26], [0, 932], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              }),
              height: 5,
              backgroundColor: ACCENT_AMBER,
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
              color: PALETTE.ink,
              opacity: interpolate(f2, [30, 44], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Named S.S. James &ldquo;Jim&rdquo; A. Lovell, after the Apollo 13
            commander.
          </div>
        </div>

        {/* === RIGHT STATION (x: 1080..2160) Beat 3: Shipped food === */}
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
              color: ACCENT_AMBER,
            }}
          >
            SHIPPED
          </div>
          <MaskedKineticLine
            words={["FOOD"]}
            startFrame={beat3StartFrame + 2}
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
            Astronauts still eat shipped food.
          </div>

          {/* Every meal. Every mission. */}
          <div style={{ marginTop: 48 }}>
            {["EVERY MEAL.", "EVERY MISSION."].map((line, i) => (
              <div
                key={line}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  paddingTop: 18,
                  paddingBottom: 18,
                  borderBottom: "2px solid rgba(18,19,22,0.14)",
                  opacity: interpolate(f3, [20 + i * 10, 32 + i * 10], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span
                  style={{
                    fontFamily: EDITORIAL_FONTS.display,
                    fontSize: 44,
                    fontWeight: 800,
                    color: PALETTE.ink,
                  }}
                >
                  {line}
                </span>
                <span
                  style={{
                    fontFamily: EDITORIAL_FONTS.sans,
                    fontSize: 26,
                    fontWeight: 700,
                    color: ACCENT_AMBER,
                  }}
                >
                  {i === 0 ? "From Earth" : "No exceptions"}
                </span>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 36,
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.ink,
              opacity: interpolate(f3, [44, 58], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Every meal on the station arrives on a cargo ship.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 4-6 (7.58s - 13.54s): Ohalo Three changes that. The first crop
 * system built for space. It grows fresh food. In orbit.
 * Growth-chamber schematic: water recovery and air exchange feed the
 * chamber; fresh food comes out.
 */
export const OhaloScene: React.FC<{
  beat4StartFrame: number;
  beat5StartFrame: number;
  beat6StartFrame: number;
}> = ({ beat4StartFrame, beat5StartFrame, beat6StartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f4 = Math.max(0, frame - beat4StartFrame);
  const f5 = Math.max(0, frame - beat5StartFrame);
  const f6 = Math.max(0, frame - beat6StartFrame);

  const waterP = spring({
    frame: Math.max(0, f5 - 10),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });
  const airP = spring({
    frame: Math.max(0, f5 - 22),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });
  const foodP = spring({
    frame: Math.max(0, f6 - 4),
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
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 204,
          fontWeight: 800,
          lineHeight: 0.88,
          letterSpacing: "-0.02em",
          color: ACCENT_AMBER,
        }}
      >
        OHALO THREE
      </div>
      <MaskedKineticLine
        words={["FIRST", "CROP", "SYSTEM"]}
        startFrame={beat5StartFrame}
        staggerFrames={3}
        fontSize={108}
        color={PALETTE.ink}
        accentWord="CROP"
        accentColor={ACCENT_AMBER}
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
        The first crop system built for space.
      </div>

      {/* Growth-chamber schematic: two inputs, one output */}
      <div style={{ marginTop: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 620 * waterP,
              height: 72,
              backgroundColor: ACCENT_AMBER,
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 42,
                fontWeight: 800,
                color: PALETTE.white,
                whiteSpace: "nowrap",
              }}
            >
              WATER RECOVERY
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
            Recycled in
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
              width: 560 * airP,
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
                fontSize: 42,
                fontWeight: 800,
                color: PALETTE.white,
                whiteSpace: "nowrap",
              }}
            >
              AIR EXCHANGE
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
            Mostly automated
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
              width: 700 * foodP,
              height: 72,
              backgroundColor: ACCENT_AMBER_LIGHT,
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_FONTS.display,
                fontSize: 42,
                fontWeight: 800,
                color: PALETTE.ink,
                whiteSpace: "nowrap",
              }}
            >
              FRESH FOOD OUT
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
            Grown in orbit
          </span>
        </div>
      </div>

      <div
        style={{
          marginTop: 44,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 32,
          fontWeight: 700,
          lineHeight: 1.25,
          color: PALETTE.ink,
          opacity: interpolate(f6, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        It grows fresh food. In orbit.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 7 (13.54s - 15.18s): CORE PAYOFF. Solid launch-amber flood:
 * "GROWN FOR THE MOON AND MARS".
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

  const marsP = spring({
    frame: Math.max(0, f7 - 16),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.85 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ACCENT_AMBER,
        paddingTop: 340,
        paddingLeft: 80,
        paddingRight: 80,
      }}
    >
      <MaskedKineticLine
        words={["GROWN", "FOR", "THE"]}
        startFrame={beat7StartFrame + 2}
        staggerFrames={3}
        fontSize={106}
        color={PALETTE.white}
        align="left"
      />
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
        MOON
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 280,
          fontWeight: 800,
          lineHeight: 0.85,
          letterSpacing: "-0.03em",
          color: PALETTE.ink,
          transform: `scale(${interpolate(marsP, [0, 1], [1.24, 1])})`,
          transformOrigin: "left center",
        }}
      >
        MARS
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
        Ohalo III. NASA&rsquo;s first operational crop system in space.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEATS 8-9 (15.18s - 20.68s): No cargo ship can feed a Mars crew.
 * Capture timeline: Nov 29 launch, Dec 1 capture, berthed until May 2027.
 */
export const MarsCrewScene: React.FC<{
  beat8StartFrame: number;
  beat9StartFrame: number;
}> = ({ beat8StartFrame, beat9StartFrame }) => {
  const frame = useCurrentFrame();

  const f8 = Math.max(0, frame - beat8StartFrame);
  const f9 = Math.max(0, frame - beat9StartFrame);

  // Timeline draws as the capture line lands (beat 9)
  const lineP = interpolate(f9, [2, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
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
        words={["NO", "CARGO", "SHIP"]}
        startFrame={beat8StartFrame}
        staggerFrames={3}
        fontSize={96}
        color={PALETTE.ink}
        align="left"
      />
      <MaskedKineticLine
        words={["CAN", "FEED", "A", "MARS", "CREW"]}
        startFrame={beat8StartFrame + 9}
        staggerFrames={3}
        fontSize={96}
        color={PALETTE.ink}
        accentWord="MARS"
        accentColor={ACCENT_AMBER}
        align="left"
      />
      <div
        style={{
          marginTop: 12,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steel,
        }}
      >
        The food must grow there.
      </div>

      {/* Capture timeline */}
      <div style={{ marginTop: 56, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 0,
            width: 932 * lineP,
            height: 6,
            backgroundColor: ACCENT_AMBER,
            overflow: "hidden",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 40,
          }}
        >
          {[
            { date: "NOV 29", label: "Launch", sub: "Falcon 9" },
            { date: "DEC 1", label: "Capture", sub: "2:35 a.m. EST" },
            { date: "MAY 2027", label: "Berthed", sub: "Until May" },
          ].map((stop, i) => (
            <div
              key={stop.date}
              style={{
                width: 290,
                opacity: interpolate(f9, [6 + i * 10, 16 + i * 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  fontFamily: EDITORIAL_FONTS.display,
                  fontSize: 52,
                  fontWeight: 800,
                  lineHeight: 0.9,
                  color: ACCENT_AMBER,
                }}
              >
                {stop.date}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: EDITORIAL_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 700,
                  color: PALETTE.ink,
                }}
              >
                {stop.label}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: EDITORIAL_FONTS.sans,
                  fontSize: 26,
                  color: PALETTE.steel,
                }}
              >
                {stop.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 48,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          fontWeight: 700,
          color: PALETTE.ink,
          opacity: interpolate(f9, [26, 38], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Tuesday, a robot arm catches it. Canadarm2, flown by Watkins and
        Delaney.
      </div>
    </AbsoluteFill>
  );
};

// Floating water droplets in zero gravity: slow drift, no drain.
// Positions kept clear of the headline text zone (y 290-850, x 74-1010):
// two droplets float at the right edge, three below the text block.
const DROPLETS = [
  { x: 880, y: 400, r: 40, drift: 18 },
  { x: 950, y: 660, r: 24, drift: -22 },
  { x: 200, y: 1000, r: 22, drift: 26 },
  { x: 620, y: 1150, r: 34, drift: -20 },
  { x: 900, y: 1280, r: 18, drift: 24 },
] as const;

/**
 * BEATS 10-11 (20.68s - 26.22s): Then the water test begins. In zero
 * gravity, water does not drain. Ohalo must solve that first.
 * Ink canvas; floating droplets drift slowly, never falling.
 */
export const WaterTestScene: React.FC<{
  beat10StartFrame: number;
  beat11StartFrame: number;
}> = ({ beat10StartFrame, beat11StartFrame }) => {
  const frame = useCurrentFrame();

  const f10 = Math.max(0, frame - beat10StartFrame);
  const f11 = Math.max(0, frame - beat11StartFrame);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.ink,
        paddingTop: 290,
        paddingLeft: 74,
        paddingRight: 74,
      }}
    >
      {/* Floating droplets */}
      {DROPLETS.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: d.x,
            top:
              d.y +
              interpolate(
                frame,
                [beat10StartFrame, beat10StartFrame + 180],
                [0, d.drift],
                { extrapolateRight: "clamp" }
              ),
            width: d.r * 2,
            height: d.r * 2,
            borderRadius: "50%",
            backgroundColor: ACCENT_AMBER_LIGHT,
            opacity: interpolate(f10, [8 + i * 6, 20 + i * 6], [0, 0.9], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      ))}

      <MaskedKineticLine
        words={["IN", "ZERO", "GRAVITY"]}
        startFrame={beat11StartFrame}
        staggerFrames={3}
        fontSize={108}
        color={PALETTE.white}
        accentWord="ZERO"
        accentColor={ACCENT_AMBER_LIGHT}
        align="left"
      />
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 150,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          color: ACCENT_AMBER_LIGHT,
          marginTop: 18,
          opacity: interpolate(f11, [8, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        WATER DOES
        <br />
        NOT DRAIN
      </div>
      <div
        style={{
          marginTop: 24,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 30,
          color: PALETTE.steelLight,
          opacity: interpolate(f11, [16, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Then the water test begins.
      </div>
      <div
        style={{
          marginTop: 40,
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 32,
          fontWeight: 700,
          lineHeight: 1.25,
          color: PALETTE.white,
          opacity: interpolate(f11, [30, 42], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Ohalo must solve that first.
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 12 (26.22s - 28.88s): Full-Bleed Split Shutter verdict ("FARM" vs
 * "FREIGHT"). Two stark edge-to-edge typographic slabs locking into place.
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
      {/* Top Full-Bleed Carbon Ink Slab: FARM */}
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
          FARM
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.steelLight,
          }}
        >
          Grown for the Moon and Mars.
        </div>
      </div>

      {/* Bottom Full-Bleed Launch Amber Slab: FREIGHT */}
      <div
        style={{
          width: 1080,
          height: 390,
          backgroundColor: ACCENT_AMBER,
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
          FREIGHT
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 30,
            color: PALETTE.paper,
          }}
        >
          Every meal arrives on a cargo ship.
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
        Drop one word in the comments: FARM or FREIGHT.
      </div>
    </AbsoluteFill>
  );
};
