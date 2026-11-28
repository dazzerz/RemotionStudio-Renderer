import { SubtitleGroup } from "../editorial-kit/EditorialPrimitives";

export const LONGEST_TRAIN_FPS = 30;
// Locked directly to real ffprobe duration of public/audio/longest-train-2026/vo_en.mp3 (43.023673s, last word ends 42.96s)
export const LONGEST_TRAIN_DURATION_SEC = 43.03;
export const LONGEST_TRAIN_FRAMES = Math.round(
  LONGEST_TRAIN_DURATION_SEC * LONGEST_TRAIN_FPS
); // 1291 frames (43.03s)

export const RAIL_PALETTE = {
  paper: "#F4F1EA",
  paperDim: "#E6E1D6",
  ink: "#111318",
  steel: "#5B6270",
  steelLight: "#9CA3AF",
  red: "#C81E1E",
  redDark: "#991515",
  white: "#FFFFFF",
};

export interface TrainBeatTiming {
  b1Hook: number;
  b1TimerCut: number;
  b2WagonsScale: number;
  b3PassingLoops: number;
  b4CouplerStress: number;
  b5DistributedPower: number;
  b6RouteProfile: number;
  b7TonnageGuinness: number;
  b8VerdictOutro: number;
}

// Exact audio-aligned beat transition seconds from faster-whisper word_timestamps
export const TRAIN_BEAT_SEC: TrainBeatTiming = {
  b1Hook: 0.0, // "Four point seven miles. One single train."
  b1TimerCut: 3.25, // "Drivers waited almost fifteen minutes."
  b2WagonsScale: 5.3, // "In South Africa, Transnet broke records..."
  b3PassingLoops: 15.3, // "Here is the wildest catch. The route has 19 passing loops..."
  b4CouplerStress: 21.55, // "So why didn't the couplers snap?"
  b5DistributedPower: 23.4, // "Distributed power spread engines down the train..."
  b6RouteProfile: 28.5, // "It crossed 782 kilometers."
  b7TonnageGuinness: 31.6, // "Testing recovery for 52 million tons yearly. Guinness verification is still pending."
  b8VerdictOutro: 37.3, // "Engineering triumph or rail traffic chaos? Comment triumph or chaos..."
};

