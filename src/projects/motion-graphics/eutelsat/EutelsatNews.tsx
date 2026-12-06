import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  PALETTE,
  RustCurtainWipe,
  SyncedKineticSubtitle,
  useEditorialFonts,
} from "../editorial-kit/EditorialPrimitives";
import {
  ACCENT_VIOLET,
  ACCENT_VIOLET_PALE,
  Beat10,
  Beat11,
  Beat12,
  Beat13,
  Beat14,
  Beat15Outro,
  Beat1Hook,
  Beat2,
  Beat3,
  Beat4,
  Beat5Payoff,
  Beat6Payoff,
  Beat7,
  Beat8,
  Beat9,
  FootageCreditLine,
} from "./EutelsatVisuals";
import {
  EUTELSAT_FPS,
  EUTELSAT_FRAMES,
  BEAT_FRAMES,
  BEAT_LEN,
  SUBTITLE_GROUPS,
} from "./eutelsatTimings";

export { EUTELSAT_FPS, EUTELSAT_FRAMES };

// V5 real-footage: 15 beats, HARD CUTS (footage + text change together).
// No crossfades; the cut is the transition. Beat ranges (frames):
//   B1 hook    ISO liftoff SLC-4E night        0 - 74
//   B2 context ISO pad at night                75 - 131
//   B3 context ISO fairing top close           132 - 228
//   B4 context SAOCOM night liftoff            229 - 316
//   B5 payoff  CSLI deployer, right crop      317 - 385
//   B6 payoff  ISO separation over limb        386 - 446
//   B7 context Uncrating satellite revealed    447 - 518
//   B8 context Solar-array cleanroom           519 - 603
//   B9 context F99 LZ-4 descent               604 - 669
//   B10 context F99 touchdown dust cloud       670 - 720
//   B11 context ISO boostback burn             721 - 794
//   B12 context Night Earth city lights        795 - 892 (S12+S13)
//   B13 debate Santa Barbara jellyfish         893 - 946
//   B14 debate Santa Barbara plume widening    947 - 1005
//   B15 outro  Roman dish mounted             1006 - 1095 (S16+S17)
//
// Subtitle group S16 (33.52-35.09, "Comment CATCH UP or CLOSED below.")
// is SUPPRESSED: the B15 debate headline IS those words, so the headline
// carries them and the subtitle would only duplicate it.
const VISIBLE_SUBTITLE_GROUPS = SUBTITLE_GROUPS.filter(
  (g) => g.startSec !== 33.52,
);

const CUTS = [
  BEAT_FRAMES.b2,
  BEAT_FRAMES.b3,
  BEAT_FRAMES.b4,
  BEAT_FRAMES.b5Payoff,
  BEAT_FRAMES.b6Payoff,
  BEAT_FRAMES.b7,
  BEAT_FRAMES.b8,
  BEAT_FRAMES.b9,
  BEAT_FRAMES.b10,
  BEAT_FRAMES.b11,
  BEAT_FRAMES.b12,
  BEAT_FRAMES.b13,
  BEAT_FRAMES.b14,
  BEAT_FRAMES.b15Outro,
];

export const EutelsatNews: React.FC = () => {
  useEditorialFonts();
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.ink }}>
      {/* VO + BGM + restrained organic SFX on the hard cuts only */}
      <Audio src={staticFile("audio/eutelsat/vo_en.mp3")} volume={1.0} />
      <Audio
        src={staticFile("audio/google-rust-battery/bgm_doc.mp3")}
        volume={0.09}
      />

      <Sequence from={0} durationInFrames={30}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_thump.mp3")}
          volume={0.42}
        />
      </Sequence>
      {CUTS.map((cut) => (
        <Sequence key={cut} from={cut - 2} durationInFrames={24}>
          <Audio
            src={staticFile("audio/google-rust-battery/sfx_whoosh_soft.mp3")}
            volume={0.36}
          />
        </Sequence>
      ))}
      <Sequence from={BEAT_FRAMES.b15Outro} durationInFrames={16}>
        <Audio
          src={staticFile("audio/google-rust-battery/sfx_cut.mp3")}
          volume={0.55}
        />
      </Sequence>

      {/* === 15 footage beats (each Sequence restarts its Video at 0) === */}
      <Sequence from={BEAT_FRAMES.b1Hook} durationInFrames={BEAT_LEN.b1Hook}>
        <Beat1Hook />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b2} durationInFrames={BEAT_LEN.b2}>
        <Beat2 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b3} durationInFrames={BEAT_LEN.b3}>
        <Beat3 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b4} durationInFrames={BEAT_LEN.b4}>
        <Beat4 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b5Payoff} durationInFrames={BEAT_LEN.b5Payoff}>
        <Beat5Payoff />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b6Payoff} durationInFrames={BEAT_LEN.b6Payoff}>
        <Beat6Payoff />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b7} durationInFrames={BEAT_LEN.b7}>
        <Beat7 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b8} durationInFrames={BEAT_LEN.b8}>
        <Beat8 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b9} durationInFrames={BEAT_LEN.b9}>
        <Beat9 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b10} durationInFrames={BEAT_LEN.b10}>
        <Beat10 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b11} durationInFrames={BEAT_LEN.b11}>
        <Beat11 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b12} durationInFrames={BEAT_LEN.b12}>
        <Beat12 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b13} durationInFrames={BEAT_LEN.b13}>
        <Beat13 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b14} durationInFrames={BEAT_LEN.b14}>
        <Beat14 />
      </Sequence>
      <Sequence from={BEAT_FRAMES.b15Outro} durationInFrames={BEAT_LEN.b15Outro}>
        <Beat15Outro />
      </Sequence>

      {/* Continuous loop sweep bottom-to-top in final 12 frames */}
      <RustCurtainWipe
        triggerFrame={durationInFrames - 12}
        durationFrames={14}
        direction="bottom-to-top"
        color={ACCENT_VIOLET}
      />

      {/* Minimal top progress hairline (y=152, inside safe zone) */}
      <div
        style={{
          position: "absolute",
          top: 152,
          left: 74,
          right: 74,
          height: 3,
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          overflow: "hidden",
          zIndex: 35,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: `${Math.max(0, Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100))}%`,
            height: "100%",
            backgroundColor: ACCENT_VIOLET,
          }}
        />
      </div>

      {/* Footage credit: only during subtitle gaps, never with headline+subtitle */}
      <FootageCreditLine />

      {/* Floating Word-Synced Kinetic Subtitles on the bottom scrim
          (S16 suppressed: the B15 headline carries those words) */}
      <SyncedKineticSubtitle
        groups={VISIBLE_SUBTITLE_GROUPS}
        surface="ink"
        accentColor={ACCENT_VIOLET_PALE}
      />
    </AbsoluteFill>
  );
};
