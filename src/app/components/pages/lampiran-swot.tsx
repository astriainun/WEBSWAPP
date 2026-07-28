import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  TrendingUp,
  TrendingDown,
  Lightbulb,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Recycle,
  Target,
  FileText,
  ArrowLeft,
  Sliders,
  CheckCircle,
  FileCheck,
  RefreshCw,
  Layout,
  BookOpen,
  MessageSquare,
  Award,
  Download,
  Users,
  Code2,
  Rocket,
  Cpu,
  Layers,
  LucideIcon,
} from "lucide-react";
import { useNavTheme } from "../../nav-theme-context";

type SwotKey = "strength" | "weakness" | "opportunity" | "threat";

interface SwotItem {
  text: string;
  detail: string;
}

interface SwotSection {
  key: SwotKey;
  label: string;
  singkatan: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  border: string;
  badgeBg: string;
  emoji: string;
  items: SwotItem[];
}

const swotData: SwotSection[] = [
  {
    key: "strength",
    label: "Kekuatan",
    singkatan: "S — Strengths",
    icon: TrendingUp,
    color: "#16a34a",
    bg: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
    border: "#bbf7d0",
    badgeBg: "#dcfce7",
    emoji: "💪",
    items: [
      {
        text: "Pendekatan Gamifikasi yang Menarik",
        detail:
          "WEBSWAP mengintegrasikan unsur permainan (poin XP, lencana, papan skor, level) ke dalam proses belajar sehingga meningkatkan motivasi intrinsik siswa kelas 5 SD.",
      },
      {
        text: "Maskot Karakter yang Beridentitas Lokal",
        detail:
          "Tiga maskot (SOWIE, PILA, PIKO) dirancang dengan konteks budaya lokal — PILA berhijab, PIKO bertopi merah — membuat siswa lebih mudah berelasi dan terlibat.",
      },
      {
        text: "Konten Beragam & Multimoda",
        detail:
          "Tersedia mini-game (Balap Pemilah, Hujan Sampah, Detektif Taman, TTS), kuis HOTS, bacaan Karakter Peduli Lingkungan, tugas siswa, dan forum diskusi dalam satu platform.",
      },
      {
        text: "Desain Responsif Desktop & Mobile",
        detail:
          "Tampilan dioptimalkan untuk layar 1440px (desktop) maupun 393px (mobile), memastikan aksesibilitas dari berbagai perangkat yang tersedia di sekolah.",
      },
      {
        text: "Didukung Penelitian Akademik (Skripsi)",
        detail:
          "Dikembangkan sebagai bagian dari penelitian PGSD UPI dengan supervisi dosen pembimbing, memberikan landasan pedagogik yang kuat pada konten dan alur belajar.",
      },
      {
        text: "Sistem Penilaian Autentik (Soal Awal & Akhir)",
        detail:
          "Modul Asesmen memungkinkan guru memantau perkembangan sikap peduli lingkungan siswa secara terukur sebelum dan sesudah menggunakan media.",
      },
    ],
  },
  {
    key: "weakness",
    label: "Kelemahan",
    singkatan: "W — Weaknesses",
    icon: TrendingDown,
    color: "#dc2626",
    bg: "linear-gradient(135deg,#fff1f2,#ffe4e6)",
    border: "#fecaca",
    badgeBg: "#ffe4e6",
    emoji: "⚠️",
    items: [
      {
        text: "Ketergantungan pada Koneksi Internet",
        detail:
          "Platform berbasis web memerlukan koneksi internet yang stabil. Di daerah dengan infrastruktur digital terbatas seperti sebagian wilayah Cileunyi, hal ini dapat menjadi hambatan akses.",
      },
      {
        text: "Cakupan Konten Masih Terbatas",
        detail:
          "Saat ini konten difokuskan pada topik pemilahan sampah untuk kelas 5 SD. Belum mencakup tema lingkungan hidup yang lebih luas (air, udara, keanekaragaman hayati).",
      },
      {
        text: "Tidak Ada Mode Offline",
        detail:
          "Tidak tersedia versi unduhan atau PWA offline, sehingga siswa tidak dapat mengakses materi saat perangkat tidak terhubung ke jaringan.",
      },
      {
        text: "Manajemen Kelas Masih Manual",
        detail:
          "Guru belum memiliki dashboard khusus untuk mengelola sesi kelas, menetapkan tugas, atau mengekspor laporan kemajuan secara otomatis.",
      },
      {
        text: "Belum Ada Dukungan Multi-Bahasa",
        detail:
          "Platform hanya tersedia dalam Bahasa Indonesia. Potensi adopsi di wilayah dengan bahasa daerah dominan atau sekolah internasional belum terpenuhi.",
      },
    ],
  },
  {
    key: "opportunity",
    label: "Peluang",
    singkatan: "O — Opportunities",
    icon: Lightbulb,
    color: "#d97706",
    bg: "linear-gradient(135deg,#fffbeb,#fef3c7)",
    border: "#fde68a",
    badgeBg: "#fef3c7",
    emoji: "🌟",
    items: [
      {
        text: "Meningkatnya Urgensi Pendidikan Lingkungan",
        detail:
          "Isu perubahan iklim, krisis sampah, dan target SDGs 2030 mendorong pemerintah dan sekolah untuk semakin memprioritaskan pendidikan lingkungan hidup di kurikulum Merdeka.",
      },
      {
        text: "Ekspansi ke Sekolah Lain se-Kabupaten Bandung",
        detail:
          "Model yang telah diuji di SDN Mekarbiru dapat direplikasi ke sekolah-sekolah lain dengan adopsi konten lokal, membuka peluang kemitraan dinas pendidikan.",
      },
      {
        text: "Integrasi Kurikulum Merdeka (P5)",
        detail:
          "WEBSWAP sangat relevan dengan tema Proyek Penguatan Profil Pelajar Pancasila (P5) 'Gaya Hidup Berkelanjutan', menjadikannya alat bantu P5 yang siap pakai.",
      },
      {
        text: "Peluang Kolaborasi dengan Komunitas & NGO",
        detail:
          "Organisasi seperti Gerakan Indonesia Diet Kantong Plastik atau program Bank Sampah dapat menjadi mitra konten dan distribusi platform.",
      },
      {
        text: "Potensi Pengembangan Versi Native App",
        detail:
          "Konversi ke aplikasi Android/iOS dapat menjangkau lebih banyak siswa, terutama dengan dukungan program digitalisasi sekolah dari Kemendikbudristek.",
      },
    ],
  },
  {
    key: "threat",
    label: "Ancaman",
    singkatan: "T — Threats",
    icon: AlertTriangle,
    color: "#7c3aed",
    bg: "linear-gradient(135deg,#faf5ff,#ede9fe)",
    border: "#ddd6fe",
    badgeBg: "#ede9fe",
    emoji: "🛡️",
    items: [
      {
        text: "Persaingan Platform Edukasi Digital",
        detail:
          "Platform seperti Quizizz, Wordwall, Kahoot!, dan Canva menawarkan fitur serupa dengan ekosistem pengguna yang lebih besar dan pembaruan konten yang cepat.",
      },
      {
        text: "Kesenjangan Digital Antar Sekolah",
        detail:
          "Tidak semua sekolah mitra memiliki laboratorium komputer atau perangkat yang memadai. Disparitas infrastruktur digital menjadi hambatan adopsi yang merata.",
      },
      {
        text: "Risiko Keberlanjutan Pasca-Penelitian",
        detail:
          "Setelah penelitian skripsi selesai, keberlanjutan pemeliharaan, pembaruan konten, dan dukungan teknis platform perlu dijamin agar tidak berhenti berkembang.",
      },
      {
        text: "Perubahan Kebijakan Kurikulum",
        detail:
          "Revisi mendadak pada kurikulum nasional atau kebijakan penggunaan teknologi di sekolah dapat mempengaruhi relevansi dan legalitas penggunaan platform.",
      },
    ],
  },
];

interface ValidationItem {
  id: number;
  aspek: string;
  butir: string;
  skor: number;
  catatan: string;
}

const initialMateriItems: ValidationItem[] = [
  {
    id: 1,
    aspek: "A. Kesesuaian materi dengan capaian pembelajaran",
    butir:
      "a. Kesesuaian materi pada menu Misi dan Beranda dengan capaian pembelajaran IPAS terkait gaya hidup berkelanjutan.",
    skor: 5,
    catatan: "",
  },
  {
    id: 2,
    aspek: "A. Kesesuaian materi dengan capaian pembelajaran",
    butir:
      "b. Materi pemilahan sampah yang disajikan lengkap, mendalam, dan tepat berdasarkan capaian pembelajaran siswa kelas 5 SD.",
    skor: 5,
    catatan: "",
  },
  {
    id: 3,
    aspek: "A. Kesesuaian materi dengan capaian pembelajaran",
    butir:
      "c. Kesesuaian narasi percakapan maskot (SOWIE, PILA, PIKO) dengan materi edukasi lingkungan.",
    skor: 5,
    catatan: "",
  },
  {
    id: 4,
    aspek: "B. Keakuratan Materi",
    butir:
      "a. Keakuratan konsep klasifikasi jenis sampah (Organik, Anorganik, dan B3) yang disajikan dalam simulasi interaktif.",
    skor: 5,
    catatan: "",
  },
  {
    id: 5,
    aspek: "B. Keakuratan Materi",
    butir:
      "b. Keakuratan visualisasi aset gambar dan ilustrasi item sampah yang disajikan pada antarmuka aplikasi.",
    skor: 5,
    catatan: "",
  },
  {
    id: 6,
    aspek: "C. Kemutakhiran Materi",
    butir:
      "a. Konsep pengelolaan sampah yang disajikan relevan dan memiliki keterkaitan dengan aksi nyata kehidupan sehari-hari murid.",
    skor: 5,
    catatan: "",
  },
  {
    id: 7,
    aspek: "D. Mendorong Keingintahuan",
    butir:
      "a. Mendorong rasa ingin tahu murid melalui penyelesaian kuis berjenjang dan perolehan poin/lencana pada Leaderboard.",
    skor: 5,
    catatan: "",
  },
  {
    id: 8,
    aspek: "D. Mendorong Keingintahuan",
    butir:
      "b. Menciptakan iklim diskusi interaktif dan rasa ingin bertanya murid melalui fasilitas Ruang Diskusi (Research Hub).",
    skor: 5,
    catatan: "",
  },
  {
    id: 9,
    aspek: "A. Teknik penyajian",
    butir:
      "a. Keruntutan penyajian konsep melalui modul interaktif, misi simulasi pemilahan sampah, dan kuis berjenjang untuk memudahkan pemahaman murid.",
    skor: 5,
    catatan: "",
  },
  {
    id: 10,
    aspek: "A. Teknik penyajian",
    butir:
      "b. Kejelasan navigasi antar tab (Beranda, Misi, Leaderboard, Profil Saya) dan alur cerita petualangan maskot SOWIE yang mendukung pemahaman materi gaya hidup berkelanjutan.",
    skor: 5,
    catatan: "",
  },
  {
    id: 11,
    aspek: "B. Pendukung penyajian",
    butir:
      "a. Ketersediaan menu navigasi utama, Profil Saya dan kustomisasi avatar visual.",
    skor: 5,
    catatan: "",
  },
  {
    id: 12,
    aspek: "B. Pendukung penyajian",
    butir:
      "b. Fungsionalitas tab Rapor Siswa & Riwayat Aktivitas belajar peserta didik.",
    skor: 5,
    catatan: "",
  },
  {
    id: 13,
    aspek: "B. Pendukung penyajian",
    butir:
      "c. Ketersediaan Papan Skor (Leaderboard) dinamis sebagai bentuk apresiasi prestasi.",
    skor: 5,
    catatan: "",
  },
  {
    id: 14,
    aspek: "B. Pendukung penyajian",
    butir: "d. Ketersediaan fasilitas Ruang Diskusi interaktif (Research Hub).",
    skor: 5,
    catatan: "",
  },
  {
    id: 15,
    aspek: "B. Pendukung penyajian",
    butir: "e. Kelengkapan fitur rekapitulasi pada panel Administrasi Guru.",
    skor: 5,
    catatan: "",
  },
  {
    id: 16,
    aspek: "C. Penyajian pembelajaran",
    butir:
      "a. Melibatkan peserta didik dalam pengalaman belajar yang konkret melalui simulasi interaktif drag-and-drop pemilahan sampah (Organik, Anorganik, B3) untuk memudahkan pemahaman materi.",
    skor: 5,
    catatan: "",
  },
  {
    id: 17,
    aspek: "C. Penyajian pembelajaran",
    butir:
      "b. Mendorong peserta didik untuk belajar secara aktif dan mandiri melalui penyelesaian Misi kuis, unggah tugas dokumentasi aksi nyata di Unggah Galeri Karya, dan eksplorasi Beranda.",
    skor: 5,
    catatan: "",
  },
];

