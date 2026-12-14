// Timeline stang goyang sendiri — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// Subtitle = teks VO asli.
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 42.336;
export const TOTAL_FRAMES = 1271;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Stang motor goyang sendiri?", start: 0.6, dur: 1.823, end: 2.423, words: [{"w": "Stang", "s": 0.0, "e": 0.396}, {"w": "motor", "s": 0.396, "e": 0.793}, {"w": "goyang", "s": 0.793, "e": 1.268}, {"w": "sendiri?", "s": 1.268, "e": 1.823}] },
  { id: 2, text: "Jalan lurus aja oleng.", start: 2.823, dur: 1.846, end: 4.669, words: [{"w": "Jalan", "s": 0.0, "e": 0.513}, {"w": "lurus", "s": 0.513, "e": 1.026}, {"w": "aja", "s": 1.026, "e": 1.333}, {"w": "oleng.", "s": 1.333, "e": 1.846}] },
  { id: 3, text: "Jangan langsung vonis komstir.", start: 5.069, dur: 2.043, end: 7.112, words: [{"w": "Jangan", "s": 0.0, "e": 0.472}, {"w": "langsung", "s": 0.472, "e": 1.1}, {"w": "vonis", "s": 1.1, "e": 1.493}, {"w": "komstir.", "s": 1.493, "e": 2.043}] },
  { id: 4, text: "Seringnya ban depan duluan.", start: 7.512, dur: 1.904, end: 9.416, words: [{"w": "Seringnya", "s": 0.0, "e": 0.745}, {"w": "ban", "s": 0.745, "e": 0.993}, {"w": "depan", "s": 0.993, "e": 1.407}, {"w": "duluan.", "s": 1.407, "e": 1.904}] },
  { id: 5, text: "Angin kurang bikin motor limbung.", start: 9.816, dur: 2.148, end: 11.964, words: [{"w": "Angin", "s": 0.0, "e": 0.384}, {"w": "kurang", "s": 0.384, "e": 0.844}, {"w": "bikin", "s": 0.844, "e": 1.227}, {"w": "motor", "s": 1.227, "e": 1.611}, {"w": "limbung.", "s": 1.611, "e": 2.148}] },
  { id: 6, text: "Ban benjol juga bikin getar.", start: 12.364, dur: 1.985, end: 14.349, words: [{"w": "Ban", "s": 0.0, "e": 0.259}, {"w": "benjol", "s": 0.259, "e": 0.777}, {"w": "juga", "s": 0.777, "e": 1.122}, {"w": "bikin", "s": 1.122, "e": 1.554}, {"w": "getar.", "s": 1.554, "e": 1.985}] },
  { id: 7, text: "Ausnya nggak rata, makin kerasa.", start: 14.749, dur: 2.218, end: 16.967, words: [{"w": "Ausnya", "s": 0.0, "e": 0.512}, {"w": "nggak", "s": 0.512, "e": 0.938}, {"w": "rata,", "s": 0.938, "e": 1.279}, {"w": "makin", "s": 1.279, "e": 1.706}, {"w": "kerasa.", "s": 1.706, "e": 2.218}] },
  { id: 8, text: "Pelek peyang habis hantam lubang.", start: 17.367, dur: 2.055, end: 19.422, words: [{"w": "Pelek", "s": 0.0, "e": 0.367}, {"w": "peyang", "s": 0.367, "e": 0.807}, {"w": "habis", "s": 0.807, "e": 1.174}, {"w": "hantam", "s": 1.174, "e": 1.615}, {"w": "lubang.", "s": 1.615, "e": 2.055}] },
  { id: 9, text: "Putaran roda jadi nggak simetris.", start: 19.822, dur: 2.473, end: 22.295, words: [{"w": "Putaran", "s": 0.0, "e": 0.618}, {"w": "roda", "s": 0.618, "e": 0.972}, {"w": "jadi", "s": 0.972, "e": 1.325}, {"w": "nggak", "s": 1.325, "e": 1.766}, {"w": "simetris.", "s": 1.766, "e": 2.473}] },
  { id: 10, text: "Bearing roda oblak ikut nambah.", start: 22.695, dur: 2.229, end: 24.924, words: [{"w": "Bearing", "s": 0.0, "e": 0.6}, {"w": "roda", "s": 0.6, "e": 0.943}, {"w": "oblak", "s": 0.943, "e": 1.372}, {"w": "ikut", "s": 1.372, "e": 1.715}, {"w": "nambah.", "s": 1.715, "e": 2.229}] },
  { id: 11, text: "Roda goyang, stang ikut goyang.", start: 25.324, dur: 2.206, end: 27.53, words: [{"w": "Roda", "s": 0.0, "e": 0.353}, {"w": "goyang,", "s": 0.353, "e": 0.882}, {"w": "stang", "s": 0.882, "e": 1.324}, {"w": "ikut", "s": 1.324, "e": 1.676}, {"w": "goyang.", "s": 1.676, "e": 2.206}] },
  { id: 12, text: "Komstir longgar bikin stang liar.", start: 27.93, dur: 2.194, end: 30.124, words: [{"w": "Komstir", "s": 0.0, "e": 0.549}, {"w": "longgar", "s": 0.549, "e": 1.097}, {"w": "bikin", "s": 1.097, "e": 1.489}, {"w": "stang", "s": 1.489, "e": 1.881}, {"w": "liar.", "s": 1.881, "e": 2.194}] },
  { id: 13, text: "Pelor aus, stang tertahan di tengah.", start: 30.524, dur: 2.206, end: 32.73, words: [{"w": "Pelor", "s": 0.0, "e": 0.38}, {"w": "aus,", "s": 0.38, "e": 0.609}, {"w": "stang", "s": 0.609, "e": 0.989}, {"w": "tertahan", "s": 0.989, "e": 1.597}, {"w": "di", "s": 1.597, "e": 1.75}, {"w": "tengah.", "s": 1.75, "e": 2.206}] },
  { id: 14, text: "Shock bocor sebelah juga ngaruh.", start: 33.13, dur: 2.276, end: 35.405, words: [{"w": "Shock", "s": 0.0, "e": 0.421}, {"w": "bocor", "s": 0.421, "e": 0.843}, {"w": "sebelah", "s": 0.843, "e": 1.433}, {"w": "juga", "s": 1.433, "e": 1.77}, {"w": "ngaruh.", "s": 1.77, "e": 2.276}] },
  { id: 15, text: "Cek ban dulu, baru komstir.", start: 35.805, dur: 2.218, end: 38.023, words: [{"w": "Cek", "s": 0.0, "e": 0.317}, {"w": "ban", "s": 0.317, "e": 0.634}, {"w": "dulu,", "s": 0.634, "e": 1.056}, {"w": "baru", "s": 1.056, "e": 1.478}, {"w": "komstir.", "s": 1.478, "e": 2.218}] },
  { id: 16, text: "Stang lo pernah goyang? Komen.", start: 38.423, dur: 2.113, end: 40.536, words: [{"w": "Stang", "s": 0.0, "e": 0.44}, {"w": "lo", "s": 0.44, "e": 0.616}, {"w": "pernah", "s": 0.616, "e": 1.145}, {"w": "goyang?", "s": 1.145, "e": 1.673}, {"w": "Komen.", "s": 1.673, "e": 2.113}] },
];
