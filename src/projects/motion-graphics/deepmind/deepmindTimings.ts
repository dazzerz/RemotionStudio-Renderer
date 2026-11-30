import type {SubtitleGroup} from '../editorial-kit/EditorialPrimitives';

// DeepMind: "Google's AI Is Now Building Its Own Successor"
// VO: Edge-TTS en-US-ChristopherNeural, rate +60% (same voice and rate as
// videos 1, 3, 4, 5 and 6, for consistency across the batch).
// VO file: public/audio/deepmind/vo_en.mp3 (ffprobe 29.257958s, MP3 192k stereo).
// Word timestamps: faster-whisper tiny.en on the final trimmed VO, mis-hearings
// corrected to the verbatim script (see ~/workspace/atlas-of-the-globe/video-deepmind/words.json).
// Corrections: "It's" -> Its; "Deep" + "mind" merged to DeepMind; "Corey" -> Koray;
// "Kavitwaglu" -> Kavukcuoglu; "financial" -> Financial; "times." -> Times.;
// "For" -> Four; "months," -> months.; "Argonne," -> Argon,; "Neon." zero-duration
// split (12.74-12.96); "anti" + "-gravity" merged to Antigravity; "a" -> the;
// "app," -> app.; "Humans" zero-duration split (23.14-23.24); "now," -> now.;
// "the" -> The (loop sentence); "loop" zero-duration split (25.56-25.66);
// "loop" -> LOOP; "leash" -> LEASH; "why." -> "why...".
// Payoff: "Recursive self improvement drives the leap.", words 21-26, starts 6.78s.

export const DEEPMIND_FPS = 30;
export const DEEPMIND_DURATION_SEC = 29.26;
export const DEEPMIND_FRAMES = Math.round(29.257958 * 30); // 878

export const DEEPMIND_PAYOFF_WORD_INDEX = 20; // 0-based: "Recursive"
export const DEEPMIND_PAYOFF_SEC = 6.78;

// 12 beats. Each beat start is ~0.1s before its key word.
export const BEAT_SEC = {
  b1Hook: 0.0,
  b2Successor: 1.82,
  b3Chief: 3.88,
  b4Payoff: 6.78,
  b5Models: 8.72,
  b6List: 10.64,
  b7Neon: 12.96,
  b8Agents: 16.8,
  b9Compute: 18.92,
  b10FarOff: 20.7,
  b11Loop: 25.34,
  b12DebateOutro: 26.68,
} as const;