const initialMediaItems: ValidationItem[] = [
  {
    id: 1,
    aspek: "A. Ukuran media",
    butir:
      "a. Kesesuaian rasio aspek tampilan media simulasi WEBSWAP dengan standar resolusi layar perangkat (seluler dan desktop) secara responsif.",
    skor: 5,
    catatan:
      "Sangat responsif dan presisi pada gawai seluler maupun laptop/PC.",
  },
  {
    id: 2,
    aspek: "B. Desain landing page & tampilan awal",
    butir:
      "a. Desain tampilan awal (landing page) yang menarik dengan visual maskot SOWIE yang memikat perhatian siswa.",
    skor: 5,
    catatan:
      "Tampilan depan sangat interaktif, informatif, dan mengundang perhatian anak-anak.",
  },
  {
    id: 3,
    aspek: "B. Desain landing page & tampilan awal",
    butir:
      "b. Ilustrasi landing page selaras dengan tema karakter peduli lingkungan dan materi pembelajaran.",
    skor: 5,
    catatan:
      "Ilustrasinya sangat jernih dan relevan dengan materi gaya hidup berkelanjutan.",
  },
  {
    id: 4,
    aspek: "B. Desain landing page & tampilan awal",
    butir:
      "c. Ketepatan pemilihan jenis huruf (typography) pada halaman awal yang menarik, rapi, dan mudah dibaca oleh siswa.",
    skor: 5,
    catatan: "Sangat mudah dibaca dengan ukuran font yang dinamis.",
  },
  {
    id: 5,
    aspek: "B. Desain landing page & tampilan awal",
    butir:
      "d. Keseimbangan tata letak (layout) teks menu, widget audio vinyl, dan visual latar belakang landing page.",
    skor: 5,
    catatan: "Harmoni tata letak sangat seimbang dan proporsional.",
  },
  {
    id: 6,
    aspek: "C. Desain isi & antarmuka fitur WEBSWAP",
    butir:
      "a. Ilustrasi elemen grafis, kustomisasi avatar, dan ikon tombol navigasi tab yang menarik.",
    skor: 5,
    catatan: "Ikon navigasi sangat intuitif bagi siswa.",
  },
  {
    id: 7,
    aspek: "C. Desain isi & antarmuka fitur WEBSWAP",
    butir:
      "b. Kesesuaian ilustrasi visual di menu Misi kuis dengan dialog bimbingan maskot SOWIE dan topik pengelolaan sampah.",
    skor: 5,
    catatan: "Dialog maskot terintegrasi sempurna dengan soal kuis.",
  },
  {
    id: 8,
    aspek: "C. Desain isi & antarmuka fitur WEBSWAP",
    butir:
      "c. Kualitas visual, kejelasan resolusi gambar ikon, dan kehalusan animasi transisi halaman yang baik.",
    skor: 5,
    catatan: "Animasi perpindahan tab sangat mulus tanpa distorsi visual.",
  },
  {
    id: 9,
    aspek: "C. Desain isi & antarmuka fitur WEBSWAP",
    butir:
      "d. Kemenarikan dan keharmonisan perpaduan warna UI (palet ramah lingkungan) di seluruh tab (Beranda, Misi, Leaderboard, Galeri Karya).",
    skor: 5,
    catatan:
      "Warna hijau/emerald yang menyejukkan mata dan meningkatkan fokus belajar.",
  },
  {
    id: 10,
    aspek: "C. Desain isi & antarmuka fitur WEBSWAP",
    butir:
      "e. Ketepatan pemilihan ukuran dan jenis huruf pada teks materi, panduan kuis, serta pesan interaktif.",
    skor: 5,
    catatan: "Font yang proporsional memudahkan pengerjaan asesmen.",
  },
  {
    id: 11,
    aspek: "C. Desain isi & antarmuka fitur WEBSWAP",
    butir:
      "f. Keseimbangan tata letak (layout) container kuis, kolom diskusi, dan visualisasi papan skor.",
    skor: 5,
    catatan: "Tata letak sangat rapi dan ergonomis.",
  },
  {
    id: 12,
    aspek: "C. Desain isi & antarmuka fitur WEBSWAP",
    butir:
      "g. Karakter maskot (SOWIE dkk) merepresentasikan keragaman gender dan inklusivitas (tidak bias gender).",
    skor: 5,
    catatan: "Visualisasi maskot sangat netral dan mendidik.",
  },
  {
    id: 13,
    aspek: "D. Kebergunaan media WEBSWAP",
    butir:
      "a. Mempermudah proses pembelajaran interaktif mandiri siswa kelas V SD.",
    skor: 5,
    catatan: "Sangat mempermudah pembelajaran mandiri di sekolah maupun rumah.",
  },
  {
    id: 14,
    aspek: "D. Kebergunaan media WEBSWAP",
    butir:
      "b. Membantu guru dalam menyajikan simulasi pembelajaran pengelolaan sampah secara visual.",
    skor: 5,
    catatan: "Guru mendapatkan alat bantu ajar modern yang aplikatif.",
  },
  {
    id: 15,
    aspek: "D. Kebergunaan media WEBSWAP",
    butir:
      "c. Mempermudah siswa dalam memahami materi pengenalan jenis-jenis sampah dan tindakan nyata peduli lingkungan.",
    skor: 5,
    catatan:
      "Murid dapat meresapi ilmu secara asyik melalui simulasi interaktif.",
  },
  {
    id: 16,
    aspek: "D. Kebergunaan media WEBSWAP",
    butir:
      "d. Media WEBSWAP mudah diakses secara praktis melalui browser kapan saja dan di mana saja.",
    skor: 5,
    catatan: "Sangat fleksibel diakses dari gawai ataupun komputer.",
  },
];

const initialBahasaItems: ValidationItem[] = [
  {
    id: 1,
    aspek: "A. Lugas",
    butir:
      "Ketepatan struktur kalimat pada penyampaian teks materi Karakter Peduli Lingkungan dan deskripsi petunjuk aktivitas di platform WEBSWAP.",
    skor: 5,
    catatan: "",
  },
  {
    id: 2,
    aspek: "A. Lugas",
    butir:
      "Keefektifan kalimat dalam penjelasan skenario misi pencarian sampah, aturan kuis, dan instruksi permainan pada Zona Bermain (Eco Sort).",
    skor: 5,
    catatan: "",
  },
  {
    id: 3,
    aspek: "A. Lugas",
    butir:
      "Kebakuan istilah ilmiah dan ekologi lingkungan yang digunakan secara konsisten (seperti sampah Organik, Anorganik, B3, Daur Ulang) di seluruh halaman platform.",
    skor: 5,
    catatan: "",
  },
  {
    id: 4,
    aspek: "B. Komunikatif",
    butir:
      "Kemudahan pembacaan dan pemahaman pesan informasi serta instruksi interaktif yang disampaikan oleh maskot Sowie dan fitur navigasi.",
    skor: 5,
    catatan: "",
  },
  {
    id: 5,
    aspek: "C. Dialogis dan interaktif",
    butir:
      "Kemampuan bahasa tulis pada dialog percakapan maskot interaktif, cerita kontekstual, serta feedback (umpan balik) kuis dalam memotivasi siswa untuk peduli lingkungan.",
    skor: 5,
    catatan: "",
  },
  {
    id: 6,
    aspek: "D. Kesesuaian dengan perkembangan murid",
    butir:
      "Kesesuaian pilihan kata (diksi) dan struktur kalimat penuntun pada platform WEBSWAP dengan tingkat perkembangan kognitif dan bahasa anak usia Sekolah Dasar (khususnya kelas V).",
    skor: 5,
    catatan: "",
  },
  {
    id: 7,
    aspek: "D. Kesesuaian dengan perkembangan murid",
    butir:
      "Kesesuaian pesan sosial/moral yang disampaikan dalam narasi media WEBSWAP dengan kematangan sosial-emosional siswa dalam pembiasaan hidup bersih.",
    skor: 5,
    catatan: "",
  },
  {
    id: 8,
    aspek: "E. Kesesuaian dengan kaidah bahasa",
    butir:
      "Ketepatan tata bahasa yang digunakan pada modul belajar guru, lembar kerja digital (LKPD), kuis refleksi, maupun narasi pengenalan sampah.",
    skor: 5,
    catatan: "",
  },
  {
    id: 9,
    aspek: "E. Kesesuaian dengan kaidah bahasa",
    butir:
      "Keakuratan penulisan ejaan, tanda baca, huruf kapital, dan huruf miring sesuai dengan kaidah EYD V (Ejaan Yang Disempurnakan) pada seluruh elemen teks pembelajaran.",
    skor: 5,
    catatan: "",
  },
];

const initialResponGuruItems: ValidationItem[] = [
  {
    id: 1,
    aspek: "Isi",
    butir:
      "Materi belajar pada Media Simulasi WEBSWAP sesuai dengan tujuan pembelajaran gaya hidup berkelanjutan.",
    skor: 5,
    catatan: "",
  },
  {
    id: 2,
    aspek: "Isi",
    butir:
      "Skenario pemilahan sampah dan misi relevan dengan kehidupan sehari-hari murid.",
    skor: 5,
    catatan: "",
  },
  {
    id: 3,
    aspek: "Isi",
    butir:
      "Skenario dan dialog maskot Sowie sesuai dengan materi pengelolaan sampah.",
    skor: 5,
    catatan: "",
  },
  {
    id: 4,
    aspek: "Tampilan",
    butir:
      "Tata letak gambar, teks, dan UI pada setiap tab (Beranda, Aktivitas, dsb.) tertata rapi.",
    skor: 5,
    catatan: "",
  },
  {
    id: 5,
    aspek: "Tampilan",
    butir: "Ilustrasi maskot dan game interaktif sesuai dengan konteks materi.",
    skor: 5,
    catatan: "",
  },
  {
    id: 6,
    aspek: "Tampilan",
    butir: "Ukuran huruf dan jenis font mudah dibaca oleh murid maupun guru.",
    skor: 5,
    catatan: "",
  },
  {
    id: 7,
    aspek: "Manfaat",
    butir:
      "Media simulasi ini membantu guru dalam menyampaikan materi pengelolaan sampah dengan mudah dan menarik.",
    skor: 5,
    catatan: "",
  },
  {
    id: 8,
    aspek: "Manfaat",
    butir:
      "Sistem reward dan papan skor dapat meningkatkan motivasi belajar murid secara signifikan.",
    skor: 5,
    catatan: "",
  },
  {
    id: 9,
    aspek: "Manfaat",
    butir: "Media Simulasi WEBSWAP dapat digunakan secara mandiri oleh murid.",
    skor: 5,
    catatan: "",
  },
];

const initialResponSiswaItems: ValidationItem[] = [
  {
    id: 1,
    aspek: "Isi",
    butir:
      "Materi belajar tentang daur ulang dan gaya hidup berkelanjutan pada tab materi karakter peduli lingkungan sangat mudah dipahami.",
    skor: 5,
    catatan: "",
  },
  {
    id: 2,
    aspek: "Isi",
    butir:
      "Cerita atau simulasi pemilahan sampah dalam game sangat menarik dan sesuai dengan kebiasaanku di rumah dan sekolah.",
    skor: 5,
    catatan: "",
  },
  {
    id: 3,
    aspek: "Tampilan",
    butir:
      "Memainkan mini-game drag & drop sampah di tab Aktivitas berjalan lancar dan interaktif.",
    skor: 5,
    catatan: "",
  },
  {
    id: 4,
    aspek: "Tampilan",
    butir:
      "Desain visual dari karakter maskot Sowie, serta ilustrasi di Galeri Karya sangat menarik dan memukau.",
    skor: 5,
    catatan: "",
  },
  {
    id: 5,
    aspek: "Tampilan",
    butir:
      "Tulisan panduan, soal di Asesmen, serta info Papan Skor (Leaderboard) tampak jelas dan mudah dibaca.",
    skor: 5,
    catatan: "",
  },
  {
    id: 6,
    aspek: "Manfaat",
    butir:
      "Menu-menu pada Media Simulasi WEBSWAP (seperti Beranda, Diskusi, Profil Saya) tertata dengan rapi dan mudah digunakan.",
    skor: 5,
    catatan: "",
  },
  {
    id: 7,
    aspek: "Manfaat",
    butir:
      "Melalui WEBSWAP, saya mendapatkan banyak pengetahuan baru secara interaktif mengenai kepedulian lingkungan.",
    skor: 5,
    catatan: "",
  },
  {
    id: 8,
    aspek: "Manfaat",
    butir:
      "Sistem pengumpulan Poin XP dan Badge di fitur Reward membuat saya semakin semangat bermain untuk terus belajar.",
    skor: 5,
    catatan: "",
  },
];

