import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavTheme } from "../../nav-theme-context";
import {
  BookOpen,
  Flag,
  Target,
  FileText,
  Clock,
  Component,
  Printer,
  Loader,
  Film,
  Award,
  Info,
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export function ModulAjarGuru() {
  const { theme } = useNavTheme();
  // Tabs: capaian, tujuan, profil, informasi, skenario, media
  const [activeTab, setActiveTab] = useState<
    "capaian" | "tujuan" | "profil" | "informasi" | "skenario" | "media"
  >("capaian");
  const [activeModul, setActiveModul] = useState<1 | 2>(1);

  const modulData = {
    1: {
      title: "Modul Ajar Pertemuan 1 Topik B: \"Oh, Lingkungan jadi Rusak\"",
      subtitle: "Terintegrasi dengan Bahan Ajar Memilah Jenis Sampah",
      capaian: "Pada Fase C peserta didik diperkenalkan dengan sistem perangkat unsur yang saling terhubung satu sama lain dan berjalan dengan aturan-aturan tertentu untuk menjalankan fungsi tertentu - khususnya yang berkaitan dengan bagaimana alam dan kehidupan sosial saling berkaitan dalam konteks kebhinekaan. Peserta didik melakukan suatu tindakan, mengambil suatu keputusan atau menyelesaikan permasalahan yang berkaitan dengan kehidupan sehari-hari berdasarkan pemahamannya terhadap materi yang telah dipelajari.",
      tujuan: [
        "1. Melalui eksplorasi materi di WEBSWAP, peserta didik mampu menganalisis (C4) hubungan faktor alam dan perbuatan manusia dengan perubahan kondisi alam di permukaan Bumi.",
        "2. Melalui pengerjaan Soal Pretest dan pengamatan, peserta didik mampu menganalisis (C4) pola hidup dan jenis sampah yang menyebabkan terjadinya permasalahan lingkungan.",
        "3. Melalui diskusi kelompok, peserta didik mampu memprediksi dan mengevaluasi (C5) dampak permasalahan lingkungan terhadap kondisi sosial, kemasyarakatan, dan ekonomi.",
        "4. Melalui pengamatan lingkungan sekitar sekolah, peserta didik mampu menganalisis (C4) penyebab Bumi berubah secara perlahan karena aktivitas manusia.",
        "5. Melalui permainan interaktif Game Eco Sort dan Eco Quiz di WEBSWAP, peserta didik mampu mengevaluasi (C5) penyebab aktivitas manusia dapat merusak lingkungan serta menguji pemahaman memilah sampah.",
        "6. Melalui kegiatan proyek (PjBL), peserta didik mampu merancang (C6) solusi penanganan sampah sederhana berupa karya inovatif (Tugas: Eco Art & Eco Cover Book) untuk mencegah dampak kerusakan lingkungan terhadap kehidupan manusia.",
      ],
      profil: [
        {
          nama: "Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia",
          desc: "Peserta didik mewujudkan rasa syukur dengan menjaga kebersihan lingkungan, tidak membuang sampah sembarangan, serta merawat alam sebagai bentuk ibadah.",
        },
        {
          nama: "Berkebhinekaan Global",
          desc: "Menyadari bahwa masalah lingkungan adalah masalah seluruh warga dunia. Peserta didik diajak untuk memiliki wawasan terbuka mengenai penanganan sampah di berbagai tempat.",
        },
        {
          nama: "Mandiri",
          desc: "Tercermin dalam aktivitas individu seperti menjawab soal pretest/posttest, membaca materi secara mandiri, dan bertanggung jawab atas pengelolaan sampahnya sendiri.",
        },
        {
          nama: "Bernalar Kritis",
          desc: "Dilatih melalui proses menganalisis hubungan aktivitas manusia dengan kerusakan lingkungan, menjawab pertanyaan esensial (HOTS), serta memikirkan solusi atas permasalahan sampah di sekolah.",
        },
        {
          nama: "Kreatif",
          desc: "Dikembangkan pada saat siswa membuat ide solusi penanganan sampah pada tabel solusi, memikirkan cara mengurangi penggunaan plastik, serta merancang proyek daur ulang atau kampanye pelestarian (Eco Art).",
        },
      ],
      informasi: [
        { label: "Keterampilan yang dilatih", value: "Berkomunikasi, Menganalisis masalah lingkungan, Memilah sampah, Merancang dan membuat karya daur ulang (kreativitas), Bekerja sama dalam kelompok." },
        { label: "Kata Kunci", value: "Perubahan Lingkungan, Sampah Organik, Sampah Plastik, Aktivitas Manusia, Kerusakan Bumi." },
        { label: "Target Peserta Didik", value: "Jumlah Siswa 30 Siswa (15 Laki-laki, 15 Perempuan)" },
        { label: "Asesmen", value: ["Guru menilai ketercapaian tujuan pembelajaran", "Asesmen individu Pretest dan Postest"] },
        { label: "Model Pembelajaran", value: "Hybrid (Tatap Muka/Luring, Mandiri/Daring)" },
        { label: "Ketersediaan Materi", value: "Terdapat alternatif penjelasan, metode, atau aktivitas untuk peserta didik yang sulit memahami." },
        { label: "Pengaturan Peserta Didik", value: ["Individu", "Berkelompok (6 orang per kelompok, total 5 kelompok = 30 siswa)"] },
        { label: "Metode Pembelajaran", value: "PjBL (Project Based Learning), Diskusi, Tugas Kelompok, Presentasi" },
        { label: "Sarana dan Prasarana", value: ["Smartboard TV", "HP (Smartphone)", "Video Pembelajaran", "Laptop", "Buku dan alat tulis", "Alat dan Bahan Membuat Karya Daur Ulang Sampah", "Media Konkret Simulasi Memilih Sampah", "Lembar Kerja Peserta Didik", "Soal Pretest dan Postest"] },
        { label: "Sumber Belajar", value: ["1. Sumber Utama: Buku Ilmu Pengetahuan Alam dan Sosial kelas V SD", "2. Sumber Alternatif: Lingkungan sekitar yang disesuaikan dengan tema"] },
        { label: "Persiapan Pembelajaran", value: ["a. Memastikan sarana prasarana, alat, dan bahan tersedia", "b. Memastikan kondisi kelas kondusif", "c. Mempersiapkan bahan tayang", "d. Mempersiapkan lembar kerja siswa"] },
      ],
      skenario: [
        {
          phase: "Pertanyaan Esensial",
          time: "15 Menit",
          desc: "1. Di mana kalian tinggal?\n2. Apakah Bumi sekarang sama dengan Bumi ketika kalian kecil?\n3. Apa yang ingin kalian pelajari di bab ini?\n4. Bagaimana Bumi berubah karena aktivitas manusia?\n5. Apa penyebab kerusakan pada lingkungan?\n6. Bagaimana dampak kerusakan lingkungan terhadap kehidupan manusia?"
        },
        {
          phase: "Kegiatan Pembuka",
          time: "15 Menit",
          desc: "Guru mempersiapkan peserta didik secara fisik maupun psikis. Guru memberikan dorongan/apersepsi. Peserta didik memimpin doa bersama. Guru mengaitkan apersepsi dengan materi. Mendiskusikan tujuan dan rencana kegiatan. Siswa mengerjakan Soal Pretest."
        },
        {
          phase: "Kegiatan Inti: Observasi (Menganalisis - C4)",
          time: "20 Menit",
          desc: "Ajak peserta didik berkeliling sekitar sekolah melihat perubahan lingkungan 5 tahun terakhir untuk menganalisis hubungan aktivitas manusia dan alam. Catat di buku tugas. Kembali ke kelas dan buat kesepakatan belajar."
        },
        {
          phase: "Kegiatan Inti: Mari Mencari Tahu (Mengevaluasi - C5)",
          time: "30 Menit",
          desc: "Kegiatan literasi 'Manusia dan Sampah' di Buku Siswa. Memanfaatkan materi di WEBSWAP. Guru membagi kelompok (per area sekolah) untuk mengamati jenis-jenis sampah dan mengisi Lembar Kerja 8.1. Siswa bermain Game Eco Sort untuk menguji pemahaman."
        },
        {
          phase: "Kegiatan Inti: Lakukan Bersama (Merancang Solusi - C6)",
          time: "40 Menit",
          desc: "Merekap informasi pengamatan. Setiap kelompok presentasi dan berdiskusi mencari ide solusi untuk sampah terbanyak di sekolah. Merancang solusi nyata berupa karya inovatif (Tugas: Eco Art & Eco Cover Book) dari bahan bekas."
        },
        {
          phase: "Kegiatan Inti: Mari Refleksikan",
          time: "10 Menit",
          desc: "Siswa berefleksi menjawab pertanyaan: Sampah apa saja yang dihasilkan karena aktivitas manusia? Mengapa sampah plastik merusak lingkungan? Siswa bermain Eco Quiz di WEBSWAP."
        },
        {
          phase: "Kegiatan Penutup",
          time: "10 Menit",
          desc: "Membuat resume kreatif dengan bimbingan guru. Peserta didik mengajukan pertanyaan untuk menguatkan materi. Guru memberi tugas membaca materi selanjutnya. Doa penutup."
        }
      ]
    },
    2: {
      title: "Modul Ajar Pertemuan 2 Topik C: Permasalahan Lingkungan Mengancam Kehidupan",
      subtitle: "Terintegrasi dengan Bahan Ajar Mengenal Konsep 3R (Gaya Hidup Berkelanjutan)",
      capaian: "Pada Fase C peserta didik diperkenalkan dengan sistem perangkat unsur yang saling terhubung satu sama lain dan berjalan dengan aturan-aturan tertentu untuk menjalankan fungsi tertentu - khususnya yang berkaitan dengan bagaimana alam dan kehidupan sosial saling berkaitan dalam konteks kebhinekaan. Peserta didik melakukan suatu tindakan, mengambil suatu keputusan atau menyelesaikan permasalahan yang berkaitan dengan kehidupan sehari-hari berdasarkan pemahamannya terhadap materi yang telah dipelajari.",
      tujuan: [
        "1. Melalui eksplorasi Materi Mengenal Konsep 3R (Gaya Hidup Berkelanjutan) di WEBSWAP, peserta didik mampu menganalisis (C4) adanya permasalahan lingkungan di Bumi beserta penerapan prinsip 3R yang efisien dalam menangani limbah rumah/sekolah.",
        "2. Melalui diskusi kelompok dan literasi, peserta didik mampu memahami dan menganalisis (C4) penyebab masalah pada lingkungan akibat interaksi manusia dan alam.",
        "3. Melalui permainan interaktif Game Eco Words di WEBSWAP, peserta didik mampu mengidentifikasi kosakata terkait pelestarian lingkungan sebagai pemantik kesadaran diri.",
        "4. Melalui Kuis Eco Esai, Posttest, dan Refleksi Eco Notes, peserta didik mampu mengevaluasi (C5) proses belajar serta memprediksi dampak kerusakan lingkungan terhadap kondisi sosial, masyarakat, dan ekonomi.",
        "5. Melalui Proyek Belajar (PjBL), peserta didik mampu merancang (C6) karya daur ulang lanjutan (Eco Flower & Eco Frame) serta membuat Eco Poster sebagai kampanye gaya hidup berkelanjutan untuk mengatasi permasalahan lingkungan.",
      ],
      profil: [
        { nama: "Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia", desc: "Mewujudkan rasa syukur dengan menjaga kebersihan lingkungan dan merawat alam." },
        { nama: "Bernalar Kritis", desc: "Menganalisis penyebab dan dampak permasalahan lingkungan serta memprediksi dampak kerusakan terhadap kondisi sosial, masyarakat, dan ekonomi." },
        { nama: "Kreatif", desc: "Siswa mendesain produk daur ulang dari sampah plastik/kertas (Eco Poster)." },
        { nama: "Gotong Royong", desc: "Berkolaborasi dalam kelompok untuk merancang karya daur ulang dan bertukar informasi." },
      ],
      informasi: [
        { label: "Keterampilan yang dilatih", value: "Berkomunikasi, Menganalisis interaksi manusia dan alam, Merancang dan membuat karya daur ulang (kreativitas), Bekerja sama dalam kelompok, Bernalar kritis." },
        { label: "Kata Kunci", value: "Masalah Lingkungan, Kebutuhan Manusia, Sumber Daya Alam, Dampak Kerusakan, Pelestarian, 3R." },
        { label: "Target Peserta Didik", value: "Jumlah Siswa 30 Siswa (15 Laki-laki, 15 Perempuan)" },
        { label: "Asesmen", value: ["Sikap: Observasi, penilaian antarteman", "Pengetahuan: Tugas tertulis dan lisan", "Keterampilan: Presentasi, Proyek, Portofolio"] },
        { label: "Model Pembelajaran", value: "Hybrid (Tatap Muka/Luring, Mandiri/Daring)" },
        { label: "Ketersediaan Materi", value: "Terdapat alternatif penjelasan, metode, atau aktivitas untuk peserta didik yang sulit memahami." },
        { label: "Pengaturan Peserta Didik", value: ["Individu", "Berkelompok (6 orang per kelompok, total 5 kelompok = 30 siswa)"] },
        { label: "Metode Pembelajaran", value: "PjBL (Project Based Learning), Diskusi, Tugas Kelompok, Presentasi" },
        { label: "Sarana dan Prasarana", value: ["Smartboard TV", "HP (Smartphone)", "Video Pembelajaran", "Laptop", "Buku dan alat tulis", "Alat dan Bahan Membuat Karya Daur Ulang", "Lembar Kerja Peserta Didik", "Lembar Apresiasi Karya"] },
        { label: "Sumber Belajar", value: ["1. Sumber Utama: Buku Ilmu Pengetahuan Alam dan Sosial kelas V SD", "2. Sumber Alternatif: Lingkungan sekitar yang disesuaikan dengan tema"] },
        { label: "Persiapan Pembelajaran", value: ["a. Memastikan sarana prasarana, alat, dan bahan tersedia", "b. Memastikan kondisi kelas kondusif", "c. Mempersiapkan bahan tayang", "d. Mempersiapkan lembar kerja siswa dan lembar apresiasi"] },
      ],
      skenario: [
        {
          phase: "Pertanyaan Esensial",
          time: "15 Menit",
          desc: "1. Mengapa terjadi permasalahan lingkungan di Bumi?\n2. Apa penyebab masalah pada lingkungan?\n3. Bagaimana dampak permasalahan lingkungan terhadap kondisi sosial, masyarakat, dan ekonomi?"
        },
        {
          phase: "Kegiatan Pembuka",
          time: "15 Menit",
          desc: "Guru mempersiapkan peserta didik, memberikan apersepsi, berdoa bersama. Guru mengajak ice breaking bermain Game Eco Words di WEBSWAP. Guru mengaitkan materi dan mendiskusikan tujuan pembelajaran."
        },
        {
          phase: "Kegiatan Inti: Mari Mencari Tahu",
          time: "20 Menit",
          desc: "Literasi pembuka topik. Diskusi tentang kebutuhan manusia dari alam. Guru membagi kelompok kecil (2-3 anak) untuk menganalisis masalah lingkungan, dampak, dan tempat terjadinya. Literasi Interaksi Manusia dan Lingkungan."
        },
        {
          phase: "Kegiatan Inti: Lakukan Bersama",
          time: "30 Menit",
          desc: "Gabungkan 2-3 kelompok menjadi kelompok besar. Bertukar informasi, melengkapi catatan. Menarik kesimpulan dari dampak pemenuhan kebutuhan manusia yang menyebabkan masalah lingkungan beserta solusinya. Presentasi perwakilan kelompok besar."
        },
        {
          phase: "Kegiatan Inti: Mari Refleksikan",
          time: "15 Menit",
          desc: "Refleksi bersama: Mengapa terjadi masalah lingkungan? Apa penyebabnya? Bagaimana dampak kerusakan hutan/laut? Apa yang ingin dilakukan untuk memperbaiki Bumi dan mewujudkannya?"
        },
        {
          phase: "Kegiatan Inti: Proyek Belajar (Eco Poster)",
          time: "35 Menit",
          desc: "Tahap 1: Menentukan Topik Poster dari materi Bumiku Sayang, Bumiku Malang.\nTahap 2: Membuat Rancangan Poster (rubrik penilaian).\nTahap 3: Membuat Eco Poster Digital/Manual (Peserta didik dapat menggambar langsung menggunakan fitur kanvas di WEBSWAP, mendesain mandiri menggunakan aplikasi eksternal seperti Canva atau Ibis Paint, maupun menggambar manual pada kertas lalu memfoto dan mengunggah hasilnya ke WEBSWAP).\nTahap 4: Menampilkan Poster dalam Pameran kelas dan saling mengapresiasi.\nTahap 5: Refleksi Kegiatan Proyek secara mendalam."
        },
        {
          phase: "Kegiatan Penutup",
          time: "10 Menit",
          desc: "Peserta didik membuat resume kreatif dengan bimbingan guru. Mengajukan pertanyaan penguatan. Guru memberikan tugas membaca materi pertemuan selanjutnya. Doa penutup."
        }
      ]
    },
  };

  const [isGenerating, setIsGenerating] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleDownloadModul = async () => {
    if (!contentRef.current) return;
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      let heightLeft = pdfHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();

      while (heightLeft > 0) {
        position = heightLeft - pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
        heightLeft -= pdf.internal.pageSize.getHeight();
      }

      pdf.save(`Modul_Ajar_${activeModul}_Kurikulum_Merdeka.pdf`);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const curr = modulData[activeModul];

  return (
    <div className="w-full h-full p-4 sm:p-6 pb-20 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-6" ref={contentRef}>
        {/* Header */}
        <div
          className="bg-white/60 backdrop-blur-md rounded-[32px] p-6 shadow-sm border-[3px] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderColor: theme.chipBorder }}
          data-html2canvas-ignore="true" // Usually this is helpful, but if we ignore it, the header won't be printed. Alternatively, just don't ignore it, but we can hide the button or just print it.
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl grid place-items-center shadow-lg"
              style={{ background: theme.accentGradient }}
            >
              <BookOpen size={24} className="text-white" />
            </div>
            <div>
              <h2
                className="text-2xl sm:text-3xl font-black"
                style={{ color: theme.headingColor }}
              >
                Modul Ajar
              </h2>
              <p
                className="font-bold text-sm sm:text-base mt-1"
                style={{ color: theme.bodyColor }}
              >
                Kurikulum Merdeka - IPAS Bab 8 Bumiku Malang, Bumiku Sayang (PJBL)
              </p>
            </div>
          </div>
          <button
            onClick={handleDownloadModul}
            disabled={isGenerating}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-bold transition-all text-white shadow-md active:scale-95 whitespace-nowrap"
            style={{
              background: theme.accentGradient,
              opacity: isGenerating ? 0.7 : 1,
            }}
            data-html2canvas-ignore="true"
          >
            {isGenerating ? (
              <Loader size={18} className="animate-spin" />
            ) : (
              <Printer size={18} />
            )}
            Cetak PDF
          </button>
        </div>

        {/* Modul Selector */}
        <div className="flex gap-2 mb-4 bg-white/40 p-2 rounded-2xl">
          <button
            onClick={() => setActiveModul(1)}
            className={`flex-1 py-3 px-2 rounded-xl font-bold transition-all ${activeModul === 1 ? "shadow-md scale-[1.02] text-white" : "hover:bg-white/50 text-slate-600"}`}
            style={
              activeModul === 1 ? { background: theme.accentGradient } : {}
            }
          >
            Modul Ajar 1
          </button>
          <button
            onClick={() => setActiveModul(2)}
            className={`flex-1 py-3 px-2 rounded-xl font-bold transition-all ${activeModul === 2 ? "shadow-md scale-[1.02] text-white" : "hover:bg-white/50 text-slate-600"}`}
            style={
              activeModul === 2 ? { background: theme.accentGradient } : {}
            }
          >
            Modul Ajar 2
          </button>
        </div>

        <h3
          className="text-xl font-black text-center mb-1"
          style={{ color: theme.headingColor }}
        >
          {curr.title}
        </h3>
        {curr.subtitle && (
          <p className="text-center font-bold text-emerald-600 mb-6 text-sm sm:text-base">
            {curr.subtitle}
          </p>
        )}
        {!curr.subtitle && <div className="mb-6"></div>}

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          <TabBtn
            icon={<Flag size={16} />}
            label="Capaian Pembelajaran"
            active={activeTab === "capaian"}
            onClick={() => setActiveTab("capaian")}
            theme={theme}
          />
          <TabBtn
            icon={<Target size={16} />}
            label="Tujuan Pembelajaran"
            active={activeTab === "tujuan"}
            onClick={() => setActiveTab("tujuan")}
            theme={theme}
          />
          <TabBtn
            icon={<Award size={16} />}
            label="Profil Pancasila"
            active={activeTab === "profil"}
            onClick={() => setActiveTab("profil")}
            theme={theme}
          />
          <TabBtn
            icon={<Info size={16} />}
            label="Informasi Umum"
            active={activeTab === "informasi"}
            onClick={() => setActiveTab("informasi")}
            theme={theme}
          />
          <TabBtn
            icon={<Component size={16} />}
            label="Langkah Pembelajaran"
            active={activeTab === "skenario"}
            onClick={() => setActiveTab("skenario")}
            theme={theme}
          />
          <TabBtn
            icon={<Film size={16} />}
            label="Media Simulasi"
            active={activeTab === "media"}
            onClick={() => setActiveTab("media")}
            theme={theme}
          />
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + activeModul}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-[32px] p-6 shadow-sm border-[3px]"
            style={{ borderColor: theme.chipBorder }}
          >
            {activeTab === "capaian" && (
              <div className="space-y-4">
                <h4
                  className="font-extrabold text-lg flex items-center gap-2 mb-4"
                  style={{ color: theme.headingColor }}
                >
                  <Flag size={20} style={{ color: theme.accentColor }} /> Capaian Pembelajaran Fase C
                </h4>
                <div className="p-6 rounded-[24px] bg-slate-50 border border-slate-100">
                  <p className="font-semibold text-slate-700 leading-relaxed text-[15px]">
                    {curr.capaian}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "tujuan" && (
              <div className="space-y-4">
                <h4
                  className="font-extrabold text-lg flex items-center gap-2 mb-4"
                  style={{ color: theme.headingColor }}
                >
                  <Target size={20} style={{ color: theme.accentColor }} /> Tujuan Pembelajaran
                </h4>
                {curr.tujuan.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 items-start"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex shrink-0 items-center justify-center font-bold text-white shadow-sm"
                      style={{ background: theme.accentGradient }}
                    >
                      {i + 1}
                    </div>
                    <p className="font-semibold text-slate-700 leading-relaxed text-[15px] pt-1.5">
                      {item.replace(/^\d+\.\s*/, "")}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "profil" && (
              <div className="space-y-4">
                <h4
                  className="font-extrabold text-lg flex items-center gap-2 mb-4"
                  style={{ color: theme.headingColor }}
                >
                  <Award size={20} style={{ color: theme.accentColor }} /> Profil Pelajar Pancasila
                </h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  {curr.profil.map((item, i) => (
                    <div key={i} className="p-5 bg-white border-[2px] border-emerald-100 rounded-2xl shadow-sm">
                      <h5 className="font-extrabold text-emerald-700 mb-2">{item.nama}</h5>
                      <p className="text-slate-600 font-medium text-[14px] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "informasi" && (
              <div className="space-y-4">
                <h4
                  className="font-extrabold text-lg flex items-center gap-2 mb-4"
                  style={{ color: theme.headingColor }}
                >
                  <Info size={20} style={{ color: theme.accentColor }} /> Informasi Umum & Bahan Ajar
                </h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  {curr.informasi.map((item, i) => (
                    <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{item.label}</p>
                      {Array.isArray(item.value) ? (
                        <ul className="space-y-1">
                          {item.value.map((v, idx) => (
                            <li key={idx} className="text-[14px] font-semibold text-slate-700 leading-snug flex items-start gap-2">
                              <span className="text-emerald-500 mt-0.5">•</span>
                              <span>{v}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[14px] font-semibold text-slate-700 leading-snug whitespace-pre-line">{item.value}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "media" && (
              <div className="space-y-4">
                <h4
                  className="font-extrabold text-lg flex items-center gap-2 mb-4"
                  style={{ color: theme.headingColor }}
                >
                  <Film size={20} style={{ color: theme.accentColor }} /> Media Simulasi & Pendukung
                </h4>
                
                {activeModul === 1 ? (
                  <>
                    <div className="mt-6 flex flex-col items-center">
                      <h5 className="font-extrabold text-lg mb-6 text-center" style={{ color: theme.headingColor }}>
                        🎥 Video Modul Ajar 1
                      </h5>
                    
                    {/* Cute TV Frame ala Webswap */}
                    <div 
                      className="relative p-3 sm:p-4 rounded-[32px] sm:rounded-[40px] shadow-xl w-full max-w-[700px] mx-auto mb-4"
                      style={{ 
                        background: theme.accentGradient || "linear-gradient(135deg, #a78bfa, #f472b6)",
                        boxShadow: "0 15px 35px -5px rgba(0,0,0, 0.15)",
                        border: "6px solid #fff"
                      }}
                    >
                      {/* Antena */}
                      <div className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 flex gap-6 sm:gap-8 z-[-1]">
                        <div className="w-3 h-10 sm:h-12 bg-slate-200 rounded-full rotate-[-30deg] border-2 border-white shadow-sm"></div>
                        <div className="w-3 h-10 sm:h-12 bg-slate-200 rounded-full rotate-[30deg] border-2 border-white shadow-sm"></div>
                      </div>
                      
                      {/* Layar TV */}
                      <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] bg-slate-900 border-[6px] sm:border-[8px] border-slate-800 w-full aspect-video shadow-inner relative z-10">
                        <iframe 
                          src="https://drive.google.com/file/d/1AK5DPaAgIzTpPSuBTTU3AR5zKBjJVKly/preview" 
                          width="100%" 
                          height="100%" 
                          allow="autoplay"
                          allowFullScreen
                          className="w-full h-full border-0"
                          title="Video Modul Ajar 1"
                        ></iframe>
                      </div>
                      
                      {/* Tombol TV Kanan */}
                      <div className="absolute right-[-10px] sm:right-[-15px] top-1/2 -translate-y-1/2 flex flex-col gap-2 sm:gap-3 z-0">
                        <div className="w-4 h-10 sm:w-5 sm:h-12 bg-white rounded-full shadow-sm"></div>
                        <div className="w-4 h-10 sm:w-5 sm:h-12 bg-white/70 rounded-full shadow-sm"></div>
                      </div>
                      
                      {/* Kaki TV Bawah */}
                      <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 flex gap-16 sm:gap-24 z-[-1]">
                        <div className="w-6 h-8 sm:w-8 sm:h-10 bg-slate-300 rounded-b-xl border-2 border-white shadow-sm rotate-[15deg]"></div>
                        <div className="w-6 h-8 sm:w-8 sm:h-10 bg-slate-300 rounded-b-xl border-2 border-white shadow-sm rotate-[-15deg]"></div>
                      </div>
                    </div>
                    
                    <p className="mt-4 text-[13px] sm:text-sm font-bold text-slate-500 italic bg-slate-100/80 border border-slate-200 px-5 py-2.5 rounded-full shadow-sm text-center">
                      Sumber Referensi Video: Unit Pengelola Sampah terpadu DLH
                    </p>
                  </div>

                  <div className="mt-12 flex flex-col items-center w-full">
                    <h5 className="font-extrabold text-lg mb-6 text-center" style={{ color: theme.headingColor }}>
                      🎵 Video Lagu Memilah Sampah
                    </h5>
                    
                    {/* Cute TV Frame ala Webswap */}
                    <div 
                      className="relative p-3 sm:p-4 rounded-[32px] sm:rounded-[40px] shadow-xl w-full max-w-[700px] mx-auto mb-4"
                      style={{ 
                        background: theme.accentGradient || "linear-gradient(135deg, #38bdf8, #818cf8)",
                        boxShadow: "0 15px 35px -5px rgba(0,0,0, 0.15)",
                        border: "6px solid #fff"
                      }}
                    >
                      {/* Antena */}
                      <div className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 flex gap-6 sm:gap-8 z-[-1]">
                        <div className="w-3 h-10 sm:h-12 bg-slate-200 rounded-full rotate-[-30deg] border-2 border-white shadow-sm"></div>
                        <div className="w-3 h-10 sm:h-12 bg-slate-200 rounded-full rotate-[30deg] border-2 border-white shadow-sm"></div>
                      </div>
                      
                      {/* Layar TV */}
                      <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] bg-slate-900 border-[6px] sm:border-[8px] border-slate-800 w-full aspect-video shadow-inner relative z-10">
                        <iframe 
                          src="https://drive.google.com/file/d/1IkuWT8fOJxM8dRtFtz5hTwmKJGDdRbDn/preview" 
                          width="100%" 
                          height="100%" 
                          allow="autoplay"
                          allowFullScreen
                          className="w-full h-full border-0"
                          title="Video Lagu Memilah Sampah"
                        ></iframe>
                      </div>
                      
                      {/* Tombol TV Kanan */}
                      <div className="absolute right-[-10px] sm:right-[-15px] top-1/2 -translate-y-1/2 flex flex-col gap-2 sm:gap-3 z-0">
                        <div className="w-4 h-10 sm:w-5 sm:h-12 bg-white rounded-full shadow-sm"></div>
                        <div className="w-4 h-10 sm:w-5 sm:h-12 bg-white/70 rounded-full shadow-sm"></div>
                      </div>
                      
                      {/* Kaki TV Bawah */}
                      <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 flex gap-16 sm:gap-24 z-[-1]">
                        <div className="w-6 h-8 sm:w-8 sm:h-10 bg-slate-300 rounded-b-xl border-2 border-white shadow-sm rotate-[15deg]"></div>
                        <div className="w-6 h-8 sm:w-8 sm:h-10 bg-slate-300 rounded-b-xl border-2 border-white shadow-sm rotate-[-15deg]"></div>
                      </div>
                    </div>
                    
                    <p className="mt-4 text-[13px] sm:text-sm font-bold text-slate-500 italic bg-slate-100/80 border border-slate-200 px-5 py-2.5 rounded-full shadow-sm text-center">
                      Sumber Referensi Video: Divers Clean Action Indonesia
                    </p>
                  </div>
                  </>
                ) : (
                  <div className="mt-6 flex flex-col items-center">
                    <h5 className="font-extrabold text-lg mb-6 text-center" style={{ color: theme.headingColor }}>
                      🎥 Video Modul Ajar 2
                    </h5>
                    
                    {/* Cute TV Frame ala Webswap */}
                    <div 
                      className="relative p-3 sm:p-4 rounded-[32px] sm:rounded-[40px] shadow-xl w-full max-w-[700px] mx-auto mb-4"
                      style={{ 
                        background: theme.accentGradient || "linear-gradient(135deg, #38bdf8, #818cf8)",
                        boxShadow: "0 15px 35px -5px rgba(0,0,0, 0.15)",
                        border: "6px solid #fff"
                      }}
                    >
                      {/* Antena */}
                      <div className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 flex gap-6 sm:gap-8 z-[-1]">
                        <div className="w-3 h-10 sm:h-12 bg-slate-200 rounded-full rotate-[-30deg] border-2 border-white shadow-sm"></div>
                        <div className="w-3 h-10 sm:h-12 bg-slate-200 rounded-full rotate-[30deg] border-2 border-white shadow-sm"></div>
                      </div>
                      
                      {/* Layar TV */}
                      <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] bg-slate-900 border-[6px] sm:border-[8px] border-slate-800 w-full aspect-video shadow-inner relative z-10">
                        <iframe 
                          src="https://drive.google.com/file/d/1sc0tFwFR1kTaqAVvCLkpN1hy5iDjn85C/preview" 
                          width="100%" 
                          height="100%" 
                          allow="autoplay"
                          allowFullScreen
                          className="w-full h-full border-0"
                          title="Video Modul Ajar 2"
                        ></iframe>
                      </div>
                      
                      {/* Tombol TV Kanan */}
                      <div className="absolute right-[-10px] sm:right-[-15px] top-1/2 -translate-y-1/2 flex flex-col gap-2 sm:gap-3 z-0">
                        <div className="w-4 h-10 sm:w-5 sm:h-12 bg-white rounded-full shadow-sm"></div>
                        <div className="w-4 h-10 sm:w-5 sm:h-12 bg-white/70 rounded-full shadow-sm"></div>
                      </div>
                      
                      {/* Kaki TV Bawah */}
                      <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 flex gap-16 sm:gap-24 z-[-1]">
                        <div className="w-6 h-8 sm:w-8 sm:h-10 bg-slate-300 rounded-b-xl border-2 border-white shadow-sm rotate-[15deg]"></div>
                        <div className="w-6 h-8 sm:w-8 sm:h-10 bg-slate-300 rounded-b-xl border-2 border-white shadow-sm rotate-[-15deg]"></div>
                      </div>
                    </div>
                    
                    <p className="mt-4 text-[13px] sm:text-sm font-bold text-slate-500 italic bg-slate-100/80 border border-slate-200 px-5 py-2.5 rounded-full shadow-sm text-center">
                      Sumber Referensi Video: Dinas Lingkungan Hidup Prov. Sulteng.
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "skenario" && (
              <div className="space-y-6">
                <h4
                  className="font-extrabold text-lg flex items-center gap-2 mb-2"
                  style={{ color: theme.headingColor }}
                >
                  <Component size={20} style={{ color: theme.accentColor }} /> Langkah Pembelajaran
                </h4>
                <div className="relative pl-6 sm:pl-8 border-l-[3px] border-emerald-200 space-y-8 mt-6">
                  {curr.skenario.map((item, i) => (
                    <div key={i} className="relative">
                      <div
                        className="absolute -left-[35px] sm:-left-[44px] w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white shadow-sm"
                        style={{ background: theme.accentGradient }}
                      >
                        <span className="font-bold text-xs">{i + 1}</span>
                      </div>
                      <div className="mb-1 flex flex-wrap items-center gap-3">
                        <h5
                          className="font-extrabold text-base sm:text-[17px]"
                          style={{ color: theme.headingColor }}
                        >
                          {item.phase}
                        </h5>
                        {item.time !== "-" && (
                          <span className="px-2.5 py-1 rounded-lg text-xs font-bold text-slate-600 bg-slate-100/80 border border-slate-200">
                            {item.time}
                          </span>
                        )}
                      </div>
                      <p
                        className="font-semibold text-slate-600 text-[14px] sm:text-[15px] leading-relaxed mt-2 whitespace-pre-line"
                        style={{ color: theme.bodyColor }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function TabBtn({ icon, label, active, onClick, theme }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all shadow-sm border ${
        active
          ? "border-transparent text-white scale-[1.02]"
          : "bg-white text-slate-600 hover:bg-slate-50 border-slate-200"
      }`}
      style={active ? { background: theme.accentGradient } : {}}
    >
      {icon}
      {label}
    </button>
  );
}
