// Timeline visor helm berembun — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// PINLOCK / VISOR teks layar saja; subtitle = teks VO asli (pinlok).
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 47.096;
export const TOTAL_FRAMES = 1413;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Visor helm lo berembun pas hujan.", start: 0.6, dur: 2.531, end: 3.131, words: [{"w": "Visor", "s": 0.0, "e": 0.469}, {"w": "helm", "s": 0.469, "e": 0.844}, {"w": "lo", "s": 0.844, "e": 1.031}, {"w": "berembun", "s": 1.031, "e": 1.781}, {"w": "pas", "s": 1.781, "e": 2.062}, {"w": "hujan.", "s": 2.062, "e": 2.531}] },
  { id: 2, text: "Padahal baru jalan sebentar saja.", start: 3.531, dur: 2.485, end: 6.016, words: [{"w": "Padahal", "s": 0.0, "e": 0.621}, {"w": "baru", "s": 0.621, "e": 0.976}, {"w": "jalan", "s": 0.976, "e": 1.42}, {"w": "sebentar", "s": 1.42, "e": 2.13}, {"w": "saja.", "s": 2.13, "e": 2.485}] },
  { id: 3, text: "Itu bukan visor lo yang rusak.", start: 6.416, dur: 1.997, end: 8.412, words: [{"w": "Itu", "s": 0.0, "e": 0.25}, {"w": "bukan", "s": 0.25, "e": 0.666}, {"w": "visor", "s": 0.666, "e": 1.082}, {"w": "lo", "s": 1.082, "e": 1.248}, {"w": "yang", "s": 1.248, "e": 1.581}, {"w": "rusak.", "s": 1.581, "e": 1.997}] },
  { id: 4, text: "Embun itu napas lo sendiri.", start: 8.812, dur: 1.95, end: 10.763, words: [{"w": "Embun", "s": 0.0, "e": 0.443}, {"w": "itu", "s": 0.443, "e": 0.709}, {"w": "napas", "s": 0.709, "e": 1.153}, {"w": "lo", "s": 1.153, "e": 1.33}, {"w": "sendiri.", "s": 1.33, "e": 1.95}] },
  { id: 5, text: "Napas keluar hangat dan basah.", start: 11.163, dur: 2.125, end: 13.288, words: [{"w": "Napas", "s": 0.0, "e": 0.425}, {"w": "keluar", "s": 0.425, "e": 0.935}, {"w": "hangat", "s": 0.935, "e": 1.445}, {"w": "dan", "s": 1.445, "e": 1.7}, {"w": "basah.", "s": 1.7, "e": 2.125}] },
  { id: 6, text: "Visor didinginkan angin dan hujan.", start: 13.688, dur: 2.322, end: 16.01, words: [{"w": "Visor", "s": 0.0, "e": 0.4}, {"w": "didinginkan", "s": 0.4, "e": 1.281}, {"w": "angin", "s": 1.281, "e": 1.681}, {"w": "dan", "s": 1.681, "e": 1.922}, {"w": "hujan.", "s": 1.922, "e": 2.322}] },
  { id: 7, text: "Uap napas menyentuh visor dingin.", start: 16.41, dur: 2.45, end: 18.859, words: [{"w": "Uap", "s": 0.0, "e": 0.262}, {"w": "napas", "s": 0.262, "e": 0.7}, {"w": "menyentuh", "s": 0.7, "e": 1.487}, {"w": "visor", "s": 1.487, "e": 1.925}, {"w": "dingin.", "s": 1.925, "e": 2.45}] },
  { id: 8, text: "Uapnya berubah jadi titik air.", start: 19.259, dur: 2.392, end: 21.651, words: [{"w": "Uapnya", "s": 0.0, "e": 0.574}, {"w": "berubah", "s": 0.574, "e": 1.244}, {"w": "jadi", "s": 1.244, "e": 1.626}, {"w": "titik", "s": 1.626, "e": 2.105}, {"w": "air.", "s": 2.105, "e": 2.392}] },
  { id: 9, text: "Ribuan titik air menutup pandangan.", start: 22.051, dur: 2.554, end: 24.605, words: [{"w": "Ribuan", "s": 0.0, "e": 0.511}, {"w": "titik", "s": 0.511, "e": 0.937}, {"w": "air", "s": 0.937, "e": 1.192}, {"w": "menutup", "s": 1.192, "e": 1.788}, {"w": "pandangan.", "s": 1.788, "e": 2.554}] },
  { id: 10, text: "Pas berhenti, embunnya makin parah.", start: 25.005, dur: 2.299, end: 27.304, words: [{"w": "Pas", "s": 0.0, "e": 0.238}, {"w": "berhenti,", "s": 0.238, "e": 0.872}, {"w": "embunnya", "s": 0.872, "e": 1.506}, {"w": "makin", "s": 1.506, "e": 1.902}, {"w": "parah.", "s": 1.902, "e": 2.299}] },
  { id: 11, text: "Angin berhenti membawa napas pergi.", start: 27.704, dur: 2.473, end: 30.177, words: [{"w": "Angin", "s": 0.0, "e": 0.412}, {"w": "berhenti", "s": 0.412, "e": 1.072}, {"w": "membawa", "s": 1.072, "e": 1.649}, {"w": "napas", "s": 1.649, "e": 2.061}, {"w": "pergi.", "s": 2.061, "e": 2.473}] },
  { id: 12, text: "Makanya buka sedikit visornya pas berhenti.", start: 30.577, dur: 2.961, end: 33.537, words: [{"w": "Makanya", "s": 0.0, "e": 0.56}, {"w": "buka", "s": 0.56, "e": 0.88}, {"w": "sedikit", "s": 0.88, "e": 1.44}, {"w": "visornya", "s": 1.44, "e": 2.08}, {"w": "pas", "s": 2.08, "e": 2.32}, {"w": "berhenti.", "s": 2.32, "e": 2.961}] },
  { id: 13, text: "Ventilasi dagu juga buka sekalian.", start: 33.937, dur: 2.635, end: 36.573, words: [{"w": "Ventilasi", "s": 0.0, "e": 0.818}, {"w": "dagu", "s": 0.818, "e": 1.181}, {"w": "juga", "s": 1.181, "e": 1.545}, {"w": "buka", "s": 1.545, "e": 1.908}, {"w": "sekalian.", "s": 1.908, "e": 2.635}] },
  { id: 14, text: "Ada lapisan anti embun namanya pinlok.", start: 36.973, dur: 2.426, end: 39.399, words: [{"w": "Ada", "s": 0.0, "e": 0.227}, {"w": "lapisan", "s": 0.227, "e": 0.758}, {"w": "anti", "s": 0.758, "e": 1.062}, {"w": "embun", "s": 1.062, "e": 1.441}, {"w": "namanya", "s": 1.441, "e": 1.972}, {"w": "pinlok.", "s": 1.972, "e": 2.426}] },
  { id: 15, text: "Lapisan itu menahan dingin dari luar.", start: 39.799, dur: 2.496, end: 42.295, words: [{"w": "Lapisan", "s": 0.0, "e": 0.564}, {"w": "itu", "s": 0.564, "e": 0.805}, {"w": "menahan", "s": 0.805, "e": 1.369}, {"w": "dingin", "s": 1.369, "e": 1.852}, {"w": "dari", "s": 1.852, "e": 2.174}, {"w": "luar.", "s": 2.174, "e": 2.496}] },
  { id: 16, text: "Visor lo sering berembun juga? Komen.", start: 42.695, dur: 2.601, end: 45.296, words: [{"w": "Visor", "s": 0.0, "e": 0.433}, {"w": "lo", "s": 0.433, "e": 0.607}, {"w": "sering", "s": 0.607, "e": 1.127}, {"w": "berembun", "s": 1.127, "e": 1.82}, {"w": "juga?", "s": 1.82, "e": 2.167}, {"w": "Komen.", "s": 2.167, "e": 2.601}] },
];
