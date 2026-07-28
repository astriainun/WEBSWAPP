import {
  ArrowLeft,
  CheckCircle2,
  Users,
  Scissors,
  Star,
  Sparkles,
  PenTool,
  ChevronRight,
  BookOpen,
  Image as ImageIcon
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function EcoFlowerLKPD({ onClose }: { onClose: () => void }) {
  const [reflection, setReflection] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-[#fdfdfb] min-h-[500px] rounded-3xl p-5 shadow-sm border border-slate-100 relative overflow-hidden pb-12">
      {/* Decorative bg blobs */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-20 -left-10 w-32 h-32 bg-amber-100 rounded-full blur-3xl opacity-50" />

      <button
        onClick={onClose}
        className="relative z-10 flex items-center gap-1 text-emerald-700 mb-6 hover:text-emerald-900 transition-colors bg-white shadow-sm border border-emerald-100 px-3 py-1.5 rounded-full"
        style={{ fontSize: 13, fontWeight: 600 }}
      >
        <ArrowLeft size={16} /> Kembali ke Menu Kelompok
      </button>

      <div className="space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center space-x-2 bg-emerald-100 px-3 py-1 rounded-full text-emerald-800 text-xs font-black tracking-wider uppercase mb-2">
            <Users size={14} /> <span>LKPD Kelompok</span>
          </div>
          <h2 className="text-2xl font-black text-slate-800 leading-tight">
            PROYEK AKSI PAHLAWAN BUMI:{" "}
            <span className="text-emerald-600 block">"ECO FLOWER"</span>
          </h2>
          <p className="text-sm text-slate-600 font-medium">
            Misi: Mengubah Sampah Anorganik Menjadi Buket Bunga Abadi yang
            Indah!
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex gap-3">
            <span className="font-bold text-slate-700 w-32 text-sm">
              Nama Kelompok
            </span>
            <input
              type="text"
              className="flex-1 border-b-2 border-dashed border-emerald-200 focus:border-emerald-500 outline-none text-sm font-bold text-emerald-800"
              placeholder="Ketik di sini..."
            />
          </div>
          <div className="flex gap-3">
            <span className="font-bold text-slate-700 w-32 text-sm">
              Anggota Tim
            </span>
            <textarea
              className="flex-1 border-2 border-dashed border-emerald-200 rounded-xl p-2 focus:border-emerald-500 outline-none text-sm font-medium text-emerald-800"
              rows={2}
              placeholder="1. ...&#10;2. ..."
            />
          </div>
        </div>

        <div className="space-y-4">
          <section className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
            <h3 className="flex items-center gap-2 font-black text-amber-800 text-lg mb-3">
              <Star size={20} className="text-amber-500" /> TUJUAN PROYEK
            </h3>
            <p className="text-sm text-amber-900 leading-relaxed font-medium">
              Tahukah kalian? Sampah botol plastik membutuhkan waktu hingga{" "}
              <strong>450 tahun</strong> untuk hancur di alam! Daripada
              membiarkan bumi kita menangis karena tumpukan botol, mari kita
              ubah botol plastik dan sisa kertas menjadi{" "}
              <strong>Eco Flower</strong> (Bunga Ramah Lingkungan) yang cantik
              untuk menghias kelas kita.
            </p>
          </section>

          <section className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
            <h3 className="flex items-center gap-2 font-black text-blue-800 text-lg mb-3">
              <Scissors size={20} className="text-blue-500" /> ALAT DAN BAHAN
            </h3>
            <p className="text-sm text-blue-900 mb-3 font-medium">
              Pastikan kelompokmu sudah menyiapkan bahan-bahan anorganik berikut
              di atas meja:
            </p>
            <ul className="space-y-2 text-sm text-blue-900 font-medium">
              <li className="flex gap-2">
                <div className="mt-1 w-2 h-2 rounded-full bg-blue-400 shrink-0" />{" "}
                1 buah Botol Plastik Bekas (ukuran sedang/besar, sudah dicuci
                bersih).
              </li>
              <li className="flex gap-2">
                <div className="mt-1 w-2 h-2 rounded-full bg-blue-400 shrink-0" />{" "}
                Kertas Origami Warna-warni (boleh menggunakan kertas lipat bekas
                atau sisa potongan proyek lain).
              </li>
              <li className="flex gap-2">
                <div className="mt-1 w-2 h-2 rounded-full bg-blue-400 shrink-0" />{" "}
                Gunting (Ingat: Selalu berhati-hati dan minta bantuan guru jika
                keras!).
              </li>
              <li className="flex gap-2">
                <div className="mt-1 w-2 h-2 rounded-full bg-blue-400 shrink-0" />{" "}
                Double Tape (Selotip bolak-balik).
              </li>
              <li className="flex gap-2">
                <div className="mt-1 w-2 h-2 rounded-full bg-blue-400 shrink-0" />{" "}
                Spidol Warna/Hitam (Untuk menghias).
              </li>
            </ul>
          </section>

          <section className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100">
            <h3 className="flex items-center gap-2 font-black text-emerald-800 text-lg mb-4">
              <PenTool size={20} className="text-emerald-500" /> LANGKAH
              PEMBUATAN
            </h3>
            <p className="text-sm text-emerald-900 mb-4 font-medium">
              Ayo bekerja sama membagi tugas dalam kelompok! Ikuti
              langkah-langkah seru ini secara berurutan:
            </p>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-emerald-100">
                <h4 className="font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-lg inline-block text-xs mb-3 uppercase tracking-wide">
                  Tahap 1: Membuat Rangka Bunga (Si Pemotong)
                </h4>
                <ol className="list-decimal list-outside ml-4 space-y-2 text-sm text-emerald-900 font-medium marker:text-emerald-500 marker:font-black">
                  <li>
                    <strong>Bagi Dua Botol:</strong> Gunting botol plastik
                    bekasmu tepat di bagian tengahnya. Untuk proyek ini, kita
                    hanya akan menggunakan bagian atas botol (bagian yang ada
                    tutup dan leher botolnya).
                  </li>
                  <li>
                    <strong>Gunting Rumbai/Tangkai:</strong> Gunting bagian tepi
                    botol tersebut secara lurus ke arah leher botol. Buatlah
                    potongan yang tipis-tipis menyerupai rumbai-rumbai atau
                    tentakel gurita.
                  </li>
                  <li>
                    <strong>Mekarkan Tangkai:</strong> Setelah semua bagian
                    tergunting, tekan rumbai-rumbai plastik tersebut ke arah
                    luar dengan jari kalian agar mekar sempurna seperti bentuk
                    mangkuk atau rangka buket bunga.
                  </li>
                  <li>
                    <strong>Pasang Perekat:</strong> Gunting kecil-kecil double
                    tape, lalu tempelkan di setiap ujung rumbai plastik
                    tersebut. Biarkan dulu, jangan dilepas kertas pelindungnya.
                  </li>
                </ol>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border border-emerald-100">
                <h4 className="font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-lg inline-block text-xs mb-3 uppercase tracking-wide">
                  Tahap 2: Membuat Kelopak (Si Perangkai)
                </h4>
                <ol
                  className="list-decimal list-outside ml-4 space-y-2 text-sm text-emerald-900 font-medium marker:text-emerald-500 marker:font-black"
                  start={5}
                >
                  <li>
                    <strong>Lipat dan Gunting Kertas:</strong> Ambil kertas
                    origami warna-warni. Lipat kertas menjadi bentuk segitiga,
                    lipat lagi menjadi lebih kecil, lalu gunting ujungnya
                    melengkung (membentuk setengah lingkaran).
                  </li>
                  <li>
                    <strong>Bunga Mekar:</strong> Buka lipatan kertas tadi.
                    Taraaa! Kertasmu kini sudah berubah menjadi kelopak bunga
                    yang indah. Buatlah bunga yang banyak dengan berbagai macam
                    warna dari sisa-sisa kertas yang ada!
                  </li>
                  <li>
                    <strong>Hias Bagian Tengah:</strong> Gunakan spidol untuk
                    menggambar titik atau lingkaran kecil di tengah-tengah
                    kelopak bunga origamimu agar terlihat lebih hidup dan cantik
                    seperti putik bunga asli.
                  </li>
                </ol>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border border-emerald-100">
                <h4 className="font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-lg inline-block text-xs mb-3 uppercase tracking-wide">
                  Tahap 3: Merakit Eco Flower (Bersama)
                </h4>
                <ol
                  className="list-decimal list-outside ml-4 space-y-2 text-sm text-emerald-900 font-medium marker:text-emerald-500 marker:font-black"
                  start={8}
                >
                  <li>
                    <strong>Tempelkan Bunga:</strong> Lepaskan kertas pelindung
                    double tape yang ada di ujung rumbai botol plastik satu per
                    satu.
                  </li>
                  <li>
                    <strong>Rangkai Buketmu:</strong> Tempelkan bunga-bunga
                    origami yang sudah kalian buat tepat di ujung plastik yang
                    lengket tersebut. Posisikan warnanya selang-seling agar
                    buket bungamu terlihat semarak!
                  </li>
                  <li>
                    <strong>Selesai!</strong> Buket Eco Flower abadi ciptaan
                    kelompokmu sudah siap. Kalian baru saja menyelamatkan bumi
                    dari satu botol plastik dan mengubahnya menjadi mahakarya!
                  </li>
                </ol>
              </div>
            </div>
          </section>

          <section className="bg-violet-50 rounded-2xl p-5 border border-violet-100">
            <h3 className="flex items-center gap-2 font-black text-violet-800 text-lg mb-3">
              <Sparkles size={20} className="text-violet-500" /> REFLEKSI
              KELOMPOK
            </h3>
            <p className="text-sm text-violet-900 mb-4 font-medium italic">
              Diskusikan dan Jawab bersama teman kelompokmu!
            </p>

            <div className="bg-white p-4 rounded-xl border border-violet-200">
              <p className="font-bold text-slate-700 text-sm mb-3 leading-relaxed">
                Apa yang akan terjadi pada botol plastik tersebut jika hari ini
                kalian tidak mendaur ulangnya menjadi bunga? Tuliskan pendapat
                kelompokmu!
              </p>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-center border border-emerald-200"
                >
                  <CheckCircle2
                    size={32}
                    className="mx-auto mb-2 text-emerald-500"
                  />
                  <p className="font-bold">Jawaban Berhasil Disimpan!</p>
                  <p className="text-sm mt-1">
                    Jangan lupa foto karya kalian dan unggah ke Galeri WEBSWAP,
                    ya!
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <textarea
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    className="w-full border-2 border-dashed border-violet-200 rounded-xl p-3 focus:border-violet-500 outline-none text-sm font-medium text-slate-700 min-h-[100px]"
                    placeholder="Tuliskan jawaban diskusi kelompok di sini..."
                  />
                  <button
                    onClick={() => {
                      if (reflection.trim().length > 0) setSubmitted(true);
                    }}
                    className="w-full bg-violet-600 active:bg-violet-700 text-white font-bold py-3 rounded-xl shadow-sm transform transition-transform active:scale-95 disabled:opacity-50"
                    disabled={reflection.trim().length === 0}
                  >
                    Kirim Jawaban
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export function LkpdKelompok({ onClose }: { onClose: () => void }) {
  const [activeTask, setActiveTask] = useState<string | null>(null);

  if (activeTask === "eco-flower") {
    return <EcoFlowerLKPD onClose={() => setActiveTask(null)} />;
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
            <h2 className="text-2xl font-black text-emerald-800">
              {activeTask === "eco-cover-book" ? "Eco Cover Book" : 
               activeTask === "eco-frame" ? "Eco Frame" : "Tugas Kelompok"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Lembar Kerja Peserta Didik - Tugas Kelompok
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
          <div className="inline-flex items-center justify-center space-x-2 bg-amber-100 px-3 py-1 rounded-full text-amber-800 text-xs font-black tracking-wider uppercase mb-2">
            <Users size={14} /> <span>Tugas Kolaborasi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-800">LKPD Kelompok</h2>
          <p className="text-sm text-slate-500 mt-1">
            Pilih proyek kelompok yang akan dikerjakan
          </p>
        </div>

        <div className="grid gap-3">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTask("eco-cover-book")}
            className="flex items-center justify-between p-4 bg-teal-50 rounded-2xl border border-teal-100 text-left hover:bg-teal-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-teal-200 text-teal-700 rounded-xl flex items-center justify-center font-bold">
                <BookOpen size={24} />
              </div>
              <div>
                <h4 className="font-bold text-teal-900">Eco Cover Book</h4>
                <p className="text-xs text-teal-700 font-medium mt-0.5">Membuat sampul buku estetik dari bahan bekas</p>
              </div>
            </div>
            <ChevronRight className="text-teal-400" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTask("eco-flower")}
            className="flex items-center justify-between p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-left hover:bg-emerald-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-200 text-emerald-700 rounded-xl flex items-center justify-center font-bold">
                <Scissors size={24} />
              </div>
              <div>
                <h4 className="font-bold text-emerald-900">Eco Flower</h4>
                <p className="text-xs text-emerald-700 font-medium mt-0.5">Mengubah sampah anorganik menjadi bunga abadi</p>
              </div>
            </div>
            <ChevronRight className="text-emerald-400" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTask("eco-frame")}
            className="flex items-center justify-between p-4 bg-lime-50 rounded-2xl border border-lime-100 text-left hover:bg-lime-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lime-200 text-lime-700 rounded-xl flex items-center justify-center font-bold">
                <ImageIcon size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lime-900">Eco Frame</h4>
                <p className="text-xs text-lime-700 font-medium mt-0.5">Bingkai foto kreatif dan ramah lingkungan</p>
              </div>
            </div>
            <ChevronRight className="text-lime-400" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
