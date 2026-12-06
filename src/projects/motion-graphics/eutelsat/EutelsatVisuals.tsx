import React from "react";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  EDITORIAL_FONTS,
  MaskedKineticLine,
  PALETTE,
} from "../editorial-kit/EditorialPrimitives";

export const ACCENT_VIOLET = "#7C3AED";
export const ACCENT_VIOLET_LIGHT = "#A78BFA";
export const ACCENT_VIOLET_PALE = "#EDE9FE";

// ---------------------------------------------------------------------------
// V5: real footage only. Every beat is a pre-cut 1080x1920 MP4 segment
// (public/video/eutelsat/b01..b16.mp4, exact frame counts, no audio).
// The Dec 7 launch has NOT happened: this is a PREVIEW. Every clip is an
// EARLIER Falcon 9 mission (Sentinel-6B, SPHEREx/PUNCH era, SAOCOM 1A,
// Starlink, CSLI deployment) or other real hardware, credited
// "Illustrative footage" on screen (gap-only) and in the caption. The
// script never claims footage shows OneWeb 21, never names a vessel or
// satellite over footage that shows a different one, and the cleanroom
// beats are described only as an Airbus-built satellite, never as OneWeb's.
// Beats render inside <Sequence> in EutelsatNews, so useCurrentFrame()
// here is RELATIVE to the beat start: headline startFrame -6 means "in
// at the cut".
// ---------------------------------------------------------------------------

const HEADLINE_SHADOW = "0 4px 28px rgba(18, 19, 22, 0.65)";

