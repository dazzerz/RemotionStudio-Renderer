import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// UBTECH Walker S3: "This Robot Works 8-Hour Shifts and Changes Its Own Battery in 30 Seconds"
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (same voice and rate as
// videos 1, 3, 4, 5, 6, 7 and 8, for consistency across the batch).
// VO file: public/audio/ubtech/vo_en.mp3 (ffprobe 28.732167s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-ubtech/words.json).
// Corrections: "UB"+"Tech" merged to UBTech; "S3." split to S/Three.;
// "174" split to One/hundred/seventy/four; "59" split to Fifty/nine;
// "51" split to Fifty/one; "2070" split to two/thousand/seventy;
// "30" -> thirty; "coworker"/"replacement" -> COWORKER/REPLACEMENT;
// "why." -> "why...".
// Payoff: "Its brain runs two thousand seventy TOPS. Five times the last model.", words 45-56, starts 14.8s.
// Attribution: all figures are UBTECH's own claims (no independent tests, no
// price/payload/delivery date announced); the video labels them "UBTECH'S OWN CLAIMS".

export const UBTECH_FPS = 30;
export const UBTECH_DURATION_SEC = 28.73;
export const UBTECH_FRAMES = Math.round(28.732167 * 30); // 862

export const UBTECH_PAYOFF_WORD_INDEX = 44; // 0-based: "Its"
export const UBTECH_PAYOFF_SEC = 14.8;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2Shifts: 1.84,
  b3Launch: 4.44,
  b4Specs: 6.6,
  b5Joints: 9.92,
  b6Walk: 11.4,
  b7Payoff: 14.8,
  b8FiveX: 16.92,
  b9Swap: 18.56,
  b10Another: 20.4,
  b11Promise: 22.06,
  b12DebateOutro: 25.8,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.0, endSec: 1.46, words: [{word: 'A', startSec: 0.0, endSec: 0.16}, {word: 'robot', startSec: 0.16, endSec: 0.3}, {word: 'just', startSec: 0.3, endSec: 0.6}, {word: 'clocked', startSec: 0.6, endSec: 0.76}, {word: 'in', startSec: 0.76, endSec: 0.9}, {word: 'for', startSec: 0.9, endSec: 1.04}, {word: 'work.', startSec: 1.04, endSec: 1.46, emphasis: true}]},
  {startSec: 1.84, endSec: 2.58, words: [{word: 'Eight', startSec: 1.84, endSec: 1.98}, {word: 'hour', startSec: 1.98, endSec: 2.2}, {word: 'shifts.', startSec: 2.2, endSec: 2.58, emphasis: true}]},
  {startSec: 3.22, endSec: 3.92, words: [{word: 'No', startSec: 3.22, endSec: 3.32}, {word: 'lunch', startSec: 3.32, endSec: 3.5}, {word: 'break.', startSec: 3.5, endSec: 3.92, emphasis: true}]},
  {startSec: 4.44, endSec: 6.02, words: [{word: 'UBTech', startSec: 4.44, endSec: 4.76}, {word: 'launched', startSec: 4.76, endSec: 4.96}, {word: 'the', startSec: 4.96, endSec: 5.12}, {word: 'Walker', startSec: 5.12, endSec: 5.24}, {word: 'S', startSec: 5.24, endSec: 5.63}, {word: 'Three.', startSec: 5.63, endSec: 6.02, emphasis: true}]},
  {startSec: 6.6, endSec: 7.9, words: [{word: 'One', startSec: 6.6, endSec: 6.71}, {word: 'hundred', startSec: 6.71, endSec: 6.82}, {word: 'seventy', startSec: 6.82, endSec: 6.93}, {word: 'four', startSec: 6.93, endSec: 7.04}, {word: 'centimeters', startSec: 7.04, endSec: 7.48}, {word: 'tall.', startSec: 7.48, endSec: 7.9, emphasis: true}]},
  {startSec: 8.52, endSec: 9.06, words: [{word: 'Fifty', startSec: 8.52, endSec: 8.59}, {word: 'nine', startSec: 8.59, endSec: 8.66}, {word: 'kilograms.', startSec: 8.66, endSec: 9.06, emphasis: true}]},
  {startSec: 9.92, endSec: 10.9, words: [{word: 'Fifty', startSec: 9.92, endSec: 10.01}, {word: 'one', startSec: 10.01, endSec: 10.1}, {word: 'joints', startSec: 10.1, endSec: 10.44}, {word: 'that', startSec: 10.44, endSec: 10.6}, {word: 'move.', startSec: 10.6, endSec: 10.9, emphasis: true}]},
  {startSec: 11.4, endSec: 12.64, words: [{word: 'It', startSec: 11.4, endSec: 11.56}, {word: 'walks', startSec: 11.56, endSec: 11.72}, {word: 'two', startSec: 11.72, endSec: 11.98}, {word: 'meters', startSec: 11.98, endSec: 12.1}, {word: 'per', startSec: 12.1, endSec: 12.32}, {word: 'second.', startSec: 12.32, endSec: 12.64, emphasis: true}]},
  {startSec: 13.2, endSec: 14.12, words: [{word: 'It', startSec: 13.2, endSec: 13.3}, {word: 'sees', startSec: 13.3, endSec: 13.44}, {word: 'with', startSec: 13.44, endSec: 13.64}, {word: 'nine', startSec: 13.64, endSec: 13.86}, {word: 'cameras.', startSec: 13.86, endSec: 14.12, emphasis: true}]},
  {startSec: 14.8, endSec: 16.32, words: [{word: 'Its', startSec: 14.8, endSec: 14.94}, {word: 'brain', startSec: 14.94, endSec: 15.14}, {word: 'runs', startSec: 15.14, endSec: 15.32}, {word: 'two', startSec: 15.32, endSec: 15.55}, {word: 'thousand', startSec: 15.55, endSec: 15.79}, {word: 'seventy', startSec: 15.79, endSec: 16.02}, {word: 'TOPS.', startSec: 16.02, endSec: 16.32, emphasis: true}]},
  {startSec: 16.92, endSec: 17.96, words: [{word: 'Five', startSec: 16.92, endSec: 17.14}, {word: 'times', startSec: 17.14, endSec: 17.38}, {word: 'the', startSec: 17.38, endSec: 17.5}, {word: 'last', startSec: 17.5, endSec: 17.7}, {word: 'model.', startSec: 17.7, endSec: 17.96, emphasis: true}]},
  {startSec: 18.56, endSec: 19.84, words: [{word: 'The', startSec: 18.56, endSec: 18.72}, {word: 'battery', startSec: 18.72, endSec: 18.86}, {word: 'swaps', startSec: 18.86, endSec: 19.08}, {word: 'in', startSec: 19.08, endSec: 19.3}, {word: 'thirty', startSec: 19.3, endSec: 19.48}, {word: 'seconds.', startSec: 19.48, endSec: 19.84, emphasis: true}]},
  {startSec: 20.4, endSec: 21.48, words: [{word: 'Then', startSec: 20.4, endSec: 20.52}, {word: 'it', startSec: 20.52, endSec: 20.62}, {word: 'works', startSec: 20.62, endSec: 20.76}, {word: 'another', startSec: 20.76, endSec: 20.96}, {word: 'eight', startSec: 20.96, endSec: 21.16}, {word: 'hours.', startSec: 21.16, endSec: 21.48, emphasis: true}]},
  {startSec: 22.06, endSec: 23.0, words: [{word: 'No', startSec: 22.06, endSec: 22.24}, {word: 'price', startSec: 22.24, endSec: 22.4}, {word: 'yet.', startSec: 22.4, endSec: 23.0, emphasis: true}]},
  {startSec: 23.22, endSec: 24.32, words: [{word: 'No', startSec: 23.22, endSec: 23.38}, {word: 'delivery', startSec: 23.38, endSec: 23.58}, {word: 'date', startSec: 23.58, endSec: 23.82}, {word: 'yet.', startSec: 23.82, endSec: 24.32, emphasis: true}]},
  {startSec: 24.56, endSec: 25.2, words: [{word: 'Just', startSec: 24.56, endSec: 24.76}, {word: 'a', startSec: 24.76, endSec: 24.88}, {word: 'promise.', startSec: 24.88, endSec: 25.2, emphasis: true}]},
  {startSec: 25.8, endSec: 27.16, words: [{word: 'Comment', startSec: 25.8, endSec: 26.0}, {word: 'COWORKER', startSec: 26.0, endSec: 26.4, emphasis: true}, {word: 'or', startSec: 26.4, endSec: 26.58}, {word: 'REPLACEMENT', startSec: 26.58, endSec: 26.76, emphasis: true}, {word: 'below.', startSec: 26.76, endSec: 27.16, emphasis: true}]},
  {startSec: 27.16, endSec: 28.32, words: [{word: 'That', startSec: 27.16, endSec: 27.88}, {word: 'is', startSec: 27.88, endSec: 28.06}, {word: 'why...', startSec: 28.06, endSec: 28.32, emphasis: true}]},
];

