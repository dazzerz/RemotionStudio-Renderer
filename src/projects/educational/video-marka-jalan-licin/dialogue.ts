// Timeline marka jalan licin pas hujan — kalimat dari WAV Piper asli (durasi ffprobe).
// words: PROPOSIONAL per panjang kata (faster-whisper base tidak bisa
// di VM ini — model.bin tidak ada di cache, unduh HF 403; Aturan §4
// membolehkan estimasi proporsional, ditandai di sini).
// Thermoplastic/aquaplaning teks layar saja; subtitle = teks VO asli.
export interface DialogueWord { w: string; s: number; e: number }
export interface DialogueLine {
  id: number; text: string; start: number; dur: number; end: number;
  words: DialogueWord[];
}
export const TOTAL_SEC = 44.31;
export const TOTAL_FRAMES = 1330;
export const DIALOGUE: DialogueLine[] = [
  { id: 1, text: "Garis putih kok licin banget.", start: 0.6, dur: 1.974, end: 2.574, words: [{"w": "Garis", "s": 0.0, "e": 0.411}, {"w": "putih", "s": 0.411, "e": 0.822}, {"w": "kok", "s": 0.822, "e": 1.069}, {"w": "licin", "s": 1.069, "e": 1.48}, {"w": "banget.", "s": 1.48, "e": 1.974}] },
  { id: 2, text: "Pas hujan, ban gampang selip.", start: 2.974, dur: 2.067, end: 5.04, words: [{"w": "Pas", "s": 0.0, "e": 0.27}, {"w": "hujan,", "s": 0.27, "e": 0.719}, {"w": "ban", "s": 0.719, "e": 0.988}, {"w": "gampang", "s": 0.988, "e": 1.617}, {"w": "selip.", "s": 1.617, "e": 2.067}] },
  { id: 3, text: "Itu bukan perasaan lo doang.", start: 5.44, dur: 2.009, end: 7.449, words: [{"w": "Itu", "s": 0.0, "e": 0.262}, {"w": "bukan", "s": 0.262, "e": 0.699}, {"w": "perasaan", "s": 0.699, "e": 1.397}, {"w": "lo", "s": 1.397, "e": 1.572}, {"w": "doang.", "s": 1.572, "e": 2.009}] },
  { id: 4, text: "Markanya memang lebih licin.", start: 7.849, dur: 1.904, end: 9.753, words: [{"w": "Markanya", "s": 0.0, "e": 0.635}, {"w": "memang", "s": 0.635, "e": 1.111}, {"w": "lebih", "s": 1.111, "e": 1.507}, {"w": "licin.", "s": 1.507, "e": 1.904}] },
  { id: 5, text: "Aspal itu kasar dan berpori.", start: 10.153, dur: 2.136, end: 12.289, words: [{"w": "Aspal", "s": 0.0, "e": 0.464}, {"w": "itu", "s": 0.464, "e": 0.743}, {"w": "kasar", "s": 0.743, "e": 1.207}, {"w": "dan", "s": 1.207, "e": 1.486}, {"w": "berpori.", "s": 1.486, "e": 2.136}] },
  { id: 6, text: "Air bisa masuk celah aspal.", start: 12.689, dur: 2.136, end: 14.825, words: [{"w": "Air", "s": 0.0, "e": 0.291}, {"w": "bisa", "s": 0.291, "e": 0.68}, {"w": "masuk", "s": 0.68, "e": 1.165}, {"w": "celah", "s": 1.165, "e": 1.651}, {"w": "aspal.", "s": 1.651, "e": 2.136}] },
  { id: 7, text: "Ban masih bisa menggigit permukaan.", start: 15.225, dur: 2.403, end: 17.629, words: [{"w": "Ban", "s": 0.0, "e": 0.24}, {"w": "masih", "s": 0.24, "e": 0.641}, {"w": "bisa", "s": 0.641, "e": 0.961}, {"w": "menggigit", "s": 0.961, "e": 1.682}, {"w": "permukaan.", "s": 1.682, "e": 2.403}] },
  { id: 8, text: "Marka itu lapisan cat halus.", start: 18.029, dur: 2.148, end: 20.176, words: [{"w": "Marka", "s": 0.0, "e": 0.467}, {"w": "itu", "s": 0.467, "e": 0.747}, {"w": "lapisan", "s": 0.747, "e": 1.401}, {"w": "cat", "s": 1.401, "e": 1.681}, {"w": "halus.", "s": 1.681, "e": 2.148}] },
  { id: 9, text: "Permukaannya rapat, nggak berpori.", start: 20.576, dur: 2.264, end: 22.84, words: [{"w": "Permukaannya", "s": 0.0, "e": 0.937}, {"w": "rapat,", "s": 0.937, "e": 1.327}, {"w": "nggak", "s": 1.327, "e": 1.717}, {"w": "berpori.", "s": 1.717, "e": 2.264}] },
  { id: 10, text: "Air tertahan jadi lapisan tipis.", start: 23.24, dur: 2.508, end: 25.748, words: [{"w": "Air", "s": 0.0, "e": 0.279}, {"w": "tertahan", "s": 0.279, "e": 1.022}, {"w": "jadi", "s": 1.022, "e": 1.393}, {"w": "lapisan", "s": 1.393, "e": 2.043}, {"w": "tipis.", "s": 2.043, "e": 2.508}] },
  { id: 11, text: "Ban meluncur di atas air.", start: 26.148, dur: 1.974, end: 28.122, words: [{"w": "Ban", "s": 0.0, "e": 0.296}, {"w": "meluncur", "s": 0.296, "e": 1.086}, {"w": "di", "s": 1.086, "e": 1.283}, {"w": "atas", "s": 1.283, "e": 1.678}, {"w": "air.", "s": 1.678, "e": 1.974}] },
  { id: 12, text: "Cengkeramannya langsung turun jauh.", start: 28.522, dur: 2.357, end: 30.879, words: [{"w": "Cengkeramannya", "s": 0.0, "e": 1.064}, {"w": "langsung", "s": 1.064, "e": 1.673}, {"w": "turun", "s": 1.673, "e": 2.053}, {"w": "jauh.", "s": 2.053, "e": 2.357}] },
  { id: 13, text: "Di marka ada manik kaca kecil.", start: 31.279, dur: 2.148, end: 33.426, words: [{"w": "Di", "s": 0.0, "e": 0.179}, {"w": "marka", "s": 0.179, "e": 0.626}, {"w": "ada", "s": 0.626, "e": 0.895}, {"w": "manik", "s": 0.895, "e": 1.342}, {"w": "kaca", "s": 1.342, "e": 1.7}, {"w": "kecil.", "s": 1.7, "e": 2.148}] },
  { id: 14, text: "Fungsinya memantulkan lampu kendaraan.", start: 33.826, dur: 2.728, end: 36.555, words: [{"w": "Fungsinya", "s": 0.0, "e": 0.722}, {"w": "memantulkan", "s": 0.722, "e": 1.605}, {"w": "lampu", "s": 1.605, "e": 2.006}, {"w": "kendaraan.", "s": 2.006, "e": 2.728}] },
  { id: 15, text: "Jadi jangan ngerem mendadak di marka.", start: 36.955, dur: 2.415, end: 39.37, words: [{"w": "Jadi", "s": 0.0, "e": 0.312}, {"w": "jangan", "s": 0.312, "e": 0.779}, {"w": "ngerem", "s": 0.779, "e": 1.246}, {"w": "mendadak", "s": 1.246, "e": 1.87}, {"w": "di", "s": 1.87, "e": 2.025}, {"w": "marka.", "s": 2.025, "e": 2.415}] },
  { id: 16, text: "Lo pernah selip di garis putih? Komen.", start: 39.77, dur: 2.74, end: 42.51, words: [{"w": "Lo", "s": 0.0, "e": 0.183}, {"w": "pernah", "s": 0.183, "e": 0.731}, {"w": "selip", "s": 0.731, "e": 1.187}, {"w": "di", "s": 1.187, "e": 1.37}, {"w": "garis", "s": 1.37, "e": 1.827}, {"w": "putih?", "s": 1.827, "e": 2.283}, {"w": "Komen.", "s": 2.283, "e": 2.74}] },
];