export function LampiranSwot() {
  const { theme } = useNavTheme();

  // Navigation states: 'menu' | 'swot' | 'validation' | 'respon' | 'prototype' | 'storyboard'
  const [view, setView] = useState<
    "menu" | "swot" | "validation" | "respon" | "prototype" | "storyboard"
  >("menu");

  // SWOT view states
  const [openSections, setOpenSections] = useState<Set<SwotKey>>(
    new Set(["strength"]),
  );

  // Validation view states
  const [valType, setValType] = useState<"materi" | "media" | "bahasa">(
    "materi",
  );
  const [materiItems, setMateriItems] =
    useState<ValidationItem[]>(initialMateriItems);
  const [mediaItems, setMediaItems] =
    useState<ValidationItem[]>(initialMediaItems);
  const [bahasaItems, setBahasaItems] =
    useState<ValidationItem[]>(initialBahasaItems);

  // Respon view states
  const [respType, setRespType] = useState<"guru" | "siswa">("guru");
  const [guruItems, setGuruItems] = useState<ValidationItem[]>(
    initialResponGuruItems,
  );
  const [siswaItems, setSiswaItems] = useState<ValidationItem[]>(
    initialResponSiswaItems,
  );

  // Expert Info States (customizable for high-fidelity research feel)
  const [expertName, setExpertName] = useState("");
  const [expertInstansi, setExpertInstansi] = useState("");
  const [expertJabatan, setExpertJabatan] = useState("");
  const [expertNip, setExpertNip] = useState("");
  const [saranKomentar, setSaranKomentar] = useState("");
  const [keputusanValidasi, setKeputusanValidasi] =
    useState("layak_tanpa_revisi");

  const toggleSwot = (key: SwotKey) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const getActiveValidationItems = () => {
    if (view === "respon") {
      return respType === "guru" ? guruItems : siswaItems;
    }
    if (valType === "materi") return materiItems;
    if (valType === "media") return mediaItems;
    return bahasaItems;
  };

  const updateSkor = (id: number, newSkor: number) => {
    const updateFn = (items: ValidationItem[]) =>
      items.map((it) => (it.id === id ? { ...it, skor: newSkor } : it));

    if (view === "respon") {
      if (respType === "guru") setGuruItems(updateFn);
      else setSiswaItems(updateFn);
    } else {
      if (valType === "materi") setMateriItems(updateFn);
      else if (valType === "media") setMediaItems(updateFn);
      else setBahasaItems(updateFn);
    }
  };

  const updateCatatan = (id: number, text: string) => {
    const updateFn = (items: ValidationItem[]) =>
      items.map((it) => (it.id === id ? { ...it, catatan: text } : it));

    if (view === "respon") {
      if (respType === "guru") setGuruItems(updateFn);
      else setSiswaItems(updateFn);
    } else {
      if (valType === "materi") setMateriItems(updateFn);
      else if (valType === "media") setMediaItems(updateFn);
      else setBahasaItems(updateFn);
    }
  };

  const handleResetSkor = () => {
    if (view === "respon") {
      if (respType === "guru") setGuruItems(initialResponGuruItems);
      else setSiswaItems(initialResponSiswaItems);
    } else {
      if (valType === "materi") setMateriItems(initialMateriItems);
      else if (valType === "media") setMediaItems(initialMediaItems);
      else setBahasaItems(initialBahasaItems);
    }
  };

  // Calculations for research feasibility
  const currentItems = getActiveValidationItems();
  const maxMaksimal = currentItems.length * 5;
  const totalSkor = currentItems.reduce((acc, curr) => acc + curr.skor, 0);
  const rataRata = Math.round((totalSkor / currentItems.length) * 100) / 100;
  const persentase = Math.round((totalSkor / maxMaksimal) * 1000) / 10;

  // Feasibility Categories determined dynamically
  const getKategoriKelayakan = (pct: number) => {
    if (pct >= 84)
      return {
        teks: "Sangat Layak (Sangat Valid)",
        warna: "#059669",
        bg: "#ecfdf5",
        border: "#a7f3d0",
      };
    if (pct >= 68)
      return {
        teks: "Layak (Valid dengan Revisi Kecil)",
        warna: "#2563eb",
        bg: "#eff6ff",
        border: "#bfdbfe",
      };
    if (pct >= 52)
      return {
        teks: "Cukup Layak (Boleh Digunakan)",
        warna: "#d97706",
        bg: "#fffbeb",
        border: "#fde68a",
      };
    if (pct >= 36)
      return {
        teks: "Kurang Layak (Perlu Perombakan)",
        warna: "#dc2626",
        bg: "#fff1f2",
        border: "#fecaca",
      };
    return {
      teks: "Tidak Layak (Kurang Sesuai/Ditolak)",
      warna: "#7f1d1d",
      bg: "#fef2f2",
      border: "#fca5a5",
    };
  };

  const kelayakan = getKategoriKelayakan(persentase);

  const handleGeneratePDF = async (targetId: string, filename: string) => {
    try {
      const el = document.getElementById(targetId);
      if (!el) return;
      const canvas = await html2canvas(el, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${filename}.pdf`);
    } catch (err) {
      console.error("Failed to generate PDF", err);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <AnimatePresence mode="wait">
        {/* VIEW 1: MENU UTAMA SELECTION CABINET */}
        {view === "menu" && (
          <motion.div
            key="menu-selection"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-8"
          >
            {/* Header Mini */}
            <div className="text-center max-w-xl mx-auto py-4">
              <span
                className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border"
                style={{
                  borderColor: theme.accentColor + "44",
                  color: theme.accentColor,
                  background: theme.accentColor + "10",
                }}
              >
                LAMPIRAN
              </span>
              <h2
                className="text-3xl font-black mt-3 leading-tight"
                style={{ color: theme.headingColor }}
              >
                MEDIA SIMULASI WEBSWAP
              </h2>
              <p
                className="text-sm mt-3 leading-relaxed"
                style={{ color: theme.bodyColor }}
              >
                Selamat datang di pustaka analisis & validasi media simulasi
                interaktif WEBSWAP. Silakan pilih salah satu menu kotak di bawah
                ini untuk memulai pengujian instrumen.
              </p>
            </div>

            {/* Menu Boxes (Tiga Menu Kotak) */}
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
              {/* BOX 1: SWOT */}
              <motion.button
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView("swot")}
                className="group relative overflow-hidden rounded-3xl p-6 text-left border-2 flex flex-col justify-between h-[250px] shadow-lg transition-shadow duration-300 hover:shadow-xl"
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                }}
              >
                {/* Background design circle */}
                <div
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-125 duration-500"
                  style={{ background: theme.accentColor }}
                />

                <div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow"
                    style={{
                      background: "linear-gradient(135deg, #16a34a, #10b981)",
                    }}
                  >
                    <Sliders size={22} className="text-white" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2 group-hover:text-emerald-600 transition-colors"
                    style={{ color: theme.headingColor }}
                  >
                    Analisis SWOT
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: theme.bodyColor }}
                  >
                    Eskalasi kekuatan, kelemahan, peluang, serta ancaman dalam
                    implementasi Media Simulasi WEBSWAP di SDN Mekarbiru.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-emerald-600 mt-4">
                  <span>Lihat Matriks SWOT &rarr;</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] border border-emerald-200">
                    SWOT Matriks
                  </span>
                </div>
              </motion.button>

              {/* BOX 2: VALIDASI AHLI */}
              <motion.button
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView("validation")}
                className="group relative overflow-hidden rounded-3xl p-6 text-left border-2 flex flex-col justify-between h-[250px] shadow-lg transition-shadow duration-300 hover:shadow-xl"
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                }}
              >
                {/* Background design circle */}
                <div
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-125 duration-500"
                  style={{ background: theme.accentColor }}
                />

                <div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow"
                    style={{
                      background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                    }}
                  >
                    <FileCheck size={22} className="text-white" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors"
                    style={{ color: theme.headingColor }}
                  >
                    Validasi Ahli
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: theme.bodyColor }}
                  >
                    Instrumen penilaian teruji kelayakan media dari aspek Materi
                    pembelajaran, Media interaksi, dan aspek Bahasa.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-indigo-600 mt-4">
                  <span>Mulai Pengujian Ahli &rarr;</span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-[10px] border border-indigo-200">
                    Materi - Media - Bahasa
                  </span>
                </div>
              </motion.button>

              {/* BOX 3: INSTRUMEN RESPON */}
              <motion.button
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView("respon")}
                className="group relative overflow-hidden rounded-3xl p-6 text-left border-2 flex flex-col justify-between h-[250px] shadow-lg transition-shadow duration-300 hover:shadow-xl"
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                }}
              >
                {/* Background design circle */}
                <div
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-125 duration-500"
                  style={{ background: theme.accentColor }}
                />

                <div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow"
                    style={{
                      background: "linear-gradient(135deg, #0ea5e9, #38bdf8)",
                    }}
                  >
                    <MessageSquare size={22} className="text-white" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2 group-hover:text-sky-600 transition-colors"
                    style={{ color: theme.headingColor }}
                  >
                    Instrumen Respon
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: theme.bodyColor }}
                  >
                    Instrumen pengukuran respon kemenarikan, kepraktisan, dan
                    pemahaman tentang modul WEBSWAP bagi guru dan siswa.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-sky-600 mt-4">
                  <span>Isi Instrumen Respon &rarr;</span>
                  <span className="px-2 py-0.5 rounded-full bg-sky-50 text-[10px] border border-sky-200">
                    Guru - Siswa
                  </span>
                </div>
              </motion.button>

              {/* BOX 4: PROTOTYPE */}
              <motion.button
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView("prototype")}
                className="group relative overflow-hidden rounded-3xl p-6 text-left border-2 flex flex-col justify-between h-[250px] shadow-lg transition-shadow duration-300 hover:shadow-xl"
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                }}
              >
                {/* Background design circle */}
                <div
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-125 duration-500"
                  style={{ background: theme.accentColor }}
                />

                <div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow"
                    style={{
                      background: "linear-gradient(135deg, #f43f5e, #fb7185)",
                    }}
                  >
                    <Layers size={22} className="text-white" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2 group-hover:text-rose-600 transition-colors"
                    style={{ color: theme.headingColor }}
                  >
                    Prototype
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: theme.bodyColor }}
                  >
                    Tinjauan arsitektur teknologi, UI/UX tools, dan cloud
                    infrastructure yang digunakan untuk mengembangkan WEBSWAP.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-rose-600 mt-4">
                  <span>Lihat Teknologi &rarr;</span>
                  <span className="px-2 py-0.5 rounded-full bg-rose-50 text-[10px] border border-rose-200">
                    Tech Stack
                  </span>
                </div>
              </motion.button>

              {/* BOX 5: STORYBOARD */}
              <motion.button
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView("storyboard")}
                className="group relative overflow-hidden rounded-3xl p-6 text-left border-2 flex flex-col justify-between h-[250px] shadow-lg transition-shadow duration-300 hover:shadow-xl md:col-span-2 lg:col-span-1"
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                }}
              >
                {/* Background design circle */}
                <div
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-125 duration-500"
                  style={{ background: theme.accentColor }}
                />

                <div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow"
                    style={{
                      background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
                    }}
                  >
                    <Layout size={22} className="text-white" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2 group-hover:text-amber-600 transition-colors"
                    style={{ color: theme.headingColor }}
                  >
                    Storyboard
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: theme.bodyColor }}
                  >
                    Rancangan alur adegan dan interaksi pengguna di dalam
                    aplikasi WEBSWAP secara visual.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-amber-600 mt-4">
                  <span>Lihat Storyboard &rarr;</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-50 text-[10px] border border-amber-200">
                    Visual Flow
                  </span>
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: SWOT DETAILS */}
        {view === "swot" && (
          <motion.div
            key="swot-details"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6"
          >
            {/* Nav Back Header */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setView("menu")}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-bold bg-white transition hover:scale-105"
                style={{
                  borderColor: theme.accentColor + "33",
                  color: theme.accentColor,
                }}
              >
                <ArrowLeft size={16} />
                Kembali ke Menu Utama
              </button>
              <span className="text-xs font-bold opacity-60 text-right">
                Research Hub &gt; SWOT
              </span>
            </div>

            {/* Header banner SWOT card */}
            <div
              className="rounded-3xl p-6 sm:p-8 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg,#f0fdf4 0%,#ecfdf5 50%,#f0f9ff 100%)",
                border: "1.5px solid #bbf7d0",
              }}
            >
              <div
                className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-30"
                style={{
                  background: "radial-gradient(circle,#34d399,transparent)",
                }}
              />
              <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-200 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                      Matriks SWOT
                    </span>
                  </div>
                  <h1
                    className="text-3xl font-extrabold leading-tight"
                    style={{ color: theme.headingColor }}
                  >
                    Analisis SWOT WEBSWAP
                  </h1>
                  <p
                    className="text-xs mt-2 max-w-xl leading-relaxed"
                    style={{ color: theme.bodyColor }}
                  >
                    Deskripsi keunggulan bersaing serta tantangan makro-mikro
                    platform simulasi pemilahan sampah WEBSWAP bersama SDN
                    Mekarbiru.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 shrink-0 w-full md:w-auto">
                  {swotData.map((l) => (
                    <div
                      key={l.key}
                      className="p-3 rounded-xl border flex items-center gap-2.5 shadow-sm"
                      style={{
                        background: theme.cardBg,
                        borderColor: l.border,
                      }}
                    >
                      <span className="text-lg">{l.emoji}</span>
                      <div>
                        <p
                          className="text-[10px] font-bold leading-none"
                          style={{ color: theme.mutedColor }}
                        >
                          {l.singkatan.split(" — ")[0]}
                        </p>
                        <p
                          className="text-xs font-bold mt-0.5"
                          style={{ color: l.color }}
                        >
                          {l.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SWOT Cards list container */}
            <div className="flex flex-col gap-4">
              {swotData.map((section, idx) => {
                const Icon = section.icon;
                const isOpen = openSections.has(section.key);
                return (
                  <div
                    key={section.key}
                    className="rounded-2xl border overflow-hidden shadow-sm transition-all"
                    style={{
                      background: theme.cardBg,
                      borderColor: section.border,
                    }}
                  >
                    <button
                      onClick={() => toggleSwot(section.key)}
                      className="w-full flex items-center justify-between p-4 px-5 text-left bg-gradient-to-r hover:opacity-95"
                      style={{ background: section.bg }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                          style={{
                            background: theme.pageBg,
                            border: `1.5px solid ${section.border}`,
                          }}
                        >
                          <Icon size={18} style={{ color: section.color }} />
                        </div>
                        <div>
                          <p
                            className="text-[10px] font-bold tracking-wider leading-none uppercase"
                            style={{ color: theme.mutedColor }}
                          >
                            {section.singkatan}
                          </p>
                          <h4
                            className="text-base font-black mt-1"
                            style={{ color: theme.headingColor }}
                          >
                            {section.emoji} {section.label}
                          </h4>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-full border"
                          style={{
                            background: theme.pageBg,
                            borderColor: section.border,
                            color: theme.bodyColor,
                          }}
                        >
                          {section.items.length} Indikator
                        </span>
                        {isOpen ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="border-t"
                          style={{ borderColor: section.border }}
                        >
                          <div className="p-4 flex flex-col gap-3">
                            {section.items.map((it, i) => (
                              <div
                                key={i}
                                className="flex gap-3 items-start p-3 rounded-xl border"
                                style={{
                                  background: theme.pageBg,
                                  borderColor: theme.cardBorder,
                                }}
                              >
                                <span
                                  className="w-6 h-6 rounded-lg border flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 shadow-sm"
                                  style={{
                                    background: theme.cardBg,
                                    borderColor: theme.cardBorder,
                                    color: theme.mutedColor,
                                  }}
                                >
                                  {i + 1}
                                </span>
                                <div>
                                  <p
                                    className="text-sm font-bold leading-snug"
                                    style={{ color: theme.headingColor }}
                                  >
                                    {it.text}
                                  </p>
                                  <p
                                    className="text-xs mt-1 leading-relaxed"
                                    style={{ color: theme.bodyColor }}
                                  >
                                    {it.detail}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Strategic Summary bottom */}
            <div
              className="border rounded-3xl p-6 shadow-sm mt-4"
              style={{
                background: theme.cardBg,
                borderColor: theme.cardBorder,
              }}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center border"
                  style={{
                    background: theme.pageBg,
                    borderColor: theme.cardBorder,
                    color: theme.accentColor,
                  }}
                >
                  <Target size={16} />
                </div>
                <h4
                  className="text-base font-black"
                  style={{ color: theme.headingColor }}
                >
                  Langkah Strategis Kuadran Matriks
                </h4>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    label: "SO (Sinergi Optimal)",
                    clr: "#16a34a",
                    bg: "#f0fdf4",
                    text: "Mengemas keunggulan gamifikasi digital WEBSWAP dalam kurikulum Merdeka-P5 secara masif guna menyongsong target edukasi zero waste di Kabupaten Bandung.",
                  },
                  {
                    label: "WO (Eskalasi Digital)",
                    clr: "#d97706",
                    bg: "#fffbeb",
                    text: "Menyiapkan skema cache konten offline guna memayungi stabilitas platform dari hambatan kualitas sinyal internet SDN Mekarbiru.",
                  },
                  {
                    label: "ST (Keunggulan Kompetitif)",
                    clr: "#2563eb",
                    bg: "#eff6ff",
                    text: "Mempertahankan eksklusivitas maskot bercita rasa kearifan lokal Sunda guna mengungguli generalisasi platform edukasi global.",
                  },
                  {
                    label: "WT (Sistem Keberlanjutan)",
                    clr: "#7c3aed",
                    bg: "#faf5ff",
                    text: "Menyerahkan alih bina asuh kelanjutan website kepada jaringan riset kampus UPI berikutnya usai masa skripsi purna.",
                  },
                ].map((st, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl border"
                    style={{ background: st.bg, borderColor: st.clr + "22" }}
                  >
                    <p className="text-xs font-black" style={{ color: st.clr }}>
                      {st.label}
                    </p>
                    <p
                      className="text-xs mt-1.5 leading-relaxed"
                      style={{ color: theme.bodyColor }}
                    >
                      {st.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 3: EXPERT VALIDATION BOARD */}
        {view === "validation" && (
          <motion.div
            id="pdf-content-validasi"
            key="validation-board"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6"
            style={{ padding: "16px", background: theme.pageBg }}
          >
            {/* Nav Back Header */}
            <div
              className="flex items-center justify-between"
              data-html2canvas-ignore="true"
            >
              <button
                onClick={() => setView("menu")}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-bold bg-white transition hover:scale-105"
                style={{
                  borderColor: theme.accentColor + "33",
                  color: theme.accentColor,
                }}
              >
                <ArrowLeft size={16} />
                Kembali ke Menu Utama
              </button>
              <span
                className="text-xs font-bold opacity-60 text-right"
                style={{ color: theme.headingColor }}
              >
                Research Hub &gt; Validasi Ahli
              </span>
            </div>

            {/* PROFILE WIDGET FOR EVALUATOR (Highly professional and editable) */}
            <div
              className="border rounded-[2rem] p-6 shadow-sm mb-2"
              style={{
                background: "#f8fccb",
                borderColor: "#d9f99d",
                color: "#3f6212",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Users
                  size={18}
                  strokeWidth={2.5}
                  style={{ color: "#3f6212" }}
                />
                <h4 className="text-sm font-extrabold tracking-wide uppercase">
                  Identitas Validator / Penguji Ahli
                </h4>
              </div>
              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <label
                    className="block text-[11px] uppercase font-bold mb-1.5"
                    style={{ color: "#3f6212" }}
                  >
                    Nama Ahli
                  </label>
                  <input
                    type="text"
                    placeholder="Nama ahli..."
                    value={expertName}
                    onChange={(e) => setExpertName(e.target.value)}
                    className="w-full text-xs font-bold p-3 rounded-[1rem] border-2 focus:outline-none focus:ring-2"
                    style={{
                      background: "transparent",
                      borderColor: "#bef264",
                      color: "#3f6212",
                      outlineColor: "#84cc16",
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-[11px] uppercase font-bold mb-1.5"
                    style={{ color: "#3f6212" }}
                  >
                    Institusi / Sekolah
                  </label>
                  <input
                    type="text"
                    placeholder="Institusi atau Sekolah..."
                    value={expertInstansi}
                    onChange={(e) => setExpertInstansi(e.target.value)}
                    className="w-full text-xs font-bold p-3 rounded-[1rem] border-2 focus:outline-none focus:ring-2"
                    style={{
                      background: "transparent",
                      borderColor: "#bef264",
                      color: "#3f6212",
                      outlineColor: "#84cc16",
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-[11px] uppercase font-bold mb-1.5"
                    style={{ color: "#3f6212" }}
                  >
                    Bidang Kepakaran
                  </label>
                  <input
                    type="text"
                    placeholder="Bidang kepakaran..."
                    value={expertJabatan}
                    onChange={(e) => setExpertJabatan(e.target.value)}
                    className="w-full text-xs font-bold p-3 rounded-[1rem] border-2 focus:outline-none focus:ring-2"
                    style={{
                      background: "transparent",
                      borderColor: "#bef264",
                      color: "#3f6212",
                      outlineColor: "#84cc16",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* validation tabs (Materi, Media, Bahasa) */}
            <div
              className="p-1.5 rounded-2xl flex w-full max-w-lg mx-auto shadow-inner border"
              style={{
                background: theme.pageBg,
                borderColor: theme.cardBorder,
              }}
              data-html2canvas-ignore="true"
            >
              {[
                {
                  type: "materi",
                  label: "Validasi Materi",
                  icon: BookOpen,
                  color: "#16a34a",
                },
                {
                  type: "media",
                  label: "Validasi Media",
                  icon: Layout,
                  color: "#8b5cf6",
                },
                {
                  type: "bahasa",
                  label: "Validasi Bahasa",
                  icon: MessageSquare,
                  color: "#0ea5e9",
                },
              ].map((btn) => {
                const Icon = btn.icon;
                const isActive = valType === btn.type;
                return (
                  <button
                    key={btn.type}
                    onClick={() => setValType(btn.type as any)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-200 ${isActive ? "shadow" : "opacity-60 hover:opacity-100"}`}
                    style={
                      isActive
                        ? { background: theme.cardBg, color: btn.color }
                        : { color: theme.headingColor }
                    }
                  >
                    <Icon size={14} />
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {/* DYNAMIC SCOREBOARD REPORT CARD */}
            <div
              className="rounded-[3rem] p-8 border flex flex-col items-center justify-center relative mb-4"
              style={{ background: "#ecfdf5", borderColor: "#a7f3d0" }}
            >
              <div className="flex flex-row items-center gap-5 text-center items-center justify-center">
                <div
                  className="w-[80px] h-[80px] rounded-[1.5rem] flex items-center justify-center shrink-0 bg-white border shadow-sm"
                  style={{ borderColor: "#a7f3d0" }}
                >
                  <Award
                    size={36}
                    strokeWidth={2.5}
                    style={{ color: "#0ea5e9" }}
                  />
                </div>
                <div className="flex flex-col items-start justify-center">
                  <span className="text-[11px] font-extrabold uppercase px-3 py-1 rounded-[6px] bg-white text-[#059669] border border-[#a7f3d0] shadow-sm transform -translate-y-2 inline-block -mx-2">
                    ASPEK {valType.toUpperCase()}
                  </span>
                  <h4 className="text-3xl font-black mt-1 leading-none text-slate-800 tracking-tight">
                    Skor Kelayakan: {persentase}% Rata-rata {rataRata}/5.0
                  </h4>
                  <p
                    className="text-sm font-bold mt-2"
                    style={{ color: "#064e3b" }}
                  >
                    Kategori &rArr;{" "}
                    <span className="underline decoration-2 text-[#059669]">
                      {kelayakan.teks}
                    </span>
                  </p>
                </div>
              </div>

              {/* ACTION TOOLBAR: RESET & PRINT (absolutely positioned top right) */}
              <div
                className="absolute top-6 right-6 flex gap-2.5 shrink-0"
                data-html2canvas-ignore="true"
              >
                <button
                  onClick={handleResetSkor}
                  className="px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition active:scale-95"
                  style={{
                    background: theme.cardBg,
                    borderColor: theme.cardBorder,
                    color: theme.headingColor,
                  }}
                >
                  <RefreshCw size={13} />
                  Reset Skor
                </button>
                <button
                  onClick={() =>
                    handleGeneratePDF(
                      "pdf-content-validasi",
                      `Validasi_${valType.toUpperCase()}_WEBSWAP`,
                    )
                  }
                  className="px-3 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow transition active:scale-95"
                  style={{ background: theme.accentGradient }}
                >
                  <Download size={13} />
                  Cetak Lembar
                </button>
              </div>
            </div>

            {/* DYNAMIC PREAMBLE & IDENTITY CARD */}
            {(() => {
              const isMateri = valType === "materi";
              const isMedia = valType === "media";
              const mainBg = isMateri
                ? "#f0fdf4"
                : isMedia
                  ? "#faf5ff"
                  : "#f0f9ff"; // emerald-50, purple-50, sky-50
              const mainBorder = isMateri
                ? "#bbf7d0"
                : isMedia
                  ? "#e9d5ff"
                  : "#bae6fd"; // emerald-200, purple-200, sky-200
              const mainText = isMateri
                ? "#064e3b"
                : isMedia
                  ? "#3b0764"
                  : "#0c4a6e"; // emerald-950, purple-950, sky-950
              const accentText = isMateri
                ? "#047857"
                : isMedia
                  ? "#7e22ce"
                  : "#0369a1"; // emerald-700, purple-700, sky-700
              const bulletBg = isMateri
                ? "#10b981"
                : isMedia
                  ? "#a855f7"
                  : "#0ea5e9";
              const tableText = isMateri
                ? "#065f46"
                : isMedia
                  ? "#6b21a8"
                  : "#075985";
              const badgeBg = isMateri
                ? "#059669"
                : isMedia
                  ? "#9333ea"
                  : "#0284c7";

              return (
                <div
                  className="border-2 rounded-[2rem] p-6 mb-6 shadow-sm transition-all duration-300"
                  style={{
                    background: mainBg,
                    borderColor: mainBorder,
                    color: mainText,
                  }}
                >
                  <h3
                    className="text-base md:text-lg font-black mb-3 uppercase tracking-tight"
                    style={{ color: mainText }}
                  >
                    {isMedia ? (
                      <>
                        LEMBAR INSTRUMEN PENILAIAN KELAYAKAN KEGRAFIKAAN MEDIA
                        SIMULASI WEBSWAP UNTUK MENINGKATKAN KARAKTER PEDULI
                        LINGKUNGAN SISWA SEKOLAH DASAR
                      </>
                    ) : (
                      <>
                        LEMBAR PENILAIAN MEDIA SIMULASI WEBSWAP UNTUK
                        MENINGKATKAN KARAKTER PEDULI LINGKUNGAN SISWA SEKOLAH
                        DASAR UNTUK AHLI {valType.toUpperCase()}
                      </>
                    )}
                  </h3>
                  <p className="text-xs font-semibold leading-relaxed mb-6 text-justify opacity-90">
                    Dengan hormat,
                    <br />
                    Sehubungan dengan penelitian skripsi yang berjudul{" "}
                    <strong>
                      “Pengembangan Media Simulasi WEBSWAP untuk Meningkatkan
                      Karakter Peduli Lingkungan Siswa Sekolah Dasar”
                    </strong>
                    , peneliti bermaksud untuk meminta kesediaan Bapak untuk
                    memberikan penilaian serta masukan mengenai{" "}
                    {valType === "bahasa" ? "bahan ajar" : "media simulasi"}{" "}
                    yang peneliti kembangkan.
                  </p>

                  <div className="grid md:grid-cols-3 gap-6">
                    {/* BOX A: Identitas Validator */}
                    <div
                      className="bg-white border rounded-[1.5rem] p-5 shadow-sm"
                      style={{ borderColor: mainBorder }}
                    >
                      <h4
                        className="text-xs font-extrabold mb-3 uppercase tracking-wide flex items-center gap-1.5"
                        style={{ color: accentText }}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: bulletBg }}
                        ></span>
                        A. Identitas Validator
                      </h4>
                      <table className="w-full text-xs font-semibold">
                        <tbody>
                          <tr>
                            <td
                              className="font-bold py-1 w-20"
                              style={{ color: tableText }}
                            >
                              Nama
                            </td>
                            <td className="py-1 text-slate-800">
                              : {expertName || "........................"}
                            </td>
                          </tr>
                          <tr>
                            <td
                              className="font-bold py-1"
                              style={{ color: tableText }}
                            >
                              NIP
                            </td>
                            <td className="py-1 text-slate-800">
                              : {expertNip || "........................"}
                            </td>
                          </tr>
                          <tr>
                            <td
                              className="font-bold py-1"
                              style={{ color: tableText }}
                            >
                              Instansi
                            </td>
                            <td className="py-1 text-slate-800">
                              : {expertInstansi || "........................"}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* BOX B: Identitas Penyusun */}
                    <div
                      className="bg-white border rounded-[1.5rem] p-5 shadow-sm"
                      style={{ borderColor: mainBorder }}
                    >
                      <h4
                        className="text-xs font-extrabold mb-3 uppercase tracking-wide flex items-center gap-1.5"
                        style={{ color: accentText }}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: bulletBg }}
                        ></span>
                        B. Identitas Penyusun
                      </h4>
                      <table className="w-full text-xs font-semibold text-slate-800">
                        <tbody>
                          <tr>
                            <td
                              className="font-bold py-1 w-20"
                              style={{ color: tableText }}
                            >
                              Nama
                            </td>
                            <td className="py-1">: Astri Ainun Najib</td>
                          </tr>
                          <tr>
                            <td
                              className="font-bold py-1"
                              style={{ color: tableText }}
                            >
                              NIM
                            </td>
                            <td className="py-1">: 2202125</td>
                          </tr>
                          <tr className="align-top">
                            <td
                              className="font-bold py-1"
                              style={{ color: tableText }}
                            >
                              Pembimbing
                            </td>
                            <td className="py-1">
                              <div>: 1. Dr. H. Dede Margo Irianto, M.Pd.</div>
                              <div className="mt-1">
                                : 2. Mega Laeni, S.Pd., M.Si.
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* BOX C: Petunjuk Pengisian */}
                    <div
                      className="bg-white border rounded-[1.5rem] p-5 shadow-sm"
                      style={{ borderColor: mainBorder }}
                    >
                      <h4
                        className="text-xs font-extrabold mb-3 uppercase tracking-wide flex items-center gap-1.5"
                        style={{ color: accentText }}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: bulletBg }}
                        ></span>
                        C. Petunjuk Pengisian Angket
                      </h4>
                      <ol className="list-decimal list-outside ml-4 space-y-1 text-slate-800 text-[11px] leading-relaxed font-semibold">
                        <li>
                          Lembar validasi ini dimaksudkan untuk mengetahui
                          pendapat Bapak/Ibu sebagai dosen ahli {valType}{" "}
                          terhadap{" "}
                          {valType === "bahasa"
                            ? "media pembelajaran simulasi"
                            : "media simulasi"}{" "}
                          berbasis web (WEBSWAP) yang dikembangkan peneliti.
                        </li>
                        <li>
                          Anda dapat memberikan nilai skor pada kolom kuesioner
                          sebagai berikut:
                          <br />
                          <span
                            className="inline-block mt-0.5 font-bold"
                            style={{ color: badgeBg }}
                          >
                            5: Sangat Baik &bull; 4: Baik &bull; 3: Cukup Baik
                            &bull; 2: Kurang &bull; 1: Sangat Kurang
                          </span>
                        </li>
                        <li>
                          Bapak/Ibu dapat memberikan komentar dan saran
                          perbaikan pada kolom yang telah disediakan di bawah.
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* SCORM TABLE INSTRUMENT */}
            {valType === "materi" ? (
              <div className="flex flex-col gap-8">
                {/* Tabel Aspek Kelayakan Isi */}
                <div>
                  <h3 className="text-xl font-black mb-3 ml-2 flex items-center gap-2 text-emerald-800">
                    <Award size={20} /> Aspek Kelayakan Isi
                  </h3>
                  <div
                    className="overflow-x-auto rounded-[2rem] border-2 shadow-sm"
                    style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}
                  >
                    <table className="w-full text-left text-sm min-w-[900px] border-collapse">
                      <thead>
                        <tr
                          className="border-b"
                          style={{ borderColor: "#86efac" }}
                        >
                          <th className="p-6 font-black w-[50px] text-[#064e3b]">
                            No
                          </th>
                          <th className="p-6 font-black w-[250px] text-[#064e3b]">
                            Indikator penilaian
                          </th>
                          <th className="p-6 font-black text-[#064e3b]">
                            Butir Penilaian
                          </th>
                          <th className="p-6 font-black w-[250px] text-center text-[#064e3b]">
                            Penilaian
                            <div className="flex justify-between mt-2 text-xs font-bold text-[#059669] px-2 w-[158px] mx-auto">
                              <span>1</span>
                              <span>2</span>
                              <span>3</span>
                              <span>4</span>
                              <span>5</span>
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody
                        className="divide-y"
                        style={{ borderColor: "#bbf7d0" }}
                      >
                        {currentItems
                          .filter((i) => i.id <= 8)
                          .map((item, idx) => {
                            const tableItems = currentItems.filter(
                              (i) => i.id <= 8,
                            );
                            const isFirstInGroup =
                              idx === 0 ||
                              tableItems[idx - 1].aspek !== item.aspek;
                            const countInGroup = tableItems.filter(
                              (i) => i.aspek === item.aspek,
                            ).length;

                            return (
                              <tr
                                key={item.id}
                                className="transition bg-white/70 hover:bg-white"
                                style={{ borderBottom: `1px solid #bbf7d0` }}
                              >
                                <td className="p-6 font-bold text-[#064e3b] align-top">
                                  {idx + 1}
                                </td>
                                {isFirstInGroup && (
                                  <td
                                    className="p-6 font-black align-top"
                                    rowSpan={countInGroup}
                                  >
                                    <span className="text-sm font-bold leading-relaxed shadow-sm py-1.5 px-3 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 inline-block">
                                      {item.aspek}
                                    </span>
                                  </td>
                                )}
                                <td className="p-6 font-semibold leading-relaxed max-w-[450px] text-[#047857] align-top">
                                  {item.butir}
                                </td>
                                <td className="p-6 text-center align-top">
                                  <div className="flex items-center justify-center gap-1.5 mt-1">
                                    {[1, 2, 3, 4, 5].map((num) => {
                                      const isSelected = item.skor === num;
                                      return (
                                        <button
                                          key={num}
                                          onClick={() =>
                                            updateSkor(item.id, num)
                                          }
                                          className={`w-[2.25rem] h-[2.25rem] rounded-[10px] text-sm font-black border transition-all flex items-center justify-center ${isSelected ? "text-white shadow-md bg-[#10b981] border-[#10b981]" : "bg-white text-[#10b981] border-[#bbf7d0] hover:bg-[#dcfce7]"}`}
                                        >
                                          {num}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Tabel Aspek Kelayakan Penyajian */}
                <div>
                  <h3 className="text-xl font-black mb-3 ml-2 flex items-center gap-2 text-emerald-800">
                    <Award size={20} /> Aspek Kelayakan Penyajian
                  </h3>
                  <div
                    className="overflow-x-auto rounded-[2rem] border-2 shadow-sm"
                    style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}
                  >
                    <table className="w-full text-left text-sm min-w-[900px] border-collapse">
                      <thead>
                        <tr
                          className="border-b"
                          style={{ borderColor: "#86efac" }}
                        >
                          <th className="p-6 font-black w-[50px] text-[#064e3b]">
                            No
                          </th>
                          <th className="p-6 font-black w-[250px] text-[#064e3b]">
                            Indikator penilaian
                          </th>
                          <th className="p-6 font-black text-[#064e3b]">
                            Butir Penilaian
                          </th>
                          <th className="p-6 font-black w-[250px] text-center text-[#064e3b]">
                            Penilaian
                            <div className="flex justify-between mt-2 text-xs font-bold text-[#059669] px-2 w-[158px] mx-auto">
                              <span>1</span>
                              <span>2</span>
                              <span>3</span>
                              <span>4</span>
                              <span>5</span>
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody
                        className="divide-y"
                        style={{ borderColor: "#bbf7d0" }}
                      >
                        {currentItems
                          .filter((i) => i.id > 8)
                          .map((item, idx) => {
                            const tableItems = currentItems.filter(
                              (i) => i.id > 8,
                            );
                            const isFirstInGroup =
                              idx === 0 ||
                              tableItems[idx - 1].aspek !== item.aspek;
                            const countInGroup = tableItems.filter(
                              (i) => i.aspek === item.aspek,
                            ).length;

                            return (
                              <tr
                                key={item.id}
                                className="transition bg-white/70 hover:bg-white"
                                style={{ borderBottom: `1px solid #bbf7d0` }}
                              >
                                <td className="p-6 font-bold text-[#064e3b] align-top">
                                  {idx + 1}
                                </td>
                                {isFirstInGroup && (
                                  <td
                                    className="p-6 font-black align-top"
                                    rowSpan={countInGroup}
                                  >
                                    <span className="text-sm font-bold leading-relaxed shadow-sm py-1.5 px-3 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 inline-block">
                                      {item.aspek}
                                    </span>
                                  </td>
                                )}
                                <td className="p-6 font-medium leading-relaxed max-w-[450px] text-[#047857] align-top">
                                  {item.butir}
                                </td>
                                <td className="p-6 text-center align-top">
                                  <div className="flex items-center justify-center gap-1.5 mt-1">
                                    {[1, 2, 3, 4, 5].map((num) => {
                                      const isSelected = item.skor === num;
                                      return (
                                        <button
                                          key={num}
                                          onClick={() =>
                                            updateSkor(item.id, num)
                                          }
                                          className={`w-[2.25rem] h-[2.25rem] rounded-[10px] text-sm font-black border transition-all flex items-center justify-center ${isSelected ? "text-white shadow-md bg-[#10b981] border-[#10b981]" : "bg-white text-[#10b981] border-[#bbf7d0] hover:bg-[#dcfce7]"}`}
                                        >
                                          {num}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : valType === "media" ? (
              <div
                className="overflow-x-auto rounded-[2rem] border-2 shadow-sm"
                style={{ background: "#faf5ff", borderColor: "#e9d5ff" }}
              >
                <table className="w-full text-left text-sm min-w-[900px] border-collapse">
                  <thead>
                    <tr className="border-b" style={{ borderColor: "#d8b4fe" }}>
                      <th className="p-6 font-black w-[50px] text-[#3b0764]">
                        No
                      </th>
                      <th className="p-6 font-black w-[250px] text-[#3b0764]">
                        Indikator penilaian
                      </th>
                      <th className="p-6 font-black text-[#3b0764]">
                        Butir Penilaian
                      </th>
                      <th className="p-6 font-black w-[250px] text-center text-[#3b0764]">
                        Penilaian
                        <div className="flex justify-between mt-2 text-xs font-bold text-[#7e22ce] px-2 w-[158px] mx-auto">
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody
                    className="divide-y"
                    style={{ borderColor: "#e9d5ff" }}
                  >
                    {currentItems.map((item, idx) => {
                      const isFirstInGroup =
                        idx === 0 || currentItems[idx - 1].aspek !== item.aspek;
                      const countInGroup = currentItems.filter(
                        (i) => i.aspek === item.aspek,
                      ).length;

                      return (
                        <tr
                          key={item.id}
                          className="transition bg-white/70 hover:bg-white"
                          style={{ borderBottom: `1px solid #e9d5ff` }}
                        >
                          <td className="p-6 font-bold text-[#3b0764] align-top">
                            {idx + 1}
                          </td>
                          {isFirstInGroup && (
                            <td
                              className="p-6 font-black align-top"
                              rowSpan={countInGroup}
                            >
                              <span className="text-sm font-bold leading-relaxed shadow-sm py-1.5 px-3 rounded-lg bg-purple-50 text-purple-800 border border-purple-200 inline-block">
                                {item.aspek}
                              </span>
                            </td>
                          )}
                          <td className="p-6 font-medium leading-relaxed max-w-[450px] text-[#6b21a8] align-top">
                            {item.butir}
                          </td>
                          <td className="p-6 text-center align-top">
                            <div className="flex items-center justify-center gap-1.5 mt-1">
                              {[1, 2, 3, 4, 5].map((num) => {
                                const isSelected = item.skor === num;
                                return (
                                  <button
                                    key={num}
                                    onClick={() => updateSkor(item.id, num)}
                                    className={`w-[2.25rem] h-[2.25rem] rounded-[10px] text-sm font-black border transition-all flex items-center justify-center ${isSelected ? "text-white shadow-md bg-[#a855f7] border-[#a855f7]" : "bg-white text-[#a855f7] border-[#e9d5ff] hover:bg-[#f3e8ff]"}`}
                                  >
                                    {num}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div
                className="overflow-x-auto rounded-[2rem] border-2 shadow-sm"
                style={{ background: "#f0f9ff", borderColor: "#bae6fd" }}
              >
                <table className="w-full text-left text-sm min-w-[900px] border-collapse">
                  <thead>
                    <tr className="border-b" style={{ borderColor: "#7dd3fc" }}>
                      <th className="p-6 font-black w-[50px] text-[#0c4a6e]">
                        No
                      </th>
                      <th className="p-6 font-black w-[250px] text-[#0c4a6e]">
                        Indikator penilaian
                      </th>
                      <th className="p-6 font-black text-[#0c4a6e]">
                        Butir Penilaian
                      </th>
                      <th className="p-6 font-black w-[250px] text-center text-[#0c4a6e]">
                        Penilaian
                        <div className="flex justify-between mt-2 text-xs font-bold text-[#0284c7] px-2 w-[158px] mx-auto">
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody
                    className="divide-y"
                    style={{ borderColor: "#bae6fd" }}
                  >
                    {currentItems.map((item, idx) => {
                      const isFirstInGroup =
                        idx === 0 || currentItems[idx - 1].aspek !== item.aspek;
                      const countInGroup = currentItems.filter(
                        (i) => i.aspek === item.aspek,
                      ).length;

                      return (
                        <tr
                          key={item.id}
                          className="transition bg-white/70 hover:bg-white"
                          style={{ borderBottom: `1px solid #bae6fd` }}
                        >
                          <td className="p-6 font-bold text-[#0c4a6e] align-top">
                            {idx + 1}
                          </td>
                          {isFirstInGroup && (
                            <td
                              className="p-6 font-black align-top"
                              rowSpan={countInGroup}
                            >
                              <span className="text-sm font-bold leading-relaxed shadow-sm py-1.5 px-3 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 inline-block">
                                {item.aspek}
                              </span>
                            </td>
                          )}
                          <td className="p-6 font-semibold leading-relaxed max-w-[450px] text-[#0369a1] align-top">
                            {item.butir}
                          </td>
                          <td className="p-6 text-center align-top">
                            <div className="flex items-center justify-center gap-1.5 mt-1">
                              {[1, 2, 3, 4, 5].map((num) => {
                                const isSelected = item.skor === num;
                                return (
                                  <button
                                    key={num}
                                    onClick={() => updateSkor(item.id, num)}
                                    className={`w-[2.25rem] h-[2.25rem] rounded-[10px] text-sm font-black border transition-all flex items-center justify-center ${isSelected ? "text-white shadow-md bg-[#0ea5e9] border-[#0ea5e9]" : "bg-white text-[#0ea5e9] border-[#bae6fd] hover:bg-[#e0f2fe]"}`}
                                  >
                                    {num}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Evaluator signature box bottom design */}
            {(() => {
              const isMateri = valType === "materi";
              const isMedia = valType === "media";
              const accentColor = isMateri
                ? "#10b981"
                : isMedia
                  ? "#a855f7"
                  : "#0ea5e9";
              const textPrimary = isMateri
                ? "#3f6212"
                : isMedia
                  ? "#6b21a8"
                  : "#0c4a6e";
              const textSub = isMateri
                ? "#4d7c0f"
                : isMedia
                  ? "#7e22ce"
                  : "#0284c7";
              const borderTheme = isMateri
                ? "#d9f99d"
                : isMedia
                  ? "#e9d5ff"
                  : "#bae6fd";
              const borderDotted = isMateri
                ? "#84cc16"
                : isMedia
                  ? "#a855f7"
                  : "#0ea5e9";
              const textRadioBg = isMateri
                ? "peer-checked:bg-[#10b981]"
                : isMedia
                  ? "peer-checked:bg-[#a855f7]"
                  : "peer-checked:bg-[#0ea5e9]";
              const textRadioBorder = isMateri
                ? "peer-checked:border-[#10b981]"
                : isMedia
                  ? "peer-checked:border-[#a855f7]"
                  : "peer-checked:border-[#0ea5e9]";
              const signatureHex = isMateri
                ? "#65a30d"
                : isMedia
                  ? "#a855f7"
                  : "#0ea5e9";
              const commentBg = isMateri
                ? "#f8fccb"
                : isMedia
                  ? "#faf5ff"
                  : "#f0f9ff";

              return (
                <div className="flex flex-col gap-6 mt-8 mb-6">
                  <div
                    className="border rounded-[2rem] p-8 shadow-sm bg-white"
                    style={{ borderColor: borderTheme }}
                  >
                    <h3
                      className="font-italic text-lg font-black mb-4"
                      style={{ color: textPrimary }}
                    >
                      Deskripsi Komentar dan Saran Perbaikan
                    </h3>
                    <textarea
                      value={saranKomentar || ""}
                      onChange={(e) => setSaranKomentar(e.target.value)}
                      className="w-full h-32 p-4 border rounded-xl text-sm focus:outline-none focus:ring-2 font-medium"
                      style={{
                        borderColor: borderTheme,
                        color: textSub,
                        background: commentBg + "4c",
                      }}
                      placeholder="Tuliskan komentar dan saran Anda untuk direvisi..."
                    />
                  </div>

                  <div
                    className="border rounded-[2rem] p-8 flex flex-col md:flex-row justify-between shadow-sm bg-white"
                    style={{ borderColor: borderTheme }}
                  >
                    <div className="flex-1 max-w-lg">
                      <p
                        className="text-sm font-bold mb-6 leading-relaxed"
                        style={{ color: textPrimary }}
                      >
                        Dengan ini, berdasarkan penilaian di atas bahwa media
                        simulasi WEBSWAP dapat dinyatakan (tandai dengan √):
                      </p>
                      <div className="flex flex-col space-y-4">
                        <label className="flex items-center gap-4 cursor-pointer group">
                          <div className="relative flex items-center justify-center">
                            <input
                              type="radio"
                              name="keputusan"
                              value="layak_tanpa_revisi"
                              checked={
                                keputusanValidasi === "layak_tanpa_revisi"
                              }
                              onChange={(e) =>
                                setKeputusanValidasi(e.target.value)
                              }
                              className="peer sr-only"
                            />
                            <div
                              className={`w-6 h-6 rounded border-2 transition-all flex items-center justify-center`}
                              style={{ borderColor: borderDotted }}
                            >
                              {keputusanValidasi === "layak_tanpa_revisi" && (
                                <div
                                  className="w-3 h-3 rounded-sm"
                                  style={{ background: accentColor }}
                                />
                              )}
                            </div>
                          </div>
                          <span
                            className="text-sm font-bold group-hover:opacity-80 transition-opacity"
                            style={{ color: textSub }}
                          >
                            Layak digunakan tanpa revisi
                          </span>
                        </label>
                        <label className="flex items-center gap-4 cursor-pointer group">
                          <div className="relative flex items-center justify-center">
                            <input
                              type="radio"
                              name="keputusan"
                              value="layak_dengan_revisi"
                              checked={
                                keputusanValidasi === "layak_dengan_revisi"
                              }
                              onChange={(e) =>
                                setKeputusanValidasi(e.target.value)
                              }
                              className="peer sr-only"
                            />
                            <div
                              className={`w-6 h-6 rounded border-2 transition-all flex items-center justify-center`}
                              style={{ borderColor: borderDotted }}
                            >
                              {keputusanValidasi === "layak_dengan_revisi" && (
                                <div
                                  className="w-3 h-3 rounded-sm"
                                  style={{ background: accentColor }}
                                />
                              )}
                            </div>
                          </div>
                          <span
                            className="text-sm font-bold group-hover:opacity-80 transition-opacity"
                            style={{ color: textSub }}
                          >
                            Layak digunakan dengan revisi
                          </span>
                        </label>
                        <label className="flex items-center gap-4 cursor-pointer group">
                          <div className="relative flex items-center justify-center">
                            <input
                              type="radio"
                              name="keputusan"
                              value="tidak_layak"
                              checked={keputusanValidasi === "tidak_layak"}
                              onChange={(e) =>
                                setKeputusanValidasi(e.target.value)
                              }
                              className="peer sr-only"
                            />
                            <div
                              className={`w-6 h-6 rounded border-2 transition-all flex items-center justify-center`}
                              style={{ borderColor: "#dc2626" }}
                            >
                              {keputusanValidasi === "tidak_layak" && (
                                <div
                                  className="w-3 h-3 rounded-sm"
                                  style={{ background: "#dc2626" }}
                                />
                              )}
                            </div>
                          </div>
                          <span className="text-sm font-bold text-[#dc2626] group-hover:text-[#b91c1c] transition-colors">
                            Tidak layak digunakan
                          </span>
                        </label>
                      </div>
                    </div>

                    <div
                      className="mt-10 md:mt-0 flex border-l-0 md:border-l-2 border-dashed pl-0 md:pl-10 flex-col justify-end w-full md:w-[320px]"
                      style={{ borderColor: borderTheme }}
                    >
                      <div className="text-left w-full pb-2">
                        <div className="flex items-end mb-1">
                          <span
                            className="text-sm font-bold whitespace-nowrap"
                            style={{ color: textPrimary }}
                          >
                            Bandung,{" "}
                          </span>
                          <div
                            className="border-b-2 border-dotted ml-2 w-full min-w-[80px] text-center text-sm font-bold"
                            style={{
                              borderColor: borderDotted,
                              color: textSub,
                            }}
                          >
                            2026
                          </div>
                        </div>
                        <p
                          className="text-sm font-bold mt-2"
                          style={{ color: textPrimary }}
                        >
                          Ahli{" "}
                          {valType === "materi"
                            ? "Materi"
                            : valType === "media"
                              ? "Media"
                              : "Bahasa"}
                          ,
                        </p>

                        <div className="h-28 flex justify-center items-center opacity-80 mix-blend-multiply">
                          {expertName ? (
                            <span
                              className="font-serif italic text-3xl font-black -rotate-3 select-none"
                              style={{ color: signatureHex }}
                            >
                              {expertName.split(/[\s,]+/)[0]}
                            </span>
                          ) : null}
                        </div>

                        <div
                          className="border-b-2 w-full pb-1 text-center"
                          style={{ borderColor: borderDotted }}
                        >
                          <p
                            className="text-sm font-black min-h-[20px]"
                            style={{ color: textPrimary }}
                          >
                            {expertName || ""}
                          </p>
                        </div>

                        <div className="flex items-center mt-2 w-full">
                          <span
                            className="text-sm font-bold"
                            style={{ color: textPrimary }}
                          >
                            NIP.
                          </span>
                          <input
                            type="text"
                            className="w-full text-sm font-bold bg-transparent ml-2 focus:outline-none placeholder-opacity-50"
                            style={{ color: textSub }}
                            placeholder="........................"
                            value={expertNip}
                            onChange={(e) => setExpertNip(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}

        {/* VIEW 4: RESPON BOARD */}
        {view === "respon" && (
          <motion.div
            id="pdf-content-respon"
            key="respon-board"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6"
            style={{ padding: "16px", background: theme.pageBg }}
          >
            {/* Nav Back Header */}
            <div
              className="flex items-center justify-between"
              data-html2canvas-ignore="true"
            >
              <button
                onClick={() => setView("menu")}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-bold bg-white transition hover:scale-105"
                style={{
                  borderColor: theme.accentColor + "33",
                  color: theme.accentColor,
                }}
              >
                <ArrowLeft size={16} />
                Kembali ke Menu Utama
              </button>
              <span
                className="text-xs font-bold opacity-60 text-right"
                style={{ color: theme.headingColor }}
              >
                Research Hub &gt; Instrumen Respon
              </span>
            </div>

            {/* PROFILE WIDGET FOR RESPONDENT */}
            {respType === "siswa" ? (
              <div
                className="border rounded-3xl p-6 shadow-sm"
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                }}
              >
                <h2
                  className="text-xl md:text-2xl font-black text-center mb-6 uppercase"
                  style={{ color: theme.headingColor }}
                >
                  Angket Respon Murid Terhadap Media Simulasi WEBSWAP
                </h2>
                <div className="mb-6 max-w-sm">
                  <label
                    className="block text-sm font-bold mb-2"
                    style={{ color: theme.headingColor }}
                  >
                    Nama
                  </label>
                  <input
                    type="text"
                    placeholder="Nama siswa..."
                    value={expertName}
                    onChange={(e) => setExpertName(e.target.value)}
                    className="w-full text-sm font-medium p-3 rounded-xl border focus:outline-none focus:ring-2"
                    style={{
                      background: theme.pageBg,
                      borderColor: theme.cardBorder,
                      color: theme.bodyColor,
                      outlineColor: theme.accentColor,
                    }}
                  />
                </div>
                <div>
                  <h4
                    className="text-sm font-bold mb-2"
                    style={{ color: theme.headingColor }}
                  >
                    Petunjuk pengisian :
                  </h4>
                  <ol
                    className="list-decimal list-outside ml-4 text-sm leading-relaxed space-y-2"
                    style={{ color: theme.bodyColor }}
                  >
                    <li>
                      Isilah data pribadi kalian di tempat yang telah
                      disediakan.
                    </li>
                    <li>
                      Bacalah pernyataan yang telah disediakan, lalu beri tanda
                      check list (√) pada jawaban yang dianggap sesuai dengan
                      keterangan sebagai berikut:
                      <br />
                      <span className="inline-block mt-2 font-medium">
                        5: Sangat setuju
                        <br />
                        4: Setuju
                        <br />
                        3: Cukup setuju
                        <br />
                        2: Tidak setuju
                        <br />
                        1: Sangat tidak setuju
                      </span>
                    </li>
                    <li>Jawablah dengan jujur sesuai pendapat pribadimu.</li>
                    <li>
                      Jawaban yang kalian berikan tidak mempengaruhi nilai.
                    </li>
                  </ol>
                </div>
              </div>
            ) : (
              <div
                className="border rounded-3xl p-6 shadow-sm"
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                }}
              >
                <h2
                  className="text-xl md:text-2xl font-black text-center mb-6 uppercase"
                  style={{ color: theme.headingColor }}
                >
                  Angket Respon Guru Terhadap Media Simulasi WEBSWAP
                </h2>
                <div className="mb-6 max-w-sm space-y-4">
                  <div>
                    <label
                      className="block text-sm font-bold mb-2"
                      style={{ color: theme.headingColor }}
                    >
                      Nama lengkap:
                    </label>
                    <input
                      type="text"
                      placeholder="Nama guru..."
                      value={expertName}
                      onChange={(e) => setExpertName(e.target.value)}
                      className="w-full text-sm font-medium p-3 rounded-xl border focus:outline-none focus:ring-2"
                      style={{
                        background: theme.pageBg,
                        borderColor: theme.cardBorder,
                        color: theme.bodyColor,
                        outlineColor: theme.accentColor,
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-bold mb-2"
                      style={{ color: theme.headingColor }}
                    >
                      NIP:
                    </label>
                    <input
                      type="text"
                      placeholder="NIP guru..."
                      value={expertNip}
                      onChange={(e) => setExpertNip(e.target.value)}
                      className="w-full text-sm font-medium p-3 rounded-xl border focus:outline-none focus:ring-2"
                      style={{
                        background: theme.pageBg,
                        borderColor: theme.cardBorder,
                        color: theme.bodyColor,
                        outlineColor: theme.accentColor,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <h4
                    className="text-sm font-bold mb-2"
                    style={{ color: theme.headingColor }}
                  >
                    Petunjuk Pengisian:
                  </h4>
                  <ol
                    className="list-decimal list-outside ml-4 text-sm leading-relaxed space-y-2"
                    style={{ color: theme.bodyColor }}
                  >
                    <li>Bacalah pernyataan yang telah disediakan</li>
                    <li>
                      Beri tanda ceklis (√) pada jawaban yang dianggap sesuai
                      dengan keterangan berikut:
                      <br />
                      <span className="inline-block mt-2 font-medium">
                        5: Sangat setuju
                        <br />
                        4: Setuju
                        <br />
                        3: Cukup setuju
                        <br />
                        2: Tidak setuju
                        <br />
                        1: Sangat tidak setuju
                      </span>
                    </li>
                    <li>
                      Berikan masukan dan saran pada kolom yang telah disediakan
                    </li>
                  </ol>
                </div>
              </div>
            )}

            {/* respon tabs (Guru, Siswa) */}
            <div
              className="p-1.5 rounded-2xl flex w-full max-w-md mx-auto shadow-inner border"
              style={{
                background: theme.pageBg,
                borderColor: theme.cardBorder,
              }}
              data-html2canvas-ignore="true"
            >
              {[
                {
                  type: "guru",
                  label: "Respon Guru",
                  icon: BookOpen,
                  color: "#0ea5e9",
                },
                {
                  type: "siswa",
                  label: "Respon Siswa",
                  icon: Users,
                  color: "#f59e0b",
                },
              ].map((btn) => {
                const Icon = btn.icon;
                const isActive = respType === btn.type;
                return (
                  <button
                    key={btn.type}
                    onClick={() => setRespType(btn.type as any)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-200 ${isActive ? "shadow" : "opacity-60 hover:opacity-100"}`}
                    style={
                      isActive
                        ? { background: theme.cardBg, color: btn.color }
                        : { color: theme.headingColor }
                    }
                  >
                    <Icon size={14} />
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {/* DYNAMIC SCOREBOARD REPORT CARD */}
            <div
              className="rounded-3xl p-5 border flex flex-col md:flex-row items-center justify-between gap-6"
              style={{
                background: kelayakan.bg,
                borderColor: kelayakan.border,
              }}
            >
              <div className="flex items-center gap-4 text-center md:text-left">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 bg-white shadow border"
                  style={{ borderColor: kelayakan.border }}
                >
                  <Award size={32} style={{ color: kelayakan.warna }} />
                </div>
                <div>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <span
                      className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-white shadow-sm"
                      style={{
                        color: kelayakan.warna,
                        border: `1px solid ${kelayakan.border}`,
                      }}
                    >
                      Aspek {respType.toUpperCase()}
                    </span>
                  </div>
                  <h4
                    className="text-xl font-black mt-1 leading-none"
                    style={{ color: theme.headingColor }}
                  >
                    Skor Kepraktisan: {persentase}% Rata-rata {rataRata}/5.0
                  </h4>
                  <p
                    className="text-xs font-bold mt-1.5"
                    style={{ color: kelayakan.warna }}
                  >
                    Kategori &rArr;{" "}
                    <span className="underline decoration-2">
                      {kelayakan.teks
                        .replace("Sangat Valid", "Sangat Praktis")
                        .replace("Valid dengan Revisi Kecil", "Praktis")
                        .replace("Kurang Sesuai/Ditolak", "Tidak Praktis")}
                    </span>
                  </p>
                </div>
              </div>

              {/* ACTION TOOLBAR: RESET & PRINT */}
              <div
                className="flex gap-2.5 shrink-0"
                data-html2canvas-ignore="true"
              >
                <button
                  onClick={handleResetSkor}
                  className="px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition active:scale-95"
                  style={{
                    background: theme.cardBg,
                    borderColor: theme.cardBorder,
                    color: theme.headingColor,
                  }}
                >
                  <RefreshCw size={13} />
                  Reset Skor
                </button>
                <button
                  onClick={() =>
                    handleGeneratePDF(
                      "pdf-content-respon",
                      `Respon_${respType.toUpperCase()}_WEBSWAP`,
                    )
                  }
                  className="px-3 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow transition active:scale-95"
                  style={{ background: theme.accentGradient }}
                >
                  <Download size={13} />
                  Cetak Lembar
                </button>
              </div>
            </div>

            {/* TABLE INSTRUMENT */}
            <div
              className="overflow-x-auto rounded-3xl border shadow-sm"
              style={{
                background: theme.cardBg,
                borderColor: theme.cardBorder,
              }}
            >
              <table className="w-full text-left text-xs min-w-[900px]">
                <thead>
                  <tr
                    className="border-b"
                    style={{
                      background: theme.pageBg,
                      borderColor: theme.cardBorder,
                    }}
                  >
                    <th
                      className="p-4 px-5 font-black w-[50px]"
                      style={{ color: theme.headingColor }}
                    >
                      No
                    </th>
                    <th
                      className="p-4 font-black w-[140px]"
                      style={{ color: theme.headingColor }}
                    >
                      Aspek
                    </th>
                    <th
                      className="p-4 font-black"
                      style={{ color: theme.headingColor }}
                    >
                      Pernyataan
                    </th>
                    <th
                      className="p-4 font-black w-[250px] text-center"
                      style={{ color: theme.headingColor }}
                    >
                      Skor
                    </th>
                  </tr>
                </thead>
                <tbody
                  className="divide-y"
                  style={{ borderColor: theme.pageBg }}
                >
                  {currentItems.map((item, idx) => (
                    <tr
                      key={item.id}
                      className="transition"
                      style={{ borderBottom: `1px solid ${theme.pageBg}` }}
                    >
                      <td
                        className="p-4 px-5 font-bold"
                        style={{ color: theme.mutedColor }}
                      >
                        {idx + 1}
                      </td>
                      <td className="p-4 font-black">
                        <span
                          className="px-2.5 py-1 rounded-lg text-[10px] border"
                          style={{
                            background: theme.pageBg,
                            borderColor: theme.cardBorder,
                            color: theme.headingColor,
                          }}
                        >
                          {item.aspek}
                        </span>
                      </td>
                      <td
                        className="p-4 font-medium leading-relaxed max-w-[400px]"
                        style={{ color: theme.bodyColor }}
                      >
                        {item.butir}
                      </td>
                      {/* Interactive Radio/Button scores */}
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          {[1, 2, 3, 4, 5].map((num) => {
                            const isSelected = item.skor === num;
                            return (
                              <button
                                key={num}
                                onClick={() => updateSkor(item.id, num)}
                                className={`w-8 h-8 rounded-lg text-xs font-black border transition-all flex items-center justify-center ${isSelected ? "text-white shadow-sm" : ""}`}
                                style={
                                  isSelected
                                    ? {
                                        backgroundColor:
                                          respType === "guru"
                                            ? "#0ea5e9"
                                            : "#f59e0b",
                                        borderColor:
                                          respType === "guru"
                                            ? "#0ea5e9"
                                            : "#f59e0b",
                                      }
                                    : {
                                        background: theme.pageBg,
                                        borderColor: theme.cardBorder,
                                        color: theme.mutedColor,
                                      }
                                }
                              >
                                {num}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className="rounded-3xl border shadow-sm p-5 flex flex-col gap-2"
              style={{
                background: theme.cardBg,
                borderColor: theme.cardBorder,
              }}
            >
              <label
                className="block text-sm font-bold"
                style={{ color: theme.headingColor }}
              >
                {respType === "siswa" ? "Catatan:" : "Masukan dan saran:"}
              </label>
              <textarea
                value={saranKomentar}
                onChange={(e) => setSaranKomentar(e.target.value)}
                className="w-full text-sm font-medium p-3 rounded-xl border focus:outline-none focus:ring-2 min-h-[100px]"
                style={{
                  background: theme.pageBg,
                  borderColor: theme.cardBorder,
                  color: theme.bodyColor,
                  outlineColor: theme.accentColor,
                }}
                placeholder={
                  respType === "siswa"
                    ? "Tuliskan catatan kamu di sini..."
                    : "Berikan masukan dan saran..."
                }
              />
            </div>

            {/* Evaluator signature box bottom design */}
            <div
              className="flex flex-col md:flex-row items-start justify-between gap-6 p-6 border rounded-3xl"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.cardBorder,
              }}
            >
              <div className="max-w-md">
                <p
                  className="text-xs font-extrabold flex items-center gap-1.5"
                  style={{ color: theme.headingColor }}
                >
                  <CheckCircle size={14} style={{ color: theme.accentColor }} />
                  Rekomendasi Akhir Hasil Respon
                </p>
                <p
                  className="text-xs mt-2 leading-relaxed"
                  style={{ color: theme.bodyColor }}
                >
                  Berdasarkan hasil kalkulasi persentase respon
                  kepraktisan/kemenarikan ({persentase}%), maka media simulasi
                  interaktif WEBSWAP tergolong pada kategori{" "}
                  <strong style={{ color: theme.accentColor }}>
                    {kelayakan.teks.split("(")[0].trim()}
                  </strong>{" "}
                  dan mampu meningkatkan semangat serta pemahaman pemangku
                  kepentingan.
                </p>
              </div>

              {/* simulated signature */}
              <div
                className="shrink-0 text-center px-6 py-2 border border-dashed rounded-2xl"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.cardBorder,
                }}
              >
                <p
                  className="text-[10px] uppercase tracking-wider font-bold"
                  style={{ color: theme.mutedColor }}
                >
                  Tertanda Responden
                </p>
                <div className="h-10 my-1 flex items-center justify-center">
                  <span
                    className="font-serif italic text-base font-bold tracking-wide select-none"
                    style={{ color: theme.headingColor }}
                  >
                    {expertName ? expertName.split(".")[0] : ""}
                  </span>
                </div>
                <div
                  className="border-t pt-1"
                  style={{ borderColor: theme.cardBorder }}
                >
                  <p
                    className="text-[10px] font-black leading-none"
                    style={{ color: theme.headingColor }}
                  >
                    {expertName || "Nama Responden"}
                  </p>
                  <p
                    className="text-[9px] mt-0.5"
                    style={{ color: theme.mutedColor }}
                  >
                    {expertInstansi
                      ? expertInstansi.substring(0, 30)
                      : "Asal Institusi"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 5: PROTOTYPE */}
        {view === "prototype" && (
          <motion.div
            key="prototype-board"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6"
          >
            {/* Nav Back Header */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setView("menu")}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-bold transition hover:scale-105 shadow-sm"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.accentColor + "33",
                  color: theme.accentColor,
                }}
              >
                <ArrowLeft size={16} />
                Kembali ke Menu Utama
              </button>
              <span
                className="text-xs font-bold opacity-60 text-right"
                style={{ color: theme.headingColor }}
              >
                Research Hub &gt; Prototype
              </span>
            </div>

            {/* Header Banner */}
            <div
              className="rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden border-[3px] border-dashed"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.accentColor,
                boxShadow: `8px 8px 0px ${theme.accentColor}33`,
                backgroundImage: `linear-gradient(135deg, ${theme.cardBg}, ${theme.pageBg})`,
              }}
            >
              <div
                className="absolute top-0 right-0 w-full h-full opacity-[0.05] select-none pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.accentColor} 1px, transparent 1px), linear-gradient(to bottom, ${theme.accentColor} 1px, transparent 1px)`,
                  backgroundSize: "24px 24px",
                }}
              ></div>
              <div className="absolute -left-20 -top-20 w-64 h-64 bg-rose-500 rounded-full blur-[120px] opacity-[0.10]"></div>
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-indigo-500 rounded-full blur-[120px] opacity-[0.10]"></div>

              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 justify-between">
                <div className="max-w-2xl">
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-dashed text-xs font-bold mb-4 uppercase tracking-widest backdrop-blur-sm"
                    style={{
                      backgroundColor: theme.pageBg + "CC",
                      borderColor: theme.accentColor,
                      color: theme.headingColor,
                    }}
                  >
                    <Code2 size={14} style={{ color: theme.accentColor }} />{" "}
                    Technology Stack
                  </div>
                  <h2
                    className="text-4xl md:text-5xl font-black leading-tight mb-4 tracking-tight"
                    style={{ color: theme.headingColor }}
                  >
                    Arsitektur Prototype WEBSWAP
                  </h2>
                  <p
                    className="text-sm md:text-base leading-relaxed font-medium"
                    style={{ color: theme.bodyColor }}
                  >
                    WEBSWAP dibangun menggunakan tumpukan teknologi modern yang
                    dirancang untuk performa, skalabilitas, dan pengalaman
                    pengguna yang mulus. Kombinasi infrastruktur awan
                    termutakhir dengan antarmuka dinamis untuk edukasi
                    interaktif.
                  </p>
                </div>
              </div>
            </div>

            {/* Bento Grid Tools */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Google AI Studio & Antigravity */}
              <div
                className="col-span-1 lg:col-span-2 rounded-[2rem] p-8 border-[3px] border-dashed transition-all relative overflow-hidden group hover:-translate-y-1"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.accentColor,
                  boxShadow: `6px 6px 0px ${theme.accentColor}33`,
                  backgroundImage: `linear-gradient(135deg, ${theme.cardBg}, ${theme.pageBg})`,
                }}
              >
                <div
                  className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform duration-500"
                  style={{ color: theme.accentColor }}
                >
                  <Cpu size={140} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-dashed"
                      style={{
                        backgroundColor: theme.pageBg,
                        borderColor: theme.accentColor,
                      }}
                    >
                      <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg"
                        className="w-7 h-7 grayscale opacity-80"
                        alt="Google"
                      />
                    </div>
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white border-2 border-dashed"
                      style={{
                        backgroundColor: theme.accentColor,
                        borderColor: theme.headingColor,
                      }}
                    >
                      <Rocket size={26} />
                    </div>
                  </div>
                  <h3
                    className="text-2xl font-black mb-2"
                    style={{ color: theme.headingColor }}
                  >
                    Google AI Studio & Antigravity
                  </h3>
                  <p
                    className="text-sm leading-relaxed max-w-lg mb-6 font-medium"
                    style={{ color: theme.bodyColor }}
                  >
                    Model kecerdasan buatan dari Google AI Studio dikombinasikan
                    dengan platform agen otonom Antigravity digunakan sebagai
                    kerangka kerja pengembangan sistem rekayasa perangkat lunak.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="px-4 py-2 text-[11px] font-extrabold rounded-full border-2 border-dashed"
                      style={{
                        backgroundColor: theme.pageBg,
                        color: theme.headingColor,
                        borderColor: theme.accentColor,
                      }}
                    >
                      GEMINI PRO
                    </span>
                    <span
                      className="px-4 py-2 text-[11px] font-extrabold rounded-full border-2 border-dashed"
                      style={{
                        backgroundColor: theme.pageBg,
                        color: theme.headingColor,
                        borderColor: theme.accentColor,
                      }}
                    >
                      AI PROMPTING
                    </span>
                    <span
                      className="px-4 py-2 text-[11px] font-extrabold rounded-full border-2 border-dashed"
                      style={{
                        backgroundColor: theme.pageBg,
                        color: theme.headingColor,
                        borderColor: theme.accentColor,
                      }}
                    >
                      ANTIGRAVITY AGENT
                    </span>
                  </div>
                </div>
              </div>

              {/* Google Cloud Run */}
              <div
                className="col-span-1 border-[3px] border-dashed rounded-[2rem] p-8 transition-all relative overflow-hidden group hover:-translate-y-1"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.accentColor,
                  boxShadow: `6px 6px 0px ${theme.accentColor}33`,
                  backgroundImage: `linear-gradient(135deg, ${theme.cardBg}, ${theme.pageBg})`,
                }}
              >
                <div className="relative z-10 h-full flex flex-col">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-dashed mb-6"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg"
                      className="w-8 h-8"
                      alt="Cloud Run"
                    />
                  </div>
                  <h3
                    className="text-xl font-black mb-2"
                    style={{ color: theme.headingColor }}
                  >
                    Google Cloud Run
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-6 flex-1 font-medium"
                    style={{ color: theme.bodyColor }}
                  >
                    Platform serverless enterprise-grade untuk men-deploy
                    kontainer aplikasi WEBSWAP agar dapat diskalakan secara
                    otomatis.
                  </p>
                  <div
                    className="pt-4 border-t-2 border-dashed"
                    style={{ borderColor: theme.accentColor + "80" }}
                  >
                    <span
                      className="text-[10px] font-black uppercase tracking-widest"
                      style={{ color: theme.accentColor }}
                    >
                      Deployment Infrastructure
                    </span>
                  </div>
                </div>
              </div>

              {/* Figma & UI/UX */}
              <div
                className="col-span-1 border-[3px] border-dashed rounded-[2rem] p-8 transition-all relative overflow-hidden group hover:-translate-y-1"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.accentColor,
                  boxShadow: `6px 6px 0px ${theme.accentColor}33`,
                  backgroundImage: `linear-gradient(135deg, ${theme.cardBg}, ${theme.pageBg})`,
                }}
              >
                <div className="relative z-10 h-full flex flex-col">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-dashed mb-6"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg"
                      className="w-7 h-7"
                      alt="Figma"
                    />
                  </div>
                  <h3
                    className="text-xl font-black mb-2"
                    style={{ color: theme.headingColor }}
                  >
                    Figma Design
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-6 flex-1 font-medium"
                    style={{ color: theme.bodyColor }}
                  >
                    Rancangan tata letak antarmuka, wireframing, dan visualisasi
                    interaksi desain untuk menghasilkan UI/UX kelas atas.
                  </p>
                  <div
                    className="pt-4 border-t-2 border-dashed"
                    style={{ borderColor: theme.accentColor + "80" }}
                  >
                    <span
                      className="text-[10px] font-black uppercase tracking-widest"
                      style={{ color: theme.accentColor }}
                    >
                      Interface Design UI/UX
                    </span>
                  </div>
                </div>
              </div>

              {/* GitHub */}
              <div
                className="col-span-1 border-[3px] border-dashed rounded-[2rem] p-8 transition-all relative overflow-hidden group hover:-translate-y-1"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.accentColor,
                  boxShadow: `6px 6px 0px ${theme.accentColor}33`,
                  backgroundImage: `linear-gradient(135deg, ${theme.cardBg}, ${theme.pageBg})`,
                }}
              >
                <div className="relative z-10 h-full flex flex-col">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-dashed mb-6"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                      className="w-8 h-8 filter opacity-80"
                      alt="GitHub"
                    />
                  </div>
                  <h3
                    className="text-xl font-black mb-2"
                    style={{ color: theme.headingColor }}
                  >
                    GitHub Repositori
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-6 flex-1 font-medium"
                    style={{ color: theme.bodyColor }}
                  >
                    Manajemen kode sumber dan kolaborasi versi (version control)
                    disimpan pada ekosistem repositori terstruktur.
                  </p>
                  <div
                    className="pt-4 border-t-2 border-dashed"
                    style={{ borderColor: theme.accentColor + "80" }}
                  >
                    <span
                      className="text-[10px] font-black uppercase tracking-widest"
                      style={{ color: theme.accentColor }}
                    >
                      Version Control
                    </span>
                  </div>
                </div>
              </div>

              {/* Firebase */}
              <div
                className="col-span-1 border-[3px] border-dashed rounded-[2rem] p-8 transition-all relative overflow-hidden group hover:-translate-y-1"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.accentColor,
                  boxShadow: `6px 6px 0px ${theme.accentColor}33`,
                  backgroundImage: `linear-gradient(135deg, ${theme.cardBg}, ${theme.pageBg})`,
                }}
              >
                <div className="relative z-10 h-full flex flex-col">
                  <div
                    className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center border-2 border-dashed mb-6"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg"
                      className="w-8 h-8"
                      alt="Firebase"
                    />
                  </div>
                  <h3
                    className="text-xl font-black mb-2"
                    style={{ color: theme.headingColor }}
                  >
                    Firebase Studio
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-6 flex-1 font-medium"
                    style={{ color: theme.bodyColor }}
                  >
                    Infrastruktur backend-as-a-service yang menaungi basis data
                    real-time, autentikasi pengguna, dan penyimpanan aset.
                  </p>
                  <div
                    className="pt-4 border-t-2 border-dashed"
                    style={{ borderColor: theme.accentColor + "80" }}
                  >
                    <span
                      className="text-[10px] font-black uppercase tracking-widest"
                      style={{ color: theme.accentColor }}
                    >
                      Backend & Database
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Frontend & Backend Footer */}
            <div
              className="p-8 rounded-[2.5rem] border-[3px] border-dashed flex flex-col md:flex-row gap-8 items-center justify-between mt-2"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.accentColor,
                boxShadow: `6px 6px 0px ${theme.accentColor}33`,
                backgroundImage: `linear-gradient(135deg, ${theme.cardBg}, ${theme.pageBg})`,
              }}
            >
              <div className="flex-1 w-full">
                <h4
                  className="text-[11px] font-black uppercase tracking-widest mb-3"
                  style={{ color: theme.accentColor }}
                >
                  Frontend Visual Stack
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                      boxShadow: `3px 3px 0px ${theme.accentColor}33`,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                      className="w-5 h-5"
                      alt="React"
                    />
                    <span
                      className="text-sm font-bold"
                      style={{ color: theme.headingColor }}
                    >
                      React.js
                    </span>
                  </div>
                  <div
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                      boxShadow: `3px 3px 0px ${theme.accentColor}33`,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
                      className="w-5 h-5"
                      alt="Tailwind"
                    />
                    <span
                      className="text-sm font-bold"
                      style={{ color: theme.headingColor }}
                    >
                      Tailwind CSS
                    </span>
                  </div>
                  <div
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                      boxShadow: `3px 3px 0px ${theme.accentColor}33`,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
                      className="w-5 h-5"
                      alt="TS"
                    />
                    <span
                      className="text-sm font-bold"
                      style={{ color: theme.headingColor }}
                    >
                      TypeScript
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="hidden md:block w-[3px] h-16 mx-4 border-l-[3px] border-dashed"
                style={{ borderColor: theme.accentColor }}
              ></div>
              <div className="flex-1 w-full">
                <h4
                  className="text-[11px] font-black uppercase tracking-widest mb-3"
                  style={{ color: theme.accentColor }}
                >
                  Backend Core Stack
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                      boxShadow: `3px 3px 0px ${theme.accentColor}33`,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
                      className="w-5 h-5"
                      alt="Node"
                    />
                    <span
                      className="text-sm font-bold"
                      style={{ color: theme.headingColor }}
                    >
                      Node.js
                    </span>
                  </div>
                  <div
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: theme.pageBg,
                      borderColor: theme.accentColor,
                      boxShadow: `3px 3px 0px ${theme.accentColor}33`,
                    }}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg"
                      className="w-5 h-5"
                      alt="Firestore"
                    />
                    <span
                      className="text-sm font-bold"
                      style={{ color: theme.headingColor }}
                    >
                      Cloud Firestore
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 5: STORYBOARD */}
        {view === "storyboard" && (
          <motion.div
            key="storyboard-details"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6"
          >
            {/* Nav Back Header */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setView("menu")}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-bold bg-white transition hover:scale-105 shadow-sm"
                style={{
                  borderColor: theme.accentColor + "33",
                  color: theme.accentColor,
                }}
              >
                <ArrowLeft size={16} />
                Kembali ke Menu Utama
              </button>
              <span className="text-xs font-bold opacity-60 text-right">
                Lampiran &gt; Storyboard
              </span>
            </div>

            {/* Header banner Storyboard card */}
            <div
              className="rounded-[2rem] p-6 sm:p-8 relative overflow-hidden shadow-sm"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.4))",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.6)",
                boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.05)",
              }}
            >
              <div
                className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-20"
                style={{
                  background: `radial-gradient(circle, ${theme.accentColor}, transparent)`,
                }}
              />
              <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-sm"
                      style={{ background: theme.accentColor }}
                    >
                      Storyboard Visual
                    </span>
                  </div>
                  <h1
                    className="text-3xl font-extrabold leading-tight drop-shadow-sm"
                    style={{ color: theme.headingColor }}
                  >
                    Storyboard WEBSWAP
                  </h1>
                  <p
                    className="text-xs sm:text-sm mt-2 max-w-xl leading-relaxed font-medium"
                    style={{ color: theme.bodyColor }}
                  >
                    Rancangan visual interaksi layar demi layar dari media
                    simulasi WEBSWAP. Menunjukkan bagaimana alur belajar dan
                    bermain yang menyenangkan dirancang untuk siswa.
                  </p>
                </div>
              </div>
            </div>

            {/* Storyboard Grid / Timeline */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-4 relative">
              {[
                {
                  id: 1,
                  title: "Beranda & Pintu Masuk",
                  icon: "👋",
                  color: "#3b82f6",
                  desc: "Siswa disambut oleh maskot (SOWIE, PILA, PIKO) dan dapat memasukkan nama serta memilih avatar. Tema visual ceria memulai pengalaman.",
                  bg: "from-blue-100 to-white",
                  border: "border-blue-200",
                },
                {
                  id: 2,
                  title: "Pojok Pintar (Materi)",
                  icon: "📚",
                  color: "#10b981",
                  desc: "Modul interaktif menyajikan materi teks dan visual tentang jenis sampah: Organik, Anorganik, dan B3, dilengkapi dengan panduan suara.",
                  bg: "from-emerald-100 to-white",
                  border: "border-emerald-200",
                },
                {
                  id: 3,
                  title: "Zona Bermain",
                  icon: "🎮",
                  color: "#f59e0b",
                  desc: "Berisi pilihan mini-game interaktif edukatif. Siswa dapat mempraktikkan cara memilah sampah ke tempat sampah yang tepat secara menyenangkan.",
                  bg: "from-amber-100 to-white",
                  border: "border-amber-200",
                },
                {
                  id: 4,
                  title: "Misi & Kuis",
                  icon: "🎯",
                  color: "#ef4444",
                  desc: "Evaluasi pemahaman siswa lewat soal pilihan ganda interaktif. Siswa mendapatkan koin dan poin XP setiap kali menjawab dengan benar.",
                  bg: "from-rose-100 to-white",
                  border: "border-rose-200",
                },
                {
                  id: 5,
                  title: "Papan Skor & Reward",
                  icon: "🏆",
                  color: "#8b5cf6",
                  desc: "Menampilkan peringkat siswa di kelas, koleksi lencana (badge) yang sudah diraih, dan ringkasan level untuk memicu semangat kompetisi positif.",
                  bg: "from-purple-100 to-white",
                  border: "border-purple-200",
                },
                {
                  id: 6,
                  title: "Forum Diskusi",
                  icon: "💬",
                  color: "#ec4899",
                  desc: "Ruang interaksi sosial tempat siswa dapat mengirim pesan, memamerkan lencana, dan berdiskusi dengan teman sekelas serta guru.",
                  bg: "from-pink-100 to-white",
                  border: "border-pink-200",
                },
                {
                  id: 7,
                  title: "Eco-Poster",
                  icon: "🎨",
                  color: "#06b6d4",
                  desc: "Aktivitas kreatif merancang poster lingkungan. Siswa menyusun elemen gambar dan teks untuk mengampanyekan gaya hidup berkelanjutan.",
                  bg: "from-cyan-100 to-white",
                  border: "border-cyan-200",
                },
                {
                  id: 8,
                  title: "Eco-Essay",
                  icon: "📝",
                  color: "#14b8a6",
                  desc: "Fitur menulis esai atau jurnal refleksi tentang aksi lingkungan yang telah dilakukan, membangun kemampuan literasi dan kepedulian.",
                  bg: "from-teal-100 to-white",
                  border: "border-teal-200",
                },
                {
                  id: 9,
                  title: "Riwayat Aktivitas",
                  icon: "🕒",
                  color: "#6366f1",
                  desc: "Mencatat semua aktivitas siswa secara kronologis, mulai dari menyelesaikan misi, bermain game, hingga poin yang dikumpulkan.",
                  bg: "from-indigo-100 to-white",
                  border: "border-indigo-200",
                },
                {
                  id: 10,
                  title: "Profil Saya",
                  icon: "👤",
                  color: "#84cc16",
                  desc: "Halaman personalisasi siswa untuk melihat perkembangan avatar, status lencana terkini, pengaturan, dan total poin yang terkumpul.",
                  bg: "from-lime-100 to-white",
                  border: "border-lime-200",
                },
                {
                  id: 11,
                  title: "Dasbor Guru (Rapor)",
                  icon: "📊",
                  color: "#d946ef",
                  desc: "Tampilan khusus bagi guru untuk memantau nilai rapor, progres setiap siswa, dan mengelola anggota kelas di menu Daftar Siswa.",
                  bg: "from-fuchsia-100 to-white",
                  border: "border-fuchsia-200",
                },
                {
                  id: 12,
                  title: "Administrasi Guru",
                  icon: "📋",
                  color: "#f97316",
                  desc: "Akses guru ke Modul Ajar, LKPD Individu & Kelompok, serta mengelola misi-misi pembelajaran dan Peta Perjalanan.",
                  bg: "from-orange-100 to-white",
                  border: "border-orange-200",
                },
              ].map((scene) => (
                <div
                  key={scene.id}
                  className={`relative p-1 rounded-3xl bg-gradient-to-br ${scene.bg} ${scene.border} border-2 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md group`}
                >
                  <div className="absolute top-4 right-4 text-3xl opacity-20 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-110 transform">
                    {scene.icon}
                  </div>

                  {/* Glass Card Inner */}
                  <div className="bg-white/60 backdrop-blur-md rounded-[1.25rem] p-5 h-full border border-white/50 flex flex-col relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center font-black text-white shadow-inner text-sm"
                        style={{ backgroundColor: scene.color }}
                      >
                        {scene.id}
                      </div>
                      <h4 className="font-extrabold text-slate-800 text-lg">
                        {scene.title}
                      </h4>
                    </div>

                    {/* Fake UI Wireframe illustration */}
                    <div className="w-full h-32 rounded-xl bg-gradient-to-tr from-slate-100 to-slate-50 border border-slate-200/60 mb-4 p-3 flex flex-col gap-2 shadow-inner overflow-hidden relative">
                      {/* Wireframe header */}
                      <div className="w-full flex items-center justify-between">
                        <div className="w-16 h-3 rounded-full bg-slate-200"></div>
                        <div className="flex gap-1">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{
                              backgroundColor: scene.color,
                              opacity: 0.2,
                            }}
                          ></div>
                          <div className="w-4 h-4 rounded-full bg-slate-200"></div>
                        </div>
                      </div>
                      {/* Wireframe body */}
                      <div className="flex-1 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center bg-white/50">
                        <span className="text-4xl filter drop-shadow-sm">
                          {scene.icon}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      {scene.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Download/Export Action */}
            <div className="flex justify-center mt-6">
              <button
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${theme.accentColor}, ${theme.accentColor}cc)`,
                }}
              >
                <Download size={18} />
                Unduh Storyboard Lengkap (PDF)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER METADATA CREDIT */}
      <div className="flex items-center justify-center gap-2 py-4 mt-4 border-t border-slate-100">
        <Recycle size={13} style={{ color: theme.accentColor }} />
        <span className="text-[11px] font-medium text-slate-400">
          WEBSWAP Hub &middot; Skripsi Astri Ainun Najib &middot; UPI Cibiru
          &middot; 2026
        </span>
      </div>
    </div>
  );
}
