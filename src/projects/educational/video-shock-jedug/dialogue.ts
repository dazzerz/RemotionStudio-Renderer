// Timeline shock jedug — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// Subtitle = teks VO asli.
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 41.86;
export const TOTAL_FRAMES = 1256;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Lewat polisi tidur, bunyi jedug?", start: 0.6, dur: 2.38, end: 2.98, words: [{"w": "Lewat", "s": 0.0, "e": 0.458}, {"w": "polisi", "s": 0.458, "e": 1.007}, {"w": "tidur,", "s": 1.007, "e": 1.465}, {"w": "bunyi", "s": 1.465, "e": 1.922}, {"w": "jedug?", "s": 1.922, "e": 2.38}] },
  { id: 2, text: "Itu shockbreaker minta dicek.", start: 3.38, dur: 1.939, end: 5.319, words: [{"w": "Itu", "s": 0.0, "e": 0.233}, {"w": "shockbreaker", "s": 0.233, "e": 1.163}, {"w": "minta", "s": 1.163, "e": 1.551}, {"w": "dicek.", "s": 1.551, "e": 1.939}] },
  { id: 3, text: "Jangan cuma ganti pernya.", start: 5.719, dur: 1.788, end: 7.507, words: [{"w": "Jangan", "s": 0.0, "e": 0.511}, {"w": "cuma", "s": 0.511, "e": 0.851}, {"w": "ganti", "s": 0.851, "e": 1.277}, {"w": "pernya.", "s": 1.277, "e": 1.788}] },
  { id: 4, text: "Per cuma nahan beban motor.", start: 7.907, dur: 1.881, end: 9.788, words: [{"w": "Per", "s": 0.0, "e": 0.256}, {"w": "cuma", "s": 0.256, "e": 0.598}, {"w": "nahan", "s": 0.598, "e": 1.026}, {"w": "beban", "s": 1.026, "e": 1.453}, {"w": "motor.", "s": 1.453, "e": 1.881}] },
  { id: 5, text: "Yang ngerem pantulan itu oli.", start: 10.188, dur: 2.009, end: 12.196, words: [{"w": "Yang", "s": 0.0, "e": 0.335}, {"w": "ngerem", "s": 0.335, "e": 0.837}, {"w": "pantulan", "s": 0.837, "e": 1.506}, {"w": "itu", "s": 1.506, "e": 1.757}, {"w": "oli.", "s": 1.757, "e": 2.009}] },
  { id: 6, text: "Olinya bocor, redaman hilang.", start: 12.596, dur: 2.252, end: 14.849, words: [{"w": "Olinya", "s": 0.0, "e": 0.563}, {"w": "bocor,", "s": 0.563, "e": 1.032}, {"w": "redaman", "s": 1.032, "e": 1.689}, {"w": "hilang.", "s": 1.689, "e": 2.252}] },
  { id: 7, text: "Batang as basah berminyak?", start: 15.249, dur: 1.66, end: 16.909, words: [{"w": "Batang", "s": 0.0, "e": 0.453}, {"w": "as", "s": 0.453, "e": 0.604}, {"w": "basah", "s": 0.604, "e": 0.981}, {"w": "berminyak?", "s": 0.981, "e": 1.66}] },
  { id: 8, text: "Itu seal karet sudah bocor.", start: 17.309, dur: 1.95, end: 19.259, words: [{"w": "Itu", "s": 0.0, "e": 0.266}, {"w": "seal", "s": 0.266, "e": 0.621}, {"w": "karet", "s": 0.621, "e": 1.064}, {"w": "sudah", "s": 1.064, "e": 1.507}, {"w": "bocor.", "s": 1.507, "e": 1.95}] },
  { id: 9, text: "Debu nempel, jadi kerak hitam.", start: 19.659, dur: 2.241, end: 21.9, words: [{"w": "Debu", "s": 0.0, "e": 0.373}, {"w": "nempel,", "s": 0.373, "e": 0.934}, {"w": "jadi", "s": 0.934, "e": 1.307}, {"w": "kerak", "s": 1.307, "e": 1.774}, {"w": "hitam.", "s": 1.774, "e": 2.241}] },
  { id: 10, text: "Pasir nggores batang asnya.", start: 22.3, dur: 1.927, end: 24.227, words: [{"w": "Pasir", "s": 0.0, "e": 0.419}, {"w": "nggores", "s": 0.419, "e": 1.006}, {"w": "batang", "s": 1.006, "e": 1.508}, {"w": "asnya.", "s": 1.508, "e": 1.927}] },
  { id: 11, text: "Seal baru pun bocor lagi.", start: 24.627, dur: 2.125, end: 26.752, words: [{"w": "Seal", "s": 0.0, "e": 0.425}, {"w": "baru", "s": 0.425, "e": 0.85}, {"w": "pun", "s": 0.85, "e": 1.169}, {"w": "bocor", "s": 1.169, "e": 1.7}, {"w": "lagi.", "s": 1.7, "e": 2.125}] },
  { id: 12, text: "Tekan jok, lepas pelan.", start: 27.152, dur: 2.078, end: 29.23, words: [{"w": "Tekan", "s": 0.0, "e": 0.577}, {"w": "jok,", "s": 0.577, "e": 0.924}, {"w": "lepas", "s": 0.924, "e": 1.501}, {"w": "pelan.", "s": 1.501, "e": 2.078}] },
  { id: 13, text: "Mantul berkali-kali, redaman habis.", start: 29.63, dur: 2.612, end: 32.242, words: [{"w": "Mantul", "s": 0.0, "e": 0.522}, {"w": "berkali-kali,", "s": 0.522, "e": 1.567}, {"w": "redaman", "s": 1.567, "e": 2.177}, {"w": "habis.", "s": 2.177, "e": 2.612}] },
  { id: 14, text: "Dibiarkan, ban aus nggak rata.", start: 32.642, dur: 2.392, end: 35.034, words: [{"w": "Dibiarkan,", "s": 0.0, "e": 0.897}, {"w": "ban", "s": 0.897, "e": 1.196}, {"w": "aus", "s": 1.196, "e": 1.495}, {"w": "nggak", "s": 1.495, "e": 1.993}, {"w": "rata.", "s": 1.993, "e": 2.392}] },
  { id: 15, text: "Tikungan terasa limbung juga.", start: 35.434, dur: 1.962, end: 37.396, words: [{"w": "Tikungan", "s": 0.0, "e": 0.628}, {"w": "terasa", "s": 0.628, "e": 1.099}, {"w": "limbung", "s": 1.099, "e": 1.648}, {"w": "juga.", "s": 1.648, "e": 1.962}] },
  { id: 16, text: "Shock lo jedug juga? Komen.", start: 37.796, dur: 2.264, end: 40.06, words: [{"w": "Shock", "s": 0.0, "e": 0.539}, {"w": "lo", "s": 0.539, "e": 0.755}, {"w": "jedug", "s": 0.755, "e": 1.294}, {"w": "juga?", "s": 1.294, "e": 1.725}, {"w": "Komen.", "s": 1.725, "e": 2.264}] },
];
