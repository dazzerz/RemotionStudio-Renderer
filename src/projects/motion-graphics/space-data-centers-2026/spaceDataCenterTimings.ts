import { SubtitleGroup } from "../editorial-kit/EditorialPrimitives";

export const SPACE_DC_FPS = 30;
// Locked directly to real ffprobe duration of public/audio/space-data-centers-2026/vo_en.mp3 (39.131429s, last word ends 39.06s)
export const SPACE_DC_DURATION_SEC = 39.15;
export const SPACE_DC_FRAMES = Math.round(
  SPACE_DC_DURATION_SEC * SPACE_DC_FPS
); // 1175 frames (39.15s)

export const ORBIT_PALETTE = {
  paper: "#F4F1EA",
  paperDim: "#E6E1D6",
  ink: "#0E1117",
  steel: "#5B6270",
  steelLight: "#9CA3AF",
  signal: "#E13C19",
  signalDark: "#A8290F",
  white: "#FFFFFF",
};

export interface SpaceDcBeatTiming {
  b1Hook: number;
  b1FccStamp: number;
  b2OrbitalScale: number;
  b3NorwayGrid: number;
  b4CostCatch: number;
  b5DebrisPhysics: number;
  b6VerdictOutro: number;
}

// Exact audio-aligned beat transition seconds from faster-whisper word_timestamps
export const SPACE_DC_BEAT_SEC: SpaceDcBeatTiming = {
  b1Hook: 0.0, // "One million AI data centers floating in space."
  b1FccStamp: 3.15, // "On November 25th, the FCC just said yes."
  b2OrbitalScale: 6.4, // "SpaceX plans to launch Starmind... 17,000 -> 1,000,000 (60x)"
  b3NorwayGrid: 17.65, // "Why leave Earth? In Norway, 34 GW vs 25 GW peak. Paused."
  b4CostCatch: 26.2, // "Here is the catch. Google's Energy Chief warns 100x cost."
  b5DebrisPhysics: 31.7, // "Plus, SpaceX's debris plan above 600 km isn't approved yet."
  b6VerdictOutro: 35.8, // "Brilliant future or orbital disaster? Comment future or disaster."
};

