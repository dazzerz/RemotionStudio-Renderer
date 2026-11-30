import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// Fed: "One Fed Governor Wants a 50-Point December Hike"
// VO: Piper Ryan (local TTS, length-scale 1.25), silence-trimmed.
// VO file: public/audio/fed/vo_en.mp3 (ffprobe 32.949116s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-fed/words.json).
// Zero-duration Whisper cues fixed: "4"/"percent." split 3.02-3.39/3.39-3.76,
// "Hikes." 12.98-13.10, "Markets" 26.12-26.30, "The" (decision) 28.52-28.70.
// Payoff: "Fifty basis points in December", word 21, starts 7.28s (before second 20).

export const FED_FPS = 30;
export const FED_DURATION_SEC = 32.95;
export const FED_FRAMES = Math.round(32.949116 * 30); // 988

export const FED_PAYOFF_WORD_INDEX = 21; // 0-based: "Fifty"
export const FED_PAYOFF_SEC = 7.28;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2Rates: 2.14,
  b3Minutes: 3.76,
  b4Shock: 5.4,
  b5Payoff: 7.28,
  b6Hikes: 9.66,
  b7Vote: 13.1,
  b8Inflation: 16.42,
  b9January: 24.0,
  b10Markets: 26.12,
  b11Decision: 28.52,
  b12DebateOutro: 30.28,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.00, endSec: 1.74, words: [
    {word: 'The', startSec: 0.00, endSec: 0.22}, {word: 'Fed', startSec: 0.22, endSec: 0.48}, {word: 'paused', startSec: 0.48, endSec: 0.96}, {word: 'in', startSec: 0.96, endSec: 1.20}, {word: 'October.', startSec: 1.20, endSec: 1.74, emphasis: true}]},
  {startSec: 2.14, endSec: 3.76, words: [
    {word: 'Rates', startSec: 2.14, endSec: 2.38}, {word: 'stayed', startSec: 2.38, endSec: 2.76}, {word: 'near', startSec: 2.76, endSec: 3.02}, {word: '4', startSec: 3.02, endSec: 3.39, emphasis: true}, {word: 'percent.', startSec: 3.39, endSec: 3.76}]},
  {startSec: 3.76, endSec: 5.30, words: [
    {word: 'The', startSec: 3.76, endSec: 3.92}, {word: 'minutes', startSec: 3.92, endSec: 4.16, emphasis: true}, {word: 'tell', startSec: 4.16, endSec: 4.44}, {word: 'another', startSec: 4.44, endSec: 4.88}, {word: 'story.', startSec: 4.88, endSec: 5.30}]},
  {startSec: 5.40, endSec: 7.04, words: [
    {word: 'One', startSec: 5.40, endSec: 5.58}, {word: 'governor', startSec: 5.58, endSec: 5.90}, {word: 'wants', startSec: 5.90, endSec: 6.22}, {word: 'a', startSec: 6.22, endSec: 6.64}, {word: 'shock', startSec: 6.64, endSec: 6.78, emphasis: true}, {word: 'move.', startSec: 6.78, endSec: 7.04}]},
  {startSec: 7.28, endSec: 9.14, words: [
    {word: 'Fifty', startSec: 7.28, endSec: 7.50, emphasis: true}, {word: 'basis', startSec: 7.50, endSec: 7.98}, {word: 'points', startSec: 7.98, endSec: 8.56}, {word: 'in', startSec: 8.56, endSec: 8.80}, {word: 'December.', startSec: 8.80, endSec: 9.14, emphasis: true}]},
  {startSec: 9.66, endSec: 11.64, words: [
    {word: 'Almost', startSec: 9.66, endSec: 9.76}, {word: 'every', startSec: 9.76, endSec: 10.24}, {word: 'official', startSec: 10.24, endSec: 10.64}, {word: 'wants', startSec: 10.64, endSec: 10.94}, {word: 'more', startSec: 10.94, endSec: 11.24}, {word: 'hikes.', startSec: 11.24, endSec: 11.64, emphasis: true}]},
  {startSec: 11.68, endSec: 12.50, words: [
    {word: 'Not', startSec: 11.68, endSec: 12.00}, {word: 'cuts.', startSec: 12.00, endSec: 12.50, emphasis: true}]},
  {startSec: 12.98, endSec: 13.10, words: [
    {word: 'Hikes.', startSec: 12.98, endSec: 13.10, emphasis: true}]},
  {startSec: 13.10, endSec: 14.46, words: [
    {word: 'The', startSec: 13.10, endSec: 13.18}, {word: 'vote', startSec: 13.18, endSec: 13.42}, {word: 'was', startSec: 13.42, endSec: 13.76}, {word: 'ten', startSec: 13.76, endSec: 14.00, emphasis: true}, {word: 'to', startSec: 14.00, endSec: 14.24}, {word: 'two.', startSec: 14.24, endSec: 14.46, emphasis: true}]},
  {startSec: 14.46, endSec: 16.16, words: [
    {word: 'Two', startSec: 14.46, endSec: 14.70}, {word: 'officials', startSec: 14.70, endSec: 15.18}, {word: 'wanted', startSec: 15.18, endSec: 15.48}, {word: 'a', startSec: 15.48, endSec: 15.72}, {word: 'hike', startSec: 15.72, endSec: 15.90, emphasis: true}, {word: 'then.', startSec: 15.90, endSec: 16.16}]},
  {startSec: 16.42, endSec: 19.06, words: [
    {word: 'Inflation', startSec: 16.42, endSec: 16.76}, {word: 'printed', startSec: 16.76, endSec: 17.22}, {word: '0.3', startSec: 17.22, endSec: 18.36, emphasis: true}, {word: 'percent', startSec: 18.36, endSec: 18.72}, {word: 'again.', startSec: 18.72, endSec: 19.06}]},
  {startSec: 19.16, endSec: 20.22, words: [
    {word: 'Three', startSec: 19.16, endSec: 19.40}, {word: 'months', startSec: 19.40, endSec: 19.70}, {word: 'in', startSec: 19.70, endSec: 19.88}, {word: 'a', startSec: 19.88, endSec: 20.02}, {word: 'row.', startSec: 20.02, endSec: 20.22, emphasis: true}]},
  {startSec: 20.30, endSec: 22.42, words: [
    {word: 'That', startSec: 20.30, endSec: 20.50}, {word: 'is', startSec: 20.50, endSec: 20.74}, {word: '3.6', startSec: 20.74, endSec: 21.62, emphasis: true}, {word: 'percent', startSec: 21.62, endSec: 22.04}, {word: 'a', startSec: 22.04, endSec: 22.22}, {word: 'year.', startSec: 22.22, endSec: 22.42}]},
  {startSec: 22.50, endSec: 24.00, words: [
    {word: 'The', startSec: 22.50, endSec: 22.66}, {word: 'target', startSec: 22.66, endSec: 22.86}, {word: 'is', startSec: 22.86, endSec: 23.30}, {word: '2', startSec: 23.30, endSec: 23.65, emphasis: true}, {word: 'percent.', startSec: 23.65, endSec: 24.00}]},
  {startSec: 24.00, endSec: 25.62, words: [
    {word: 'Or', startSec: 24.00, endSec: 24.20}, {word: 'a', startSec: 24.20, endSec: 24.72}, {word: 'promise', startSec: 24.72, endSec: 24.82}, {word: 'of', startSec: 24.82, endSec: 25.10}, {word: 'January.', startSec: 25.10, endSec: 25.62, emphasis: true}]},
  {startSec: 26.12, endSec: 27.12, words: [
    {word: 'Markets', startSec: 26.12, endSec: 26.30}, {word: 'price', startSec: 26.12, endSec: 26.42}, {word: '25.', startSec: 26.42, endSec: 27.12, emphasis: true}]},
  {startSec: 27.12, endSec: 28.26, words: [
    {word: 'Waller', startSec: 27.12, endSec: 27.54}, {word: 'wants', startSec: 27.54, endSec: 27.84}, {word: '50.', startSec: 27.84, endSec: 28.26, emphasis: true}]},
  {startSec: 28.52, endSec: 30.16, words: [
    {word: 'The', startSec: 28.52, endSec: 28.70}, {word: 'decision', startSec: 28.52, endSec: 28.84}, {word: 'lands', startSec: 28.84, endSec: 29.28}, {word: 'December', startSec: 29.28, endSec: 29.74, emphasis: true}, {word: '9.', startSec: 29.74, endSec: 30.16, emphasis: true}]},
  {startSec: 30.28, endSec: 32.24, words: [
    {word: 'Comment', startSec: 30.28, endSec: 30.40}, {word: '25', startSec: 30.40, endSec: 31.06, emphasis: true}, {word: 'or', startSec: 31.06, endSec: 31.48}, {word: '50', startSec: 31.48, endSec: 31.86, emphasis: true}, {word: 'below.', startSec: 31.86, endSec: 32.24}]},
  {startSec: 32.34, endSec: 32.95, words: [
    {word: 'That', startSec: 32.34, endSec: 32.50}, {word: 'is', startSec: 32.50, endSec: 32.68}, {word: 'why...', startSec: 32.68, endSec: 32.95}]},
];
