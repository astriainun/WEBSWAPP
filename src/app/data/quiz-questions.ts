// 20 soal asesmen "Karakter Peduli Lingkungan" — Kelas V SD (kelas tinggi)
// Mengukur SIKAP & KARAKTER (bukan kognitif murni). Termasuk soal HOTS (analisis).
// Pretest dan Posttest memakai soal yang SAMA.

export type QuizQuestion = {
  q: string;
  options: string[];
  answer: number;
  type?: "sikap" | "hots";
};

export const PRETEST_POSTTEST_QUESTIONS: QuizQuestion[] = [
  {
    q: "Saat istirahat kamu melihat bungkus permen tergeletak di lantai kelas. Apa yang sebaiknya kamu lakukan?",
    options: [
      "Membiarkannya, itu bukan sampahku",
      "Memungutnya dan membuang ke tempat sampah",
      "Menendangnya keluar dari kelas",
      "Melapor ke guru saja tanpa memungutnya",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Ibu memberimu uang jajan dan kantong plastik. Sikap peduli lingkungan yang kamu pilih adalah...",
    options: [
      "Memakai plastik baru setiap hari biar praktis",
      "Membawa tas kain sendiri agar tidak menambah sampah plastik",
      "Membiarkan ibu yang memutuskan",
      "Membuang plastik begitu sampai sekolah",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Di kantin sekolah disediakan piring biasa dan styrofoam. Pilihanmu...",
    options: [
      "Styrofoam, lebih keren",
      "Piring biasa, karena bisa dipakai berulang",
      "Dua-duanya biar banyak",
      "Membawa pulang styrofoam untuk dipakai lagi",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Lampu kelas masih menyala saat semua siswa pulang. Tindakanmu...",
    options: [
      "Membiarkan, itu tugas penjaga",
      "Mematikan lampu sebelum keluar kelas",
      "Menyalakan semua lampu sekalian",
      "Menyalakan kipas juga supaya ramai",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Sekolahmu pakai 5 botol air mineral plastik per hari per kelas (10 kelas). Dalam seminggu (5 hari sekolah), berapa banyak sampah botol yang dihasilkan, dan apa solusi paling tepat?",
    options: [
      "50 botol (biarkan saja, sudah biasa)",
      "250 botol (solusinya menyuruh petugas sekolah membersihkannya)",
      "250 botol (solusi terbaik membiasakan membawa botol minum sendiri)",
      "100 botol (tidak masalah karena bisa dijual)",
    ],
    answer: 2,
    type: "hots",
  },
  {
    q: "Pak Tani membuang pestisida bekas ke selokan dekat sawah. Beberapa bulan kemudian ikan di sungai mati. Apa hubungan keduanya?",
    options: [
      "Tidak berhubungan, ikan mati karena cuaca",
      "Pestisida mengalir ke sungai, mencemari air, dan meracuni ikan",
      "Ikan mati karena terlalu banyak makan",
      "Karena pak tani jarang menyiram sawah",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "Saat ulang tahun kamu boleh memilih kado. Yang paling mencerminkan peduli lingkungan...",
    options: [
      "Banyak balon plastik & confetti sekali pakai",
      "Pohon kecil untuk ditanam di halaman",
      "Mainan plastik baru tiap hari",
      "Pesta besar dengan banyak styrofoam",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Kamu sedang membantu kerja bakti di taman. Akasya mengumpulkan daun kering lalu membuangnya ke lubang tanah dan menutupinya. Sementara Toni mengubur botol minuman plastik ke dalam tanah agar taman terlihat cepat bersih. Bagaimana kamu menilai tindakan mereka?",
    options: [
      "Keduanya benar karena menanam sampah di tanah adalah cara menyembunyikan kotoran.",
      "Tindakan Budi benar karena daun akan menjadi pupuk, tetapi tindakan Toni sangat salah karena plastik akan merusak dan meracuni tanah.",
      "Keduanya salah karena semua sampah (daun dan plastik) harus dibakar.",
      "Tindakan Toni lebih baik karena botol plastik akan menampung air di dalam tanah.",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "Kamu ingin mendapatkan poin di Media Simulasi WEBSWAP dengan cara menukarkan sampah bungkus kopi plastik dari rumah. Namun, bungkus tersebut masih lengket oleh sisa gula. Apa tindakan yang harus kamu lakukan sebelum memfotonya?",
    options: [
      "Membuangnya ke tempat sampah karena sudah kotor dan tidak berguna.",
      "Mencucinya dengan sedikit air sabun, menjemurnya hingga kering, baru kemudian difoto dan disetorkan.",
      "Langsung memfotonya dari jauh agar lengketnya tidak terlihat di kamera.",
      "Menyemprotkan parfum ke bungkus tersebut agar wangi.",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "Saat berjalan di halaman sekolah, kamu sedang mengunyah permen karet dan memegang bungkus plastiknya. Di depanmu ada dua tong sampah: Tong Sampah Hijau (Organik) dan Tong Sampah Kuning (Anorganik). Tindakan paling cerdas yang kamu lakukan adalah...",
    options: [
      "Membuang keduanya ke tong kuning karena semuanya dianggap sampah.",
      "Membuang bungkus plastik ke tong kuning, lalu membuang permen karet sembarangan ke tanah.",
      "Membuang permen karet ke tong hijau (karena sisa makanan) dan membuang bungkus plastiknya ke tong kuning.",
      "Menempelkan permen karet di tiang bendera agar tidak mengotori tong sampah.",
    ],
    answer: 2,
    type: "hots",
  },
  {
    q: "Di kantin sekolah tersedia sedotan kertas dan sedotan plastik. Namun, saat membeli jus jus buah, kamu memilih menolak kedua sedotan tersebut dan meminumnya langsung dari bibir gelas. Tindakanmu ini adalah yang paling tepat karena...",
    options: [
      "Kamu bertindak mencegah (Reduce) terciptanya sampah sekali pakai, baik itu sampah plastik maupun kertas.",
      "Kamu merasa sedotan kertas terlalu mahal.",
      "Minum langsung dari gelas membuat jus terasa lebih manis.",
      "Memakai sedotan membuat kamu terlihat seperti anak kecil.",
    ],
    answer: 0,
    type: "hots",
  },
  {
    q: 'Teman-teman mengejekmu dengan sebutan "pemulung" karena kamu memungut sampah botol plastik bersih di lapangan untuk didaur ulang. Respons tindakan terbaik yang menunjukkan karakter peduli lingkunganmu adalah...',
    options: [
      "Marah besar dan membuang kembali botol tersebut ke tengah lapangan.",
      "Menangis dan melaporkan mereka ke guru agar mereka dihukum.",
      "Tidak peduli dengan ejekan itu, tetap memungutnya, dan perlahan mencontohkan bahwa tindakanmu bermanfaat bagi bumi.",
      "Memaksa mereka memungut sampah sambil memarahi mereka balik.",
    ],
    answer: 2,
    type: "sikap",
  },
  {
    q: "Ayahmu baru saja membeli kulkas baru. Kardus pembungkusnya sangat besar dan menumpuk di garasi. Ayah berniat membakar kardus tersebut di halaman agar garasi kembali luas. Tindakan yang sebaiknya kamu sarankan kepada ayah adalah...",
    options: [
      "Membantu ayah menyiramkan bensin agar kardusnya lebih cepat terbakar habis.",
      "Melarang ayah membakarnya karena asapnya berpolusi, dan menyarankan untuk melipat kardusnya lalu diberikan ke bank sampah atau pengepul barang bekas.",
      "Membuang kardus besar itu ke selokan depan rumah saat malam hari.",
      "Membiarkan ayah membakarnya karena itu rumah ayah sendiri.",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "Sekolahmu memiliki aturan wajib membawa tumbler (botol minum) sendiri. Suatu hari kamu lupa membawanya. Saat kamu sangat haus di kantin, tindakan paling bijaksana untuk mencegah munculnya sampah plastik baru adalah...",
    options: [
      "Terpaksa membeli air mineral botol plastik, tapi botolnya disembunyikan agar tidak ketahuan guru.",
      "Meminjam gelas kaca/plastik milik ibu kantin, minum di tempat, lalu membantunya mencuci gelas tersebut.",
      "Meminta air dari botol teman dengan meminjam sedotan plastik sekali pakai dari kantin.",
      "Menahan haus sampai pulang sekolah meskipun tubuhmu lemas.",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "Kamu adalah ketua kelas. Setiap selesai jam pelajaran Seni Budaya, membuat prakarya, lantai kelas selalu penuh dengan sisa guntingan kertas dan lem. Peraturan kelas apa yang akan kamu buat untuk menumbuhkan karakter peduli lingkungan teman-temanmu?",
    options: [
      "Meminta Kepala Sekolah menghapus pelajaran Seni Budaya dari jadwal.",
      "Mengumpulkan uang kas untuk membayar penjaga sekolah agar mau membersihkan kelas kalian.",
      "Membuat aturan wajib: 5 menit sebelum bel istirahat, seluruh siswa harus memungut dan memilah sisa prakaryanya masing-masing ke tong sampah.",
      "Membiarkan kelas kotor karena itu tandanya teman-temanmu sangat kreatif.",
    ],
    answer: 2,
    type: "hots",
  },
  {
    q: "Ibumu mengganti baterai jam dinding yang mati. Kamu melihat Ibumu hendak membuang baterai bekas tersebut ke dalam pot tanaman hias di teras. Tindakan yang harus kamu lakukan adalah...",
    options: [
      "Membiarkannya karena pot tanaman akan terlihat lebih menarik dengan hiasan baterai.",
      "Menjelaskan kepada Ibu bahwa baterai mengandung racun kimia (B3) yang akan mematikan tanaman, lalu membuangnya ke tempat khusus sampah berbahaya.",
      "Mengambil baterai tersebut lalu membuangnya ke jalan raya.",
      "Menyiram baterai tersebut dengan air sebanyak-banyaknya agar racunnya menghilang.",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "Pakaian seragam dan beberapa kaos harianmu sudah kekecilan karena kamu semakin tinggi. Kondisi bajunya masih sangat bagus, tidak bernoda, dan tidak robek. Tindakan peduli lingkungan yang memiliki manfaat sosial paling baik adalah...",
    options: [
      "Menggunting baju-baju tersebut menjadi bentuk kecil-kecil lalu dibuang ke tong sampah agar muat.",
      "Mencucinya dengan bersih lalu menyumbangkannya ke panti asuhan atau adik kelas yang membutuhkan (Reuse).",
      "Menjadikan semua baju bagus tersebut sebagai kain pel lantai.",
      "Membakarnya di belakang rumah agar lemari kembali kosong.",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Saat merayakan ulang tahun, temanmu membagikan kotak snack (makanan ringan). Setelah kamu memakan isinya, tersisa kotak kardus yang bersih dan utuh. Tindakan daur ulang paling sederhana yang bisa kamu lakukan dengan kotak kardus bersih tersebut adalah...",
    options: [
      "Merobeknya sampai hancur tak berbentuk lalu membuangnya.",
      "Membawanya pulang untuk dijadikan kotak penyimpanan pensil warna atau tempat menyimpan mainan kecil di meja belajarmu (Reuse).",
      "Membuangnya ke dalam selokan agar terbawa air.",
      "Menumpuknya di kolong meja kelas sampai akhir semester.",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "Kakak membelikanmu hadiah yang dibungkus rapat dengan kardus, selotip, dan plastik gelembung (bubble wrap). Tindakan terbaik setelah selesai membuka hadiah tersebut adalah...",
    options: [
      "Mengumpulkan kardus dan bubble wrap secara rapi untuk disimpan, siapa tahu bisa dipakai lagi saat kamu ingin membungkus kado untuk orang lain.",
      "Meremas semuanya sampai lecek lalu melemparnya ke halaman tetangga.",
      "Membakar semuanya saat itu juga agar rumah tidak berantakan.",
      "Membuang plastik pelindung tersebut ke tong sampah sisa makanan (Organik).",
    ],
    answer: 0,
    type: "hots",
  },
  {
    q: "Sebagai siswa yang aktif menggunakan WEBSWAP dan telah mendapatkan lencana Hero Lingkungan, kamu ditantang untuk mengurangi sampah plastik di rumah. Tindakan nyata mana yang membuktikan kamu pantas disebut Hero Lingkungan?",
    options: [
      "Memerintah orang tua untuk memungut semua sampah di rumah, sedangkan kamu hanya memfotonya.",
      "Menolak kantong kresek dari kasir minimarket dan selalu mengingatkan ibu untuk membawa totebag (tas kain) setiap kali pergi berbelanja.",
      "Menyembunyikan sampah plastik rumah ke lahan kosong milik tetangga.",
      "Membakar semua sampah plastik di rumah pada malam hari agar tidak terlihat asapnya.",
    ],
    answer: 1,
    type: "hots",
  },
];

export const MISI_KUIS_QUESTIONS: QuizQuestion[] = [
  {
    q: "Siapakah nama maskot utama WEBSWAP yang bercita-cita mewujudkan lingkungan bersih?",
    options: ["Piko", "Pila", "Sowie", "Bumi"],
    answer: 2,
  },
  {
    q: "Maskot PILA dikenal dengan cirinya yaitu...",
    options: [
      "Memakai kacamata",
      "Memakai topi merah",
      "Memakai hijab hijau",
      "Membawa sapu",
    ],
    answer: 2,
  },
  {
    q: "Maskot PIKO memiliki ciri khas memakai...",
    options: [
      "Topi merah",
      "Kacamata renang",
      "Jas hujan",
      "Sepatu bot kuning",
    ],
    answer: 0,
  },
  {
    q: "Tujuan utama kita di WEBSWAP adalah menjadi seorang...",
    options: ["Hero Game", "Hero Lingkungan", "Pahlawan Super", "Juara Kelas"],
    answer: 1,
  },
  {
    q: "Lencana 'Hero Lingkungan' diberikan kepada siswa yang...",
    options: [
      "Sering membeli sampah plastik",
      "Cepat menyelesaikan puzzle",
      "Aktif belajar memilah sampah dan peduli lingkungan",
      "Mengumpulkan uang banyak",
    ],
    answer: 2,
  },
  {
    q: "Tong sampah warna hijau di WEBSWAP digunakan khusus untuk sampah...",
    options: ["Plastik", "Organik", "B3", "Kertas"],
    answer: 1,
  },
  {
    q: "Tong sampah warna kuning di WEBSWAP digunakan untuk sampah...",
    options: ["Anorganik", "Sisa makanan", "Baterai", "Daun kering"],
    answer: 0,
  },
  {
    q: "Tong sampah warna merah di WEBSWAP digunakan untuk menampung...",
    options: [
      "B3 (Bahan Berbahaya)",
      "Sisa sayuran",
      "Botol minuman",
      "Bungkus snack",
    ],
    answer: 0,
  },
  {
    q: "Mengapa kita perlu memilah sampah seperti yang diajarkan SOWIE?",
    options: [
      "Agar tempat sampah terlihat penuh",
      "Mempermudah daur ulang dan mencegah pencemaran",
      "Karena disuruh guru",
      "Agar sampah lebih berat",
    ],
    answer: 1,
  },
  {
    q: "Eco Quiz di WEBSWAP ditujukan agar siswa bisa...",
    options: [
      "Bermain-main saja",
      "Meninggalkan pelajaran",
      "Mengumpulkan XP, bintang, dan mengingat cara memilah sampah",
      "Menonton animasi SOWIE",
    ],
    answer: 2,
  },
  {
    q: "Bintang yang didapat di Eco Quiz akan masuk ke dalam...",
    options: [
      "Kotak pensil",
      "Celengan",
      "Leaderboard Kelas (Papan Skor)",
      "Buku tulis",
    ],
    answer: 2,
  },
  {
    q: "Saat SOWIE melihat banyak sampah plastik di sekolah, SOWIE akan merasa...",
    options: [
      "Sangat gembira",
      "Biasa saja",
      "Sedih karena bumi jadi kotor",
      "Marah pada gurau",
    ],
    answer: 2,
  },
  {
    q: "Game 'Tarik Tambang' di WEBSWAP mengajarkan kita tentang...",
    options: [
      "Mencari sampah organik",
      "Melawan monster sampah dengan kekuatan bersama dan memilah B3",
      "Mencabut rumput",
      "Permainan tradisional semata",
    ],
    answer: 1,
  },
  {
    q: "Sampah jenis apa yang dapat diubah menjadi pupuk kompos?",
    options: [
      "Organik (sisa makanan, daun)",
      "Anorganik (plastik, kaca)",
      "B3 (baterai, obat)",
      "Kertas (kardus kotor)",
    ],
    answer: 0,
  },
  {
    q: "Dalam game 'Mencocokkan', kamu harus...",
    options: [
      "Menghitung jumlah sampah",
      "Mencocokkan pasangan kartu sampah yang sama",
      "Membuang kartu ke tempat sampah",
      "Mewarnai kartu",
    ],
    answer: 1,
  },
  {
    q: "Sikap 'Reduce' atau mengurangi sampah berarti...",
    options: [
      "Membuang sampah lebih sedikit",
      "Mencegah penggunaan bahan yang berpotensi jadi sampah, seperti menolak sedotan plastik",
      "Menimbun sampah di kebun",
      "Membeli banyak barang baru",
    ],
    answer: 1,
  },
  {
    q: "Apa sebutan untuk sampah yang sulit membusuk dan bisa didaur ulang?",
    options: ["Organik", "B3", "Anorganik", "Kompos"],
    answer: 2,
  },
  {
    q: "Apa tindakan pertama saat melihat teman membuang sampah sembarangan?",
    options: [
      "Menegur dengan sopan & mengajak buang ke tempatnya",
      "Memukulnya",
      "Melaporkan ke polisi",
      "Pura-pura tidak melihat",
    ],
    answer: 0,
  },
  {
    q: "Selain SOWIE, siapa dua teman yang membantunya menjaga lingkungan?",
    options: ["Pila & Bima", "Pila & Piko", "Piko & Dito", "Aira & Dito"],
    answer: 1,
  },
  {
    q: "Sebagai pahlawan lingkungan WEBSWAP, janji kita adalah...",
    options: [
      "Tidur setelah makan",
      "Selalu menjaga kebersihan dengan 3R: Reduce, Reuse, Recycle",
      "Hanya belajar membaca buku",
      "Bermain game tanpa ingat waktu",
    ],
    answer: 1,
  },
];
