import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// Eutelsat OneWeb Launch 21 preview (V5 real footage)
// VO V3: Edge-TTS en-US-ChristopherNeural, rate +20% (NOT +60%).
// Pause-capping: inter-sentence silences capped to 0.45s, 0.65s
// before the payoff line (see cap_pauses_eutelsat.py,
// PAYOFF_GAP_INDEX=3).
// VO file: public/audio/eutelsat/vo_en.mp3 (ffprobe 36.524375s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final capped VO,
// mis-hearings corrected to the verbatim script (see
// ~/workspace/atlas-of-the-globe/video-eutelsat/words.json).
// Corrections: "32" -> Thirty/two (x3, incl. two zero-duration);
// "Utah"+"set" -> Eutelsat; "one"+"web" -> OneWeb (x2); "21" ->
// twenty/one; "7th." -> seventh.; "9" -> Nine; "669" ->
// Six/hundred/sixty/nine; "Airbus" zero-duration widened;
// "into" -> in; "lose," -> Toulouse,; "2024." -> twenty/twenty/four.;
// "Will" moved out of the capped silence run; "catch"/"-up"/"close"
// -> CATCH/UP/CLOSED; "why." -> "why...".
// Payoff: "Thirty two new satellites ride to orbit. Six hundred sixty
// nine in total.", words 30-42 (0-based 29-41), starts 10.57s.

export const EUTELSAT_FPS = 30;
export const EUTELSAT_DURATION_SEC = 36.52;
export const EUTELSAT_FRAMES = Math.round(36.524375 * 30); // 1096

export const EUTELSAT_PAYOFF_WORD_INDEX = 29; // 0-based: "Thirty"
export const EUTELSAT_PAYOFF_SEC = 10.57;

// 15 beats (V5 real footage). Each beat start is its key word's start
// (B12 holds S12+S13; B15 holds S16+S17; S16's subtitle is suppressed
// B1 hook 0.00, B2 2.50, B3 4.41, B4 7.62, B5 payoff 10.57,
// B6 payoff 12.86, B7 14.89, B8 17.30, B9 20.13, B10 22.32,
// B11 24.03, B12 26.50, B13 29.77, B14 31.56,
// B15 outro 33.52 (S16+S17 inside B15).
export const BEAT_SEC = {
  b1Hook: 0.00,
  b2: 2.50,
  b3: 4.41,
  b4: 7.62,
  b5Payoff: 10.57,
  b6Payoff: 12.86,
  b7: 14.89,
  b8: 17.30,
  b9: 20.13,
  b10: 22.32,
  b11: 24.03,
  b12: 26.50,
  b13: 29.77,
  b14: 31.56,
  b15Outro: 33.52,
} as const;

export const BEAT_FRAMES = {
  b1Hook: 0,
  b2: 75,
  b3: 132,
  b4: 229,
  b5Payoff: 317,
  b6Payoff: 386,
  b7: 447,
  b8: 519,
  b9: 604,
  b10: 670,
  b11: 721,
  b12: 795,
  b13: 893,
  b14: 947,
  b15Outro: 1006,
} as const;

