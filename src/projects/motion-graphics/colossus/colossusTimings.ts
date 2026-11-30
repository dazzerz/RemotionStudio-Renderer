import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// Colossus 2: "One AI Computer Just Plugged Into a Power Grid Like a City"
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (same voice and rate as
// videos 1, 3, 4, 5 and 6, for consistency across the batch).
// VO file: public/audio/colossus/vo_en.mp3 (ffprobe 27.766625s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-colossus/words.json).
// Corrections: "2" -> Two; "750" + ",000" split to seven/hundred/fifty/thousand;
// "Grock" -> Grok; "220" + ",000" split to two/hundred/twenty/thousand;
// sentence-initial "like"/"almost"/"it"/"two" capitalised to Like/Almost/It/Two;
// "grid or gas" -> GRID or GAS; "why." -> "why...".
// Payoff: "One gigawatt runs seven hundred fifty thousand homes.", words 27-34, starts 8.76s.
// Attribution: "almost a gigawatt" is Musk's claim (no TVA confirmation as of
// Nov 29); the video labels it "MUSK SAYS" wherever the figure appears.

export const COLOSSUS_FPS = 30;
export const COLOSSUS_DURATION_SEC = 27.77;
export const COLOSSUS_FRAMES = Math.round(27.766625 * 30); // 833

export const COLOSSUS_PAYOFF_WORD_INDEX = 26; // 0-based: "One"
export const COLOSSUS_PAYOFF_SEC = 8.76;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2City: 1.88,
  b3Connect: 3.3,
  b4Megavolt: 5.44,
  b5Almost: 6.66,
  b6Payoff: 8.76,
  b7Campus: 11.02,
  b8Chips: 13.48,
  b9Weeks: 15.76,
  b10Limit: 20.26,
  b11Power: 23.92,
  b12DebateOutro: 24.98,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0, endSec: 1.42, words: [{word: 'One', startSec: 0, endSec: 0.2}, {word: 'computer', startSec: 0.2, endSec: 0.46}, {word: 'just', startSec: 0.46, endSec: 0.76}, {word: 'plugged', startSec: 0.76, endSec: 0.88}, {word: 'into', startSec: 0.88, endSec: 1.06}, {word: 'the', startSec: 1.06, endSec: 1.2}, {word: 'grid.', startSec: 1.2, endSec: 1.42, emphasis: true}]},
  {startSec: 1.98, endSec: 2.96, words: [{word: 'Like', startSec: 1.98, endSec: 2.12}, {word: 'a', startSec: 2.12, endSec: 2.24}, {word: 'whole', startSec: 2.24, endSec: 2.38}, {word: 'city.', startSec: 2.38, endSec: 2.96, emphasis: true}]},
  {startSec: 3.4, endSec: 5.3, words: [{word: 'SpaceX', startSec: 3.4, endSec: 3.48}, {word: 'connected', startSec: 3.48, endSec: 3.86}, {word: 'Colossus', startSec: 3.86, endSec: 4.14, emphasis: true}, {word: 'Two', startSec: 4.14, endSec: 4.42}, {word: 'to', startSec: 4.42, endSec: 4.6}, {word: 'TVA.', startSec: 4.6, endSec: 5.3, emphasis: true}]},
  {startSec: 5.54, endSec: 6.36, words: [{word: 'At', startSec: 5.54, endSec: 5.64}, {word: 'half', startSec: 5.64, endSec: 5.78}, {word: 'a', startSec: 5.78, endSec: 5.88}, {word: 'megavolt.', startSec: 5.88, endSec: 6.36, emphasis: true}]},
  {startSec: 6.76, endSec: 8.1, words: [{word: 'Almost', startSec: 6.76, endSec: 7}, {word: 'one', startSec: 7, endSec: 7.24}, {word: 'gigawatt', startSec: 7.24, endSec: 7.46, emphasis: true}, {word: 'of', startSec: 7.46, endSec: 7.66}, {word: 'extra', startSec: 7.66, endSec: 7.72}, {word: 'power.', startSec: 7.72, endSec: 8.1}]},
  {startSec: 8.76, endSec: 10.68, words: [{word: 'One', startSec: 8.76, endSec: 8.82}, {word: 'gigawatt', startSec: 8.82, endSec: 9.1, emphasis: true}, {word: 'runs', startSec: 9.1, endSec: 9.3}, {word: 'seven', startSec: 9.3, endSec: 9.53}, {word: 'hundred', startSec: 9.53, endSec: 9.76}, {word: 'fifty', startSec: 9.76, endSec: 9.99}, {word: 'thousand', startSec: 9.99, endSec: 10.22}, {word: 'homes.', startSec: 10.22, endSec: 10.68, emphasis: true}]},
  {startSec: 11.12, endSec: 11.86, words: [{word: 'This', startSec: 11.12, endSec: 11.26}, {word: 'is', startSec: 11.26, endSec: 11.38}, {word: 'one', startSec: 11.38, endSec: 11.58}, {word: 'campus.', startSec: 11.58, endSec: 11.86, emphasis: true}]},
  {startSec: 12.5, endSec: 12.92, words: [{word: 'In', startSec: 12.5, endSec: 12.64}, {word: 'Memphis.', startSec: 12.64, endSec: 12.92, emphasis: true}]},
  {startSec: 13.58, endSec: 15.06, words: [{word: 'It', startSec: 13.58, endSec: 13.74}, {word: 'trains', startSec: 13.74, endSec: 13.96}, {word: 'Grok', startSec: 13.96, endSec: 14.16, emphasis: true}, {word: 'on', startSec: 14.16, endSec: 14.32}, {word: 'Blackwell', startSec: 14.32, endSec: 14.54, emphasis: true}, {word: 'chips.', startSec: 14.54, endSec: 15.06}]},
  {startSec: 15.86, endSec: 16.86, words: [{word: 'Two', startSec: 15.86, endSec: 15.94}, {word: 'hundred', startSec: 15.94, endSec: 16.02}, {word: 'twenty', startSec: 16.02, endSec: 16.18}, {word: 'thousand', startSec: 16.18, endSec: 16.34, emphasis: true}, {word: 'of', startSec: 16.34, endSec: 16.46}, {word: 'them.', startSec: 16.46, endSec: 16.86}]},
  {startSec: 17.2, endSec: 18.72, words: [{word: 'The', startSec: 17.2, endSec: 17.3}, {word: 'filing', startSec: 17.3, endSec: 17.44}, {word: 'says', startSec: 17.44, endSec: 17.7}, {word: 'they', startSec: 17.7, endSec: 17.84}, {word: 'came', startSec: 17.84, endSec: 18}, {word: 'online', startSec: 18, endSec: 18.24}, {word: 'in', startSec: 18.24, endSec: 18.42}, {word: 'weeks.', startSec: 18.42, endSec: 18.72, emphasis: true}]},
  {startSec: 19.32, endSec: 19.76, words: [{word: 'Not', startSec: 19.32, endSec: 19.5}, {word: 'years.', startSec: 19.5, endSec: 19.76, emphasis: true}]},
  {startSec: 20.36, endSec: 21.22, words: [{word: 'The', startSec: 20.36, endSec: 20.5}, {word: 'grid', startSec: 20.5, endSec: 20.62}, {word: 'is', startSec: 20.62, endSec: 20.8}, {word: 'now', startSec: 20.8, endSec: 20.94}, {word: 'the', startSec: 20.94, endSec: 21.04}, {word: 'limit.', startSec: 21.04, endSec: 21.22, emphasis: true}]},
  {startSec: 21.84, endSec: 22.36, words: [{word: 'Not', startSec: 21.84, endSec: 21.98}, {word: 'the', startSec: 21.98, endSec: 22.14}, {word: 'chips.', startSec: 22.14, endSec: 22.36, emphasis: true}]},
  {startSec: 23, endSec: 23.6, words: [{word: 'Not', startSec: 23, endSec: 23.14}, {word: 'the', startSec: 23.14, endSec: 23.3}, {word: 'code.', startSec: 23.3, endSec: 23.6, emphasis: true}]},
  {startSec: 24.02, endSec: 24.58, words: [{word: 'The', startSec: 24.02, endSec: 24.2}, {word: 'power.', startSec: 24.2, endSec: 24.58, emphasis: true}]},
  {startSec: 25.08, endSec: 26.18, words: [{word: 'Comment', startSec: 25.08, endSec: 25.34}, {word: 'GRID', startSec: 25.34, endSec: 25.54, emphasis: true}, {word: 'or', startSec: 25.54, endSec: 25.72}, {word: 'GAS', startSec: 25.72, endSec: 25.88, emphasis: true}, {word: 'below.', startSec: 25.88, endSec: 26.18}]},
  {startSec: 26.76, endSec: 27.46, words: [{word: 'That', startSec: 26.76, endSec: 26.92}, {word: 'is', startSec: 26.92, endSec: 27.06}, {word: 'why...', startSec: 27.06, endSec: 27.46, emphasis: true}]},];
