import {
  ArrowLeft,
  CheckCircle2,
  UserCircle,
  Palette,
  FileText,
  BookOpen,
  PenTool,
  HelpCircle,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

function EcoArtLKPD({ onClose }: { onClose: () => void }) {
  return (
    <div className="bg-[#fdfdfb] min-h-[500px] rounded-3xl p-5 shadow-sm border border-slate-100 relative overflow-hidden pb-12">
      {/* Decorative bg blobs */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-20 -left-10 w-32 h-32 bg-amber-100 rounded-full blur-3xl opacity-50" />

      <button
        onClick={onClose}
        className="relative z-10 flex items-center gap-1 text-orange-700 mb-6 hover:text-orange-900 transition-colors bg-white shadow-sm border border-orange-100 px-3 py-1.5 rounded-full"
        style={{ fontSize: 13, fontWeight: 600 }}
      >
        <ArrowLeft size={16} /> Kembali ke Menu Individu
      </button>

      <div className="space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center space-x-2 bg-orange-100 px-3 py-1 rounded-full text-orange-800 text-xs font-black tracking-wider uppercase mb-2">
            <UserCircle size={14} /> <span>LKPD Individu</span>
          </div>
          <h2 className="text-2xl font-black text-slate-800 leading-tight">
            ECO PIGEON ART:{" "}
            <span className="text-orange-600 block">
              SAMPAHKU JADI KREASIKU
            </span>
          </h2>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex gap-3 items-center">
            <span className="font-bold text-slate-700 w-16 text-sm">Nama</span>
            <input
              type="text"
              className="flex-1 border-b-2 border-dashed border-orange-200 focus:border-orange-500 outline-none text-sm font-bold text-orange-800"
              placeholder="Ketik namamu..."
            />
          </div>
          <div className="flex gap-3 items-center">
            <span className="font-bold text-slate-700 w-16 text-sm">Kelas</span>
            <input
              type="text"
              className="flex-1 border-b-2 border-dashed border-orange-200 focus:border-orange-500 outline-none text-sm font-bold text-orange-800"
              placeholder="Ketik kelasmu..."
            />
          </div>
        </div>

        <div className="space-y-4">
          <section className="bg-sky-50 rounded-2xl p-5 border border-sky-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-sky-200 rounded-bl-full opacity-50 flex items-start justify-end p-2">
              <span className="text-2xl">🎨</span>
            </div>
            <div className="relative z-10">
              <h3 className="inline-block bg-sky-600 text-white rounded-full px-4 py-1.5 font-bold text-sm mb-4 uppercase tracking-wide shadow-sm">
                Petunjuk
              </h3>
              <ul className="space-y-3 text-sm text-sky-900 font-medium">
                <li className="flex gap-3 items-start">
                  <div className="mt-1 w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                  <p>
                    Hiaslah gambar di bawah ini dengan sampah organik atau
                    anorganik di sekitarmu!
                  </p>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="mt-1 w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                  <p>Gunakan imajinasimu sendiri saat menghias gambar!</p>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="mt-1 w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                  <p>Kerjakan dengan rapi dan bersih!</p>
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm text-center">
            <h3 className="inline-block bg-sky-600 text-white rounded-full px-4 py-1.5 font-bold text-sm mb-4 uppercase tracking-wide shadow-sm">
              Kolom Gambar
            </h3>
            <div className="rounded-xl overflow-hidden border-2 border-dashed border-sky-200 p-2 bg-slate-50 relative group">
              <img
                src="/lembar-kerja.webp"
                alt="Gambar Dekoratif Merak"
                className="w-full h-auto rounded-lg object-contain bg-white"
                onError={(e) => {
                  // If the image fails to load, keep the fallback minimal or show a drawing placeholder
                  const target = e.target as HTMLImageElement;
                  if (target.src.includes("webp")) {
                    target.src =
                      "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=600&q=80";
                  }
                }}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none rounded-xl">
                <div className="bg-white text-slate-800 font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                  <Palette size={18} /> Kreasikan imajinasimu!
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3 font-medium">
              *Hiaslah pada gambar merak di atas sesuai petunjuk.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

function EcoPosterLKPD({ onClose }: { onClose: () => void }) {
  return (
    <div className="bg-[#fdfdfb] min-h-[500px] rounded-3xl p-5 shadow-sm border border-slate-100 relative overflow-hidden pb-12">
      {/* Decorative bg blobs */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-20 -left-10 w-32 h-32 bg-sky-100 rounded-full blur-3xl opacity-50" />

      <button
        onClick={onClose}
        className="relative z-10 flex items-center gap-1 text-blue-700 mb-6 hover:text-blue-900 transition-colors bg-white shadow-sm border border-blue-100 px-3 py-1.5 rounded-full"
        style={{ fontSize: 13, fontWeight: 600 }}
      >
        <ArrowLeft size={16} /> Kembali ke Menu Individu
      </button>

      <div className="space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center space-x-2 bg-blue-100 px-3 py-1 rounded-full text-blue-800 text-xs font-black tracking-wider uppercase mb-2">
            <FileText size={14} /> <span>LKPD INDIVIDU</span>
          </div>
          <h2 className="text-2xl font-black text-slate-800 leading-tight">
            LEMBAR KERJA PESERTA DIDIK (LKPD) INDIVIDU
            <span className="text-blue-600 block mt-1">
              PROYEK AKSI ECO HERO: "ECO POSTER"
            </span>
          </h2>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex gap-3 items-center">
            <span className="font-bold text-slate-700 w-16 text-sm">Nama</span>
            <input
              type="text"
              className="flex-1 border-b-2 border-dashed border-blue-200 focus:border-blue-500 outline-none text-sm font-bold text-blue-800"
              placeholder="Ketik namamu..."
            />
          </div>
          <div className="flex gap-3 items-center">
            <span className="font-bold text-slate-700 w-16 text-sm">Kelas</span>
            <input
              type="text"
              className="flex-1 border-b-2 border-dashed border-blue-200 focus:border-blue-500 outline-none text-sm font-bold text-blue-800"
              placeholder="Ketik kelasmu..."
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Table Row 1 */}
          <div className="flex flex-col md:flex-row border-b border-slate-200">
            <div className="bg-blue-50 md:w-1/3 p-4 border-b md:border-b-0 md:border-r border-slate-200 flex items-center">
              <h3 className="font-black text-blue-900 text-sm uppercase tracking-wide">
                Misi Hari Ini: Kampanye Lewat Karya Seni!
              </h3>
            </div>
            <div className="p-4 md:w-2/3">
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Seorang Eco Hero tidak hanya pandai memilah sampah, tapi juga
                pandai mengajak orang lain untuk peduli pada alam. Hari ini,
                misimu adalah menyuarakan pesan cinta lingkungan melalui sebuah
                karya seni poster.
              </p>
            </div>
          </div>

          {/* Table Row 2 */}
          <div className="flex flex-col md:flex-row border-b border-slate-200">
            <div className="bg-sky-50 md:w-1/3 p-4 border-b md:border-b-0 md:border-r border-slate-200 flex items-center">
              <h3 className="font-black text-sky-900 text-sm uppercase tracking-wide">
                Tugasmu
              </h3>
            </div>
            <div className="p-4 md:w-2/3 space-y-2">
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Gambarlah poster bertemakan pelestarian lingkungan menggunakan
                pena, berbagai macam bentuk, dan bebaskan imajinasimu!
              </p>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Buatlah gambar yang menarik dan jangan lupa tambahkan sebuah
                kalimat ajakan atau slogan di dalam postermu. (Contoh: "Ayo
                Pilah Sampahmu!", "Bumiku Sayang, Bumiku Hijau!", atau "Stop
                Buang Plastik Sembarangan!").
              </p>
            </div>
          </div>

          {/* Table Row 3 */}
          <div className="flex flex-col md:flex-row border-b border-slate-200">
            <div className="bg-indigo-50 md:w-1/3 p-4 border-b md:border-b-0 md:border-r border-slate-200 flex items-center">
              <h3 className="font-black text-indigo-900 text-sm uppercase tracking-wide">
                Pilihan Media Kreasi
              </h3>
            </div>
            <div className="p-4 md:w-2/3 space-y-3">
              <p className="text-sm font-bold text-slate-800">
                Sebagai Eco Hero, kamu bebas berkreasi! Kamu bisa memilih salah
                satu dari cara di bawah ini untuk membuat postermu:
              </p>
              <div className="space-y-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <h4 className="font-bold text-indigo-700 text-sm mb-1">
                    Menggambar Langsung di WEBSWAP
                  </h4>
                  <p className="text-xs font-medium text-slate-600">
                    Gunakan fitur kanvas gambar yang ada di Media Simulasi WEBSWAP.
                    Kamu bisa menggunakan tools pena digital, pewarna, dan
                    berbagai bentuk (shapes) yang tersedia langsung di layar
                    tablet atau komputermu.
                  </p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <h4 className="font-bold text-violet-700 text-sm mb-1">
                    Desain dengan Aplikasi Digital
                  </h4>
                  <p className="text-xs font-medium text-slate-600">
                    Apakah kamu hobi mendesain lewat HP/Tablet? Kamu sangat
                    diperbolehkan untuk merancang postermu menggunakan aplikasi
                    desain yang kamu kuasai, seperti Canva atau Ibis Paint X.
                  </p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <h4 className="font-bold text-fuchsia-700 text-sm mb-1">
                    Menggambar Manual (Tradisional)
                  </h4>
                  <p className="text-xs font-medium text-slate-600">
                    Lebih suka merasakan goresan tangan? Kamu bisa menggambar di
                    buku gambar atau kertas HVS menggunakan pensil warna,
                    krayon, spidol, atau cat air kesukaanmu.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Table Row 4 */}
          <div className="flex flex-col md:flex-row">
            <div className="bg-teal-50 md:w-1/3 p-4 border-b md:border-b-0 md:border-r border-slate-200 flex items-center">
              <h3 className="font-black text-teal-900 text-sm uppercase tracking-wide">
                Cara Mengumpulkan Karya
              </h3>
            </div>
            <div className="p-4 md:w-2/3">
              <ul className="space-y-2 text-sm font-medium text-slate-700 list-disc list-inside">
                <li>
                  Jika kamu menggambar langsung di WEBSWAP, cukup klik tombol
                  "Simpan & Bagikan".
                </li>
                <li>
                  Jika kamu menggunakan Canva / Ibis Paint, download (unduh)
                  hasil gambarmu, lalu upload (unggah) ke Galeri Pameran di
                  WEBSWAP.
                </li>
                <li>
                  Jika kamu menggambar secara Manual, fotolah hasil gambarmu di
                  tempat yang terang, lalu upload fotonya ke Galeri Pameran di
                  WEBSWAP.
                </li>
              </ul>
              <div className="mt-4 p-3 bg-teal-100/50 rounded-xl text-center">
                <p className="font-black text-teal-800 text-sm uppercase tracking-widest">
                  Selamat Berkreasi, Eco Hero! Bumi Menunggu Karya Hebatmu!
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-2xl p-6 border-2 border-dashed border-blue-200 text-center">
          <p className="text-blue-800 font-bold mb-2">Waktunya Berkreasi!</p>
          <p className="text-blue-600 text-sm font-medium">
            Untuk memulai karyamu, silakan kembali ke menu utama, buka menu{" "}
            <span className="font-bold underline uppercase bg-blue-100 px-2 py-1 rounded">
              Refleksi
            </span>
            , dan pilih tab{" "}
            <span className="font-bold underline uppercase bg-blue-100 px-2 py-1 rounded">
              Eco Poster
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export function LkpdIndividu({ onClose }: { onClose: () => void }) {
  const [activeTask, setActiveTask] = useState<string | null>(null);

  if (activeTask === "eco-art") {
    return <EcoArtLKPD onClose={() => setActiveTask(null)} />;
  }

  if (activeTask === "eco-poster") {
    return <EcoPosterLKPD onClose={() => setActiveTask(null)} />;
  }

  if (activeTask) {
    return (
      <div className="bg-white min-h-[500px] rounded-3xl p-5 shadow-sm border border-slate-100">
        <button
          onClick={() => setActiveTask(null)}
          className="flex items-center gap-1 text-emerald-700 mb-6 hover:text-emerald-900 transition-colors bg-emerald-50 px-3 py-1.5 rounded-full"
          style={{ fontSize: 13, fontWeight: 600 }}
        >
          <ArrowLeft size={16} /> Kembali
        </button>

        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-emerald-800 capitalize">
              {activeTask.replace(/-/g, " ")}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Lembar Kerja Peserta Didik - Tugas Mandiri
            </p>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100 flex flex-col items-center justify-center text-center space-y-3">
            <CheckCircle2 size={40} className="text-emerald-400" />
            <p className="text-emerald-800 font-medium">
              Konten penugasan sedang dipersiapkan oleh guru.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[500px] rounded-3xl p-5 shadow-sm border border-slate-100">
      <button
        onClick={onClose}
        className="flex items-center gap-1 text-emerald-700 mb-6 hover:text-emerald-900 transition-colors bg-emerald-50 px-3 py-1.5 rounded-full"
        style={{ fontSize: 13, fontWeight: 600 }}
      >
        <ArrowLeft size={16} /> Kembali
      </button>

      <div className="space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center space-x-2 bg-sky-100 px-3 py-1 rounded-full text-sky-800 text-xs font-black tracking-wider uppercase mb-2">
            <UserCircle size={14} /> <span>Tugas Mandiri</span>
          </div>
          <h2 className="text-2xl font-black text-slate-800">LKPD Individu</h2>
          <p className="text-sm text-slate-500 mt-1">
            Pilih tugas mandiri yang akan dikerjakan
          </p>
        </div>

        <div className="grid gap-3">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTask("eco-art")}
            className="flex items-center justify-between p-4 bg-orange-50 rounded-2xl border border-orange-100 text-left hover:bg-orange-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-200 text-orange-700 rounded-xl flex items-center justify-center font-bold">
                <Palette size={24} />
              </div>
              <div>
                <h4 className="font-bold text-orange-900">Eco Art</h4>
                <p className="text-xs text-orange-700 font-medium mt-0.5">
                  Berkreasi membuat karya seni ramah lingkungan
                </p>
              </div>
            </div>
            <ChevronRight className="text-orange-400" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTask("eco-poster")}
            className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100 text-left hover:bg-blue-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-200 text-blue-700 rounded-xl flex items-center justify-center font-bold">
                <FileText size={24} />
              </div>
              <div>
                <h4 className="font-bold text-blue-900">Eco Poster</h4>
                <p className="text-xs text-blue-700 font-medium mt-0.5">
                  Membuat poster kampanye lingkungan hidup
                </p>
              </div>
            </div>
            <ChevronRight className="text-blue-400" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTask("eco-notes")}
            className="flex items-center justify-between p-4 bg-purple-50 rounded-2xl border border-purple-100 text-left hover:bg-purple-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-200 text-purple-700 rounded-xl flex items-center justify-center font-bold">
                <BookOpen size={24} />
              </div>
              <div>
                <h4 className="font-bold text-purple-900">Eco Notes</h4>
                <p className="text-xs text-purple-700 font-medium mt-0.5">
                  Catatan jurnal harian pahlawan bumi
                </p>
              </div>
            </div>
            <ChevronRight className="text-purple-400" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTask("eco-esai")}
            className="flex items-center justify-between p-4 bg-pink-50 rounded-2xl border border-pink-100 text-left hover:bg-pink-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-200 text-pink-700 rounded-xl flex items-center justify-center font-bold">
                <PenTool size={24} />
              </div>
              <div>
                <h4 className="font-bold text-pink-900">Eco Esai</h4>
                <p className="text-xs text-pink-700 font-medium mt-0.5">
                  Menulis gagasan untuk bumi yang lebih baik
                </p>
              </div>
            </div>
            <ChevronRight className="text-pink-400" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTask("eco-quiz")}
            className="flex items-center justify-between p-4 bg-yellow-50 rounded-2xl border border-yellow-100 text-left hover:bg-yellow-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-200 text-yellow-700 rounded-xl flex items-center justify-center font-bold">
                <HelpCircle size={24} />
              </div>
              <div>
                <h4 className="font-bold text-yellow-900">Eco Quiz</h4>
                <p className="text-xs text-yellow-700 font-medium mt-0.5">
                  Uji pengetahuanmu tentang lingkungan
                </p>
              </div>
            </div>
            <ChevronRight className="text-yellow-400" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
