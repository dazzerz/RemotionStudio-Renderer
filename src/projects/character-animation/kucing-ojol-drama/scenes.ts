export const FPS = 30;
export const DURATION_SEC = 32;
export const TOTAL_FRAMES = DURATION_SEC * FPS;

// Flip ke true setelah klip Veo dari Google Flow (scene1.mp4 - scene5.mp4)
// ditempatkan di public/videos/kucing-ojol-drama/
export const HAS_VEO_CLIPS = false;

// Flip ke true setelah VO Riko (vo_riko.mp3) dari Google AI Studio
// ditempatkan di public/audio/kucing-ojol-drama/
export const HAS_VO_AUDIO = false;

export type CameraMove = "push_in" | "tilt_up" | "pan_right" | "shock_zoom" | "pull_back";

export interface DramaScene {
  id: number;
  title: string;
  imagePath: string;
  videoPath: string;
  startSec: number;
  endSec: number;
  cameraMove: CameraMove;
  rainDensity: number;
  lightningAtSec?: number;
  impactShakeAtSec?: number;
  warmGlow?: boolean;
  veoMotionPrompt: string;
}

export interface DramaSubtitle {
  startSec: number;
  endSec: number;
  text: string;
  highlight: string;
  accentColor: string;
}

export const SCENES: DramaScene[] = [
  {
    id: 1,
    title: "Hook Konflik",
    imagePath: "images/kucing-ojol-drama/scene1.jpg",
    videoPath: "videos/kucing-ojol-drama/scene1.mp4",
    startSec: 0,
    endSec: 5.2,
    cameraMove: "push_in",
    rainDensity: 1.0,
    lightningAtSec: 0.4,
    impactShakeAtSec: 2.3,
    veoMotionPrompt:
      "Heavy night rain pours down, the white Persian cat in maroon robe disgustedly shoves the wet paper food bag off the porch so it splashes into the puddle, the orange tabby cat in green jacket flinches backward shocked, subtle handheld push-in camera, 3D animated film",
  },
  {
    id: 2,
    title: "Titik Terendah",
    imagePath: "images/kucing-ojol-drama/scene2.jpg",
    videoPath: "videos/kucing-ojol-drama/scene2.mp4",
    startSec: 5.2,
    endSec: 12.0,
    cameraMove: "tilt_up",
    rainDensity: 0.95,
    veoMotionPrompt:
      "Raindrops splash into the street puddle, the wet orange tabby cat in green jacket slowly wipes a tear from his cheek while gripping the soggy crushed food box, glistening teary eyes blinking, slow smooth upward camera tilt, 3D animated film",
  },
  {
    id: 3,
    title: "Aksi Penyelamatan",
    imagePath: "images/kucing-ojol-drama/scene3.jpg",
    videoPath: "videos/kucing-ojol-drama/scene3.mp4",
    startSec: 12.0,
    endSec: 19.2,
    cameraMove: "pan_right",
    rainDensity: 0.9,
    veoMotionPrompt:
      "Heavy rain splashes off the black umbrella as the orange tabby cat in green jacket kneels holding the umbrella tilted gently over the shivering tiny white kitten in yellow raincoat, warm gentle nod and protective smile, smooth slight side tracking camera, 3D animated film",
  },
  {
    id: 4,
    title: "Pengungkapan Karma",
    imagePath: "images/kucing-ojol-drama/scene4.jpg",
    videoPath: "videos/kucing-ojol-drama/scene4.mp4",
    startSec: 19.2,
    endSec: 25.8,
    cameraMove: "shock_zoom",
    rainDensity: 0.8,
    lightningAtSec: 19.3,
    warmGlow: true,
    veoMotionPrompt:
      "The plump white Persian cat in maroon robe freezes in wide-eyed stunned disbelief raising paws near his mouth, while the soaked orange tabby cat holds the little white kitten in yellow raincoat safely in his arms, slow dramatic camera push-in, 3D animated film",
  },
  {
    id: 5,
    title: "Resolusi Menyentuh",
    imagePath: "images/kucing-ojol-drama/scene5.jpg",
    videoPath: "videos/kucing-ojol-drama/scene5.mp4",
    startSec: 25.8,
    endSec: 32.0,
    cameraMove: "pull_back",
    rainDensity: 0.55,
    warmGlow: true,
    veoMotionPrompt:
      "The orange tabby cat in green jacket gives a calm peaceful forgiving smile over his shoulder and walks steadily down the rainy steps toward the glowing street, while the white Persian cat bows his head low in silent regret holding the small kitten, slow gentle pull-back camera, 3D animated film",
  },
];

export const SUBTITLES: DramaSubtitle[] = [
  {
    startSec: 0.0,
    endSec: 2.6,
    text: "Hujan deras, pesanan diantar tepat waktu...",
    highlight: "tepat waktu",
    accentColor: "#FFE600",
  },
  {
    startSec: 2.6,
    endSec: 5.2,
    text: "Tapi malah dilempar ke genangan air!",
    highlight: "dilempar",
    accentColor: "#FF4444",
  },
  {
    startSec: 5.2,
    endSec: 8.6,
    text: "Dimaki di depan pintu cuma karena jaketnya basah.",
    highlight: "jaketnya basah",
    accentColor: "#00F2FE",
  },
  {
    startSec: 8.6,
    endSec: 12.0,
    text: "Dia memungut kotak penyok itu sambil menahan tangis.",
    highlight: "menahan tangis",
    accentColor: "#FFE600",
  },
  {
    startSec: 12.0,
    endSec: 15.6,
    text: "Di jalan pulang, ada anak kecil menggigil kehujanan...",
    highlight: "menggigil kehujanan",
    accentColor: "#00F2FE",
  },
  {
    startSec: 15.6,
    endSec: 19.2,
    text: "Tanpa ragu dia payungi, walau badannya sendiri kuyup.",
    highlight: "payungi",
    accentColor: "#70FF00",
  },
  {
    startSec: 19.2,
    endSec: 22.5,
    text: "Saat diantar pulang, pemilik rumah langsung membeku!",
    highlight: "membeku",
    accentColor: "#FF4444",
  },
  {
    startSec: 22.5,
    endSec: 25.8,
    text: "Anak itu ternyata milik orang yang baru menghinanya.",
    highlight: "baru menghinanya",
    accentColor: "#FFE600",
  },
  {
    startSec: 25.8,
    endSec: 28.8,
    text: "Dia tidak marah, cuma tersenyum tulus lalu pergi.",
    highlight: "tersenyum tulus",
    accentColor: "#70FF00",
  },
  {
    startSec: 28.8,
    endSec: 32.0,
    text: "Kalau jadi dia, masih mau nolong? Tulis di komentar.",
    highlight: "masih mau nolong?",
    accentColor: "#FFE600",
  },
];
