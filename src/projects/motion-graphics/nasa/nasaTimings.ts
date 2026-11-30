import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// NASA: "NASA Just Launched a Farm to the Space Station"
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (same voice and rate as
// videos 1 and 3, for consistency across the batch).
// VO file: public/audio/nasa/vo_en.mp3 (ffprobe 28.875083s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-nasa/words.json).
// Corrections: "11" + ",000" split to Eleven/thousand; "Ohhalo" -> Ohalo (x2);
// "moon" -> Moon; "and"/"Mars." zero-duration split (and 14.08-14.36,
// Mars. 14.36-14.64); "farm"/"freight" -> FARM/FREIGHT; "why." -> "why...".
// Payoff: "Grown for the Moon and Mars.", words 38-43, starts 13.54s.

export const NASA_FPS = 30;
export const NASA_DURATION_SEC = 28.88;
export const NASA_FRAMES = Math.round(28.875083 * 30); // 866

export const NASA_PAYOFF_WORD_INDEX = 37; // 0-based: "Grown"
export const NASA_PAYOFF_SEC = 13.54;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2FarmInside: 2.1,
  b3ShippedFood: 3.78,
  b4Ohalo: 7.58,
  b5FirstCrop: 9.16,
  b6FreshFood: 11.24,
  b7Payoff: 13.54,
  b8MarsCrew: 15.18,
  b9Capture: 18.68,
  b10WaterTest: 20.68,
  b11ZeroG: 22.3,
  b12DebateOutro: 26.22,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.00, endSec: 1.84, words: [
    {word: 'Eleven', startSec: 0.00, endSec: 0.34, emphasis: true}, {word: 'thousand', startSec: 0.34, endSec: 0.54, emphasis: true}, {word: 'pounds', startSec: 0.54, endSec: 0.82, emphasis: true}, {word: 'just', startSec: 0.82, endSec: 1.06}, {word: 'left', startSec: 1.06, endSec: 1.20}, {word: 'Earth.', startSec: 1.20, endSec: 1.84}]},
  {startSec: 2.10, endSec: 3.30, words: [
    {word: 'A', startSec: 2.10, endSec: 2.18}, {word: 'farm', startSec: 2.18, endSec: 2.28, emphasis: true}, {word: 'is', startSec: 2.28, endSec: 2.44}, {word: 'riding', startSec: 2.44, endSec: 2.60}, {word: 'inside.', startSec: 2.60, endSec: 3.30}]},
  {startSec: 3.78, endSec: 5.08, words: [
    {word: 'Astronauts', startSec: 3.78, endSec: 4.02}, {word: 'still', startSec: 4.02, endSec: 4.20}, {word: 'eat', startSec: 4.20, endSec: 4.40}, {word: 'shipped', startSec: 4.40, endSec: 4.54, emphasis: true}, {word: 'food.', startSec: 4.54, endSec: 5.08}]},
  {startSec: 5.42, endSec: 5.90, words: [
    {word: 'Every', startSec: 5.42, endSec: 5.62}, {word: 'meal.', startSec: 5.62, endSec: 5.90}]},
  {startSec: 6.46, endSec: 7.08, words: [
    {word: 'Every', startSec: 6.46, endSec: 6.66}, {word: 'mission.', startSec: 6.66, endSec: 7.08}]},
  {startSec: 7.58, endSec: 8.84, words: [
    {word: 'Ohalo', startSec: 7.58, endSec: 7.80, emphasis: true}, {word: 'Three', startSec: 7.80, endSec: 8.14}, {word: 'changes', startSec: 8.14, endSec: 8.34}, {word: 'that.', startSec: 8.34, endSec: 8.84}]},
  {startSec: 9.16, endSec: 10.66, words: [
    {word: 'The', startSec: 9.16, endSec: 9.28}, {word: 'first', startSec: 9.28, endSec: 9.48, emphasis: true}, {word: 'crop', startSec: 9.48, endSec: 9.66}, {word: 'system', startSec: 9.66, endSec: 9.90}, {word: 'built', startSec: 9.90, endSec: 10.08}, {word: 'for', startSec: 10.08, endSec: 10.26}, {word: 'space.', startSec: 10.26, endSec: 10.66}]},
  {startSec: 11.24, endSec: 12.20, words: [
    {word: 'It', startSec: 11.24, endSec: 11.30}, {word: 'grows', startSec: 11.30, endSec: 11.46}, {word: 'fresh', startSec: 11.46, endSec: 11.70, emphasis: true}, {word: 'food.', startSec: 11.70, endSec: 12.20}]},
  {startSec: 12.56, endSec: 12.94, words: [
    {word: 'In', startSec: 12.56, endSec: 12.70}, {word: 'orbit.', startSec: 12.70, endSec: 12.94, emphasis: true}]},
  {startSec: 13.54, endSec: 14.64, words: [
    {word: 'Grown', startSec: 13.54, endSec: 13.70, emphasis: true}, {word: 'for', startSec: 13.70, endSec: 13.88}, {word: 'the', startSec: 13.88, endSec: 14.00}, {word: 'Moon', startSec: 14.00, endSec: 14.08, emphasis: true}, {word: 'and', startSec: 14.08, endSec: 14.36}, {word: 'Mars.', startSec: 14.36, endSec: 14.64, emphasis: true}]},
  {startSec: 15.18, endSec: 16.66, words: [
    {word: 'No', startSec: 15.18, endSec: 15.38}, {word: 'cargo', startSec: 15.38, endSec: 15.56}, {word: 'ship', startSec: 15.56, endSec: 15.80}, {word: 'can', startSec: 15.80, endSec: 15.98}, {word: 'feed', startSec: 15.98, endSec: 16.10}, {word: 'a', startSec: 16.10, endSec: 16.26}, {word: 'Mars', startSec: 16.26, endSec: 16.42, emphasis: true}, {word: 'crew.', startSec: 16.42, endSec: 16.66}]},
  {startSec: 17.22, endSec: 18.42, words: [
    {word: 'The', startSec: 17.22, endSec: 17.36}, {word: 'food', startSec: 17.36, endSec: 17.54}, {word: 'must', startSec: 17.54, endSec: 17.72}, {word: 'grow', startSec: 17.72, endSec: 17.88}, {word: 'there.', startSec: 17.88, endSec: 18.42}]},
  {startSec: 18.68, endSec: 20.42, words: [
    {word: 'Tuesday,', startSec: 18.68, endSec: 18.94, emphasis: true}, {word: 'a', startSec: 19.18, endSec: 19.26}, {word: 'robot', startSec: 19.26, endSec: 19.42}, {word: 'arm', startSec: 19.42, endSec: 19.72}, {word: 'catches', startSec: 19.72, endSec: 19.88}, {word: 'it.', startSec: 19.88, endSec: 20.42}]},
  {startSec: 20.68, endSec: 21.56, words: [
    {word: 'Then', startSec: 20.68, endSec: 20.84}, {word: 'the', startSec: 20.84, endSec: 21.04}, {word: 'water', startSec: 21.04, endSec: 21.12, emphasis: true}, {word: 'test', startSec: 21.12, endSec: 21.32}, {word: 'begins.', startSec: 21.32, endSec: 21.56}]},
  {startSec: 22.30, endSec: 24.00, words: [
    {word: 'In', startSec: 22.30, endSec: 22.48}, {word: 'zero', startSec: 22.48, endSec: 22.66, emphasis: true}, {word: 'gravity,', startSec: 22.66, endSec: 22.98, emphasis: true}, {word: 'water', startSec: 23.26, endSec: 23.30}, {word: 'does', startSec: 23.30, endSec: 23.46}, {word: 'not', startSec: 23.46, endSec: 23.64}, {word: 'drain.', startSec: 23.64, endSec: 24.00}]},
  {startSec: 24.50, endSec: 25.76, words: [
    {word: 'Ohalo', startSec: 24.50, endSec: 24.78, emphasis: true}, {word: 'must', startSec: 24.78, endSec: 25.00}, {word: 'solve', startSec: 25.00, endSec: 25.18}, {word: 'that', startSec: 25.18, endSec: 25.34}, {word: 'first.', startSec: 25.34, endSec: 25.76}]},
  {startSec: 26.22, endSec: 27.26, words: [
    {word: 'Comment', startSec: 26.22, endSec: 26.44}, {word: 'FARM', startSec: 26.44, endSec: 26.68, emphasis: true}, {word: 'or', startSec: 26.68, endSec: 26.84}, {word: 'FREIGHT', startSec: 26.84, endSec: 26.98, emphasis: true}, {word: 'below.', startSec: 26.98, endSec: 27.26}]},
  {startSec: 27.86, endSec: 28.46, words: [
    {word: 'That', startSec: 27.86, endSec: 28.02}, {word: 'is', startSec: 28.02, endSec: 28.18}, {word: 'why...', startSec: 28.18, endSec: 28.46}]},
];
