import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// CATL 30# Chocolate Battery: "Your EV Battery Just Got Swapped in 99 Seconds"
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (same voice and rate as
// videos 1, 3, 4, 5, 6, 7, 8 and 9, for consistency across the batch).
// VO file: public/audio/catl/vo_en.mp3 (ffprobe 27.172208s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-catl/words.json).
// Corrections: "weight." -> wait.; "99" split to ninety/nine; "100" split to
// One/hundred; "700" split to Seven/hundred; "435" split to four/hundred/thirty/five;
// "400" split to four/hundred; "600" split to six/hundred; "103" split to
// one/hundred/in/three; "27" split to twenty/seven; "2" + ",500" split to
// two/thousand/five/hundred; "30" + ",000." split to thirty/thousand.;
// "Daily" zero-duration cue split from "swaps."; "swap"/"plug" -> SWAP/PLUG;
// "why." -> "why...".
// Payoff: "A new battery swaps in ninety nine seconds.", words 13-20, starts 3.82s.
// Attribution: 700 km range is CLTC (Chinese cycle, more generous than WLTP);
// cell chemistry not stated; no confirmed model for the 30# yet. The video
// labels the range "CLTC" on screen and never names a model.

export const CATL_FPS = 30;
export const CATL_DURATION_SEC = 27.17;
export const CATL_FRAMES = Math.round(27.172208 * 30); // 815

export const CATL_PAYOFF_WORD_INDEX = 12; // 0-based: "A"
export const CATL_PAYOFF_SEC = 3.82;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2Wait: 2.16,
  b3Payoff: 3.82,
  b4Capacity: 6.12,
  b5Range: 7.68,
  b6Miles: 9.5,
  b7Charge: 11.4,
  b8Power: 13.52,
  b9Accel: 15.52,
  b10Lock: 17.46,
  b11Stations: 20.7,
  b12DebateOutro: 24.56,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.0, endSec: 1.88, words: [{word: 'Charging', startSec: 0.0, endSec: 0.34}, {word: 'an', startSec: 0.34, endSec: 0.48}, {word: 'EV', startSec: 0.48, endSec: 0.6}, {word: 'takes', startSec: 0.6, endSec: 0.84}, {word: 'too', startSec: 0.84, endSec: 1.06}, {word: 'long', startSec: 1.06, endSec: 1.2}, {word: 'today.', startSec: 1.2, endSec: 1.88, emphasis: true}]},
  {startSec: 2.16, endSec: 3.32, words: [{word: 'CATL', startSec: 2.16, endSec: 2.56}, {word: 'just', startSec: 2.56, endSec: 2.76}, {word: 'killed', startSec: 2.76, endSec: 2.9}, {word: 'the', startSec: 2.9, endSec: 3.02}, {word: 'wait.', startSec: 3.02, endSec: 3.32, emphasis: true}]},
  {startSec: 3.82, endSec: 5.52, words: [{word: 'A', startSec: 3.82, endSec: 3.88}, {word: 'new', startSec: 3.88, endSec: 4.04}, {word: 'battery', startSec: 4.04, endSec: 4.26}, {word: 'swaps', startSec: 4.26, endSec: 4.48}, {word: 'in', startSec: 4.48, endSec: 4.76}, {word: 'ninety', startSec: 4.76, endSec: 4.87}, {word: 'nine', startSec: 4.87, endSec: 4.98}, {word: 'seconds.', startSec: 4.98, endSec: 5.52, emphasis: true}]},
  {startSec: 6.12, endSec: 7.14, words: [{word: 'One', startSec: 6.12, endSec: 6.22}, {word: 'hundred', startSec: 6.22, endSec: 6.32}, {word: 'kilowatt', startSec: 6.32, endSec: 6.68}, {word: 'hours.', startSec: 6.68, endSec: 7.14, emphasis: true}]},
  {startSec: 7.68, endSec: 8.92, words: [{word: 'Seven', startSec: 7.68, endSec: 7.85}, {word: 'hundred', startSec: 7.85, endSec: 8.02}, {word: 'kilometers', startSec: 8.02, endSec: 8.36}, {word: 'of', startSec: 8.36, endSec: 8.62}, {word: 'range.', startSec: 8.62, endSec: 8.92, emphasis: true}]},
  {startSec: 9.5, endSec: 10.76, words: [{word: 'That', startSec: 9.5, endSec: 9.6}, {word: 'is', startSec: 9.6, endSec: 10.02}, {word: 'four', startSec: 10.02, endSec: 10.17}, {word: 'hundred', startSec: 10.17, endSec: 10.22}, {word: 'thirty', startSec: 10.22, endSec: 10.27}, {word: 'five', startSec: 10.27, endSec: 10.32}, {word: 'miles.', startSec: 10.32, endSec: 10.76, emphasis: true}]},
  {startSec: 11.4, endSec: 13.12, words: [{word: 'Ten', startSec: 11.4, endSec: 11.58}, {word: 'minutes', startSec: 11.58, endSec: 11.72}, {word: 'of', startSec: 11.72, endSec: 11.96}, {word: 'charging', startSec: 11.96, endSec: 12.16}, {word: 'adds', startSec: 12.16, endSec: 12.34}, {word: 'four', startSec: 12.34, endSec: 12.5}, {word: 'hundred', startSec: 12.5, endSec: 12.66}, {word: 'more.', startSec: 12.66, endSec: 13.12, emphasis: true}]},
  {startSec: 13.52, endSec: 14.92, words: [{word: 'The', startSec: 13.52, endSec: 13.64}, {word: 'pack', startSec: 13.64, endSec: 13.8}, {word: 'pushes', startSec: 13.8, endSec: 14.0}, {word: 'six', startSec: 14.0, endSec: 14.22}, {word: 'hundred', startSec: 14.22, endSec: 14.44}, {word: 'kilowatts.', startSec: 14.44, endSec: 14.92, emphasis: true}]},
  {startSec: 15.52, endSec: 16.88, words: [{word: 'Zero', startSec: 15.52, endSec: 15.74}, {word: 'to', startSec: 15.74, endSec: 16.22}, {word: 'one', startSec: 16.22, endSec: 16.26}, {word: 'hundred', startSec: 16.26, endSec: 16.3}, {word: 'in', startSec: 16.3, endSec: 16.33}, {word: 'three', startSec: 16.33, endSec: 16.38}, {word: 'seconds.', startSec: 16.38, endSec: 16.88, emphasis: true}]},
  {startSec: 17.46, endSec: 18.96, words: [{word: 'The', startSec: 17.46, endSec: 17.56}, {word: 'lock', startSec: 17.56, endSec: 17.72}, {word: 'lasts', startSec: 17.72, endSec: 17.94}, {word: 'twenty', startSec: 17.94, endSec: 18.15}, {word: 'seven', startSec: 18.15, endSec: 18.36}, {word: 'years.', startSec: 18.36, endSec: 18.96, emphasis: true}]},
  {startSec: 19.54, endSec: 19.92, words: [{word: 'Daily', startSec: 19.54, endSec: 19.73}, {word: 'swaps.', startSec: 19.73, endSec: 19.92, emphasis: true}]},
  {startSec: 20.7, endSec: 22.32, words: [{word: 'CATL', startSec: 20.7, endSec: 21.02}, {word: 'runs', startSec: 21.02, endSec: 21.22}, {word: 'two', startSec: 21.22, endSec: 21.47}, {word: 'thousand', startSec: 21.47, endSec: 21.72}, {word: 'five', startSec: 21.72, endSec: 21.81}, {word: 'hundred', startSec: 21.81, endSec: 21.9}, {word: 'stations.', startSec: 21.9, endSec: 22.32, emphasis: true}]},
  {startSec: 22.96, endSec: 24.26, words: [{word: 'The', startSec: 22.96, endSec: 23.1}, {word: 'goal', startSec: 23.1, endSec: 23.22}, {word: 'is', startSec: 23.22, endSec: 23.4}, {word: 'thirty', startSec: 23.4, endSec: 23.64}, {word: 'thousand.', startSec: 23.64, endSec: 24.26, emphasis: true}]},
  {startSec: 24.56, endSec: 25.58, words: [{word: 'Comment', startSec: 24.56, endSec: 24.84}, {word: 'SWAP', startSec: 24.84, endSec: 25.02, emphasis: true}, {word: 'or', startSec: 25.02, endSec: 25.18}, {word: 'PLUG', startSec: 25.18, endSec: 25.3, emphasis: true}, {word: 'below.', startSec: 25.3, endSec: 25.58, emphasis: true}]},
  {startSec: 26.18, endSec: 26.74, words: [{word: 'That', startSec: 26.18, endSec: 26.34}, {word: 'is', startSec: 26.34, endSec: 26.48}, {word: 'why...', startSec: 26.48, endSec: 26.74, emphasis: true}]},
];
