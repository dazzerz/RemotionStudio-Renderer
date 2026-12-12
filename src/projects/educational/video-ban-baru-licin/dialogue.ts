// Timeline ban baru kok licin — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// Subtitle = teks VO asli.
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 44.321;
export const TOTAL_FRAMES = 1330;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Ban baru kok malah licin.", start: 0.6, dur: 1.95, end: 2.55, words: [{"w": "Ban", "s": 0.0, "e": 0.293}, {"w": "baru", "s": 0.293, "e": 0.683}, {"w": "kok", "s": 0.683, "e": 0.975}, {"w": "malah", "s": 0.975, "e": 1.463}, {"w": "licin.", "s": 1.463, "e": 1.95}] },
  { id: 2, text: "Baru ganti, rasanya malah selip.", start: 2.95, dur: 2.334, end: 5.284, words: [{"w": "Baru", "s": 0.0, "e": 0.359}, {"w": "ganti,", "s": 0.359, "e": 0.808}, {"w": "rasanya", "s": 0.808, "e": 1.436}, {"w": "malah", "s": 1.436, "e": 1.885}, {"w": "selip.", "s": 1.885, "e": 2.334}] },
  { id: 3, text: "Itu bukan bannya yang jelek.", start: 5.684, dur: 1.73, end: 7.414, words: [{"w": "Itu", "s": 0.0, "e": 0.226}, {"w": "bukan", "s": 0.226, "e": 0.602}, {"w": "bannya", "s": 0.602, "e": 1.053}, {"w": "yang", "s": 1.053, "e": 1.354}, {"w": "jelek.", "s": 1.354, "e": 1.73}] },
  { id: 4, text: "Di ban baru ada lapisan lilin.", start: 7.814, dur: 2.241, end: 10.055, words: [{"w": "Di", "s": 0.0, "e": 0.187}, {"w": "ban", "s": 0.187, "e": 0.467}, {"w": "baru", "s": 0.467, "e": 0.84}, {"w": "ada", "s": 0.84, "e": 1.12}, {"w": "lapisan", "s": 1.12, "e": 1.774}, {"w": "lilin.", "s": 1.774, "e": 2.241}] },
  { id: 5, text: "Lilinnya menjaga ban selama penyimpanan.", start: 10.455, dur: 2.67, end: 13.125, words: [{"w": "Lilinnya", "s": 0.0, "e": 0.61}, {"w": "menjaga", "s": 0.61, "e": 1.144}, {"w": "ban", "s": 1.144, "e": 1.373}, {"w": "selama", "s": 1.373, "e": 1.831}, {"w": "penyimpanan.", "s": 1.831, "e": 2.67}] },
  { id: 6, text: "Biar karetnya awet di gudang.", start: 13.525, dur: 2.125, end: 15.65, words: [{"w": "Biar", "s": 0.0, "e": 0.354}, {"w": "karetnya", "s": 0.354, "e": 1.062}, {"w": "awet", "s": 1.062, "e": 1.416}, {"w": "di", "s": 1.416, "e": 1.593}, {"w": "gudang.", "s": 1.593, "e": 2.125}] },
  { id: 7, text: "Tapi lilin bikin ban licin.", start: 16.05, dur: 1.997, end: 18.047, words: [{"w": "Tapi", "s": 0.0, "e": 0.363}, {"w": "lilin", "s": 0.363, "e": 0.817}, {"w": "bikin", "s": 0.817, "e": 1.271}, {"w": "ban", "s": 1.271, "e": 1.543}, {"w": "licin.", "s": 1.543, "e": 1.997}] },
  { id: 8, text: "Karetnya nggak menggigit aspal sempurna.", start: 18.447, dur: 2.473, end: 20.919, words: [{"w": "Karetnya", "s": 0.0, "e": 0.565}, {"w": "nggak", "s": 0.565, "e": 0.919}, {"w": "menggigit", "s": 0.919, "e": 1.554}, {"w": "aspal", "s": 1.554, "e": 1.908}, {"w": "sempurna.", "s": 1.908, "e": 2.473}] },
  { id: 9, text: "Cengkeramannya jadi belum maksimal.", start: 21.319, dur: 2.218, end: 23.537, words: [{"w": "Cengkeramannya", "s": 0.0, "e": 1.001}, {"w": "jadi", "s": 1.001, "e": 1.288}, {"w": "belum", "s": 1.288, "e": 1.645}, {"w": "maksimal.", "s": 1.645, "e": 2.218}] },
  { id: 10, text: "Makanya jangan langsung ngebut.", start: 23.937, dur: 1.881, end: 25.818, words: [{"w": "Makanya", "s": 0.0, "e": 0.488}, {"w": "jangan", "s": 0.488, "e": 0.906}, {"w": "langsung", "s": 0.906, "e": 1.463}, {"w": "ngebut.", "s": 1.463, "e": 1.881}] },
  { id: 11, text: "Jangan menikung tajam dulu.", start: 26.218, dur: 2.101, end: 28.319, words: [{"w": "Jangan", "s": 0.0, "e": 0.548}, {"w": "menikung", "s": 0.548, "e": 1.279}, {"w": "tajam", "s": 1.279, "e": 1.736}, {"w": "dulu.", "s": 1.736, "e": 2.101}] },
  { id: 12, text: "Jangan ngerem mendadak juga.", start: 28.719, dur: 1.8, end: 30.519, words: [{"w": "Jangan", "s": 0.0, "e": 0.45}, {"w": "ngerem", "s": 0.45, "e": 0.9}, {"w": "mendadak", "s": 0.9, "e": 1.5}, {"w": "juga.", "s": 1.5, "e": 1.8}] },
  { id: 13, text: "Lapisan itu terkikis pelan-pelan.", start: 30.919, dur: 2.45, end: 33.368, words: [{"w": "Lapisan", "s": 0.0, "e": 0.591}, {"w": "itu", "s": 0.591, "e": 0.845}, {"w": "terkikis", "s": 0.845, "e": 1.521}, {"w": "pelan-pelan.", "s": 1.521, "e": 2.45}] },
  { id: 14, text: "Gesekan aspal yang mengikisnya.", start: 33.768, dur: 2.206, end: 35.974, words: [{"w": "Gesekan", "s": 0.0, "e": 0.572}, {"w": "aspal", "s": 0.572, "e": 0.98}, {"w": "yang", "s": 0.98, "e": 1.307}, {"w": "mengikisnya.", "s": 1.307, "e": 2.206}] },
  { id: 15, text: "Seratus kilometer pertama, santai dulu.", start: 36.374, dur: 3.007, end: 39.381, words: [{"w": "Seratus", "s": 0.0, "e": 0.638}, {"w": "kilometer", "s": 0.638, "e": 1.458}, {"w": "pertama,", "s": 1.458, "e": 2.096}, {"w": "santai", "s": 2.096, "e": 2.643}, {"w": "dulu.", "s": 2.643, "e": 3.007}] },
  { id: 16, text: "Lo pernah selip pakai ban baru? Komen.", start: 39.781, dur: 2.74, end: 42.521, words: [{"w": "Lo", "s": 0.0, "e": 0.183}, {"w": "pernah", "s": 0.183, "e": 0.731}, {"w": "selip", "s": 0.731, "e": 1.187}, {"w": "pakai", "s": 1.187, "e": 1.644}, {"w": "ban", "s": 1.644, "e": 1.918}, {"w": "baru?", "s": 1.918, "e": 2.283}, {"w": "Komen.", "s": 2.283, "e": 2.74}] },
];
