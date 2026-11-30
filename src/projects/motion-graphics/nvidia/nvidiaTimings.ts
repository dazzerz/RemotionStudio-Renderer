import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// Nvidia: "Wall Street Gave Up on Nvidia. Then Nvidia Made $115.8 Billion"
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (same voice and rate as
// video 1 Anthropic, for consistency across the batch).
// VO file: public/audio/nvidia/vo_en.mp3 (ffprobe 31.9515s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-nvidia/words.json).
// Corrections: "$116" split to one/hundred/sixteen; "billion," split to
// billion/dollars.; "103" split to one/hundred/three; "60%," split to
// sixty/percent.; "$500" split to Five/hundred/dollars (Whisper dropped
// "dollars" after "Five hundred"); "200." split to two/hundred.;
// "37%," split to thirty-seven/percent.; "down/for/deal" corrected to
// DUMP/or/DEAL; zero-duration "Baird" and "Jensen" split from neighbour span.
// Payoff: "Up one hundred three percent in one quarter", words 9-16, starts 2.64s.

export const NVIDIA_FPS = 30;
export const NVIDIA_DURATION_SEC = 31.95;
export const NVIDIA_FRAMES = Math.round(31.9515 * 30); // 959

export const NVIDIA_PAYOFF_WORD_INDEX = 8; // 0-based: "Up"
export const NVIDIA_PAYOFF_SEC = 2.64;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2Payoff: 2.64,
  b3Downgrade: 4.86,
  b4TenBanks: 6.36,
  b5Baird: 9.36,
  b6Demand: 12.92,
  b7Leadership: 16.08,
  b8Resigned: 17.68,
  b9Slide: 21.18,
  b10Outlook: 24.66,
  b11Vindication: 26.34,
  b12DebateOutro: 28.92,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.00, endSec: 1.88, words: [
    {word: 'Nvidia', startSec: 0.00, endSec: 0.28}, {word: 'made', startSec: 0.28, endSec: 0.60},
    {word: 'almost', startSec: 0.60, endSec: 1.06}, {word: 'one', startSec: 1.06, endSec: 1.17},
    {word: 'hundred', startSec: 1.17, endSec: 1.28}, {word: 'sixteen', startSec: 1.28, endSec: 1.40, emphasis: true},
    {word: 'billion', startSec: 1.40, endSec: 1.64, emphasis: true}, {word: 'dollars.', startSec: 1.64, endSec: 1.88, emphasis: true}]},
  {startSec: 2.64, endSec: 4.18, words: [
    {word: 'Up', startSec: 2.64, endSec: 2.82, emphasis: true}, {word: 'one', startSec: 2.82, endSec: 2.96},
    {word: 'hundred', startSec: 2.96, endSec: 3.10}, {word: 'three', startSec: 3.10, endSec: 3.26, emphasis: true},
    {word: 'percent', startSec: 3.26, endSec: 3.60, emphasis: true}, {word: 'in', startSec: 3.60, endSec: 3.74},
    {word: 'one', startSec: 3.74, endSec: 3.90}, {word: 'quarter.', startSec: 3.90, endSec: 4.18, emphasis: true}]},
  {startSec: 4.86, endSec: 6.04, words: [
    {word: 'Wall', startSec: 4.86, endSec: 4.90}, {word: 'Street', startSec: 4.90, endSec: 5.04},
    {word: 'had', startSec: 5.04, endSec: 5.22}, {word: 'just', startSec: 5.22, endSec: 5.34},
    {word: 'given', startSec: 5.34, endSec: 5.46}, {word: 'up.', startSec: 5.46, endSec: 6.04, emphasis: true}]},
  {startSec: 6.36, endSec: 7.42, words: [
    {word: 'Ten', startSec: 6.36, endSec: 6.40, emphasis: true}, {word: 'banks', startSec: 6.40, endSec: 6.62},
    {word: 'downgraded', startSec: 6.62, endSec: 6.94}, {word: 'the', startSec: 6.94, endSec: 7.16},
    {word: 'stock.', startSec: 7.16, endSec: 7.42, emphasis: true}]},
  {startSec: 7.94, endSec: 8.86, words: [
    {word: 'In', startSec: 7.94, endSec: 8.06}, {word: 'three', startSec: 8.06, endSec: 8.26, emphasis: true},
    {word: 'days.', startSec: 8.26, endSec: 8.86, emphasis: true}]},
  {startSec: 9.36, endSec: 11.04, words: [
    {word: 'Baird', startSec: 9.36, endSec: 9.50, emphasis: true}, {word: 'slashed', startSec: 9.50, endSec: 9.64},
    {word: 'its', startSec: 9.64, endSec: 9.82}, {word: 'target', startSec: 9.82, endSec: 10.00},
    {word: 'sixty', startSec: 10.00, endSec: 10.52, emphasis: true}, {word: 'percent.', startSec: 10.52, endSec: 11.04, emphasis: true}]},
  {startSec: 11.04, endSec: 12.38, words: [
    {word: 'Five', startSec: 11.04, endSec: 11.24, emphasis: true}, {word: 'hundred', startSec: 11.24, endSec: 11.44},
    {word: 'dollars', startSec: 11.44, endSec: 11.64}, {word: 'to', startSec: 11.64, endSec: 11.98},
    {word: 'two', startSec: 11.98, endSec: 12.18, emphasis: true}, {word: 'hundred.', startSec: 12.18, endSec: 12.38, emphasis: true}]},
  {startSec: 12.92, endSec: 13.86, words: [
    {word: 'The', startSec: 12.92, endSec: 13.04}, {word: 'reason', startSec: 13.04, endSec: 13.18},
    {word: 'was', startSec: 13.18, endSec: 13.38}, {word: 'not', startSec: 13.38, endSec: 13.52, emphasis: true},
    {word: 'demand.', startSec: 13.52, endSec: 13.86, emphasis: true}]},
  {startSec: 14.46, endSec: 15.48, words: [
    {word: 'Demand', startSec: 14.46, endSec: 14.66, emphasis: true}, {word: 'still', startSec: 14.66, endSec: 14.94},
    {word: 'beats', startSec: 14.94, endSec: 15.14}, {word: 'supply.', startSec: 15.14, endSec: 15.48, emphasis: true}]},
  {startSec: 16.08, endSec: 16.84, words: [
    {word: 'The', startSec: 16.08, endSec: 16.20}, {word: 'reason', startSec: 16.20, endSec: 16.32},
    {word: 'was', startSec: 16.32, endSec: 16.56}, {word: 'leadership.', startSec: 16.56, endSec: 16.84, emphasis: true}]},
  {startSec: 17.68, endSec: 18.92, words: [
    {word: 'Jensen', startSec: 17.68, endSec: 17.83}, {word: 'Huang', startSec: 17.83, endSec: 17.98, emphasis: true},
    {word: 'resigned', startSec: 17.98, endSec: 18.16}, {word: 'November', startSec: 18.16, endSec: 18.48},
    {word: 'twelve.', startSec: 18.48, endSec: 18.92, emphasis: true}]},
  {startSec: 19.44, endSec: 20.42, words: [
    {word: 'After', startSec: 19.44, endSec: 19.64}, {word: 'a', startSec: 19.64, endSec: 19.76},
    {word: 'board', startSec: 19.76, endSec: 19.90}, {word: 'investigation.', startSec: 19.90, endSec: 20.42, emphasis: true}]},
  {startSec: 21.18, endSec: 23.26, words: [
    {word: 'The', startSec: 21.18, endSec: 21.22}, {word: 'stock', startSec: 21.22, endSec: 21.36},
    {word: 'had', startSec: 21.36, endSec: 21.56}, {word: 'already', startSec: 21.56, endSec: 21.78},
    {word: 'fallen', startSec: 21.78, endSec: 21.96}, {word: 'thirty-seven', startSec: 21.96, endSec: 22.61, emphasis: true},
    {word: 'percent.', startSec: 22.61, endSec: 23.26, emphasis: true}]},
  {startSec: 23.26, endSec: 24.30, words: [
    {word: 'From', startSec: 23.26, endSec: 23.44}, {word: 'its', startSec: 23.44, endSec: 23.54},
    {word: 'October', startSec: 23.54, endSec: 23.82, emphasis: true}, {word: 'high.', startSec: 23.82, endSec: 24.30, emphasis: true}]},
  {startSec: 24.66, endSec: 25.74, words: [
    {word: 'Yet', startSec: 24.66, endSec: 24.82}, {word: 'Nvidia', startSec: 24.82, endSec: 25.08, emphasis: true},
    {word: 'raised', startSec: 25.08, endSec: 25.32}, {word: 'its', startSec: 25.32, endSec: 25.52},
    {word: 'outlook.', startSec: 25.52, endSec: 25.74, emphasis: true}]},
  {startSec: 26.34, endSec: 27.40, words: [
    {word: 'The', startSec: 26.34, endSec: 26.54}, {word: 'downgrades', startSec: 26.54, endSec: 26.86, emphasis: true},
    {word: 'came', startSec: 26.86, endSec: 27.08}, {word: 'first.', startSec: 27.08, endSec: 27.40, emphasis: true}]},
  {startSec: 27.96, endSec: 28.92, words: [
    {word: 'The', startSec: 27.96, endSec: 28.10}, {word: 'numbers', startSec: 28.10, endSec: 28.24, emphasis: true},
    {word: 'came', startSec: 28.24, endSec: 28.44}, {word: 'second.', startSec: 28.44, endSec: 28.92, emphasis: true}]},
  {startSec: 28.92, endSec: 30.46, words: [
    {word: 'Comment', startSec: 28.92, endSec: 29.62}, {word: 'DUMP', startSec: 29.62, endSec: 29.82, emphasis: true},
    {word: 'or', startSec: 29.82, endSec: 29.96}, {word: 'DEAL', startSec: 29.96, endSec: 30.08, emphasis: true},
    {word: 'below.', startSec: 30.08, endSec: 30.46}]},
  {startSec: 30.96, endSec: 31.92, words: [
    {word: 'That', startSec: 30.96, endSec: 31.12}, {word: 'is', startSec: 31.12, endSec: 31.26},
    {word: 'why...', startSec: 31.26, endSec: 31.92}]},
];