// Word-level kinetic subtitle groups directly synced to vo_en.mp3 via faster-whisper
export const TRAIN_SUBTITLE_GROUPS: SubtitleGroup[] = [
  {
    startSec: 0.0,
    endSec: 2.95,
    words: [
      { word: "4.7", startSec: 0.0, endSec: 0.84, emphasis: true },
      { word: "miles.", startSec: 0.84, endSec: 1.24, emphasis: true },
      { word: "One", startSec: 1.58, endSec: 1.98 },
      { word: "single", startSec: 1.98, endSec: 2.32 },
      { word: "train.", startSec: 2.32, endSec: 2.82, emphasis: true },
    ],
  },
  {
    startSec: 3.2,
    endSec: 5.1,
    words: [
      { word: "Drivers", startSec: 3.2, endSec: 3.32 },
      { word: "waited", startSec: 3.32, endSec: 3.58 },
      { word: "almost", startSec: 3.58, endSec: 4.0 },
      { word: "15", startSec: 4.0, endSec: 4.56, emphasis: true },
      { word: "minutes.", startSec: 4.56, endSec: 4.92, emphasis: true },
    ],
  },
  {
    startSec: 5.35,
    endSec: 7.6,
    words: [
      { word: "In", startSec: 5.4, endSec: 5.56 },
      { word: "South", startSec: 5.56, endSec: 5.72 },
      { word: "Africa,", startSec: 5.72, endSec: 6.16, emphasis: true },
      { word: "Transnet", startSec: 6.5, endSec: 6.74, emphasis: true },
      { word: "broke", startSec: 6.74, endSec: 6.94 },
      { word: "records.", startSec: 6.94, endSec: 7.36 },
    ],
  },
  {
    startSec: 8.1,
    endSec: 10.1,
    words: [
      { word: "696", startSec: 8.2, endSec: 8.88, emphasis: true },
      { word: "steel", startSec: 8.88, endSec: 9.52 },
      { word: "wagons,", startSec: 9.52, endSec: 9.88, emphasis: true },
    ],
  },
  {
    startSec: 10.4,
    endSec: 12.7,
    words: [
      { word: "stretching", startSec: 10.5, endSec: 10.68 },
      { word: "7,602", startSec: 10.68, endSec: 12.02, emphasis: true },
      { word: "meters,", startSec: 12.02, endSec: 12.56 },
    ],
  },
  {
    startSec: 12.9,
    endSec: 15.0,
    words: [
      { word: "beating", startSec: 13.0, endSec: 13.1 },
      { word: "Australia's", startSec: 13.1, endSec: 13.74 },
      { word: "old", startSec: 13.74, endSec: 13.94 },
      { word: "682", startSec: 13.94, endSec: 14.36, emphasis: true },
      { word: "record.", startSec: 14.36, endSec: 14.84 },
    ],
  },
  {
    startSec: 15.3,
    endSec: 16.8,
    words: [
      { word: "Here", startSec: 15.38, endSec: 15.58 },
      { word: "is", startSec: 15.58, endSec: 15.76 },
      { word: "the", startSec: 15.76, endSec: 16.0 },
      { word: "wildest", startSec: 16.0, endSec: 16.38, emphasis: true },
      { word: "catch.", startSec: 16.38, endSec: 16.64 },
    ],
  },
  {
    startSec: 17.15,
    endSec: 21.2,
    words: [
      { word: "19", startSec: 18.04, endSec: 18.6, emphasis: true },
      { word: "passing", startSec: 18.6, endSec: 18.92 },
      { word: "loops.", startSec: 18.92, endSec: 19.28 },
      { word: "Could", startSec: 19.94, endSec: 20.08 },
      { word: "not", startSec: 20.08, endSec: 20.28, emphasis: true },
      { word: "fit", startSec: 20.28, endSec: 20.5, emphasis: true },
      { word: "in", startSec: 20.5, endSec: 20.76 },
      { word: "any.", startSec: 20.76, endSec: 21.04, emphasis: true },
    ],
  },
  {
    startSec: 21.55,
    endSec: 23.2,
    words: [
      { word: "So", startSec: 21.64, endSec: 21.9 },
      { word: "why", startSec: 21.9, endSec: 22.06 },
      { word: "didn't", startSec: 22.06, endSec: 22.2 },
      { word: "the", startSec: 22.2, endSec: 22.4 },
      { word: "couplers", startSec: 22.4, endSec: 22.58, emphasis: true },
      { word: "snap?", startSec: 22.58, endSec: 23.04, emphasis: true },
    ],
  },
  {
    startSec: 23.4,
    endSec: 25.95,
    words: [
      { word: "Distributed", startSec: 23.5, endSec: 23.9, emphasis: true },
      { word: "power", startSec: 23.9, endSec: 24.38, emphasis: true },
      { word: "spread", startSec: 24.38, endSec: 24.72 },
      { word: "engines", startSec: 24.72, endSec: 25.06 },
      { word: "down", startSec: 25.06, endSec: 25.34 },
      { word: "the", startSec: 25.34, endSec: 25.52 },
      { word: "train.", startSec: 25.52, endSec: 25.82 },
    ],
  },
  {
    startSec: 26.35,
    endSec: 28.45,
    words: [
      { word: "Braking", startSec: 26.4, endSec: 26.48, emphasis: true },
      { word: "happens", startSec: 26.48, endSec: 26.94 },
      { word: "everywhere", startSec: 26.94, endSec: 27.32, emphasis: true },
      { word: "at", startSec: 27.32, endSec: 27.54 },
      { word: "once.", startSec: 27.54, endSec: 27.84 },
    ],
  },
  {
    startSec: 28.5,
    endSec: 31.2,
    words: [
      { word: "It", startSec: 28.52, endSec: 29.22 },
      { word: "crossed", startSec: 29.22, endSec: 29.52 },
      { word: "782", startSec: 29.52, endSec: 30.52, emphasis: true },
      { word: "kilometers.", startSec: 30.52, endSec: 31.02, emphasis: true },
    ],
  },
  {
    startSec: 31.6,
    endSec: 34.75,
    words: [
      { word: "Testing", startSec: 31.66, endSec: 31.82 },
      { word: "recovery", startSec: 31.82, endSec: 32.2 },
      { word: "for", startSec: 32.2, endSec: 32.52 },
      { word: "52", startSec: 32.52, endSec: 33.1, emphasis: true },
      { word: "million", startSec: 33.1, endSec: 33.54, emphasis: true },
      { word: "tons", startSec: 33.54, endSec: 33.94 },
      { word: "yearly.", startSec: 33.94, endSec: 34.62 },
    ],
  },
  {
    startSec: 34.95,
    endSec: 36.85,
    words: [
      { word: "Guinness", startSec: 35.06, endSec: 35.16, emphasis: true },
      { word: "verification", startSec: 35.16, endSec: 35.6 },
      { word: "is", startSec: 35.6, endSec: 36.04 },
      { word: "still", startSec: 36.04, endSec: 36.26 },
      { word: "pending.", startSec: 36.26, endSec: 36.64, emphasis: true },
    ],
  },
  {
    startSec: 37.3,
    endSec: 39.8,
    words: [
      { word: "Engineering", startSec: 37.38, endSec: 37.62 },
      { word: "triumph", startSec: 37.62, endSec: 38.02, emphasis: true },
      { word: "or", startSec: 38.02, endSec: 38.54 },
      { word: "rail", startSec: 38.54, endSec: 38.76 },
      { word: "chaos?", startSec: 39.14, endSec: 39.64, emphasis: true },
    ],
  },
  {
    startSec: 40.0,
    endSec: 43.0,
    words: [
      { word: "Comment", startSec: 40.08, endSec: 40.46 },
      { word: "TRIUMPH", startSec: 40.46, endSec: 40.94, emphasis: true },
      { word: "or", startSec: 40.94, endSec: 41.38 },
      { word: "CHAOS.", startSec: 41.38, endSec: 41.7, emphasis: true },
      { word: "Because", startSec: 42.32, endSec: 42.58 },
      { word: "imagine...", startSec: 42.58, endSec: 42.96 },
    ],
  },
];