// Word-level kinetic subtitle groups directly synced to vo_en.mp3 via faster-whisper
export const SPACE_DC_SUBTITLE_GROUPS: SubtitleGroup[] = [
  {
    startSec: 0.0,
    endSec: 2.95,
    words: [
      { word: "One", startSec: 0.0, endSec: 0.34, emphasis: true },
      { word: "million", startSec: 0.34, endSec: 0.76, emphasis: true },
      { word: "AI", startSec: 0.76, endSec: 1.22, emphasis: true },
      { word: "data", startSec: 1.22, endSec: 1.52 },
      { word: "centers", startSec: 1.52, endSec: 1.84 },
      { word: "floating", startSec: 1.84, endSec: 2.18 },
      { word: "in", startSec: 2.18, endSec: 2.42 },
      { word: "space.", startSec: 2.42, endSec: 2.84, emphasis: true },
    ],
  },
  {
    startSec: 3.12,
    endSec: 6.1,
    words: [
      { word: "On", startSec: 3.16, endSec: 3.28 },
      { word: "November", startSec: 3.28, endSec: 3.48 },
      { word: "25th,", startSec: 3.48, endSec: 4.18, emphasis: true },
      { word: "the", startSec: 4.18, endSec: 4.38 },
      { word: "FCC", startSec: 4.38, endSec: 4.64, emphasis: true },
      { word: "just", startSec: 4.64, endSec: 5.18 },
      { word: "said", startSec: 5.18, endSec: 5.38 },
      { word: "yes.", startSec: 5.38, endSec: 5.94, emphasis: true },
    ],
  },
  {
    startSec: 6.4,
    endSec: 10.4,
    words: [
      { word: "SpaceX", startSec: 6.48, endSec: 6.58, emphasis: true },
      { word: "plans", startSec: 6.58, endSec: 6.92 },
      { word: "to", startSec: 6.92, endSec: 7.04 },
      { word: "launch", startSec: 7.04, endSec: 7.32 },
      { word: "Starmind,", startSec: 7.32, endSec: 7.8, emphasis: true },
      { word: "one", startSec: 8.0, endSec: 8.22 },
      { word: "million", startSec: 8.22, endSec: 8.64, emphasis: true },
      { word: "compute", startSec: 9.36, endSec: 9.82 },
      { word: "satellites.", startSec: 9.82, endSec: 10.2 },
    ],
  },
  {
    startSec: 10.7,
    endSec: 14.35,
    words: [
      { word: "Today,", startSec: 10.78, endSec: 11.14 },
      { word: "Earth's", startSec: 11.44, endSec: 11.78 },
      { word: "orbit", startSec: 11.78, endSec: 11.88 },
      { word: "holds", startSec: 11.88, endSec: 12.2 },
      { word: "roughly", startSec: 12.2, endSec: 12.58 },
      { word: "17,000", startSec: 12.58, endSec: 13.48, emphasis: true },
      { word: "active", startSec: 13.48, endSec: 13.82 },
      { word: "satellites.", startSec: 13.82, endSec: 14.22 },
    ],
  },
  {
    startSec: 14.5,
    endSec: 17.4,
    words: [
      { word: "This", startSec: 14.58, endSec: 14.72 },
      { word: "would", startSec: 14.72, endSec: 14.96 },
      { word: "multiply", startSec: 14.96, endSec: 15.38 },
      { word: "orbital", startSec: 15.38, endSec: 15.74 },
      { word: "traffic", startSec: 15.74, endSec: 16.12 },
      { word: "60", startSec: 16.12, endSec: 16.62, emphasis: true },
      { word: "times.", startSec: 16.62, endSec: 17.22, emphasis: true },
    ],
  },
  {
    startSec: 17.65,
    endSec: 21.3,
    words: [
      { word: "Why", startSec: 17.72, endSec: 17.82 },
      { word: "leave", startSec: 17.82, endSec: 18.02 },
      { word: "Earth?", startSec: 18.02, endSec: 18.28, emphasis: true },
      { word: "In", startSec: 18.72, endSec: 18.9 },
      { word: "Norway,", startSec: 18.9, endSec: 19.14, emphasis: true },
      { word: "data", startSec: 19.46, endSec: 19.5 },
      { word: "centers", startSec: 19.5, endSec: 19.78 },
      { word: "demanded", startSec: 19.78, endSec: 20.08 },
      { word: "34", startSec: 20.08, endSec: 20.66, emphasis: true },
      { word: "gigawatts,", startSec: 20.66, endSec: 21.2, emphasis: true },
    ],
  },
  {
    startSec: 21.45,
    endSec: 25.85,
    words: [
      { word: "exceeding", startSec: 21.54, endSec: 21.9 },
      { word: "the", startSec: 21.9, endSec: 22.0 },
      { word: "country's", startSec: 22.1, endSec: 22.6 },
      { word: "25", startSec: 22.6, endSec: 22.88, emphasis: true },
      { word: "GW", startSec: 22.88, endSec: 23.3 },
      { word: "peak.", startSec: 23.3, endSec: 23.74 },
      { word: "Norway", startSec: 24.08, endSec: 24.28, emphasis: true },
      { word: "paused", startSec: 24.64, endSec: 24.92, emphasis: true },
      { word: "grid", startSec: 25.18, endSec: 25.38 },
      { word: "connections.", startSec: 25.38, endSec: 25.68 },
    ],
  },
  {
    startSec: 26.2,
    endSec: 31.55,
    words: [
      { word: "Here", startSec: 26.28, endSec: 26.64 },
      { word: "is", startSec: 26.64, endSec: 26.8 },
      { word: "the", startSec: 26.8, endSec: 26.98 },
      { word: "catch.", startSec: 26.98, endSec: 27.2, emphasis: true },
      { word: "Google's", startSec: 27.62, endSec: 28.08, emphasis: true },
      { word: "Energy", startSec: 28.08, endSec: 28.22 },
      { word: "Chief", startSec: 28.22, endSec: 28.52 },
      { word: "warns", startSec: 28.52, endSec: 28.72 },
      { word: "it", startSec: 28.72, endSec: 29.16 },
      { word: "could", startSec: 29.46, endSec: 29.68 },
      { word: "cost", startSec: 29.68, endSec: 29.96 },
      { word: "100", startSec: 29.96, endSec: 30.46, emphasis: true },
      { word: "times", startSec: 30.46, endSec: 30.9, emphasis: true },
      { word: "more.", startSec: 30.9, endSec: 31.42 },
    ],
  },
  {
    startSec: 31.7,
    endSec: 35.55,
    words: [
      { word: "Plus,", startSec: 31.74, endSec: 31.92 },
      { word: "SpaceX's", startSec: 32.06, endSec: 32.58, emphasis: true },
      { word: "debris", startSec: 32.58, endSec: 32.86, emphasis: true },
      { word: "plan", startSec: 32.86, endSec: 33.04 },
      { word: "above", startSec: 33.04, endSec: 33.22 },
      { word: "600", startSec: 33.22, endSec: 33.64, emphasis: true },
      { word: "km", startSec: 33.64, endSec: 33.96 },
      { word: "isn't", startSec: 33.96, endSec: 34.52 },
      { word: "approved", startSec: 34.7, endSec: 34.98, emphasis: true },
      { word: "yet.", startSec: 34.98, endSec: 35.42 },
    ],
  },
  {
    startSec: 35.8,
    endSec: 39.12,
    words: [
      { word: "Brilliant", startSec: 35.9, endSec: 35.95 },
      { word: "future", startSec: 35.95, endSec: 36.18, emphasis: true },
      { word: "or", startSec: 36.18, endSec: 36.64 },
      { word: "orbital", startSec: 36.64, endSec: 36.84 },
      { word: "disaster?", startSec: 36.84, endSec: 37.32, emphasis: true },
      { word: "Comment", startSec: 37.9, endSec: 38.14 },
      { word: "FUTURE", startSec: 38.14, endSec: 38.44, emphasis: true },
      { word: "or", startSec: 38.44, endSec: 38.82 },
      { word: "DISASTER.", startSec: 38.82, endSec: 39.06, emphasis: true },
    ],
  },
];
