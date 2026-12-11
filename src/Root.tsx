import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { PPDBSMPAnnidaDemo } from "./projects/educational/ppdb/PPDBSMPAnnidaDemo";
import { PPDBSMPAnnidaPOC } from "./projects/educational/ppdb/PPDBSMPAnnidaPOC";
import { PPDBSMPAnnidaFinal } from "./projects/educational/ppdb/PPDBSMPAnnidaFinal";
import { PPDBBiayaPromoGelombang1 } from "./projects/educational/ppdb/PPDBBiayaPromoGelombang1";
import { PPDBKineticHook } from "./projects/educational/ppdb/PPDBKineticHook";
import { PPDBPromoUrgency } from "./projects/educational/ppdb/PPDBPromoUrgency";
import { PPDBInfografikPilar } from "./projects/educational/ppdb/PPDBInfografikPilar";
import { KenaliKeunggulanSMPAnnida } from "./projects/motion-graphics/kenali-keunggulan/KenaliKeunggulanSMPAnnida";
import { FaktaBumiBerhenti1Detik } from "./projects/motion-graphics/fakta-masuk-akal/FaktaBumiBerhenti1Detik";
import { FaktaOksigenHilang5Detik } from "./projects/motion-graphics/fakta-masuk-akal/FaktaOksigenHilang5Detik";
import { MandiMalamRematik } from "./projects/motion-graphics/fakta-masuk-akal/mandi-malam/MandiMalamRematik";
import { FaktaBersin15s } from "./projects/motion-graphics/fakta-masuk-akal/reels-15s/FaktaBersin15s";
import { FaktaReel1Begadang } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel1/FaktaReel1Begadang";
import { FaktaReel2AirEs } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel2/FaktaReel2AirEs";
import { FaktaReel3Mariana } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel3/FaktaReel3Mariana";
import { FaktaReel4Aturan5Detik } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel4/FaktaReel4Aturan5Detik";
import { FaktaReel5MatahariPadam } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel5/FaktaReel5MatahariPadam";
import { FaktaReel6RefleksKucing } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel6/FaktaReel6RefleksKucing";
import { FaktaReel7Petir } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel7/FaktaReel7Petir";
import { FaktaReel8BersinTidur } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel8/FaktaReel8BersinTidur";
import { FaktaReel9EfekMpemba } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel9/FaktaReel9EfekMpemba";
import { FaktaReel10PerjalananFoton } from "./projects/motion-graphics/fakta-masuk-akal/reels-10/reel10/FaktaReel10PerjalananFoton";
import { JarvisOpeningCinematic } from "./projects/motion-graphics/jarvis-launch/opening-cinematic/JarvisOpeningCinematic";
import { JarvisAriaDemo } from "./projects/motion-graphics/jarvis-launch/aria-demo/JarvisAriaDemo";
import { JainalSalesShowcase60s } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalSalesShowcase60s";
import { JainalSalesShowcase120s } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalSalesShowcase120s";
import { JainalCustomerDemo60s } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalCustomerDemo60s";
import { JainalCustomerDemo120s } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalCustomerDemo120s";
import { JainalOrderTracingDemo60s } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalOrderTracingDemo60s";
import { JainalOrderTracingDemo120s } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalOrderTracingDemo120s";
import { JainalSOTracingCardiosoftDemo } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalSOTracingCardiosoftDemo";
import { JainalSOTracingCardiosoftDemo120s } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalSOTracingCardiosoftDemo120s";
import { JainalActivitySyncDemo60s } from "./projects/motion-graphics/jarvis-launch/aria-demo/JainalActivitySyncDemo60s";
import { JarvisSageDemo } from "./projects/motion-graphics/jarvis-launch/sage-demo/JarvisSageDemo";
import { JarvisVegaDemo } from "./projects/motion-graphics/jarvis-launch/vega-demo/JarvisVegaDemo";
import { VegaManagementShowcase } from "./projects/motion-graphics/vega-management-showcase/VegaManagementShowcase";
import { VegaManagementDeckShowcase } from "./projects/motion-graphics/vega-management-showcase/VegaManagementDeckShowcase";
import { JarvisConnectedDemo } from "./projects/motion-graphics/jarvis-launch/connected-demo/JarvisConnectedDemo";
import { MysteryCharacterPreview } from "./projects/character-animation/mystery-investigation/MysteryCharacterPreview";
import { KucingOjolDrama } from "./projects/character-animation/kucing-ojol-drama/KucingOjolDrama";
import {
  FPS as KUCING_OJOL_FPS,
  TOTAL_FRAMES as KUCING_OJOL_FRAMES,
} from "./projects/character-animation/kucing-ojol-drama/scenes";
import {
  FPS as WARKOP_EP1_FPS,
  TOTAL_FRAMES as WARKOP_EP1_FRAMES,
  WarkopMeongEp1,
} from "./projects/character-animation/warkop-meong-ep1/WarkopMeongEp1";
import {
  WarkopMeongEp1V2,
} from "./projects/character-animation/warkop-meong-ep1-v2/WarkopMeongEp1V2";
import { NcekInvestPOV } from "./projects/motion-graphics/ncek-invest/NcekInvestPOV";
import { GajiHabisPOV } from "./projects/motion-graphics/gaji-habis/GajiHabisPOV";
import { TOTAL_FRAMES as GAJI_HABIS_FRAMES } from "./projects/motion-graphics/gaji-habis/scenes";
import { SudutGanjilEp1 } from "./projects/educational/sudut-ganjil/SudutGanjilEp1";
import { TOTAL_FRAMES as SUDUT_GANJIL_EP1_FRAMES } from "./projects/educational/sudut-ganjil/scenes";
import { SudutGanjilEp2 } from "./projects/educational/sudut-ganjil/ep2/SudutGanjilEp2";
import { EP2_TOTAL_FRAMES as SUDUT_GANJIL_EP2_FRAMES } from "./projects/educational/sudut-ganjil/ep2/ep2_scenes";
import { SudutGanjilEp3 } from "./projects/educational/sudut-ganjil/ep3/SudutGanjilEp3";
import { EP3_TOTAL_FRAMES as SUDUT_GANJIL_EP3_FRAMES } from "./projects/educational/sudut-ganjil/ep3/ep3_scenes";
import { SudutGanjilEp4 } from "./projects/educational/sudut-ganjil/ep4/SudutGanjilEp4";
import { EP4_TOTAL_FRAMES as SUDUT_GANJIL_EP4_FRAMES } from "./projects/educational/sudut-ganjil/ep4/ep4_scenes";
import { SudutGanjilEp5 } from "./projects/educational/sudut-ganjil/ep5/SudutGanjilEp5";
import { EP5_TOTAL_FRAMES as SUDUT_GANJIL_EP5_FRAMES } from "./projects/educational/sudut-ganjil/ep5/ep5_scenes";
import { SudutGanjilEp6 } from "./projects/educational/sudut-ganjil/ep6/SudutGanjilEp6";
import { SudutGanjilEp6Thumbnail } from "./projects/educational/sudut-ganjil/ep6/SudutGanjilEp6Thumbnail";
import { EP6_TOTAL_FRAMES as SUDUT_GANJIL_EP6_FRAMES } from "./projects/educational/sudut-ganjil/ep6/ep6_scenes";
import { SudutGanjilA1 } from "./projects/educational/sudut-ganjil/a1/SudutGanjilA1";
import { SudutGanjilA1Thumbnail } from "./projects/educational/sudut-ganjil/a1/SudutGanjilA1Thumbnail";
import { A1_TOTAL_FRAMES as SUDUT_GANJIL_A1_FRAMES } from "./projects/educational/sudut-ganjil/a1/a1_scenes";
import { SudutGanjilA2 } from "./projects/educational/sudut-ganjil/a2/SudutGanjilA2";
import { SudutGanjilA2Thumbnail } from "./projects/educational/sudut-ganjil/a2/SudutGanjilA2Thumbnail";
import { A2_TOTAL_FRAMES as SUDUT_GANJIL_A2_FRAMES } from "./projects/educational/sudut-ganjil/a2/a2_scenes";
import { Gaji5JutaNikahGedung } from "./projects/educational/sudut-ganjil/special/Gaji5JutaNikahGedung";
import { Gaji5JutaReksaDana } from "./projects/educational/sudut-ganjil/special/Gaji5JutaReksaDana";
import { Gaji6JutaKreditMobil } from "./projects/educational/sudut-ganjil/special/Gaji6JutaKreditMobil";
import {
  CaraKerjaRiceCooker,
  RICE_COOKER_DURATION_FRAMES,
  RICE_COOKER_FPS,
} from "./projects/educational/rice-cooker/CaraKerjaRiceCooker";
import { SudutGanjilNikahThumbnail } from "./projects/educational/sudut-ganjil/special/SudutGanjilNikahThumbnail";
import { SudutGanjilNabung5TahunThumbnail } from "./projects/educational/sudut-ganjil/special/SudutGanjilNabung5TahunThumbnail";
import { SudutGanjilMobilThumbnail } from "./projects/educational/sudut-ganjil/special/SudutGanjilMobilThumbnail";
import { NIKAH_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/special/nikah_scenes";
import { REKSA_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/special/reksa_dana_scenes";
import { MOBIL_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/special/kredit_mobil_scenes";
import { SudutGanjilShort1, SHORT1_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilShort1";
import { SudutGanjilShort2, SHORT2_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilShort2";
import { SudutGanjilShort3, SHORT3_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilShort3";
import { SudutGanjilEp2Short1, EP2_SHORT1_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp2Short1";
import { SudutGanjilEp2Short2, EP2_SHORT2_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp2Short2";
import { SudutGanjilEp2Short3, EP2_SHORT3_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp2Short3";
import { SudutGanjilEp3Short1, EP3_SHORT1_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp3Short1";
import { SudutGanjilEp3Short2, EP3_SHORT2_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp3Short2";
import { SudutGanjilEp3Short3, EP3_SHORT3_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp3Short3";
import { SudutGanjilEp4Short1, EP4_SHORT1_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp4Short1";
import { SudutGanjilEp4Short2, EP4_SHORT2_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp4Short2";
import { SudutGanjilEp4Short3, EP4_SHORT3_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp4Short3";
import { SudutGanjilEp5Short1, EP5_SHORT1_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp5Short1";
import { SudutGanjilEp5Short2, EP5_SHORT2_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp5Short2";
import { SudutGanjilEp5Short3, EP5_SHORT3_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilEp5Short3";
import { SudutGanjilNikahShort1, NIKAH_SHORT1_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilNikahShort1";
import { SudutGanjilNikahShort2, NIKAH_SHORT2_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilNikahShort2";
import { SudutGanjilNikahShort3, NIKAH_SHORT3_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilNikahShort3";
import { SudutGanjilMobilShort1, MOBIL_SHORT1_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilMobilShort1";
import { SudutGanjilMobilShort2, MOBIL_SHORT2_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilMobilShort2";
import { SudutGanjilMobilShort3, MOBIL_SHORT3_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilMobilShort3";
import { SudutGanjilReksaShort1, REKSA_SHORT1_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilReksaShort1";
import { SudutGanjilReksaShort2, REKSA_SHORT2_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilReksaShort2";
import { SudutGanjilReksaShort3, REKSA_SHORT3_TOTAL_FRAMES } from "./projects/educational/sudut-ganjil/shorts/SudutGanjilReksaShort3";
import { TheQuietLogos, THE_QUIET_LOGOS_TOTAL_FRAMES } from "./projects/motion-graphics/the-quiet-logos/TheQuietLogos";
import { RezaArapClip, REZA_ARAP_CLIP_FRAMES } from "./projects/motion-graphics/reza-arap-clip/RezaArapClip";
import { TrainAndHotMatcha } from "./projects/motion-graphics/hot-matcha/TrainAndHotMatcha";
import { TOTAL_HOT_MATCHA_FRAMES } from "./projects/motion-graphics/hot-matcha/lyricsData";
import { ClaudeAdComposition, TOTAL_CLAUDE_AD_FRAMES } from "./projects/motion-graphics/claude-ad/ClaudeAdComposition";
import { ShowreelComposition, TOTAL_SHOWREEL_FRAMES } from "./projects/motion-graphics/world-class-showreel/ShowreelComposition";
import { BellaCiaoBallSimulation, TOTAL_SIMULATION_FRAMES } from "./projects/visual-experiments/bella-ciao-ball/BellaCiaoBallSimulation";
import { RhythmMotionProfilePic, RhythmMotionCoverBanner } from "./projects/visual-experiments/bella-ciao-ball/RhythmMotionBranding";
import { NeonCrusherASMR, NEON_CRUSHER_TOTAL_FRAMES } from "./projects/visual-experiments/neon-crusher-asmr/NeonCrusherASMR";
import { TrueSquishASMR, TRUE_SQUISH_TOTAL_FRAMES } from "./projects/visual-experiments/neon-crusher-asmr/TrueSquishASMR";
import { ClawBalloonASMR, CLAW_BALLOON_TOTAL_FRAMES } from "./projects/visual-experiments/neon-crusher-asmr/ClawBalloonASMR";
import { EscalatingBallASMR, ESCALATING_BALL_TOTAL_FRAMES } from "./projects/visual-experiments/neon-crusher-asmr/EscalatingBallASMR";
import { HebohColliderASMR, HEBOH_COLLIDER_TOTAL_FRAMES } from "./projects/visual-experiments/neon-crusher-asmr/HebohColliderASMR";
import { MathQuadraticASMR, MATH_QUADRATIC_TOTAL_FRAMES } from "./projects/visual-experiments/neon-crusher-asmr/MathQuadraticASMR";
import { MathCuriosityASMR, MATH_CURIOSITY_TOTAL_FRAMES } from "./projects/visual-experiments/neon-crusher-asmr/MathCuriosityASMR";
import { GaltonBoardASMR, GALTON_BOARD_TOTAL_FRAMES } from "./projects/visual-experiments/neon-crusher-asmr/GaltonBoardASMR";
import { XhsCosplayMaling } from "./projects/motion-graphics/reels-remix/XhsCosplayMaling";
import {
  ElevatorBrakeExplainer,
  TollPhantomJamExplainer,
  AircraftPlugDoorExplainer,
  TrafficLightCycleExplainer,
  AircraftTireExplainer,
  TrainTrackGapExplainer,
  BlackBoxUnderwaterExplainer,
  SubseaCableSharkExplainer,
  ModePesawatExplainer,
  ToiletPesawatExplainer,
  MaskerOksigenExplainer,
  LampuKabinExplainer,
  SayapMelenturExplainer,
  JendelaBulatExplainer,
  CatPutihExplainer,
  LubangJendelaExplainer,
  TurbulensiExplainer,
  KetinggianExplainer,
  BahanBakarExplainer,
  SuaraMesinExplainer,
  KapalBajaExplainer,
  RelKeretaExplainer,
  GedungExplainer,
  JembatanExplainer,
  PetirExplainer,
  MesinMatiExplainer,
  MaskerOksigenRikoExplainer,
  FuelDumpExplainer,
  KursiTegakExplainer,
  PesawatTidakTabrakanExplainer,
  FuelDumpPart2Explainer,
  PesawatMendaratMiringExplainer,
  WingletExplainer,
  ContrailExplainer,
  MakananPesawatExplainer,
  TelingaSakitExplainer,
  JaringMesinJetExplainer,
  RuteMelengkungExplainer,
  TigaTujuhMaxExplainer,
  ModePesawatRikoExplainer,
  ParasutPenumpangExplainer,
  PesawatBisaTerbangExplainer,
  TiraiJendelaExplainer,
  KabinDinginExplainer,
  KopiPesawatExplainer,
  PilotMakanBedaExplainer,
  MejaLipatKotorExplainer,
  KantongKursiKotorExplainer,
  PilotTidurKokpitExplainer,
  SabukVentilasiKotorExplainer,
  PowerbankBagasiExplainer,
  AsbakToiletPesawatExplainer,
  PilotBerjenggotExplainer,
  PintuDaruratSayapExplainer,
  PintuToiletLuarExplainer,
  PetirPesawatExplainer,
  PesawatMiringBelokExplainer,
  Cairan100mlExplainer,
  PilotAlkoholExplainer,
  RollerCoasterExplainer,
  MicrowaveExplainer,
  MobilRingsekExplainer,
  EskalatorExplainer,
  PanciPrestoExplainer,
  NasiSisaExplainer,
  KentangHijauExplainer,
  MesinMatiSpbuExplainer,
  TelurJanganDicuciExplainer,
  SponsCuciPiringExplainer,
  PemutihJanganDicampurExplainer,
  MinyakTerbakarExplainer,
  SikatGigiDekatKlosetExplainer,
  CottonBudExplainer,
  LensaKontakExplainer,
  BanKurangAnginExplainer,
  RemBlongExplainer,
  BlindSpotTrukExplainer,
  RadiatorPanasExplainer,
  AquaplaningExplainer,
  JumperAkiExplainer,
  AnakMobilExplainer,
  GarasiCoExplainer,
  HazardHujanExplainer,
  AirbagDashboardExplainer,
  HeadrestExplainer,
  SabukBelakangExplainer,
} from "./projects/educational/explainer-reels/explainerData";
import { CintaTanpaKataExplainer } from "./projects/educational/video-relate-5/CintaTanpaKataExplainer";
import { GajianCepatHabisExplainer } from "./projects/educational/video-relate-5/GajianCepatHabisExplainer";
import { TemenSaatSusahExplainer } from "./projects/educational/video-relate-5/TemenSaatSusahExplainer";
import { IbuJanganPulangExplainer } from "./projects/educational/video-relate-5/IbuJanganPulangExplainer";
import { HariIniNgapainExplainer } from "./projects/educational/video-relate-5/HariIniNgapainExplainer";
import { CpnsFormasiExplainer } from "./projects/educational/video-cpns-2026/CpnsFormasiExplainer";
import { CpnsPastiExplainer } from "./projects/educational/video-cpns-2026/CpnsPastiExplainer";
import { CpnsAdaExplainer } from "./projects/educational/video-cpns-2026/CpnsAdaExplainer";
import { CpnsHoaksExplainer } from "./projects/educational/video-cpns-2026/CpnsHoaksExplainer";
import { LututMotogpExplainer } from "./projects/educational/video-motogp-lutut/LututMotogpExplainer";
import { Motogp360Explainer } from "./projects/educational/video-motogp-360/Motogp360Explainer";
import { BanSlickExplainer } from "./projects/educational/video-ban-slick/BanSlickExplainer";
import { StandarSampingExplainer } from "./projects/educational/video-standar-samping/StandarSampingExplainer";
import { BanBotakExplainer } from "./projects/educational/video-ban-botak/BanBotakExplainer";
import { CvtMaticExplainer } from "./projects/educational/video-cvt-matic/CvtMaticExplainer";
import { SoalSkdExplainer } from "./projects/educational/video-soal-skd/SoalSkdExplainer";
import { JalanRusakExplainer } from "./projects/educational/video-jalan-rusak/JalanRusakExplainer";
import { LampuRemKetigaExplainer } from "./projects/educational/video-lampu-rem-ketiga/LampuRemKetigaExplainer";
import { TwiBanMobilExplainer } from "./projects/educational/video-twi-ban-mobil/TwiBanMobilExplainer";
import { KnalpotNembakExplainer } from "./projects/educational/video-knalpot-nembak/KnalpotNembakExplainer";
import { MotorBrebetExplainer } from "./projects/educational/video-motor-brebet-hujan/MotorBrebetExplainer";
import { BanSerepExplainer } from "./projects/educational/video-ban-serep/BanSerepExplainer";
import { RemBlongTurunanExplainer } from "./projects/educational/video-rem-blong-turunan/RemBlongTurunanExplainer";
import { BanTubelessKenaPakuExplainer } from "./projects/educational/video-ban-tubeless-kena-paku/BanTubelessKenaPakuExplainer";
// Dipulihkan 2026-11-30: 5 import ini hilang (kemungkinan tertimpa overwrite
// Root.tsx Muse-1), sehingga `npx remotion compositions` crash dengan
// ReferenceError dan render GH run 46411363279 gagal di step plan.
// File komponennya ada di repo; import-nya saja yang hilang.
import {
  TolMiringAntigravityV2,
  TOL_MIRING_V2_FPS,
  TOL_MIRING_V2_FRAMES,
} from "./projects/educational/tol-miring-v2/TolMiringAntigravityV2";
import {
  KaliMalangCeritaTeknik,
  KALIMALANG_CT_FPS,
  KALIMALANG_CT_FRAMES,
} from "./projects/educational/kalimalang-ct/KaliMalangCeritaTeknik";
import {
  SayapMelentur3DPro,
  SAYAP_3D_PRO_FPS,
  SAYAP_3D_PRO_FRAMES,
} from "./projects/educational/sayap-3d-pro/SayapMelentur3DPro";
import {
  StasiunSummarecon3D,
  STASIUN_SUMMARECON_FPS,
  STASIUN_SUMMARECON_FRAMES,
} from "./projects/educational/stasiun-summarecon-3d/StasiunSummarecon3D";
import {
  GoogleRustBatteryNews,
  GOOGLE_RUST_FPS,
  GOOGLE_RUST_FRAMES,
} from "./projects/motion-graphics/google-rust-battery/GoogleRustBatteryNews";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />
      <Folder name="JarvisKeynote">
        <Composition
          id="JarvisOpeningCinematic"
          component={JarvisOpeningCinematic}
          durationInFrames={2700}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JarvisAriaDemo"
          component={JarvisAriaDemo}
          durationInFrames={2700}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalSalesShowcase60s"
          component={JainalSalesShowcase60s}
          durationInFrames={1800}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalSalesShowcase120s"
          component={JainalSalesShowcase120s}
          durationInFrames={3600}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalCustomerDemo60s"
          component={JainalCustomerDemo60s}
          durationInFrames={1800}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalCustomerDemo120s"
          component={JainalCustomerDemo120s}
          durationInFrames={3600}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalOrderTracingDemo60s"
          component={JainalOrderTracingDemo60s}
          durationInFrames={1800}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalOrderTracingDemo120s"
          component={JainalOrderTracingDemo120s}
          durationInFrames={3600}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalSOTracingCardiosoftDemo"
          component={JainalSOTracingCardiosoftDemo}
          durationInFrames={3300}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalSOTracingCardiosoftDemo120s"
          component={JainalSOTracingCardiosoftDemo120s}
          durationInFrames={3600}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JainalActivitySyncDemo60s"
          component={JainalActivitySyncDemo60s}
          durationInFrames={1800}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JarvisSageDemo"
          component={JarvisSageDemo}
          durationInFrames={2400}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JarvisVegaDemo"
          component={JarvisVegaDemo}
          durationInFrames={1997}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="VegaManagementShowcase"
          component={VegaManagementShowcase}
          durationInFrames={1779}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="VegaManagementDeckShowcase"
          component={VegaManagementDeckShowcase}
          durationInFrames={1800}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="JarvisConnectedDemo"
          component={JarvisConnectedDemo}
          durationInFrames={2700}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
      <Folder name="FaktaMasukAkal">
        <Composition
          id="FaktaBumiBerhenti1Detik"
          component={FaktaBumiBerhenti1Detik}
          durationInFrames={1140}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaOksigenHilang5Detik"
          component={FaktaOksigenHilang5Detik}
          durationInFrames={1470}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MandiMalamRematik"
          component={MandiMalamRematik}
          durationInFrames={1530}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaBersin15s"
          component={FaktaBersin15s}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel1Begadang"
          component={FaktaReel1Begadang}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel2AirEs"
          component={FaktaReel2AirEs}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel3Mariana"
          component={FaktaReel3Mariana}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel4Aturan5Detik"
          component={FaktaReel4Aturan5Detik}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel5MatahariPadam"
          component={FaktaReel5MatahariPadam}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel6RefleksKucing"
          component={FaktaReel6RefleksKucing}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel7Petir"
          component={FaktaReel7Petir}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel8BersinTidur"
          component={FaktaReel8BersinTidur}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel9EfekMpemba"
          component={FaktaReel9EfekMpemba}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FaktaReel10PerjalananFoton"
          component={FaktaReel10PerjalananFoton}
          durationInFrames={1800}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="SMP-Annida">
        <Composition
          id="PPDB1-KineticHook"
          component={PPDBKineticHook}
          durationInFrames={645}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PPDB2-PromoUrgency"
          component={PPDBPromoUrgency}
          durationInFrames={630}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PPDB3-InfografikPilar"
          component={PPDBInfografikPilar}
          durationInFrames={570}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PPDBBiayaPromoGelombang1"
          component={PPDBBiayaPromoGelombang1}
          durationInFrames={900}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KenaliKeunggulanSMPAnnida"
          component={KenaliKeunggulanSMPAnnida}
          durationInFrames={900}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PPDBSMPAnnidaFinal"
          component={PPDBSMPAnnidaFinal}
          durationInFrames={900}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PPDBSMPAnnidaDemo"
          component={PPDBSMPAnnidaDemo}
          durationInFrames={900}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PPDBSMPAnnidaPOC"
          component={PPDBSMPAnnidaPOC}
          durationInFrames={120}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="MysteryInvestigation">
        <Composition
          id="MysteryCharacterPreview"
          component={MysteryCharacterPreview}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="CatDrama">
        <Composition
          id="KucingOjolDrama"
          component={KucingOjolDrama}
          durationInFrames={KUCING_OJOL_FRAMES}
          fps={KUCING_OJOL_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="WarkopMeongEp1"
          component={WarkopMeongEp1}
          durationInFrames={WARKOP_EP1_FRAMES}
          fps={WARKOP_EP1_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="WarkopMeongEp1V2"
          component={WarkopMeongEp1V2}
          durationInFrames={1560}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="NcekInvest">
        <Composition
          id="NcekInvestPOV"
          component={NcekInvestPOV}
          durationInFrames={1635}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="GajiHabisPOV"
          component={GajiHabisPOV}
          durationInFrames={GAJI_HABIS_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="SudutGanjil">
        <Composition
          id="SudutGanjilEp1"
          component={SudutGanjilEp1}
          durationInFrames={SUDUT_GANJIL_EP1_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilEp2"
          component={SudutGanjilEp2}
          durationInFrames={SUDUT_GANJIL_EP2_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilEp3"
          component={SudutGanjilEp3}
          durationInFrames={SUDUT_GANJIL_EP3_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilEp4"
          component={SudutGanjilEp4}
          durationInFrames={SUDUT_GANJIL_EP4_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilEp5"
          component={SudutGanjilEp5}
          durationInFrames={SUDUT_GANJIL_EP5_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilEp6"
          component={SudutGanjilEp6}
          durationInFrames={SUDUT_GANJIL_EP6_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="ThumbnailEp6"
          component={SudutGanjilEp6Thumbnail}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilA1"
          component={SudutGanjilA1}
          durationInFrames={SUDUT_GANJIL_A1_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="ThumbnailA1"
          component={SudutGanjilA1Thumbnail}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilA2"
          component={SudutGanjilA2}
          durationInFrames={SUDUT_GANJIL_A2_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="ThumbnailA2"
          component={SudutGanjilA2Thumbnail}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilNikahGedung"
          component={Gaji5JutaNikahGedung}
          durationInFrames={NIKAH_TOTAL_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="ThumbnailNikahGedung"
          component={SudutGanjilNikahThumbnail}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="ThumbnailNabung5Tahun"
          component={SudutGanjilNabung5TahunThumbnail}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="ThumbnailKreditMobil"
          component={SudutGanjilMobilThumbnail}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilReksaDana"
          component={Gaji5JutaReksaDana}
          durationInFrames={REKSA_TOTAL_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilKreditMobil"
          component={Gaji6JutaKreditMobil}
          durationInFrames={MOBIL_TOTAL_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SudutGanjilShort1"
          component={SudutGanjilShort1}
          durationInFrames={SHORT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilShort2"
          component={SudutGanjilShort2}
          durationInFrames={SHORT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilShort3"
          component={SudutGanjilShort3}
          durationInFrames={SHORT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp2Short1"
          component={SudutGanjilEp2Short1}
          durationInFrames={EP2_SHORT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp2Short2"
          component={SudutGanjilEp2Short2}
          durationInFrames={EP2_SHORT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp2Short3"
          component={SudutGanjilEp2Short3}
          durationInFrames={EP2_SHORT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp3Short1"
          component={SudutGanjilEp3Short1}
          durationInFrames={EP3_SHORT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp3Short2"
          component={SudutGanjilEp3Short2}
          durationInFrames={EP3_SHORT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp3Short3"
          component={SudutGanjilEp3Short3}
          durationInFrames={EP3_SHORT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp4Short1"
          component={SudutGanjilEp4Short1}
          durationInFrames={EP4_SHORT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp4Short2"
          component={SudutGanjilEp4Short2}
          durationInFrames={EP4_SHORT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp4Short3"
          component={SudutGanjilEp4Short3}
          durationInFrames={EP4_SHORT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp5Short1"
          component={SudutGanjilEp5Short1}
          durationInFrames={EP5_SHORT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp5Short2"
          component={SudutGanjilEp5Short2}
          durationInFrames={EP5_SHORT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilEp5Short3"
          component={SudutGanjilEp5Short3}
          durationInFrames={EP5_SHORT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilNikahShort1"
          component={SudutGanjilNikahShort1}
          durationInFrames={NIKAH_SHORT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilNikahShort2"
          component={SudutGanjilNikahShort2}
          durationInFrames={NIKAH_SHORT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilNikahShort3"
          component={SudutGanjilNikahShort3}
          durationInFrames={NIKAH_SHORT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilMobilShort1"
          component={SudutGanjilMobilShort1}
          durationInFrames={MOBIL_SHORT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilMobilShort2"
          component={SudutGanjilMobilShort2}
          durationInFrames={MOBIL_SHORT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilMobilShort3"
          component={SudutGanjilMobilShort3}
          durationInFrames={MOBIL_SHORT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilReksaShort1"
          component={SudutGanjilReksaShort1}
          durationInFrames={REKSA_SHORT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilReksaShort2"
          component={SudutGanjilReksaShort2}
          durationInFrames={REKSA_SHORT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SudutGanjilReksaShort3"
          component={SudutGanjilReksaShort3}
          durationInFrames={REKSA_SHORT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="StreamHighlights">
        <Composition
          id="RezaArapClip"
          component={RezaArapClip}
          durationInFrames={REZA_ARAP_CLIP_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="AestheticEdits">
        <Composition
          id="TrainAndHotMatcha"
          component={TrainAndHotMatcha}
          durationInFrames={TOTAL_HOT_MATCHA_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ClaudeAd"
          component={ClaudeAdComposition}
          durationInFrames={TOTAL_CLAUDE_AD_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="WorldClassShowreel"
          component={ShowreelComposition}
          durationInFrames={TOTAL_SHOWREEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="TheQuietSeries">
        <Composition
          id="TheQuietLogos"
          component={TheQuietLogos}
          durationInFrames={THE_QUIET_LOGOS_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="ReelsRemix">
        <Composition
          id="XhsCosplayMaling"
          component={XhsCosplayMaling}
          durationInFrames={286}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="VisualExperiments">
        <Composition
          id="GaltonBoardASMR"
          component={GaltonBoardASMR}
          durationInFrames={GALTON_BOARD_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MathCuriosityASMR"
          component={MathCuriosityASMR}
          durationInFrames={MATH_CURIOSITY_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MathQuadraticASMR"
          component={MathQuadraticASMR}
          durationInFrames={MATH_QUADRATIC_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="HebohColliderASMR"
          component={HebohColliderASMR}
          durationInFrames={HEBOH_COLLIDER_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="EscalatingBallASMR"
          component={EscalatingBallASMR}
          durationInFrames={ESCALATING_BALL_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ClawBalloonASMR"
          component={ClawBalloonASMR}
          durationInFrames={CLAW_BALLOON_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TrueSquishASMR"
          component={TrueSquishASMR}
          durationInFrames={TRUE_SQUISH_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="NeonCrusherASMR"
          component={NeonCrusherASMR}
          durationInFrames={NEON_CRUSHER_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BellaCiaoBallSimulation"
          component={BellaCiaoBallSimulation}
          durationInFrames={TOTAL_SIMULATION_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="RhythmMotionProfilePic"
          component={RhythmMotionProfilePic}
          durationInFrames={1}
          fps={30}
          width={1080}
          height={1080}
        />
        <Composition
          id="RhythmMotionCoverBanner"
          component={RhythmMotionCoverBanner}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>

      <Folder name="BedahBenda">
        <Composition
          id="CaraKerjaRiceCooker"
          component={CaraKerjaRiceCooker}
          durationInFrames={RICE_COOKER_DURATION_FRAMES}
          fps={RICE_COOKER_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="ElevatorBrakeExplainer"
          component={ElevatorBrakeExplainer}
          durationInFrames={1560}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TollPhantomJamExplainer"
          component={TollPhantomJamExplainer}
          durationInFrames={1440}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="AircraftPlugDoorExplainer"
          component={AircraftPlugDoorExplainer}
          durationInFrames={2430}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TrafficLightCycleExplainer"
          component={TrafficLightCycleExplainer}
          durationInFrames={2355}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="AircraftTireExplainer"
          component={AircraftTireExplainer}
          durationInFrames={1545}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TrainTrackGapExplainer"
          component={TrainTrackGapExplainer}
          durationInFrames={1470}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BlackBoxUnderwaterExplainer"
          component={BlackBoxUnderwaterExplainer}
          durationInFrames={1506}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SubseaCableSharkExplainer"
          component={SubseaCableSharkExplainer}
          durationInFrames={1551}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ModePesawatExplainer"
          component={ModePesawatExplainer}
          durationInFrames={1770}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ToiletPesawatExplainer"
          component={ToiletPesawatExplainer}
          durationInFrames={1770}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MaskerOksigenExplainer"
          component={MaskerOksigenExplainer}
          durationInFrames={1695}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="LampuKabinExplainer"
          component={LampuKabinExplainer}
          durationInFrames={1485}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SayapMelenturExplainer"
          component={SayapMelenturExplainer}
          durationInFrames={1500}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JendelaBulatExplainer"
          component={JendelaBulatExplainer}
          durationInFrames={1706}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="CatPutihExplainer"
          component={CatPutihExplainer}
          durationInFrames={1695}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="LubangJendelaExplainer"
          component={LubangJendelaExplainer}
          durationInFrames={1545}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TurbulensiExplainer"
          component={TurbulensiExplainer}
          durationInFrames={1650}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KetinggianExplainer"
          component={KetinggianExplainer}
          durationInFrames={1566}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BahanBakarExplainer"
          component={BahanBakarExplainer}
          durationInFrames={1977}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SuaraMesinExplainer"
          component={SuaraMesinExplainer}
          durationInFrames={1710}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KapalBajaExplainer"
          component={KapalBajaExplainer}
          durationInFrames={1932}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="RelKeretaExplainer"
          component={RelKeretaExplainer}
          durationInFrames={2040}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="GedungExplainer"
          component={GedungExplainer}
          durationInFrames={1845}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JembatanExplainer"
          component={JembatanExplainer}
          durationInFrames={2154}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PetirExplainer"
          component={PetirExplainer}
          durationInFrames={1632}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MesinMatiExplainer"
          component={MesinMatiExplainer}
          durationInFrames={2187}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MaskerOksigenRikoExplainer"
          component={MaskerOksigenRikoExplainer}
          durationInFrames={1980}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FuelDumpExplainer"
          component={FuelDumpExplainer}
          durationInFrames={2209}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KursiTegakExplainer"
          component={KursiTegakExplainer}
          durationInFrames={1783}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PesawatTidakTabrakanExplainer"
          component={PesawatTidakTabrakanExplainer}
          durationInFrames={1840}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="FuelDumpPart2Explainer"
          component={FuelDumpPart2Explainer}
          durationInFrames={2120}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PesawatMendaratMiringExplainer"
          component={PesawatMendaratMiringExplainer}
          durationInFrames={1644}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="WingletExplainer"
          component={WingletExplainer}
          durationInFrames={1559}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ContrailExplainer"
          component={ContrailExplainer}
          durationInFrames={1847}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MakananPesawatExplainer"
          component={MakananPesawatExplainer}
          durationInFrames={1708}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TelingaSakitExplainer"
          component={TelingaSakitExplainer}
          durationInFrames={1555}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JaringMesinJetExplainer"
          component={JaringMesinJetExplainer}
          durationInFrames={2066}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="RuteMelengkungExplainer"
          component={RuteMelengkungExplainer}
          durationInFrames={1667}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TigaTujuhMaxExplainer"
          component={TigaTujuhMaxExplainer}
          durationInFrames={2247}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ModePesawatRikoExplainer"
          component={ModePesawatRikoExplainer}
          durationInFrames={1908}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="ParasutPenumpangExplainer"
          component={ParasutPenumpangExplainer}
          durationInFrames={2124}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PesawatBisaTerbangExplainer"
          component={PesawatBisaTerbangExplainer}
          durationInFrames={1709}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TiraiJendelaExplainer"
          component={TiraiJendelaExplainer}
          durationInFrames={1869}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KabinDinginExplainer"
          component={KabinDinginExplainer}
          durationInFrames={1878}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KopiPesawatExplainer"
          component={KopiPesawatExplainer}
          durationInFrames={1689}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PilotMakanBedaExplainer"
          component={PilotMakanBedaExplainer}
          durationInFrames={1831}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MejaLipatKotorExplainer"
          component={MejaLipatKotorExplainer}
          durationInFrames={1982}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KantongKursiKotorExplainer"
          component={KantongKursiKotorExplainer}
          durationInFrames={1668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PilotTidurKokpitExplainer"
          component={PilotTidurKokpitExplainer}
          durationInFrames={1970}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SabukVentilasiKotorExplainer"
          component={SabukVentilasiKotorExplainer}
          durationInFrames={1901}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PowerbankBagasiExplainer"
          component={PowerbankBagasiExplainer}
          durationInFrames={1752}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="AsbakToiletPesawatExplainer"
          component={AsbakToiletPesawatExplainer}
          durationInFrames={1761}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PilotBerjenggotExplainer"
          component={PilotBerjenggotExplainer}
          durationInFrames={1630}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PintuDaruratSayapExplainer"
          component={PintuDaruratSayapExplainer}
          durationInFrames={1813}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PintuToiletLuarExplainer"
          component={PintuToiletLuarExplainer}
          durationInFrames={1591}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PetirPesawatExplainer"
          component={PetirPesawatExplainer}
          durationInFrames={1893}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PesawatMiringBelokExplainer"
          component={PesawatMiringBelokExplainer}
          durationInFrames={1605}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="RollerCoasterExplainer"
          component={RollerCoasterExplainer}
          durationInFrames={1710}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MicrowaveExplainer"
          component={MicrowaveExplainer}
          durationInFrames={1921}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MobilRingsekExplainer"
          component={MobilRingsekExplainer}
          durationInFrames={1677}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="EskalatorExplainer"
          component={EskalatorExplainer}
          durationInFrames={1784}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PanciPrestoExplainer"
          component={PanciPrestoExplainer}
          durationInFrames={1601}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="NasiSisaExplainer"
          component={NasiSisaExplainer}
          durationInFrames={1760}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KentangHijauExplainer"
          component={KentangHijauExplainer}
          durationInFrames={1876}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MesinMatiSpbuExplainer"
          component={MesinMatiSpbuExplainer}
          durationInFrames={1529}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TelurJanganDicuciExplainer"
          component={TelurJanganDicuciExplainer}
          durationInFrames={1516}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SponsCuciPiringExplainer"
          component={SponsCuciPiringExplainer}
          durationInFrames={1495}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PemutihJanganDicampurExplainer"
          component={PemutihJanganDicampurExplainer}
          durationInFrames={1722}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MinyakTerbakarExplainer"
          component={MinyakTerbakarExplainer}
          durationInFrames={1507}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SikatGigiDekatKlosetExplainer"
          component={SikatGigiDekatKlosetExplainer}
          durationInFrames={1562}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="CottonBudExplainer"
          component={CottonBudExplainer}
          durationInFrames={1512}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="LensaKontakExplainer"
          component={LensaKontakExplainer}
          durationInFrames={1762}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BanKurangAnginExplainer"
          component={BanKurangAnginExplainer}
          durationInFrames={1471}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="RemBlongExplainer"
          component={RemBlongExplainer}
          durationInFrames={1608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BlindSpotTrukExplainer"
          component={BlindSpotTrukExplainer}
          durationInFrames={1438}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="RadiatorPanasExplainer"
          component={RadiatorPanasExplainer}
          durationInFrames={1494}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="AquaplaningExplainer"
          component={AquaplaningExplainer}
          durationInFrames={1696}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JumperAkiExplainer"
          component={JumperAkiExplainer}
          durationInFrames={1388}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="AnakMobilExplainer"
          component={AnakMobilExplainer}
          durationInFrames={1557}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="GarasiCoExplainer"
          component={GarasiCoExplainer}
          durationInFrames={1556}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="HazardHujanExplainer"
          component={HazardHujanExplainer}
          durationInFrames={1571}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="AirbagDashboardExplainer"
          component={AirbagDashboardExplainer}
          durationInFrames={1595}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="HeadrestExplainer"
          component={HeadrestExplainer}
          durationInFrames={1617}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SabukBelakangExplainer"
          component={SabukBelakangExplainer}
          durationInFrames={1494}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Cairan100mlExplainer"
          component={Cairan100mlExplainer}
          durationInFrames={1913}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PilotAlkoholExplainer"
          component={PilotAlkoholExplainer}
          durationInFrames={1898}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="CpnsAdaExplainer"
          component={CpnsAdaExplainer}
          durationInFrames={1732}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="CpnsHoaksExplainer"
          component={CpnsHoaksExplainer}
          durationInFrames={1392}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="LututMotogpExplainer"
          component={LututMotogpExplainer}
          durationInFrames={1190}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Motogp360Explainer"
          component={Motogp360Explainer}
          durationInFrames={1365}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BanSlickExplainer"
          component={BanSlickExplainer}
          durationInFrames={1272}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="StandarSampingExplainer"
          component={StandarSampingExplainer}
          durationInFrames={1346}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BanBotakExplainer"
          component={BanBotakExplainer}
          durationInFrames={1544}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="CvtMaticExplainer"
          component={CvtMaticExplainer}
          durationInFrames={1339}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SoalSkdExplainer"
          component={SoalSkdExplainer}
          durationInFrames={1552}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JalanRusakExplainer"
          component={JalanRusakExplainer}
          durationInFrames={1684}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="LampuRemKetigaExplainer"
          component={LampuRemKetigaExplainer}
          durationInFrames={1666}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TwiBanMobilExplainer"
          component={TwiBanMobilExplainer}
          durationInFrames={1452}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KnalpotNembakExplainer"
          component={KnalpotNembakExplainer}
          durationInFrames={1433}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="MotorBrebetExplainer"
          component={MotorBrebetExplainer}
          durationInFrames={1617}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BanSerepExplainer"
          component={BanSerepExplainer}
          durationInFrames={1633}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="RemBlongTurunanExplainer"
          component={RemBlongTurunanExplainer}
          durationInFrames={1650}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="BanTubelessKenaPakuExplainer"
          component={BanTubelessKenaPakuExplainer}
          durationInFrames={1449}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="TolMiringAntigravityV2"
          component={TolMiringAntigravityV2}
          durationInFrames={TOL_MIRING_V2_FRAMES}
          fps={TOL_MIRING_V2_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="KaliMalangCeritaTeknik"
          component={KaliMalangCeritaTeknik}
          durationInFrames={KALIMALANG_CT_FRAMES}
          fps={KALIMALANG_CT_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SayapMelentur3DPro"
          component={SayapMelentur3DPro}
          durationInFrames={SAYAP_3D_PRO_FRAMES}
          fps={SAYAP_3D_PRO_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="StasiunSummarecon3D"
          component={StasiunSummarecon3D}
          durationInFrames={STASIUN_SUMMARECON_FRAMES}
          fps={STASIUN_SUMMARECON_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="GoogleRustBatteryNews"
          component={GoogleRustBatteryNews}
          durationInFrames={GOOGLE_RUST_FRAMES}
          fps={GOOGLE_RUST_FPS}
          width={1080}
          height={1920}
        />
      </Folder>

    </>
  );
};
