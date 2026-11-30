import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// Anthropic IPO — "The Biggest IPO in History Fell Below Its Price in 5 Days"
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (Edge-TTS fallback path;
// +20% pushed the payoff to 25.84s, violating the <20s payoff rule).
// VO file: public/audio/anthropic/vo_en.mp3 (ffprobe 30.474792s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-anthropic/words.json).
// Payoff: "Up eleven percent in one session" — word 49, starts 19.36s (before second 20).

export const ANTHROPIC_FPS = 30;
export const ANTHROPIC_DURATION_SEC = 30.47;
export const ANTHROPIC_FRAMES = Math.round(30.474792 * 30); // 914

export const ANTHROPIC_PAYOFF_WORD_INDEX = 48; // 0-based: "Up"
export const ANTHROPIC_PAYOFF_SEC = 19.36;

// 10 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2IpoPrice: 5.0,
  b3Open: 7.0,
  b4Slide: 10.3,
  b5BelowPrice: 13.6,
  b6Low: 15.0,
  b7Turn: 17.7,
  b8Payoff: 19.3,
  b9Ark: 22.9,
  b10DebateOutro: 27.9,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.0, endSec: 1.4, words: [
    {word: 'The', startSec: 0.0, endSec: 0.14}, {word: 'biggest', startSec: 0.14, endSec: 0.36},
    {word: 'IPO', startSec: 0.36, endSec: 0.7, emphasis: true}, {word: 'in', startSec: 0.7, endSec: 0.86},
    {word: 'history.', startSec: 0.86, endSec: 1.4, emphasis: true}]},
  {startSec: 1.9, endSec: 2.52, words: [
    {word: 'Ninety-three', startSec: 1.9, endSec: 2.1, emphasis: true},
    {word: 'billion', startSec: 2.1, endSec: 2.31}, {word: 'dollars.', startSec: 2.31, endSec: 2.52}]},
  {startSec: 3.26, endSec: 4.88, words: [
    {word: 'One', startSec: 3.26, endSec: 3.54}, {word: 'point', startSec: 3.54, endSec: 3.75},
    {word: 'one', startSec: 3.75, endSec: 3.96}, {word: 'billion', startSec: 3.96, endSec: 4.18, emphasis: true},
    {word: 'shares.', startSec: 4.18, endSec: 4.88, emphasis: true}]},
  {startSec: 5.18, endSec: 6.26, words: [
    {word: 'Anthropic', startSec: 5.18, endSec: 5.48, emphasis: true},
    {word: 'priced', startSec: 5.48, endSec: 5.68}, {word: 'at', startSec: 5.68, endSec: 5.82},
    {word: 'eighty-three', startSec: 5.82, endSec: 6.04, emphasis: true},
    {word: 'dollars.', startSec: 6.04, endSec: 6.26}]},
  {startSec: 7.04, endSec: 7.9, words: [
    {word: 'It', startSec: 7.04, endSec: 7.16}, {word: 'opened', startSec: 7.16, endSec: 7.3},
    {word: 'at', startSec: 7.3, endSec: 7.62}, {word: 'one', startSec: 7.62, endSec: 7.71},
    {word: 'hundred', startSec: 7.71, endSec: 7.81}, {word: 'eleven.', startSec: 7.81, endSec: 7.9, emphasis: true}]},
  {startSec: 8.62, endSec: 10.0, words: [
    {word: 'Day', startSec: 8.62, endSec: 8.8}, {word: 'one', startSec: 8.8, endSec: 8.98},
    {word: 'closed', startSec: 8.98, endSec: 9.18}, {word: 'at', startSec: 9.18, endSec: 9.3},
    {word: 'ninety-seven.', startSec: 9.3, endSec: 10.0, emphasis: true}]},
  {startSec: 10.34, endSec: 11.26, words: [
    {word: 'Then', startSec: 10.34, endSec: 10.5}, {word: 'the', startSec: 10.5, endSec: 10.66},
    {word: 'slide', startSec: 10.66, endSec: 10.8, emphasis: true},
    {word: 'began.', startSec: 10.8, endSec: 11.26, emphasis: true}]},
  {startSec: 12.08, endSec: 12.34, words: [
    {word: 'Eighty-eight.', startSec: 12.08, endSec: 12.34, emphasis: true}]},
  {startSec: 13.36, endSec: 13.58, words: [
    {word: 'Eighty-seven.', startSec: 13.36, endSec: 13.58, emphasis: true}]},
  {startSec: 13.68, endSec: 14.42, words: [
    {word: 'Below', startSec: 13.68, endSec: 13.84}, {word: 'the', startSec: 13.84, endSec: 14.04},
    {word: 'price.', startSec: 14.04, endSec: 14.42, emphasis: true}]},
  {startSec: 14.98, endSec: 15.3, words: [
    {word: 'Eighty-one', startSec: 14.98, endSec: 15.14, emphasis: true},
    {word: 'dollars.', startSec: 15.14, endSec: 15.3}]},
  {startSec: 16.14, endSec: 17.18, words: [
    {word: 'Seventy-three', startSec: 16.14, endSec: 16.5, emphasis: true},
    {word: 'at', startSec: 16.5, endSec: 16.72}, {word: 'the', startSec: 16.72, endSec: 16.82},
    {word: 'low.', startSec: 16.82, endSec: 17.18, emphasis: true}]},
  {startSec: 17.74, endSec: 18.94, words: [
    {word: 'Friday', startSec: 17.74, endSec: 17.84}, {word: 'morning', startSec: 17.84, endSec: 18.08},
    {word: 'changed', startSec: 18.08, endSec: 18.36, emphasis: true},
    {word: 'everything.', startSec: 18.36, endSec: 18.94, emphasis: true}]},
  {startSec: 19.36, endSec: 20.54, words: [
    {word: 'Up', startSec: 19.36, endSec: 19.42, emphasis: true},
    {word: 'eleven', startSec: 19.42, endSec: 19.66, emphasis: true},
    {word: 'percent', startSec: 19.66, endSec: 19.9, emphasis: true},
    {word: 'in', startSec: 19.9, endSec: 20.04}, {word: 'one', startSec: 20.04, endSec: 20.22},
    {word: 'session.', startSec: 20.22, endSec: 20.54, emphasis: true}]},
  {startSec: 21.22, endSec: 22.3, words: [
    {word: 'Ninety-one', startSec: 21.22, endSec: 21.35, emphasis: true},
    {word: 'dollars', startSec: 21.35, endSec: 21.48}, {word: 'at', startSec: 21.48, endSec: 21.74},
    {word: 'the', startSec: 21.74, endSec: 21.88}, {word: 'close.', startSec: 21.88, endSec: 22.3, emphasis: true}]},
  {startSec: 22.9, endSec: 24.2, words: [
    {word: 'Ark', startSec: 22.9, endSec: 22.94, emphasis: true}, {word: 'bought', startSec: 22.94, endSec: 23.08},
    {word: 'twenty-six', startSec: 23.08, endSec: 23.5, emphasis: true},
    {word: 'million', startSec: 23.5, endSec: 23.76}, {word: 'in', startSec: 23.76, endSec: 23.86},
    {word: 'the', startSec: 23.86, endSec: 23.94}, {word: 'dip.', startSec: 23.94, endSec: 24.2, emphasis: true}]},
  {startSec: 24.72, endSec: 26.04, words: [
    {word: 'Above', startSec: 24.72, endSec: 24.88}, {word: 'the', startSec: 24.88, endSec: 25.08},
    {word: 'IPO', startSec: 25.08, endSec: 25.3, emphasis: true}, {word: 'price', startSec: 25.3, endSec: 25.52},
    {word: 'again.', startSec: 25.52, endSec: 26.04, emphasis: true}]},
  {startSec: 26.34, endSec: 27.54, words: [
    {word: 'But', startSec: 26.34, endSec: 26.52}, {word: 'still', startSec: 26.52, endSec: 26.68},
    {word: 'below', startSec: 26.68, endSec: 26.9}, {word: 'day', startSec: 26.9, endSec: 27.04},
    {word: 'one.', startSec: 27.04, endSec: 27.54, emphasis: true}]},
  {startSec: 27.94, endSec: 28.9, words: [
    {word: 'Comment', startSec: 27.94, endSec: 28.08}, {word: 'BUST', startSec: 28.08, endSec: 28.28, emphasis: true},
    {word: 'or', startSec: 28.28, endSec: 28.42}, {word: 'BOUNCE', startSec: 28.42, endSec: 28.6, emphasis: true},
    {word: 'below.', startSec: 28.6, endSec: 28.9}]},
  {startSec: 28.9, endSec: 30.08, words: [
    {word: 'That', startSec: 28.9, endSec: 29.64}, {word: 'is', startSec: 29.64, endSec: 29.82},
    {word: 'why...', startSec: 29.82, endSec: 30.08, emphasis: true}]},
];
