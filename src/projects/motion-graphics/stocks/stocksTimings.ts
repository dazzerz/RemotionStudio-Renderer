import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// Stocks: "Stocks Just Had Their Best Week in Years. China Beat Them."
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (same voice and rate as
// videos 1, 3 and 4, for consistency across the batch).
// VO file: public/audio/stocks/vo_en.mp3 (ffprobe 29.378042s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-stocks/words.json).
// Corrections: "5"+".5%," -> five/point/five/percent.; "2022." -> twenty/twenty/two.;
// "S"+" &P" -> S&P; "6"+".7." -> six/point/seven.; "16%." -> sixteen/percent.;
// "15%." -> fifteen/percent.; "2008." -> two/thousand/eight.; "Sandisk" -> SanDisk;
// "star" -> STAR; "rally"/"trap" -> RALLY/TRAP; "why." -> "why...";
// "market," -> "market."; sentence-initial caps fixed.
// Payoff: "Then China beat them all.", words 42-46, starts 12.88s.

export const STOCKS_FPS = 30;
export const STOCKS_DURATION_SEC = 29.38;
export const STOCKS_FRAMES = Math.round(29.378042 * 30); // 881

export const STOCKS_PAYOFF_WORD_INDEX = 41; // 0-based: "Then"
export const STOCKS_PAYOFF_SEC = 12.88;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2Dow: 2.16,
  b3SandP: 5.74,
  b4Nasdaq: 7.84,
  b5Chips: 9.78,
  b6SanDisk: 11.14,
  b7Payoff: 12.88,
  b8Star50: 14.42,
  b9OneDay: 16.28,
  b10Trigger: 19.20,
  b11November: 22.40,
  b12DebateOutro: 26.72,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.00, endSec: 1.72, words: [
    {word: 'The', startSec: 0.00, endSec: 0.14}, {word: 'market', startSec: 0.14, endSec: 0.26}, {word: 'just', startSec: 0.26, endSec: 0.52}, {word: 'had', startSec: 0.52, endSec: 0.66}, {word: 'its', startSec: 0.66, endSec: 0.78}, {word: 'best', startSec: 0.78, endSec: 0.96, emphasis: true}, {word: 'week', startSec: 0.96, endSec: 1.10}, {word: 'in', startSec: 1.10, endSec: 1.24}, {word: 'years.', startSec: 1.24, endSec: 1.72}]},
  {startSec: 2.16, endSec: 3.98, words: [
    {word: 'The', startSec: 2.16, endSec: 2.22}, {word: 'Dow', startSec: 2.22, endSec: 2.36, emphasis: true}, {word: 'rose', startSec: 2.36, endSec: 2.54}, {word: 'five', startSec: 2.54, endSec: 2.90, emphasis: true}, {word: 'point', startSec: 2.90, endSec: 3.26}, {word: 'five', startSec: 3.26, endSec: 3.62}, {word: 'percent.', startSec: 3.62, endSec: 3.98}]},
  {startSec: 3.98, endSec: 5.02, words: [
    {word: 'Best', startSec: 3.98, endSec: 4.32, emphasis: true}, {word: 'since', startSec: 4.32, endSec: 4.52}, {word: 'twenty', startSec: 4.52, endSec: 4.70}, {word: 'twenty', startSec: 4.70, endSec: 4.86}, {word: 'two.', startSec: 4.86, endSec: 5.02}]},
  {startSec: 5.74, endSec: 7.40, words: [
    {word: 'The', startSec: 5.74, endSec: 5.94}, {word: 'S&P', startSec: 5.94, endSec: 6.30, emphasis: true}, {word: 'rose', startSec: 6.30, endSec: 6.48}, {word: 'five', startSec: 6.48, endSec: 6.82, emphasis: true}, {word: 'point', startSec: 6.82, endSec: 7.02}, {word: 'six.', startSec: 7.02, endSec: 7.40}]},
  {startSec: 7.84, endSec: 9.36, words: [
    {word: 'The', startSec: 7.84, endSec: 7.98}, {word: 'Nasdaq', startSec: 7.98, endSec: 8.32, emphasis: true}, {word: 'rose', startSec: 8.32, endSec: 8.48}, {word: 'six', startSec: 8.48, endSec: 8.78, emphasis: true}, {word: 'point', startSec: 8.78, endSec: 8.98}, {word: 'seven.', startSec: 8.98, endSec: 9.36}]},
  {startSec: 9.78, endSec: 10.56, words: [
    {word: 'Chips', startSec: 9.78, endSec: 9.96, emphasis: true}, {word: 'led', startSec: 9.96, endSec: 10.16}, {word: 'the', startSec: 10.16, endSec: 10.26}, {word: 'rally.', startSec: 10.26, endSec: 10.56}]},
  {startSec: 11.14, endSec: 12.88, words: [
    {word: 'SanDisk', startSec: 11.14, endSec: 11.48, emphasis: true}, {word: 'jumped', startSec: 11.48, endSec: 11.66}, {word: 'sixteen', startSec: 11.66, endSec: 12.20, emphasis: true}, {word: 'percent.', startSec: 12.20, endSec: 12.88}]},
  {startSec: 12.88, endSec: 14.02, words: [
    {word: 'Then', startSec: 12.88, endSec: 13.12, emphasis: true}, {word: 'China', startSec: 13.12, endSec: 13.32, emphasis: true}, {word: 'beat', startSec: 13.32, endSec: 13.48}, {word: 'them', startSec: 13.48, endSec: 13.60}, {word: 'all.', startSec: 13.60, endSec: 14.02}]},
  {startSec: 14.42, endSec: 16.28, words: [
    {word: 'The', startSec: 14.42, endSec: 14.52}, {word: 'STAR', startSec: 14.52, endSec: 14.68, emphasis: true}, {word: '50', startSec: 14.68, endSec: 14.94, emphasis: true}, {word: 'soared', startSec: 14.94, endSec: 15.08}, {word: 'fifteen', startSec: 15.08, endSec: 15.68, emphasis: true}, {word: 'percent.', startSec: 15.68, endSec: 16.28}]},
  {startSec: 16.28, endSec: 17.02, words: [
    {word: 'In', startSec: 16.28, endSec: 16.50}, {word: 'one', startSec: 16.50, endSec: 16.68, emphasis: true}, {word: 'day.', startSec: 16.68, endSec: 17.02}]},
  {startSec: 17.48, endSec: 18.68, words: [
    {word: 'Its', startSec: 17.48, endSec: 17.60}, {word: 'biggest', startSec: 17.60, endSec: 17.82, emphasis: true}, {word: 'gain', startSec: 17.82, endSec: 18.00}, {word: 'in', startSec: 18.00, endSec: 18.14}, {word: 'two', startSec: 18.14, endSec: 18.30}, {word: 'years.', startSec: 18.30, endSec: 18.68}]},
  {startSec: 19.20, endSec: 20.16, words: [
    {word: 'The', startSec: 19.20, endSec: 19.30}, {word: 'trigger', startSec: 19.30, endSec: 19.42}, {word: 'was', startSec: 19.42, endSec: 19.64}, {word: 'one', startSec: 19.64, endSec: 19.82, emphasis: true}, {word: 'promise.', startSec: 19.82, endSec: 20.16, emphasis: true}]},
  {startSec: 20.86, endSec: 21.98, words: [
    {word: 'Beijing', startSec: 20.86, endSec: 20.96, emphasis: true}, {word: 'will', startSec: 20.96, endSec: 21.18}, {word: 'back', startSec: 21.18, endSec: 21.30}, {word: 'its', startSec: 21.30, endSec: 21.46}, {word: 'own', startSec: 21.46, endSec: 21.62}, {word: 'market.', startSec: 21.62, endSec: 21.98}]},
  {startSec: 22.40, endSec: 24.38, words: [
    {word: 'But', startSec: 22.40, endSec: 22.56}, {word: 'November', startSec: 22.56, endSec: 22.78, emphasis: true}, {word: 'is', startSec: 22.78, endSec: 22.98}, {word: 'still', startSec: 22.98, endSec: 23.12}, {word: 'the', startSec: 23.12, endSec: 23.24}, {word: 'worst', startSec: 23.24, endSec: 23.38, emphasis: true}, {word: 'month', startSec: 23.38, endSec: 23.58}, {word: 'since', startSec: 23.58, endSec: 23.86}, {word: 'two', startSec: 23.86, endSec: 24.04}, {word: 'thousand', startSec: 24.04, endSec: 24.20}, {word: 'eight.', startSec: 24.20, endSec: 24.38}]},
  {startSec: 24.98, endSec: 26.38, words: [
    {word: 'One', startSec: 24.98, endSec: 25.16, emphasis: true}, {word: 'week', startSec: 25.16, endSec: 25.34}, {word: 'does', startSec: 25.34, endSec: 25.48}, {word: 'not', startSec: 25.48, endSec: 25.64}, {word: 'erase', startSec: 25.64, endSec: 25.78, emphasis: true}, {word: 'a', startSec: 25.78, endSec: 25.96}, {word: 'month.', startSec: 25.96, endSec: 26.38}]},
  {startSec: 26.72, endSec: 27.76, words: [
    {word: 'Comment', startSec: 26.72, endSec: 26.92}, {word: 'RALLY', startSec: 26.92, endSec: 27.12, emphasis: true}, {word: 'or', startSec: 27.12, endSec: 27.36}, {word: 'TRAP', startSec: 27.36, endSec: 27.52, emphasis: true}, {word: 'below.', startSec: 27.52, endSec: 27.76}]},
  {startSec: 27.76, endSec: 28.96, words: [
    {word: 'That', startSec: 27.76, endSec: 28.52}, {word: 'is', startSec: 28.52, endSec: 28.70}, {word: 'why...', startSec: 28.70, endSec: 28.96}]},
];
