// Timeline rantai bunyi kretek-kretek — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// Subtitle = teks VO asli.
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 44.751;
export const TOTAL_FRAMES = 1343;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Rantai motor bunyi kretek-kretek?", start: 0.6, dur: 2.159, end: 2.759, words: [{"w": "Rantai", "s": 0.0, "e": 0.447}, {"w": "motor", "s": 0.447, "e": 0.819}, {"w": "bunyi", "s": 0.819, "e": 1.191}, {"w": "kretek-kretek?", "s": 1.191, "e": 2.159}] },
  { id: 2, text: "Jalan pelan makin kerasa.", start: 3.159, dur: 1.892, end: 5.052, words: [{"w": "Jalan", "s": 0.0, "e": 0.451}, {"w": "pelan", "s": 0.451, "e": 0.901}, {"w": "makin", "s": 0.901, "e": 1.352}, {"w": "kerasa.", "s": 1.352, "e": 1.892}] },
  { id: 3, text: "Jangan langsung ganti satu set.", start: 5.452, dur: 1.95, end: 7.402, words: [{"w": "Jangan", "s": 0.0, "e": 0.45}, {"w": "langsung", "s": 0.45, "e": 1.05}, {"w": "ganti", "s": 1.05, "e": 1.425}, {"w": "satu", "s": 1.425, "e": 1.725}, {"w": "set.", "s": 1.725, "e": 1.95}] },
  { id: 4, text: "Seringnya kering atau kendor.", start: 7.802, dur: 1.823, end: 9.625, words: [{"w": "Seringnya", "s": 0.0, "e": 0.656}, {"w": "kering", "s": 0.656, "e": 1.094}, {"w": "atau", "s": 1.094, "e": 1.385}, {"w": "kendor.", "s": 1.385, "e": 1.823}] },
  { id: 5, text: "Kering, logam gesek logam langsung.", start: 10.025, dur: 2.368, end: 12.394, words: [{"w": "Kering,", "s": 0.0, "e": 0.49}, {"w": "logam", "s": 0.49, "e": 0.898}, {"w": "gesek", "s": 0.898, "e": 1.307}, {"w": "logam", "s": 1.307, "e": 1.715}, {"w": "langsung.", "s": 1.715, "e": 2.368}] },
  { id: 6, text: "Kotoran nempel jadi kayak amplas.", start: 12.794, dur: 2.543, end: 15.336, words: [{"w": "Kotoran", "s": 0.0, "e": 0.636}, {"w": "nempel", "s": 0.636, "e": 1.18}, {"w": "jadi", "s": 1.18, "e": 1.544}, {"w": "kayak", "s": 1.544, "e": 1.998}, {"w": "amplas.", "s": 1.998, "e": 2.543}] },
  { id: 7, text: "Kendor, rantai menghantam swing arm.", start: 15.736, dur: 2.496, end: 18.232, words: [{"w": "Kendor,", "s": 0.0, "e": 0.499}, {"w": "rantai", "s": 0.499, "e": 0.998}, {"w": "menghantam", "s": 0.998, "e": 1.831}, {"w": "swing", "s": 1.831, "e": 2.247}, {"w": "arm.", "s": 2.247, "e": 2.496}] },
  { id: 8, text: "Terlalu kencang juga bikin aus.", start: 18.632, dur: 2.218, end: 20.85, words: [{"w": "Terlalu", "s": 0.0, "e": 0.597}, {"w": "kencang", "s": 0.597, "e": 1.194}, {"w": "juga", "s": 1.194, "e": 1.535}, {"w": "bikin", "s": 1.535, "e": 1.962}, {"w": "aus.", "s": 1.962, "e": 2.218}] },
  { id: 9, text: "Setelan miring, geseknya nggak rata.", start: 21.25, dur: 2.218, end: 23.467, words: [{"w": "Setelan", "s": 0.0, "e": 0.517}, {"w": "miring,", "s": 0.517, "e": 0.961}, {"w": "geseknya", "s": 0.961, "e": 1.552}, {"w": "nggak", "s": 1.552, "e": 1.922}, {"w": "rata.", "s": 1.922, "e": 2.218}] },
  { id: 10, text: "Baru disetel, cepat kendor lagi?", start: 23.867, dur: 2.426, end: 26.294, words: [{"w": "Baru", "s": 0.0, "e": 0.373}, {"w": "disetel,", "s": 0.373, "e": 1.027}, {"w": "cepat", "s": 1.027, "e": 1.493}, {"w": "kendor", "s": 1.493, "e": 2.053}, {"w": "lagi?", "s": 2.053, "e": 2.426}] },
  { id: 11, text: "Itu rantai sudah mulur permanen.", start: 26.694, dur: 2.264, end: 28.958, words: [{"w": "Itu", "s": 0.0, "e": 0.252}, {"w": "rantai", "s": 0.252, "e": 0.755}, {"w": "sudah", "s": 0.755, "e": 1.174}, {"w": "mulur", "s": 1.174, "e": 1.593}, {"w": "permanen.", "s": 1.593, "e": 2.264}] },
  { id: 12, text: "Gigi gir runcing kayak sirip hiu.", start: 29.358, dur: 2.252, end: 31.61, words: [{"w": "Gigi", "s": 0.0, "e": 0.334}, {"w": "gir", "s": 0.334, "e": 0.584}, {"w": "runcing", "s": 0.584, "e": 1.168}, {"w": "kayak", "s": 1.168, "e": 1.585}, {"w": "sirip", "s": 1.585, "e": 2.002}, {"w": "hiu.", "s": 2.002, "e": 2.252}] },
  { id: 13, text: "Sehatnya tumpul dan simetris.", start: 32.01, dur: 2.276, end: 34.286, words: [{"w": "Sehatnya", "s": 0.0, "e": 0.728}, {"w": "tumpul", "s": 0.728, "e": 1.274}, {"w": "dan", "s": 1.274, "e": 1.547}, {"w": "simetris.", "s": 1.547, "e": 2.276}] },
  { id: 14, text: "Gir runcing, rantai baru ikut rusak.", start: 34.686, dur: 2.438, end: 37.124, words: [{"w": "Gir", "s": 0.0, "e": 0.252}, {"w": "runcing,", "s": 0.252, "e": 0.841}, {"w": "rantai", "s": 0.841, "e": 1.345}, {"w": "baru", "s": 1.345, "e": 1.681}, {"w": "ikut", "s": 1.681, "e": 2.018}, {"w": "rusak.", "s": 2.018, "e": 2.438}] },
  { id: 15, text: "Bersihkan, lumasi, baru vonis ganti.", start: 37.524, dur: 2.844, end: 40.368, words: [{"w": "Bersihkan,", "s": 0.0, "e": 0.883}, {"w": "lumasi,", "s": 0.883, "e": 1.471}, {"w": "baru", "s": 1.471, "e": 1.864}, {"w": "vonis", "s": 1.864, "e": 2.354}, {"w": "ganti.", "s": 2.354, "e": 2.844}] },
  { id: 16, text: "Rantai lo bunyi juga? Komen.", start: 40.768, dur: 2.183, end: 42.951, words: [{"w": "Rantai", "s": 0.0, "e": 0.595}, {"w": "lo", "s": 0.595, "e": 0.794}, {"w": "bunyi", "s": 0.794, "e": 1.29}, {"w": "juga?", "s": 1.29, "e": 1.687}, {"w": "Komen.", "s": 1.687, "e": 2.183}] },
];
