// Timeline knalpot keluar air pagi — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// Subtitle = teks VO asli.
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 49.377;
export const TOTAL_FRAMES = 1482;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Knalpot keluar air pagi hari.", start: 0.6, dur: 2.31, end: 2.91, words: [{"w": "Knalpot", "s": 0.0, "e": 0.674}, {"w": "keluar", "s": 0.674, "e": 1.251}, {"w": "air", "s": 1.251, "e": 1.54}, {"w": "pagi", "s": 1.54, "e": 1.925}, {"w": "hari.", "s": 1.925, "e": 2.31}] },
  { id: 2, text: "Motor baru dipanaskan, air menetes.", start: 3.31, dur: 2.821, end: 6.132, words: [{"w": "Motor", "s": 0.0, "e": 0.486}, {"w": "baru", "s": 0.486, "e": 0.876}, {"w": "dipanaskan,", "s": 0.876, "e": 1.848}, {"w": "air", "s": 1.848, "e": 2.14}, {"w": "menetes.", "s": 2.14, "e": 2.821}] },
  { id: 3, text: "Itu biasanya bukan kerusakan.", start: 6.532, dur: 2.252, end: 8.784, words: [{"w": "Itu", "s": 0.0, "e": 0.27}, {"w": "biasanya", "s": 0.27, "e": 0.991}, {"w": "bukan", "s": 0.991, "e": 1.441}, {"w": "kerusakan.", "s": 1.441, "e": 2.252}] },
  { id: 4, text: "Pembakaran bensin menghasilkan uap air.", start: 9.184, dur: 2.717, end: 11.901, words: [{"w": "Pembakaran", "s": 0.0, "e": 0.799}, {"w": "bensin", "s": 0.799, "e": 1.278}, {"w": "menghasilkan", "s": 1.278, "e": 2.237}, {"w": "uap", "s": 2.237, "e": 2.477}, {"w": "air.", "s": 2.477, "e": 2.717}] },
  { id: 5, text: "Uapnya lewat knalpot yang dingin.", start: 12.301, dur: 2.206, end: 14.507, words: [{"w": "Uapnya", "s": 0.0, "e": 0.473}, {"w": "lewat", "s": 0.473, "e": 0.867}, {"w": "knalpot", "s": 0.867, "e": 1.418}, {"w": "yang", "s": 1.418, "e": 1.733}, {"w": "dingin.", "s": 1.733, "e": 2.206}] },
  { id: 6, text: "Di dinding knalpot, uap mengembun.", start: 14.907, dur: 2.392, end: 17.298, words: [{"w": "Di", "s": 0.0, "e": 0.171}, {"w": "dinding", "s": 0.171, "e": 0.769}, {"w": "knalpot,", "s": 0.769, "e": 1.367}, {"w": "uap", "s": 1.367, "e": 1.623}, {"w": "mengembun.", "s": 1.623, "e": 2.392}] },
  { id: 7, text: "Embunnya berubah jadi tetesan air.", start: 17.698, dur: 2.426, end: 20.125, words: [{"w": "Embunnya", "s": 0.0, "e": 0.669}, {"w": "berubah", "s": 0.669, "e": 1.255}, {"w": "jadi", "s": 1.255, "e": 1.59}, {"w": "tetesan", "s": 1.59, "e": 2.175}, {"w": "air.", "s": 2.175, "e": 2.426}] },
  { id: 8, text: "Airnya terdorong keluar gas buang.", start: 20.525, dur: 2.345, end: 22.87, words: [{"w": "Airnya", "s": 0.0, "e": 0.485}, {"w": "terdorong", "s": 0.485, "e": 1.213}, {"w": "keluar", "s": 1.213, "e": 1.698}, {"w": "gas", "s": 1.698, "e": 1.941}, {"w": "buang.", "s": 1.941, "e": 2.345}] },
  { id: 9, text: "Makanya paling kelihatan pagi hari.", start: 23.27, dur: 2.299, end: 25.569, words: [{"w": "Makanya", "s": 0.0, "e": 0.536}, {"w": "paling", "s": 0.536, "e": 0.996}, {"w": "kelihatan", "s": 0.996, "e": 1.686}, {"w": "pagi", "s": 1.686, "e": 1.992}, {"w": "hari.", "s": 1.992, "e": 2.299}] },
  { id: 10, text: "Mesin dan knalpot masih dingin.", start: 25.969, dur: 2.183, end: 28.151, words: [{"w": "Mesin", "s": 0.0, "e": 0.42}, {"w": "dan", "s": 0.42, "e": 0.672}, {"w": "knalpot", "s": 0.672, "e": 1.259}, {"w": "masih", "s": 1.259, "e": 1.679}, {"w": "dingin.", "s": 1.679, "e": 2.183}] },
  { id: 11, text: "Begitu knalpot panas, tetesan hilang.", start: 28.551, dur: 2.682, end: 31.233, words: [{"w": "Begitu", "s": 0.0, "e": 0.519}, {"w": "knalpot", "s": 0.519, "e": 1.125}, {"w": "panas,", "s": 1.125, "e": 1.557}, {"w": "tetesan", "s": 1.557, "e": 2.163}, {"w": "hilang.", "s": 2.163, "e": 2.682}] },
  { id: 12, text: "Uap airnya langsung ikut keluar.", start: 31.633, dur: 2.287, end: 33.92, words: [{"w": "Uap", "s": 0.0, "e": 0.254}, {"w": "airnya", "s": 0.254, "e": 0.762}, {"w": "langsung", "s": 0.762, "e": 1.44}, {"w": "ikut", "s": 1.44, "e": 1.779}, {"w": "keluar.", "s": 1.779, "e": 2.287}] },
  { id: 13, text: "Di bawah knalpot ada lubang kecil.", start: 34.32, dur: 2.566, end: 36.886, words: [{"w": "Di", "s": 0.0, "e": 0.183}, {"w": "bawah", "s": 0.183, "e": 0.641}, {"w": "knalpot", "s": 0.641, "e": 1.283}, {"w": "ada", "s": 1.283, "e": 1.558}, {"w": "lubang", "s": 1.558, "e": 2.108}, {"w": "kecil.", "s": 2.108, "e": 2.566}] },
  { id: 14, text: "Itu jalur pembuangan airnya.", start: 37.286, dur: 2.043, end: 39.33, words: [{"w": "Itu", "s": 0.0, "e": 0.255}, {"w": "jalur", "s": 0.255, "e": 0.681}, {"w": "pembuangan", "s": 0.681, "e": 1.533}, {"w": "airnya.", "s": 1.533, "e": 2.043}] },
  { id: 15, text: "Jangan ditutup, biar nggak mampet.", start: 39.73, dur: 2.357, end: 42.086, words: [{"w": "Jangan", "s": 0.0, "e": 0.505}, {"w": "ditutup,", "s": 0.505, "e": 1.094}, {"w": "biar", "s": 1.094, "e": 1.431}, {"w": "nggak", "s": 1.431, "e": 1.852}, {"w": "mampet.", "s": 1.852, "e": 2.357}] },
  { id: 16, text: "Asap tebal terus, cek bengkel.", start: 42.486, dur: 2.136, end: 44.623, words: [{"w": "Asap", "s": 0.0, "e": 0.356}, {"w": "tebal", "s": 0.356, "e": 0.801}, {"w": "terus,", "s": 0.801, "e": 1.246}, {"w": "cek", "s": 1.246, "e": 1.513}, {"w": "bengkel.", "s": 1.513, "e": 2.136}] },
  { id: 17, text: "Lo pernah panik lihat ini? Komen.", start: 45.023, dur: 2.554, end: 47.577, words: [{"w": "Lo", "s": 0.0, "e": 0.196}, {"w": "pernah", "s": 0.196, "e": 0.786}, {"w": "panik", "s": 0.786, "e": 1.277}, {"w": "lihat", "s": 1.277, "e": 1.768}, {"w": "ini?", "s": 1.768, "e": 2.063}, {"w": "Komen.", "s": 2.063, "e": 2.554}] },
];
