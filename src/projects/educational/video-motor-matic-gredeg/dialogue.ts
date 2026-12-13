// Timeline motor matic gredeg — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// Subtitle = teks VO asli.
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 46.388;
export const TOTAL_FRAMES = 1392;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Motor matic lo gredeg?", start: 0.6, dur: 1.707, end: 2.307, words: [{"w": "Motor", "s": 0.0, "e": 0.474}, {"w": "matic", "s": 0.474, "e": 0.948}, {"w": "lo", "s": 0.948, "e": 1.138}, {"w": "gredeg?", "s": 1.138, "e": 1.707}] },
  { id: 2, text: "Getar pas tarikan awal.", start: 2.707, dur: 1.823, end: 4.529, words: [{"w": "Getar", "s": 0.0, "e": 0.48}, {"w": "pas", "s": 0.48, "e": 0.767}, {"w": "tarikan", "s": 0.767, "e": 1.439}, {"w": "awal.", "s": 1.439, "e": 1.823}] },
  { id: 3, text: "Biang keladinya biasanya di CVT.", start: 4.929, dur: 2.635, end: 7.565, words: [{"w": "Biang", "s": 0.0, "e": 0.488}, {"w": "keladinya", "s": 0.488, "e": 1.367}, {"w": "biasanya", "s": 1.367, "e": 2.147}, {"w": "di", "s": 2.147, "e": 2.343}, {"w": "CVT.", "s": 2.343, "e": 2.635}] },
  { id: 4, text: "Kampas ganda mencengkeram mangkok kopling.", start: 7.965, dur: 2.624, end: 10.589, words: [{"w": "Kampas", "s": 0.0, "e": 0.425}, {"w": "ganda", "s": 0.425, "e": 0.78}, {"w": "mencengkeram", "s": 0.78, "e": 1.631}, {"w": "mangkok", "s": 1.631, "e": 2.127}, {"w": "kopling.", "s": 2.127, "e": 2.624}] },
  { id: 5, text: "Dari situ tenaga ke roda.", start: 10.989, dur: 1.881, end: 12.87, words: [{"w": "Dari", "s": 0.0, "e": 0.376}, {"w": "situ", "s": 0.376, "e": 0.752}, {"w": "tenaga", "s": 0.752, "e": 1.317}, {"w": "ke", "s": 1.317, "e": 1.505}, {"w": "roda.", "s": 1.505, "e": 1.881}] },
  { id: 6, text: "Kampas kotor bikin cengkeraman nggak stabil.", start: 13.27, dur: 2.868, end: 16.137, words: [{"w": "Kampas", "s": 0.0, "e": 0.453}, {"w": "kotor", "s": 0.453, "e": 0.83}, {"w": "bikin", "s": 0.83, "e": 1.207}, {"w": "cengkeraman", "s": 1.207, "e": 2.038}, {"w": "nggak", "s": 2.038, "e": 2.415}, {"w": "stabil.", "s": 2.415, "e": 2.868}] },
  { id: 7, text: "Debu gesekan numpuk di dalam.", start: 16.537, dur: 2.171, end: 18.708, words: [{"w": "Debu", "s": 0.0, "e": 0.362}, {"w": "gesekan", "s": 0.362, "e": 0.995}, {"w": "numpuk", "s": 0.995, "e": 1.538}, {"w": "di", "s": 1.538, "e": 1.719}, {"w": "dalam.", "s": 1.719, "e": 2.171}] },
  { id: 8, text: "Permukaan kampas juga bisa mengkilap.", start: 19.108, dur: 2.38, end: 21.488, words: [{"w": "Permukaan", "s": 0.0, "e": 0.669}, {"w": "kampas", "s": 0.669, "e": 1.116}, {"w": "juga", "s": 1.116, "e": 1.413}, {"w": "bisa", "s": 1.413, "e": 1.711}, {"w": "mengkilap.", "s": 1.711, "e": 2.38}] },
  { id: 9, text: "Mangkoknya licin, kampasnya selip.", start: 21.888, dur: 2.009, end: 23.897, words: [{"w": "Mangkoknya", "s": 0.0, "e": 0.693}, {"w": "licin,", "s": 0.693, "e": 1.039}, {"w": "kampasnya", "s": 1.039, "e": 1.662}, {"w": "selip.", "s": 1.662, "e": 2.009}] },
  { id: 10, text: "Selip sebentar, lalu mencengkeram lagi.", start: 24.297, dur: 2.705, end: 27.002, words: [{"w": "Selip", "s": 0.0, "e": 0.41}, {"w": "sebentar,", "s": 0.41, "e": 1.066}, {"w": "lalu", "s": 1.066, "e": 1.394}, {"w": "mencengkeram", "s": 1.394, "e": 2.377}, {"w": "lagi.", "s": 2.377, "e": 2.705}] },
  { id: 11, text: "Di situlah getarnya kerasa.", start: 27.402, dur: 1.927, end: 29.329, words: [{"w": "Di", "s": 0.0, "e": 0.168}, {"w": "situlah", "s": 0.168, "e": 0.754}, {"w": "getarnya", "s": 0.754, "e": 1.424}, {"w": "kerasa.", "s": 1.424, "e": 1.927}] },
  { id: 12, text: "Makanya paling parah pas baru jalan.", start: 29.729, dur: 2.473, end: 32.202, words: [{"w": "Makanya", "s": 0.0, "e": 0.577}, {"w": "paling", "s": 0.577, "e": 1.072}, {"w": "parah", "s": 1.072, "e": 1.484}, {"w": "pas", "s": 1.484, "e": 1.731}, {"w": "baru", "s": 1.731, "e": 2.061}, {"w": "jalan.", "s": 2.061, "e": 2.473}] },
  { id: 13, text: "Udah kencang, biasanya hilang sendiri.", start: 32.602, dur: 2.74, end: 35.342, words: [{"w": "Udah", "s": 0.0, "e": 0.342}, {"w": "kencang,", "s": 0.342, "e": 0.942}, {"w": "biasanya", "s": 0.942, "e": 1.627}, {"w": "hilang", "s": 1.627, "e": 2.141}, {"w": "sendiri.", "s": 2.141, "e": 2.74}] },
  { id: 14, text: "Solusinya bongkar dan bersihkan CVT.", start: 35.742, dur: 2.937, end: 38.679, words: [{"w": "Solusinya", "s": 0.0, "e": 0.853}, {"w": "bongkar", "s": 0.853, "e": 1.516}, {"w": "dan", "s": 1.516, "e": 1.8}, {"w": "bersihkan", "s": 1.8, "e": 2.653}, {"w": "CVT.", "s": 2.653, "e": 2.937}] },
  { id: 15, text: "Kampas aus, sekalian ganti baru.", start: 39.079, dur: 2.519, end: 41.599, words: [{"w": "Kampas", "s": 0.0, "e": 0.581}, {"w": "aus,", "s": 0.581, "e": 0.872}, {"w": "sekalian", "s": 0.872, "e": 1.647}, {"w": "ganti", "s": 1.647, "e": 2.132}, {"w": "baru.", "s": 2.132, "e": 2.519}] },
  { id: 16, text: "Matic lo gredeg juga nggak? Komen.", start: 41.999, dur: 2.589, end: 44.588, words: [{"w": "Matic", "s": 0.0, "e": 0.479}, {"w": "lo", "s": 0.479, "e": 0.671}, {"w": "gredeg", "s": 0.671, "e": 1.247}, {"w": "juga", "s": 1.247, "e": 1.63}, {"w": "nggak?", "s": 1.63, "e": 2.11}, {"w": "Komen.", "s": 2.11, "e": 2.589}] },
];