// Beat durations in frames (each segment MP4 has exactly this many frames).
export const BEAT_LEN = {
  b1Hook: 75,
  b2: 57,
  b3: 97,
  b4: 88,
  b5Payoff: 69,
  b6Payoff: 61,
  b7: 72,
  b8: 85,
  b9: 66,
  b10: 51,
  b11: 74,
  b12: 98,
  b13: 54,
  b14: 59,
  b15Outro: 90,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.00, endSec: 2.05, words: [
    {word: 'Europe', startSec: 0.00, endSec: 0.38},
    {word: 'is', startSec: 0.38, endSec: 0.64},
    {word: 'rebuilding', startSec: 0.64, endSec: 0.92},
    {word: 'its', startSec: 0.92, endSec: 1.24},
    {word: 'internet', startSec: 1.24, endSec: 1.46},
    {word: 'in', startSec: 1.46, endSec: 1.72},
    {word: 'space.', startSec: 1.72, endSec: 2.05, emphasis: true}]},
  {startSec: 2.50, endSec: 3.96, words: [
    {word: 'Thirty', startSec: 2.50, endSec: 2.90},
    {word: 'two', startSec: 2.90, endSec: 3.04},
    {word: 'satellites', startSec: 3.04, endSec: 3.40},
    {word: 'at', startSec: 3.40, endSec: 3.64},
    {word: 'a', startSec: 3.64, endSec: 3.78},
    {word: 'time.', startSec: 3.78, endSec: 3.96, emphasis: true}]},
  {startSec: 4.41, endSec: 7.17, words: [
    {word: 'Eutelsat', startSec: 4.41, endSec: 5.02, emphasis: true},
    {word: 'launches', startSec: 5.02, endSec: 5.38},
    {word: 'OneWeb', startSec: 5.38, endSec: 5.82},
    {word: 'twenty', startSec: 5.82, endSec: 6.05},
    {word: 'one', startSec: 6.05, endSec: 6.28},
    {word: 'on', startSec: 6.28, endSec: 6.54},
    {word: 'December', startSec: 6.54, endSec: 6.74},
    {word: 'seventh.', startSec: 6.74, endSec: 7.17, emphasis: true}]},
  {startSec: 7.62, endSec: 9.84, words: [
    {word: 'A', startSec: 7.62, endSec: 7.82},
    {word: 'Falcon', startSec: 7.82, endSec: 8.06},
    {word: 'Nine', startSec: 8.06, endSec: 8.44, emphasis: true},
    {word: 'rocket', startSec: 8.44, endSec: 8.70},
    {word: 'lifts', startSec: 8.70, endSec: 9.02},
    {word: 'off', startSec: 9.02, endSec: 9.24},
    {word: 'from', startSec: 9.24, endSec: 9.50},
    {word: 'Vandenberg.', startSec: 9.50, endSec: 9.84, emphasis: true}]},
  {startSec: 10.57, endSec: 12.41, words: [
    {word: 'Thirty', startSec: 10.57, endSec: 10.94, emphasis: true},
    {word: 'two', startSec: 10.94, endSec: 11.15},
    {word: 'new', startSec: 11.15, endSec: 11.36},
    {word: 'satellites', startSec: 11.36, endSec: 11.64},
    {word: 'ride', startSec: 11.64, endSec: 12.02},
    {word: 'to', startSec: 12.02, endSec: 12.20},
    {word: 'orbit.', startSec: 12.20, endSec: 12.41, emphasis: true}]},
  {startSec: 12.86, endSec: 14.44, words: [
    {word: 'Six', startSec: 12.86, endSec: 13.28, emphasis: true},
    {word: 'hundred', startSec: 13.28, endSec: 13.48},
    {word: 'sixty', startSec: 13.48, endSec: 13.68},
    {word: 'nine', startSec: 13.68, endSec: 13.88},
    {word: 'in', startSec: 13.88, endSec: 14.24},
    {word: 'total.', startSec: 14.24, endSec: 14.44, emphasis: true}]},
  {startSec: 14.89, endSec: 16.85, words: [
    {word: 'Airbus', startSec: 14.89, endSec: 15.24, emphasis: true},
    {word: 'built', startSec: 15.24, endSec: 15.50},
    {word: 'them', startSec: 15.50, endSec: 15.70},
    {word: 'in', startSec: 15.70, endSec: 15.90},
    {word: 'Toulouse,', startSec: 15.90, endSec: 16.26},
    {word: 'France.', startSec: 16.48, endSec: 16.85, emphasis: true}]},
  {startSec: 17.30, endSec: 19.56, words: [
    {word: 'First', startSec: 17.30, endSec: 17.64},
    {word: 'OneWeb', startSec: 17.64, endSec: 18.06, emphasis: true},
    {word: 'launch', startSec: 18.06, endSec: 18.32},
    {word: 'since', startSec: 18.32, endSec: 18.56},
    {word: 'October', startSec: 18.56, endSec: 18.88},
    {word: 'twenty', startSec: 18.88, endSec: 19.11},
    {word: 'twenty', startSec: 19.11, endSec: 19.34},
    {word: 'four.', startSec: 19.34, endSec: 19.56, emphasis: true}]},
  {startSec: 20.13, endSec: 21.87, words: [
    {word: 'The', startSec: 20.13, endSec: 20.32},
    {word: 'booster', startSec: 20.32, endSec: 20.58, emphasis: true},
    {word: 'lands', startSec: 20.58, endSec: 20.92},
    {word: 'back', startSec: 20.92, endSec: 21.22},
    {word: 'at', startSec: 21.22, endSec: 21.50},
    {word: 'Vandenberg.', startSec: 21.50, endSec: 21.87, emphasis: true}]},
  {startSec: 22.32, endSec: 23.58, words: [
    {word: 'It', startSec: 22.32, endSec: 22.56},
    {word: 'flies', startSec: 22.56, endSec: 22.76},
    {word: 'for', startSec: 22.76, endSec: 22.98},
    {word: 'the', startSec: 22.98, endSec: 23.12},
    {word: 'ninth', startSec: 23.12, endSec: 23.28, emphasis: true},
    {word: 'time.', startSec: 23.28, endSec: 23.58, emphasis: true}]},
  {startSec: 24.03, endSec: 26.05, words: [
    {word: 'The', startSec: 24.03, endSec: 24.22},
    {word: 'launch', startSec: 24.22, endSec: 24.44},
    {word: 'was', startSec: 24.44, endSec: 24.72},
    {word: 'rescheduled', startSec: 24.72, endSec: 25.12},
    {word: 'three', startSec: 25.12, endSec: 25.42, emphasis: true},
    {word: 'times', startSec: 25.42, endSec: 25.70},
    {word: 'already.', startSec: 25.70, endSec: 26.05, emphasis: true}]},
  {startSec: 26.50, endSec: 27.65, words: [
    {word: 'Thirty', startSec: 26.50, endSec: 27.06, emphasis: true},
    {word: 'two', startSec: 27.06, endSec: 27.30},
    {word: 'satellites.', startSec: 27.30, endSec: 27.65, emphasis: true}]},
  {startSec: 28.10, endSec: 29.32, words: [
    {word: 'One', startSec: 28.10, endSec: 28.42, emphasis: true},
    {word: 'European', startSec: 28.42, endSec: 28.74},
    {word: 'network.', startSec: 28.74, endSec: 29.32, emphasis: true}]},
  {startSec: 29.77, endSec: 31.11, words: [
    {word: 'Will', startSec: 29.77, endSec: 30.05},
    {word: 'this', startSec: 30.05, endSec: 30.20},
    {word: 'finally', startSec: 30.20, endSec: 30.48},
    {word: 'close', startSec: 30.48, endSec: 30.72},
    {word: 'the', startSec: 30.72, endSec: 30.90},
    {word: 'gap?', startSec: 30.90, endSec: 31.11, emphasis: true}]},
  {startSec: 31.56, endSec: 33.07, words: [
    {word: 'Or', startSec: 31.56, endSec: 31.74},
    {word: 'is', startSec: 31.74, endSec: 31.92},
    {word: 'Europe', startSec: 31.92, endSec: 32.20},
    {word: 'still', startSec: 32.20, endSec: 32.44},
    {word: 'playing', startSec: 32.44, endSec: 32.72},
    {word: 'catch', startSec: 32.72, endSec: 32.94},
    {word: 'up?', startSec: 32.94, endSec: 33.07, emphasis: true}]},
  {startSec: 33.52, endSec: 35.09, words: [
    {word: 'Comment', startSec: 33.52, endSec: 33.90},
    {word: 'CATCH', startSec: 33.90, endSec: 34.18, emphasis: true},
    {word: 'UP', startSec: 34.18, endSec: 34.32, emphasis: true},
    {word: 'or', startSec: 34.32, endSec: 34.52},
    {word: 'CLOSED', startSec: 34.52, endSec: 34.76, emphasis: true},
    {word: 'below.', startSec: 34.76, endSec: 35.09}]},
  {startSec: 35.54, endSec: 36.22, words: [
    {word: 'That', startSec: 35.54, endSec: 35.80},
    {word: 'is', startSec: 35.80, endSec: 35.98},
    {word: 'why...', startSec: 35.98, endSec: 36.22}]},
];