const VideoBeat: React.FC<{
  src: string;
  topScrim?: number;
  uniformOverlay?: number;
}> = ({ src, topScrim = 0.78, uniformOverlay = 0 }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.ink }}>
      {/* OffthreadVideo (not <Video>): frames are extracted server-side by
          ffmpeg, so mid-segment seeks never hang the headless browser's
          software video decoder (a <Video> seek timed out even at 118 s). */}
      <OffthreadVideo
        src={staticFile(src)}
        style={{ width: 1080, height: 1920 }}
      />
      {uniformOverlay > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(18, 19, 22, ${uniformOverlay})`,
          }}
        />
      )}
      {/* Top scrim: ink at the top edge fading to 0 (headlines sit on this) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 780,
          background: `linear-gradient(to bottom, rgba(18, 19, 22, ${topScrim}) 0%, rgba(18, 19, 22, ${topScrim * 0.72}) 45%, rgba(18, 19, 22, 0) 100%)`,
        }}
      />
      {/* Bottom scrim: 0% at 55% height rising to 80% at the bottom edge */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 864,
          background:
            "linear-gradient(to top, rgba(18, 19, 22, 0.80) 0%, rgba(18, 19, 22, 0.45) 40%, rgba(18, 19, 22, 0) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const HeadlineBlock: React.FC<{
  top?: number;
  children: React.ReactNode;
}> = ({ top = 170, children }) => {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 74,
        right: 74,
        zIndex: 20,
        textShadow: HEADLINE_SHADOW,
      }}
    >
      {children}
    </div>
  );
};

// Small caps label line under a giant number (part of the same headline
// block, so the beat still has max 2 text layers: headline + subtitle).
const HeadlineLabel: React.FC<{ text: string; startFrame: number }> = ({
  text,
  startFrame,
}) => {
  return (
    <MaskedKineticLine
      words={text.split(" ")}
      fontSize={54}
      color={PALETTE.paper}
      startFrame={startFrame}
      staggerFrames={2}
    />
  );
};

const Gap: React.FC<{ height: number }> = ({ height }) => (
  <div style={{ height }} />
);

// ---------------------------------------------------------------------------
// Beat 1: hook. Falcon 9 liftoff from SLC-4E at night (Sentinel-6B, Nov
// 2025, the SAME pad as the Dec 7 launch). Frame 0: "32 SATELLITES" only
// (2-word overlay) + subtitle S1. The rocket is centre-frame below the
// headline; the exhaust plume fills the lower frame.
// ---------------------------------------------------------------------------
export const Beat1Hook: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b01.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["32", "SATELLITES"]}
          fontSize={150}
          color={PALETTE.paper}
          accentWord="32"
          accentColor={ACCENT_VIOLET}
          startFrame={-30}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 2: context. Falcon 9 standing on the pad at night, lit (Sentinel-6B
// ISO, same pad). Headline "ONE LAUNCH" (no shared words with S2 "Thirty
// two satellites at a time."). The rocket stands centre-frame; the
// headline sits on the scrim over the dark sky.
// ---------------------------------------------------------------------------
export const Beat2: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b02.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["ONE", "LAUNCH"]}
          fontSize={150}
          color={PALETTE.paper}
          accentWord="LAUNCH"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 3: context. Fairing / rocket top close at night (Sentinel-6B ISO).
// Giant "21" (digits; the subtitle spells "twenty one") + "NEXT
// GENERATION" (no shared words with S3). The fairing is centre-frame;
// the number sits over the dark sky.
// ---------------------------------------------------------------------------
export const Beat3: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b03.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["21"]}
          fontSize={280}
          color={PALETTE.paper}
          accentWord="21"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
        <Gap height={8} />
        <HeadlineLabel text="NEXT GENERATION" startFrame={2} />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 4: context. SAOCOM 1A night liftoff, bright (Vandenberg, Oct 2018,
// the first RTLS landing at LZ-4). Headline "NIGHT LAUNCH" (no shared
// words with S4 "A Falcon Nine rocket lifts off from Vandenberg."). The
// bright plume is centre-frame; the headline sits over the dark sky.
// ---------------------------------------------------------------------------
export const Beat4: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b04.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["NIGHT", "LAUNCH"]}
          fontSize={130}
          color={PALETTE.paper}
          accentWord="LAUNCH"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 5: PAYOFF, first half. The CubeSat deployer on the ISS over Earth
// cloud tops (CSLI, Dec 2025; a different satellite's deployer,
// illustrative only, never labelled as OneWeb). QA: the centre crop showed
// only clouds until the CubeSat crossed at 14.0s, so this segment uses a
// RIGHT crop (x=2625) that keeps the deployer in frame for the whole beat;
// the CubeSat itself crosses the centre crop too briefly to carry the
// beat. Giant "32" (digits; subtitle spells "Thirty two") + "FIRST BATCH"
// (no shared words with S5 "Thirty two new satellites ride to orbit.").
// ---------------------------------------------------------------------------
export const Beat5Payoff: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b05.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["32"]}
          fontSize={280}
          color={PALETTE.paper}
          accentWord="32"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
        <Gap height={8} />
        <HeadlineLabel text="FIRST BATCH" startFrame={2} />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 6: PAYOFF, second half. Satellite separating over the Earth limb
// (Sentinel-6B ISO). Giant "669" (digits; subtitle spells "Six hundred
// sixty nine") + "THE RENEWAL" (no shared words with S6 "Six hundred
// sixty nine in total."). The satellite is centre-frame over the limb;
// the number sits over black space.
// ---------------------------------------------------------------------------
export const Beat6Payoff: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b06.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["669"]}
          fontSize={240}
          color={PALETTE.paper}
          accentWord="669"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
        <Gap height={8} />
        <HeadlineLabel text="THE RENEWAL" startFrame={2} />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 7: context. Airbus-built Sentinel-6B satellite revealed on its
// stand in the Astrotech cleanroom, Vandenberg (Sep 2025), the container
// lid lifting above it. QA: the scout's 204.0 window straddled a cut at
// ~204.75s to a wide cleanroom shot; this segment is 202.3-204.7, inside
// the single reveal shot (verified by frame strip). The script
// says only "Airbus built them in Toulouse, France" and never claims this
// is a OneWeb satellite. Headline "EUROPE BUILT" (no shared words with
// S7). The satellite is centre-frame; the headline sits over the
// cleanroom wall.
// ---------------------------------------------------------------------------
export const Beat7: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b07.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["EUROPE", "BUILT"]}
          fontSize={130}
          color={PALETTE.paper}
          accentWord="BUILT"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 8: context. Technician in a cleanroom suit working on the satellite,
// solar panel visible (Sentinel-6B solar-array testing, Oct 2025).
// Headline "LONG WAIT" (no shared words with S8 "First OneWeb launch
// since October twenty twenty four."). The technician and panel fill the
// frame; the headline sits over the cleanroom ceiling.
// ---------------------------------------------------------------------------
export const Beat8: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b08.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["LONG", "WAIT"]}
          fontSize={150}
          color={PALETTE.paper}
          accentWord="WAIT"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 9: context. Falcon 9 first stage descending to Landing Zone 4 with
// the Pacific behind the pad (Flight 99, Nov 2020, the money landing
// shot). Headline "COMING HOME" (no shared words with S9 "The booster
// lands back at Vandenberg."). The booster is centre-frame over the
// ocean; the headline sits over the sky.
// ---------------------------------------------------------------------------
export const Beat9: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b09.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["COMING", "HOME"]}
          fontSize={130}
          color={PALETTE.paper}
          accentWord="HOME"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 10: context. Touchdown dust cloud, booster standing at LZ-4
// (Flight 99). Giant "9" (digits; subtitle spells "ninth") + "TIMES
// FLOWN" (no shared words with S10 "It flies for the ninth time."). The
// booster stands centre-frame in the dust; the number sits over the sky.
// ---------------------------------------------------------------------------
export const Beat10: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b10.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["9"]}
          fontSize={280}
          color={PALETTE.paper}
          accentWord="9"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
        <Gap height={8} />
        <HeadlineLabel text="TIMES FLOWN" startFrame={2} />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 11: context. Onboard rocket cam, boostback burn (Sentinel-6B ISO).
// Headline "THIRD DELAY" (no shared words with S11 "The launch was
// rescheduled three times already."). The burn plume is centre-frame;
// the headline sits over black space.
// ---------------------------------------------------------------------------
export const Beat11: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b11.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["THIRD", "DELAY"]}
          fontSize={130}
          color={PALETTE.paper}
          accentWord="DELAY"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 12: context, S12+S13 in one beat. Night Earth from the ISS: city
// lights and the thin blue atmosphere line (Five Minutes in Orbit, Jun
// 2025). QA: the ISO S9 drifting shot (383.0) is the SAME continuous shot
// as S8 used in B6, and the satellite is a speck by then, so S9 was
// dropped and S12+S13 merged onto this shot. Headline "EUROPE ONLINE"
// (no shared words with S12 "Thirty two satellites." or S13 "One European
// network."). The limb and lights fill the lower frame; the headline sits
// over black space.
// ---------------------------------------------------------------------------
export const Beat12: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b12.mp4" topScrim={0.62} />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["EUROPE", "ONLINE"]}
          fontSize={130}
          color={PALETTE.paper}
          accentWord="ONLINE"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 13: debate question. Twilight jellyfish plume over Santa Barbara
// (Vandenberg launch seen from the coast). Headline "THE BIG QUESTION"
// (no shared words with S14 "Will this finally close the gap?"). The
// plume is centre-frame over the dusk sky; the headline sits over the
// dark mountain silhouette.
// ---------------------------------------------------------------------------
export const Beat13: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b13.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["THE", "BIG"]}
          fontSize={120}
          color={PALETTE.paper}
          startFrame={-6}
          staggerFrames={2}
        />
        <MaskedKineticLine
          words={["QUESTION"]}
          fontSize={120}
          color={PALETTE.paper}
          accentWord="QUESTION"
          accentColor={ACCENT_VIOLET}
          startFrame={0}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 14: debate question, second half. The jellyfish plume widening
// (same Santa Barbara take, later moment: the plume has grown large).
// Headline "STILL BEHIND" (no shared words with S15 "Or is Europe still
// playing catch up?"). The wide plume fills the frame; the headline sits
// over the dark sky.
// ---------------------------------------------------------------------------
export const Beat14: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b14.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["STILL", "BEHIND"]}
          fontSize={130}
          color={PALETTE.paper}
          accentWord="BEHIND"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Beat 15: outro debate. High-gain antenna dish being mounted on the Roman
// Space Telescope in the cleanroom (NASA, vertical native). Headline
// "CATCH UP" / "OR CLOSED" / "COMMENT BELOW". This headline IS subtitle
// group S16's words, so S16's subtitle is suppressed in EutelsatNews and
// the headline carries those words. S17 "That is why..." still shows as
// a subtitle (no shared words with the headline).
// ---------------------------------------------------------------------------
export const Beat15Outro: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoBeat src="video/eutelsat/b15.mp4" />
      <HeadlineBlock>
        <MaskedKineticLine
          words={["CATCH", "UP"]}
          fontSize={130}
          color={PALETTE.paper}
          accentWord="UP"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
        <Gap height={10} />
        <MaskedKineticLine
          words={["OR", "CLOSED"]}
          fontSize={130}
          color={PALETTE.paper}
          accentWord="CLOSED"
          accentColor={ACCENT_VIOLET}
          startFrame={-6}
          staggerFrames={2}
        />
        <Gap height={16} />
        <HeadlineLabel text="COMMENT BELOW" startFrame={2} />
      </HeadlineBlock>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Footage credit line: ONE small bottom-left line (SpaceGrotesk 22 px),
// shown ONLY during inter-sentence subtitle gaps (and during B16, where
// S16's subtitle is suppressed), so a frame never carries
// headline + subtitle + credit together. Rendered at the EutelsatNews level
// (absolute frame), NOT inside a beat Sequence. The mixed licences
// (public domain / CC BY 2.0) are summarised here; full per-file credits
// live in the caption sources line.
// ---------------------------------------------------------------------------
const CREDIT_GAPS: { startSec: number; endSec: number; text: string }[] = [
  { startSec: 2.05, endSec: 2.5, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 3.96, endSec: 4.41, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 7.17, endSec: 7.62, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 9.92, endSec: 10.57, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 12.41, endSec: 12.86, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 14.44, endSec: 14.89, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 16.85, endSec: 17.3, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 19.68, endSec: 20.13, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 21.87, endSec: 22.32, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 23.58, endSec: 24.03, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 26.05, endSec: 26.5, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 27.65, endSec: 28.1, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 29.32, endSec: 29.77, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 31.11, endSec: 31.56, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
  { startSec: 33.52, endSec: 35.54, text: "Illustrative footage: Wikimedia Commons (PD / CC BY)" },
];

export const FootageCreditLine: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const gap = CREDIT_GAPS.find((g) => t >= g.startSec && t <= g.endSec);
  if (!gap) return null;
  const fadeIn = interpolate(
    frame,
    [gap.startSec * 30, gap.startSec * 30 + 4],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const fadeOut = interpolate(
    frame,
    [gap.endSec * 30 - 4, gap.endSec * 30],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 74,
        bottom: 280,
        zIndex: 30,
        fontFamily: EDITORIAL_FONTS.sans,
        fontSize: 22,
        fontWeight: 700,
        color: PALETTE.paper,
        opacity: Math.min(fadeIn, fadeOut),
        textShadow: "0 2px 10px rgba(18, 19, 22, 0.9)",
      }}
    >
      {gap.text}
    </div>
  );
};