export const SUBTITLE_GROUPS: SubtitleGroup[] = [
  {startSec: 0.00, endSec: 1.42, words: [{word: 'Google', startSec: 0.00, endSec: 0.22}, {word: 'just', startSec: 0.22, endSec: 0.42}, {word: 'admitted', startSec: 0.42, endSec: 0.64}, {word: 'something', startSec: 0.64, endSec: 0.90}, {word: 'big.', startSec: 0.90, endSec: 1.42, emphasis: true}]},
  {startSec: 1.82, endSec: 3.32, words: [{word: 'Its', startSec: 1.82, endSec: 1.90}, {word: 'AI', startSec: 1.90, endSec: 2.14, emphasis: true}, {word: 'is', startSec: 2.14, endSec: 2.32}, {word: 'building', startSec: 2.32, endSec: 2.50}, {word: 'its', startSec: 2.50, endSec: 2.66}, {word: 'own', startSec: 2.66, endSec: 2.82}, {word: 'successor.', startSec: 2.82, endSec: 3.32, emphasis: true}]},
  {startSec: 3.88, endSec: 6.42, words: [{word: 'DeepMind', startSec: 3.88, endSec: 4.14, emphasis: true}, {word: 'chief', startSec: 4.14, endSec: 4.40}, {word: 'Koray', startSec: 4.40, endSec: 4.56, emphasis: true}, {word: 'Kavukcuoglu', startSec: 4.56, endSec: 5.16, emphasis: true}, {word: 'told', startSec: 5.16, endSec: 5.34}, {word: 'the', startSec: 5.34, endSec: 5.48}, {word: 'Financial', startSec: 5.48, endSec: 5.66}, {word: 'Times.', startSec: 5.66, endSec: 6.42, emphasis: true}]},
  {startSec: 6.78, endSec: 8.28, words: [{word: 'Recursive', startSec: 6.78, endSec: 6.98, emphasis: true}, {word: 'self', startSec: 6.98, endSec: 7.28}, {word: 'improvement', startSec: 7.28, endSec: 7.50}, {word: 'drives', startSec: 7.50, endSec: 7.80}, {word: 'the', startSec: 7.80, endSec: 7.94}, {word: 'leap.', startSec: 7.94, endSec: 8.28, emphasis: true}]},
  {startSec: 8.72, endSec: 10.22, words: [{word: 'Four', startSec: 8.72, endSec: 8.86, emphasis: true}, {word: 'Gemini', startSec: 8.86, endSec: 9.04, emphasis: true}, {word: 'models', startSec: 9.04, endSec: 9.36}, {word: 'in', startSec: 9.36, endSec: 9.52}, {word: 'a', startSec: 9.52, endSec: 9.58}, {word: 'few', startSec: 9.58, endSec: 9.70}, {word: 'months.', startSec: 9.70, endSec: 10.22}]},
  {startSec: 10.64, endSec: 12.96, words: [{word: 'Argon,', startSec: 10.64, endSec: 11.08, emphasis: true}, {word: 'Carbon,', startSec: 11.16, endSec: 11.28, emphasis: true}, {word: 'Hydrogen,', startSec: 11.58, endSec: 11.88, emphasis: true}, {word: 'Neon.', startSec: 12.74, endSec: 12.96, emphasis: true}]},
  {startSec: 12.96, endSec: 14.20, words: [{word: 'Neon', startSec: 12.96, endSec: 13.14, emphasis: true}, {word: 'sets', startSec: 13.14, endSec: 13.42}, {word: 'daily', startSec: 13.42, endSec: 13.68}, {word: 'usage', startSec: 13.68, endSec: 13.86}, {word: 'records.', startSec: 13.86, endSec: 14.20, emphasis: true}]},
  {startSec: 14.90, endSec: 16.40, words: [{word: 'In', startSec: 14.90, endSec: 15.00}, {word: 'Antigravity', startSec: 15.00, endSec: 15.48, emphasis: true}, {word: 'and', startSec: 15.48, endSec: 15.64}, {word: 'the', startSec: 15.64, endSec: 15.72}, {word: 'Gemini', startSec: 15.72, endSec: 15.90, emphasis: true}, {word: 'app.', startSec: 15.90, endSec: 16.40}]},
  {startSec: 16.80, endSec: 18.24, words: [{word: 'AI', startSec: 16.80, endSec: 17.10, emphasis: true}, {word: 'agents', startSec: 17.10, endSec: 17.34}, {word: 'now', startSec: 17.34, endSec: 17.58}, {word: 'choose', startSec: 17.58, endSec: 17.74}, {word: 'the', startSec: 17.74, endSec: 17.98}, {word: 'experiments.', startSec: 17.98, endSec: 18.24, emphasis: true}]},
  {startSec: 18.92, endSec: 20.26, words: [{word: 'They', startSec: 18.92, endSec: 19.06}, {word: 'decide', startSec: 19.06, endSec: 19.28}, {word: 'how', startSec: 19.28, endSec: 19.50}, {word: 'compute', startSec: 19.50, endSec: 19.68, emphasis: true}, {word: 'gets', startSec: 19.68, endSec: 19.92}, {word: 'spent.', startSec: 19.92, endSec: 20.26, emphasis: true}]},
  {startSec: 20.70, endSec: 22.52, words: [{word: 'But', startSec: 20.70, endSec: 20.86}, {word: 'full', startSec: 20.86, endSec: 21.04}, {word: 'self', startSec: 21.04, endSec: 21.24}, {word: 'improvement', startSec: 21.24, endSec: 21.48}, {word: 'is', startSec: 21.48, endSec: 21.70}, {word: 'still', startSec: 21.70, endSec: 21.88}, {word: 'far', startSec: 21.88, endSec: 22.06, emphasis: true}, {word: 'off.', startSec: 22.06, endSec: 22.52, emphasis: true}]},
  {startSec: 23.14, endSec: 23.82, words: [{word: 'Humans', startSec: 23.14, endSec: 23.24, emphasis: true}, {word: 'stay', startSec: 23.24, endSec: 23.34}, {word: 'in', startSec: 23.34, endSec: 23.50}, {word: 'charge.', startSec: 23.50, endSec: 23.82, emphasis: true}]},
  {startSec: 24.42, endSec: 24.88, words: [{word: 'For', startSec: 24.42, endSec: 24.56}, {word: 'now.', startSec: 24.56, endSec: 24.88, emphasis: true}]},
  {startSec: 25.34, endSec: 26.12, words: [{word: 'The', startSec: 25.34, endSec: 25.56}, {word: 'loop', startSec: 25.56, endSec: 25.66, emphasis: true}, {word: 'is', startSec: 25.66, endSec: 25.76}, {word: 'closing.', startSec: 25.76, endSec: 26.12, emphasis: true}]},
  {startSec: 26.68, endSec: 27.64, words: [{word: 'Comment', startSec: 26.68, endSec: 26.86}, {word: 'LOOP', startSec: 26.86, endSec: 27.08, emphasis: true}, {word: 'or', startSec: 27.08, endSec: 27.22}, {word: 'LEASH', startSec: 27.22, endSec: 27.36, emphasis: true}, {word: 'below.', startSec: 27.36, endSec: 27.64}]},
  {startSec: 27.64, endSec: 28.84, words: [{word: 'That', startSec: 27.64, endSec: 28.40}, {word: 'is', startSec: 28.40, endSec: 28.58}, {word: 'why...', startSec: 28.58, endSec: 28.84, emphasis: true}]},
];
