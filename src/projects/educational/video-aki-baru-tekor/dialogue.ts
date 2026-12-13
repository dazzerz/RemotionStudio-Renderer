// Timeline aki baru kok tekor — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// Subtitle = teks VO asli.
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 44.681;
export const TOTAL_FRAMES = 1341;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Aki baru kok tekor lagi?", start: 0.6, dur: 1.834, end: 2.434, words: [{"w": "Aki", "s": 0.0, "e": 0.29}, {"w": "baru", "s": 0.29, "e": 0.676}, {"w": "kok", "s": 0.676, "e": 0.965}, {"w": "tekor", "s": 0.965, "e": 1.448}, {"w": "lagi?", "s": 1.448, "e": 1.834}] },
  { id: 2, text: "Starter pagi cuma bunyi tek.", start: 2.834, dur: 2.148, end: 4.982, words: [{"w": "Starter", "s": 0.0, "e": 0.654}, {"w": "pagi", "s": 0.654, "e": 1.027}, {"w": "cuma", "s": 1.027, "e": 1.401}, {"w": "bunyi", "s": 1.401, "e": 1.868}, {"w": "tek.", "s": 1.868, "e": 2.148}] },
  { id: 3, text: "Seringnya bukan salah akinya.", start: 5.382, dur: 2.02, end: 7.402, words: [{"w": "Seringnya", "s": 0.0, "e": 0.727}, {"w": "bukan", "s": 0.727, "e": 1.131}, {"w": "salah", "s": 1.131, "e": 1.535}, {"w": "akinya.", "s": 1.535, "e": 2.02}] },
  { id: 4, text: "Yang rusak sistem pengisiannya.", start: 7.802, dur: 2.101, end: 9.904, words: [{"w": "Yang", "s": 0.0, "e": 0.311}, {"w": "rusak", "s": 0.311, "e": 0.7}, {"w": "sistem", "s": 0.7, "e": 1.167}, {"w": "pengisiannya.", "s": 1.167, "e": 2.101}] },
  { id: 5, text: "Spul dan kiprok ngisi aki.", start: 10.304, dur: 2.101, end: 12.405, words: [{"w": "Spul", "s": 0.0, "e": 0.4}, {"w": "dan", "s": 0.4, "e": 0.7}, {"w": "kiprok", "s": 0.7, "e": 1.301}, {"w": "ngisi", "s": 1.301, "e": 1.801}, {"w": "aki.", "s": 1.801, "e": 2.101}] },
  { id: 6, text: "Mesin nyala, aki diisi ulang.", start: 12.805, dur: 2.159, end: 14.965, words: [{"w": "Mesin", "s": 0.0, "e": 0.469}, {"w": "nyala,", "s": 0.469, "e": 0.939}, {"w": "aki", "s": 0.939, "e": 1.221}, {"w": "diisi", "s": 1.221, "e": 1.69}, {"w": "ulang.", "s": 1.69, "e": 2.159}] },
  { id: 7, text: "Kiprok lemah, isinya nggak cukup.", start: 15.365, dur: 2.264, end: 17.629, words: [{"w": "Kiprok", "s": 0.0, "e": 0.503}, {"w": "lemah,", "s": 0.503, "e": 0.922}, {"w": "isinya", "s": 0.922, "e": 1.425}, {"w": "nggak", "s": 1.425, "e": 1.845}, {"w": "cukup.", "s": 1.845, "e": 2.264}] },
  { id: 8, text: "Aki baru pun lama-lama kosong.", start: 18.029, dur: 2.194, end: 20.223, words: [{"w": "Aki", "s": 0.0, "e": 0.263}, {"w": "baru", "s": 0.263, "e": 0.614}, {"w": "pun", "s": 0.614, "e": 0.878}, {"w": "lama-lama", "s": 0.878, "e": 1.668}, {"w": "kosong.", "s": 1.668, "e": 2.194}] },
  { id: 9, text: "Jarak pendek juga bikin tekor.", start: 20.623, dur: 2.136, end: 22.759, words: [{"w": "Jarak", "s": 0.0, "e": 0.427}, {"w": "pendek", "s": 0.427, "e": 0.94}, {"w": "juga", "s": 0.94, "e": 1.282}, {"w": "bikin", "s": 1.282, "e": 1.709}, {"w": "tekor.", "s": 1.709, "e": 2.136}] },
  { id: 10, text: "Starter nyedot arus gede banget.", start: 23.159, dur: 2.148, end: 25.307, words: [{"w": "Starter", "s": 0.0, "e": 0.557}, {"w": "nyedot", "s": 0.557, "e": 1.034}, {"w": "arus", "s": 1.034, "e": 1.352}, {"w": "gede", "s": 1.352, "e": 1.671}, {"w": "banget.", "s": 1.671, "e": 2.148}] },
  { id: 11, text: "Jalan ke warung doang nggak cukup.", start: 25.707, dur: 2.148, end: 27.855, words: [{"w": "Jalan", "s": 0.0, "e": 0.384}, {"w": "ke", "s": 0.384, "e": 0.537}, {"w": "warung", "s": 0.537, "e": 0.997}, {"w": "doang", "s": 0.997, "e": 1.381}, {"w": "nggak", "s": 1.381, "e": 1.764}, {"w": "cukup.", "s": 1.764, "e": 2.148}] },
  { id: 12, text: "Daya belum balik, motor udah mati.", start: 28.255, dur: 2.357, end: 30.612, words: [{"w": "Daya", "s": 0.0, "e": 0.349}, {"w": "belum", "s": 0.349, "e": 0.786}, {"w": "balik,", "s": 0.786, "e": 1.222}, {"w": "motor", "s": 1.222, "e": 1.659}, {"w": "udah", "s": 1.659, "e": 2.008}, {"w": "mati.", "s": 2.008, "e": 2.357}] },
  { id: 13, text: "Aksesori tambahan makin nguras listrik.", start: 31.012, dur: 2.601, end: 33.612, words: [{"w": "Aksesori", "s": 0.0, "e": 0.612}, {"w": "tambahan", "s": 0.612, "e": 1.224}, {"w": "makin", "s": 1.224, "e": 1.606}, {"w": "nguras", "s": 1.606, "e": 2.065}, {"w": "listrik.", "s": 2.065, "e": 2.601}] },
  { id: 14, text: "Terminal kotor juga menghambat arus.", start: 34.012, dur: 2.635, end: 36.648, words: [{"w": "Terminal", "s": 0.0, "e": 0.68}, {"w": "kotor", "s": 0.68, "e": 1.105}, {"w": "juga", "s": 1.105, "e": 1.445}, {"w": "menghambat", "s": 1.445, "e": 2.295}, {"w": "arus.", "s": 2.295, "e": 2.635}] },
  { id: 15, text: "Jadi cek pengisian dulu, baru ganti aki.", start: 37.048, dur: 3.042, end: 40.09, words: [{"w": "Jadi", "s": 0.0, "e": 0.38}, {"w": "cek", "s": 0.38, "e": 0.665}, {"w": "pengisian", "s": 0.665, "e": 1.521}, {"w": "dulu,", "s": 1.521, "e": 1.901}, {"w": "baru", "s": 1.901, "e": 2.281}, {"w": "ganti", "s": 2.281, "e": 2.757}, {"w": "aki.", "s": 2.757, "e": 3.042}] },
  { id: 16, text: "Aki lo pernah tekor juga? Komen.", start: 40.49, dur: 2.392, end: 42.881, words: [{"w": "Aki", "s": 0.0, "e": 0.287}, {"w": "lo", "s": 0.287, "e": 0.478}, {"w": "pernah", "s": 0.478, "e": 1.052}, {"w": "tekor", "s": 1.052, "e": 1.531}, {"w": "juga?", "s": 1.531, "e": 1.913}, {"w": "Komen.", "s": 1.913, "e": 2.392}] },
];
