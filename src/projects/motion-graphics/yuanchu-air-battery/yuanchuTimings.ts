import { SubtitleGroup } from "../editorial-kit/EditorialPrimitives";

export const YUANCHU_FPS = 30;
// Locked directly to real ffprobe duration of vo_en.mp3 (43.107s, last word ends 43.08s)
// VO: Edge-TTS en-US-ChristopherNeural at +20% rate (87 words, verbatim script)
export const YUANCHU_DURATION_SEC = 43.11;
export const YUANCHU_FRAMES = Math.round(
  YUANCHU_DURATION_SEC * YUANCHU_FPS
); // 1293 frames (43.10s)

export interface BeatTiming {
  b1Hook: number;
  b1Strike: number;
  b2Grid: number;
  b3Caverns: number;
  b4Payoff: number;
  b4bDive: number;
  b5Duration: number;
  b6NoMetals: number;
  b7Charge: number;
  b8Efficiency: number;
  b9Yearly: number;
  b10DebateOutro: number;
}

// Exact audio-aligned beat transition seconds from faster-whisper word_timestamps
// (word text corrected to the verbatim script where tiny.en mis-heard:
// "For" -> "Four", "hit" -> "sit", "an" -> "and", "%" -> "percent", "hike" -> "HYPE")
export const BEAT_SEC: BeatTiming = {
  b1Hook: 0.0,
  b1Strike: 2.75, // "Not lithium" (2.96s): LITHIUM shears right on the word
  b2Grid: 6.75, // "On November 16, it joined the grid" (6.98s)
  b3Caverns: 9.7, // "Four caverns sit 110 meters down" (9.94s)
  b4Payoff: 12.75, // "300 megawatts" (12.96s): Payoff < 20s!
  b4bDive: 14.6, // "1,800 megawatt hours" (14.84s): zoom-dive into the teal flood
  b5Duration: 17.05, // "That is six hours of full power" (17.30s)
  b6NoMetals: 22.25, // "No rare metals" (22.50s)
  b7Charge: 27.5, // "Compressors push air in for eight hours" (27.72s)
  b8Efficiency: 33.0, // "Developers report 72 percent efficiency" (33.22s)
  b9Yearly: 36.05, // "Developers project 600 gigawatt hours yearly" (36.26s)
  b10DebateOutro: 38.55, // "Comment AIR or HYPE below" (38.78s)
};

