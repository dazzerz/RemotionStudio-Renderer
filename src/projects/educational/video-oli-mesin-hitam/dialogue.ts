// Timeline oli mesin cepat hitam — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// DETERJEN / DISPERSAN teks layar saja; subtitle = teks VO asli (zat pembersih).
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 46.353;
export const TOTAL_FRAMES = 1391;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Oli baru kok cepat hitam.", start: 0.6, dur: 1.916, end: 2.516, words: [{"w": "Oli", "s": 0.0, "e": 0.287}, {"w": "baru", "s": 0.287, "e": 0.67}, {"w": "kok", "s": 0.67, "e": 0.958}, {"w": "cepat", "s": 0.958, "e": 1.437}, {"w": "hitam.", "s": 1.437, "e": 1.916}] },
  { id: 2, text: "Baru ganti, warnanya sudah gelap.", start: 2.916, dur: 2.252, end: 5.168, words: [{"w": "Baru", "s": 0.0, "e": 0.334}, {"w": "ganti,", "s": 0.334, "e": 0.751}, {"w": "warnanya", "s": 0.751, "e": 1.418}, {"w": "sudah", "s": 1.418, "e": 1.835}, {"w": "gelap.", "s": 1.835, "e": 2.252}] },
  { id: 3, text: "Itu bukan berarti olinya rusak.", start: 5.568, dur: 2.31, end: 7.878, words: [{"w": "Itu", "s": 0.0, "e": 0.267}, {"w": "bukan", "s": 0.267, "e": 0.711}, {"w": "berarti", "s": 0.711, "e": 1.333}, {"w": "olinya", "s": 1.333, "e": 1.866}, {"w": "rusak.", "s": 1.866, "e": 2.31}] },
  { id: 4, text: "Hitam itu tanda oli bekerja.", start: 8.278, dur: 2.125, end: 10.403, words: [{"w": "Hitam", "s": 0.0, "e": 0.462}, {"w": "itu", "s": 0.462, "e": 0.739}, {"w": "tanda", "s": 0.739, "e": 1.201}, {"w": "oli", "s": 1.201, "e": 1.478}, {"w": "bekerja.", "s": 1.478, "e": 2.125}] },
  { id: 5, text: "Pembakaran menghasilkan jelaga hitam halus.", start: 10.803, dur: 3.019, end: 13.822, words: [{"w": "Pembakaran", "s": 0.0, "e": 0.794}, {"w": "menghasilkan", "s": 0.794, "e": 1.748}, {"w": "jelaga", "s": 1.748, "e": 2.224}, {"w": "hitam", "s": 2.224, "e": 2.621}, {"w": "halus.", "s": 2.621, "e": 3.019}] },
  { id: 6, text: "Sebagian jelaga lolos ke oli.", start: 14.222, dur: 2.287, end: 16.509, words: [{"w": "Sebagian", "s": 0.0, "e": 0.762}, {"w": "jelaga", "s": 0.762, "e": 1.334}, {"w": "lolos", "s": 1.334, "e": 1.811}, {"w": "ke", "s": 1.811, "e": 2.001}, {"w": "oli.", "s": 2.001, "e": 2.287}] },
  { id: 7, text: "Zat pembersih oli menangkap jelaga itu.", start: 16.909, dur: 2.775, end: 19.684, words: [{"w": "Zat", "s": 0.0, "e": 0.252}, {"w": "pembersih", "s": 0.252, "e": 1.009}, {"w": "oli", "s": 1.009, "e": 1.261}, {"w": "menangkap", "s": 1.261, "e": 2.018}, {"w": "jelaga", "s": 2.018, "e": 2.523}, {"w": "itu.", "s": 2.523, "e": 2.775}] },
  { id: 8, text: "Jelaga ditahan melayang di dalam oli.", start: 20.084, dur: 2.531, end: 22.615, words: [{"w": "Jelaga", "s": 0.0, "e": 0.49}, {"w": "ditahan", "s": 0.49, "e": 1.061}, {"w": "melayang", "s": 1.061, "e": 1.715}, {"w": "di", "s": 1.715, "e": 1.878}, {"w": "dalam", "s": 1.878, "e": 2.286}, {"w": "oli.", "s": 2.286, "e": 2.531}] },
  { id: 9, text: "Makanya oli berubah jadi hitam.", start: 23.015, dur: 2.194, end: 25.209, words: [{"w": "Makanya", "s": 0.0, "e": 0.591}, {"w": "oli", "s": 0.591, "e": 0.844}, {"w": "berubah", "s": 0.844, "e": 1.435}, {"w": "jadi", "s": 1.435, "e": 1.772}, {"w": "hitam.", "s": 1.772, "e": 2.194}] },
  { id: 10, text: "Kalau jelaga menempel di mesin.", start: 25.609, dur: 2.194, end: 27.803, words: [{"w": "Kalau", "s": 0.0, "e": 0.422}, {"w": "jelaga", "s": 0.422, "e": 0.928}, {"w": "menempel", "s": 0.928, "e": 1.604}, {"w": "di", "s": 1.604, "e": 1.772}, {"w": "mesin.", "s": 1.772, "e": 2.194}] },
  { id: 11, text: "Lama lama jadi kerak dan lumpur.", start: 28.203, dur: 2.206, end: 30.409, words: [{"w": "Lama", "s": 0.0, "e": 0.339}, {"w": "lama", "s": 0.339, "e": 0.679}, {"w": "jadi", "s": 0.679, "e": 1.018}, {"w": "kerak", "s": 1.018, "e": 1.442}, {"w": "dan", "s": 1.442, "e": 1.697}, {"w": "lumpur.", "s": 1.697, "e": 2.206}] },
  { id: 12, text: "Oli hitam justru melindungi mesin lo.", start: 30.809, dur: 2.612, end: 33.421, words: [{"w": "Oli", "s": 0.0, "e": 0.253}, {"w": "hitam", "s": 0.253, "e": 0.674}, {"w": "justru", "s": 0.674, "e": 1.18}, {"w": "melindungi", "s": 1.18, "e": 2.022}, {"w": "mesin", "s": 2.022, "e": 2.444}, {"w": "lo.", "s": 2.444, "e": 2.612}] },
  { id: 13, text: "Warna bukan patokan ganti oli.", start: 33.821, dur: 2.287, end: 36.108, words: [{"w": "Warna", "s": 0.0, "e": 0.457}, {"w": "bukan", "s": 0.457, "e": 0.915}, {"w": "patokan", "s": 0.915, "e": 1.555}, {"w": "ganti", "s": 1.555, "e": 2.013}, {"w": "oli.", "s": 2.013, "e": 2.287}] },
  { id: 14, text: "Patokannya jarak dan waktu pemakaian.", start: 36.508, dur: 2.531, end: 39.039, words: [{"w": "Patokannya", "s": 0.0, "e": 0.791}, {"w": "jarak", "s": 0.791, "e": 1.186}, {"w": "dan", "s": 1.186, "e": 1.424}, {"w": "waktu", "s": 1.424, "e": 1.819}, {"w": "pemakaian.", "s": 1.819, "e": 2.531}] },
  { id: 15, text: "Kecuali oli jadi putih seperti susu.", start: 39.439, dur: 2.624, end: 42.063, words: [{"w": "Kecuali", "s": 0.0, "e": 0.612}, {"w": "oli", "s": 0.612, "e": 0.875}, {"w": "jadi", "s": 0.875, "e": 1.224}, {"w": "putih", "s": 1.224, "e": 1.662}, {"w": "seperti", "s": 1.662, "e": 2.274}, {"w": "susu.", "s": 2.274, "e": 2.624}] },
  { id: 16, text: "Oli lo hitam juga? Komen.", start: 42.463, dur: 2.09, end: 44.553, words: [{"w": "Oli", "s": 0.0, "e": 0.33}, {"w": "lo", "s": 0.33, "e": 0.55}, {"w": "hitam", "s": 0.55, "e": 1.1}, {"w": "juga?", "s": 1.1, "e": 1.54}, {"w": "Komen.", "s": 1.54, "e": 2.09}] },
];
