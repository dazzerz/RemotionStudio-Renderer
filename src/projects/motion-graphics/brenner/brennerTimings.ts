import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// Brenner: "A 2,600-Ton Machine Just Finished Europe's Longest Tunnel"
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (same voice and rate as
// videos 1, 3, 4 and 5, for consistency across the batch).
// VO file: public/audio/brenner/vo_en.mp3 (ffprobe 30.199583s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-brenner/words.json).
// Corrections: "2" + ",600" split to two/thousand/six/hundred; "7" + ".6" to
// seven/point/six; "24," to twenty/four,; "-based" -> Base; "64" to Sixty/four;
// "250" to two/hundred/fifty; "Inns" + "broke" -> Innsbruck; "Fortesa" -> Fortezza;
// "25" to twenty/five; "80." -> eighty.; "2032" to Twenty/thirty/two; "2034." to
// twenty/thirty/four.; "11" + ".7" to eleven/point/seven; "earth." -> Earth.;
// "why." -> "why...".
// Payoff: "The longest rail tunnel on Earth.", words 44-49, starts 13.38s.

export const BRENNER_FPS = 30;
export const BRENNER_DURATION_SEC = 30.20;
export const BRENNER_FRAMES = Math.round(30.199583 * 30); // 906

export const BRENNER_PAYOFF_WORD_INDEX = 43; // 0-based: "The"
export const BRENNER_PAYOFF_SEC = 13.38;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2Olga: 2.14,
  b3Bored: 4.36,
  b4Breakthrough: 7.60,
  b5DoneDigging: 9.62,
  b6SixtyFour: 11.64,
  b7Payoff: 13.38,
  b8Speed: 15.32,
  b9Time: 17.78,
  b10Delayed: 21.16,
  b11Cost: 24.70,
  b12DebateOutro: 27.26,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.00, endSec: 1.72, words: [{word: 'Under', startSec: 0.00, endSec: 0.16}, {word: 'the', startSec: 0.16, endSec: 0.32}, {word: 'Alps,', startSec: 0.32, endSec: 0.54, emphasis: true}, {word: 'a', startSec: 0.70, endSec: 0.76}, {word: 'machine', startSec: 0.76, endSec: 0.96}, {word: 'just', startSec: 0.96, endSec: 1.22}, {word: 'stopped.', startSec: 1.22, endSec: 1.72}]},
  {startSec: 2.14, endSec: 3.64, words: [{word: 'Olga', startSec: 2.14, endSec: 2.28, emphasis: true}, {word: 'weighs', startSec: 2.28, endSec: 2.50}, {word: 'two', startSec: 2.50, endSec: 2.74, emphasis: true}, {word: 'thousand', startSec: 2.74, endSec: 2.98}, {word: 'six', startSec: 2.98, endSec: 3.11}, {word: 'hundred', startSec: 3.11, endSec: 3.24}, {word: 'tons.', startSec: 3.24, endSec: 3.64, emphasis: true}]},
  {startSec: 4.36, endSec: 5.56, words: [{word: 'She', startSec: 4.36, endSec: 4.40}, {word: 'bored', startSec: 4.40, endSec: 4.56}, {word: 'seven', startSec: 4.56, endSec: 4.72, emphasis: true}, {word: 'point', startSec: 4.72, endSec: 4.88}, {word: 'six', startSec: 4.88, endSec: 5.26}, {word: 'kilometers.', startSec: 5.26, endSec: 5.56}]},
  {startSec: 6.28, endSec: 7.10, words: [{word: 'Through', startSec: 6.28, endSec: 6.48}, {word: 'solid', startSec: 6.48, endSec: 6.70}, {word: 'rock.', startSec: 6.70, endSec: 7.10, emphasis: true}]},
  {startSec: 7.60, endSec: 9.18, words: [{word: 'On', startSec: 7.60, endSec: 7.70}, {word: 'November', startSec: 7.70, endSec: 7.88}, {word: 'twenty', startSec: 7.88, endSec: 8.09, emphasis: true}, {word: 'four,', startSec: 8.09, endSec: 8.30, emphasis: true}, {word: 'she', startSec: 8.60, endSec: 8.64}, {word: 'broke', startSec: 8.64, endSec: 8.80}, {word: 'through.', startSec: 8.80, endSec: 9.18, emphasis: true}]},
  {startSec: 9.62, endSec: 10.84, words: [{word: 'The', startSec: 9.62, endSec: 9.78}, {word: 'Brenner', startSec: 9.78, endSec: 9.96, emphasis: true}, {word: 'Base', startSec: 9.96, endSec: 10.16}, {word: 'Tunnel', startSec: 10.16, endSec: 10.30}, {word: 'is', startSec: 10.30, endSec: 10.46}, {word: 'done', startSec: 10.46, endSec: 10.62}, {word: 'digging.', startSec: 10.62, endSec: 10.84}]},
  {startSec: 11.64, endSec: 12.82, words: [{word: 'Sixty', startSec: 11.64, endSec: 11.75, emphasis: true}, {word: 'four', startSec: 11.75, endSec: 11.86, emphasis: true}, {word: 'kilometers', startSec: 11.86, endSec: 12.24}, {word: 'under', startSec: 12.24, endSec: 12.46}, {word: 'the', startSec: 12.46, endSec: 12.64}, {word: 'mountain.', startSec: 12.64, endSec: 12.82}]},
  {startSec: 13.38, endSec: 14.90, words: [{word: 'The', startSec: 13.38, endSec: 13.50}, {word: 'longest', startSec: 13.50, endSec: 13.78, emphasis: true}, {word: 'rail', startSec: 13.78, endSec: 13.96}, {word: 'tunnel', startSec: 13.96, endSec: 14.18}, {word: 'on', startSec: 14.18, endSec: 14.36}, {word: 'Earth.', startSec: 14.36, endSec: 14.90, emphasis: true}]},
  {startSec: 15.32, endSec: 16.10, words: [{word: 'Trains', startSec: 15.32, endSec: 15.40}, {word: 'will', startSec: 15.40, endSec: 15.56}, {word: 'run', startSec: 15.56, endSec: 15.68}, {word: 'at', startSec: 15.68, endSec: 16.10}]},
  {startSec: 16.10, endSec: 17.38, words: [{word: 'two', startSec: 16.10, endSec: 16.17, emphasis: true}, {word: 'hundred', startSec: 16.17, endSec: 16.23}, {word: 'fifty', startSec: 16.23, endSec: 16.30, emphasis: true}, {word: 'kilometers', startSec: 16.30, endSec: 16.64}, {word: 'an', startSec: 16.64, endSec: 16.86}, {word: 'hour.', startSec: 16.86, endSec: 17.38}]},
  {startSec: 17.78, endSec: 19.28, words: [{word: 'Innsbruck', startSec: 17.78, endSec: 17.98, emphasis: true}, {word: 'to', startSec: 17.98, endSec: 18.12}, {word: 'Fortezza', startSec: 18.12, endSec: 18.48, emphasis: true}, {word: 'in', startSec: 18.48, endSec: 18.62}, {word: 'twenty', startSec: 18.62, endSec: 18.78, emphasis: true}, {word: 'five', startSec: 18.78, endSec: 18.94, emphasis: true}, {word: 'minutes.', startSec: 18.94, endSec: 19.28}]},
  {startSec: 19.82, endSec: 20.60, words: [{word: 'Today', startSec: 19.82, endSec: 20.02}, {word: 'it', startSec: 20.02, endSec: 20.20}, {word: 'takes', startSec: 20.20, endSec: 20.36}, {word: 'eighty.', startSec: 20.36, endSec: 20.60, emphasis: true}]},
  {startSec: 21.16, endSec: 22.10, words: [{word: 'But', startSec: 21.16, endSec: 21.30}, {word: 'the', startSec: 21.30, endSec: 21.42}, {word: 'opening', startSec: 21.42, endSec: 21.56}, {word: 'is', startSec: 21.56, endSec: 21.80}, {word: 'delayed.', startSec: 21.80, endSec: 22.10, emphasis: true}]},
  {startSec: 22.74, endSec: 24.10, words: [{word: 'Twenty', startSec: 22.74, endSec: 22.89, emphasis: true}, {word: 'thirty', startSec: 22.89, endSec: 23.04}, {word: 'two', startSec: 23.04, endSec: 23.18, emphasis: true}, {word: 'became', startSec: 23.18, endSec: 23.44}, {word: 'twenty', startSec: 23.44, endSec: 23.66, emphasis: true}, {word: 'thirty', startSec: 23.66, endSec: 23.88}, {word: 'four.', startSec: 23.88, endSec: 24.10, emphasis: true}]},
  {startSec: 24.70, endSec: 25.36, words: [{word: 'The', startSec: 24.70, endSec: 24.84}, {word: 'cost', startSec: 24.84, endSec: 25.04}, {word: 'rose', startSec: 25.04, endSec: 25.22}, {word: 'to', startSec: 25.22, endSec: 25.36}]},
  {startSec: 25.36, endSec: 26.70, words: [{word: 'eleven', startSec: 25.36, endSec: 25.47, emphasis: true}, {word: 'point', startSec: 25.47, endSec: 25.58}, {word: 'seven', startSec: 25.58, endSec: 26.08, emphasis: true}, {word: 'billion', startSec: 26.08, endSec: 26.28}, {word: 'euros.', startSec: 26.28, endSec: 26.70}]},
  {startSec: 27.26, endSec: 28.58, words: [{word: 'Comment', startSec: 27.26, endSec: 27.44}, {word: 'WORTH', startSec: 27.44, endSec: 27.66, emphasis: true}, {word: 'IT', startSec: 27.66, endSec: 27.98, emphasis: true}, {word: 'or', startSec: 27.98, endSec: 28.16}, {word: 'WASTE', startSec: 28.16, endSec: 28.30, emphasis: true}, {word: 'below.', startSec: 28.30, endSec: 28.58}]},
  {startSec: 28.58, endSec: 29.78, words: [{word: 'That', startSec: 28.58, endSec: 29.34}, {word: 'is', startSec: 29.34, endSec: 29.52}, {word: 'why...', startSec: 29.52, endSec: 29.78, emphasis: true}]},
];