// Word-level kinetic subtitle groups directly synced to vo_en.mp3
// (faster-whisper tiny.en word_timestamps, script words substituted for mis-heard tokens)
export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {
    startSec: 0.0,
    endSec: 2.45,
    words: [
      { word: "China", startSec: 0.0, endSec: 0.38 },
      { word: "buried", startSec: 0.38, endSec: 0.66 },
      { word: "a", startSec: 0.66, endSec: 0.84 },
      { word: "giant", startSec: 0.84, endSec: 1.1 },
      { word: "battery", startSec: 1.1, endSec: 1.4 },
      { word: "underground.", startSec: 1.4, endSec: 2.1, emphasis: true },
    ],
  },
  {
    startSec: 2.85,
    endSec: 4.3,
    words: [
      { word: "Not", startSec: 2.85, endSec: 3.0 },
      { word: "lithium.", startSec: 3.0, endSec: 3.42, emphasis: true },
    ],
  },
  {
    startSec: 4.35,
    endSec: 5.3,
    words: [
      { word: "Not", startSec: 4.42, endSec: 4.5 },
      { word: "chemical.", startSec: 4.5, endSec: 4.98, emphasis: true },
    ],
  },
  {
    startSec: 5.6,
    endSec: 6.9,
    words: [
      { word: "Just", startSec: 5.68, endSec: 5.96 },
      { word: "air.", startSec: 5.96, endSec: 6.62, emphasis: true },
    ],
  },
  {
    startSec: 6.9,
    endSec: 9.6,
    words: [
      { word: "On", startSec: 6.98, endSec: 7.2 },
      { word: "November", startSec: 7.2, endSec: 7.44 },
      { word: "16,", startSec: 7.44, endSec: 8.08, emphasis: true },
      { word: "it", startSec: 8.34, endSec: 8.5 },
      { word: "joined", startSec: 8.5, endSec: 8.68 },
      { word: "the", startSec: 8.68, endSec: 8.86 },
      { word: "grid.", startSec: 8.86, endSec: 9.3, emphasis: true },
    ],
  },
  {
    startSec: 9.85,
    endSec: 12.85,
    words: [
      { word: "Four", startSec: 9.94, endSec: 10.14, emphasis: true },
      { word: "caverns", startSec: 10.14, endSec: 10.52 },
      { word: "sit", startSec: 10.52, endSec: 10.72 },
      { word: "110", startSec: 10.72, endSec: 11.26, emphasis: true },
      { word: "meters", startSec: 11.26, endSec: 11.56 },
      { word: "down.", startSec: 11.56, endSec: 12.54, emphasis: true },
    ],
  },
  {
    startSec: 12.9,
    endSec: 16.8,
    words: [
      { word: "300", startSec: 12.96, endSec: 13.22, emphasis: true },
      { word: "megawatts.", startSec: 13.22, endSec: 13.84, emphasis: true },
      { word: "1,800", startSec: 14.84, endSec: 15.68, emphasis: true },
      { word: "megawatt", startSec: 15.68, endSec: 16.1 },
      { word: "hours.", startSec: 16.1, endSec: 16.52 },
    ],
  },
  {
    startSec: 17.2,
    endSec: 19.4,
    words: [
      { word: "That", startSec: 17.3, endSec: 17.52 },
      { word: "is", startSec: 17.52, endSec: 17.68 },
      { word: "six", startSec: 17.68, endSec: 17.94, emphasis: true },
      { word: "hours", startSec: 17.94, endSec: 18.22 },
      { word: "of", startSec: 18.22, endSec: 18.42 },
      { word: "full", startSec: 18.42, endSec: 18.6 },
      { word: "power.", startSec: 18.6, endSec: 19.12, emphasis: true },
    ],
  },
  {
    startSec: 19.65,
    endSec: 22.2,
    words: [
      { word: "Most", startSec: 19.74, endSec: 20.02 },
      { word: "lithium", startSec: 20.02, endSec: 20.28, emphasis: true },
      { word: "plants", startSec: 20.28, endSec: 20.68 },
      { word: "stop", startSec: 20.68, endSec: 20.9 },
      { word: "at", startSec: 20.9, endSec: 21.1 },
      { word: "four", startSec: 21.1, endSec: 21.26, emphasis: true },
      { word: "hours.", startSec: 21.26, endSec: 21.92, emphasis: true },
    ],
  },
  {
    startSec: 22.4,
    endSec: 23.55,
    words: [
      { word: "No", startSec: 22.5, endSec: 22.72 },
      { word: "rare", startSec: 22.72, endSec: 22.9 },
      { word: "metals.", startSec: 22.9, endSec: 23.26, emphasis: true },
    ],
  },
  {
    startSec: 23.8,
    endSec: 25.6,
    words: [
      { word: "No", startSec: 23.9, endSec: 24.38 },
      { word: "chemical", startSec: 24.38, endSec: 24.74 },
      { word: "waste.", startSec: 24.74, endSec: 25.3, emphasis: true },
    ],
  },
  {
    startSec: 25.85,
    endSec: 27.65,
    words: [
      { word: "Just", startSec: 25.92, endSec: 26.18 },
      { word: "rock", startSec: 26.18, endSec: 26.4 },
      { word: "and", startSec: 26.4, endSec: 26.6 },
      { word: "air.", startSec: 26.6, endSec: 27.38, emphasis: true },
    ],
  },
  {
    startSec: 27.65,
    endSec: 30.05,
    words: [
      { word: "Compressors", startSec: 27.72, endSec: 28.14, emphasis: true },
      { word: "push", startSec: 28.14, endSec: 28.4 },
      { word: "air", startSec: 28.4, endSec: 28.62 },
      { word: "in", startSec: 28.62, endSec: 28.8 },
      { word: "for", startSec: 28.8, endSec: 28.94 },
      { word: "eight", startSec: 28.94, endSec: 29.12, emphasis: true },
      { word: "hours.", startSec: 29.12, endSec: 29.8 },
    ],
  },
  {
    startSec: 30.3,
    endSec: 32.8,
    words: [
      { word: "Release", startSec: 30.36, endSec: 30.56, emphasis: true },
      { word: "it,", startSec: 30.56, endSec: 30.94 },
      { word: "and", startSec: 31.42, endSec: 31.6 },
      { word: "turbines", startSec: 31.54, endSec: 31.78, emphasis: true },
      { word: "spin", startSec: 31.78, endSec: 32.0 },
      { word: "for", startSec: 32.0, endSec: 32.18 },
      { word: "six.", startSec: 32.18, endSec: 32.52, emphasis: true },
    ],
  },
  {
    startSec: 33.15,
    endSec: 35.85,
    words: [
      { word: "Developers", startSec: 33.22, endSec: 33.54 },
      { word: "report", startSec: 33.54, endSec: 34.0 },
      { word: "72", startSec: 34.0, endSec: 34.48, emphasis: true },
      { word: "percent", startSec: 34.48, endSec: 34.88, emphasis: true },
      { word: "efficiency.", startSec: 34.88, endSec: 35.6, emphasis: true },
    ],
  },
  {
    startSec: 36.2,
    endSec: 38.7,
    words: [
      { word: "Developers", startSec: 36.26, endSec: 36.6 },
      { word: "project", startSec: 36.6, endSec: 37.14 },
      { word: "600", startSec: 37.14, endSec: 37.66, emphasis: true },
      { word: "gigawatt", startSec: 37.66, endSec: 38.06, emphasis: true },
      { word: "hours", startSec: 38.06, endSec: 38.38 },
      { word: "yearly.", startSec: 38.38, endSec: 38.78, emphasis: true },
    ],
  },
  {
    startSec: 38.78,
    endSec: 41.35,
    words: [
      { word: "Comment", startSec: 38.78, endSec: 39.86 },
      { word: "AIR", startSec: 39.86, endSec: 40.18, emphasis: true },
      { word: "or", startSec: 40.18, endSec: 40.4 },
      { word: "HYPE", startSec: 40.4, endSec: 40.62, emphasis: true },
      { word: "below.", startSec: 40.62, endSec: 41.1 },
    ],
  },
  {
    startSec: 41.7,
    endSec: 43.11,
    words: [
      { word: "That", startSec: 41.76, endSec: 41.98 },
      { word: "is", startSec: 41.98, endSec: 42.18 },
      { word: "why...", startSec: 42.18, endSec: 43.08, emphasis: true },
    ],
  },
];
