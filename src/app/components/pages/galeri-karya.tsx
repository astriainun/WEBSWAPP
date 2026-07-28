import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Heart,
  Maximize2,
  Upload,
  Image as ImageIcon,
  Sparkles,
  Filter,
  Bookmark,
  BookOpen,
  Layers,
  Feather,
  Trash2,
} from "lucide-react";
import { db } from "../../../lib/firebase/firebase";
import {
  collection,
  getDocs,
  orderBy,
  query,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { useStore } from "../../store";
import { useNavTheme } from "../../nav-theme-context";

interface Artwork {
  id: string;
  productName: string;
  productDesc?: string;
  creatorName?: string;
  creatorClass?: string;
  category?: string;
  imageUrl: string;
  createdAt: string;
  likes?: number;
  guruGrade?: number | string | null;
  guruGradeNotes?: string;
  guruName?: string;
}

import { Icon3D } from "../icon3d";

export function formatIndonesianDateTime(dateStr: string) {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const days = [
      "Minggu",
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Jumat",
      "Sabtu",
    ];
    const months = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];

    const dayName = days[d.getDay()];
    const date = d.getDate();
    const monthName = months[d.getMonth()];
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");

    return `${dayName}, ${date} ${monthName} ${year} - ${hours}:${minutes} WIB`;
  } catch {
    return dateStr;
  }
}

export function GaleriKarya() {
  const { student, pushToast } = useStore();
  const { theme } = useNavTheme();
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedArt, setSelectedArt] = useState<Artwork | null>(null);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadName, setUploadName] = useState("");
  const [uploadClass, setUploadClass] = useState("");
  const [uploadProductName, setUploadProductName] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Eco Art");
  const [uploadImage, setUploadImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [artToDelete, setArtToDelete] = useState<Artwork | null>(null);

  const [isGrading, setIsGrading] = useState(false);
  const [gradeValue, setGradeValue] = useState("");
  const [gradeNotes, setGradeNotes] = useState("");
  const [isGradeSaving, setIsGradeSaving] = useState(false);

  useEffect(() => {
    if (selectedArt) {
      setGradeValue(selectedArt.guruGrade ? String(selectedArt.guruGrade) : "");
      setGradeNotes(selectedArt.guruGradeNotes || "");
      setIsGrading(false);
    }
  }, [selectedArt]);

  const handleSaveGrade = async () => {
    if (!selectedArt || !student || student.kelas !== "Guru") return;
    setIsGradeSaving(true);
    try {
      await updateDoc(doc(db, "artworks", selectedArt.id), {
        guruGrade: gradeValue,
        guruGradeNotes: gradeNotes,
        guruName: student.nickname || student.fullName || "Guru",
      });
      if (pushToast) pushToast("Nilai berhasil disimpan", "success");
      const updated = {
        ...selectedArt,
        guruGrade: gradeValue,
        guruGradeNotes: gradeNotes,
        guruName: student.nickname || student.fullName || "Guru",
      };
      setSelectedArt(updated);
      setArtworks((prev) =>
        prev.map((a) => (a.id === updated.id ? updated : a)),
      );
      setIsGrading(false);
    } catch (e) {
      console.error(e);
      if (pushToast) pushToast("Gagal menyimpan nilai", "error");
    } finally {
      setIsGradeSaving(false);
    }
  };

  useEffect(() => {
    fetchArtworks();
  }, []);

  const handleDeleteArt = async (artId: string) => {
    setIsDeleting(true);
    try {
      if (db) {
        await deleteDoc(doc(db, "gallery_artworks", artId));
        if (pushToast)
          pushToast("Karya berhasil dihapus oleh Guru! 🗑️", "success");
        setSelectedArt(null);
        setArtToDelete(null);
        fetchArtworks(); // Reload
      }
    } catch (e) {
      console.error("Error deleting artwork:", e);
      if (pushToast) pushToast("Gagal menghapus karya", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const fetchArtworks = async () => {
    try {
      if (db) {
        const q = query(
          collection(db, "gallery_artworks"),
          orderBy("createdAt", "desc"),
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() }) as Artwork,
        );
        setArtworks(data);
      }
    } catch (e) {
      console.error("Error fetching gallery", e);
    } finally {
      setLoading(false);
    }
  };

  const openUploadModal = (categoryOverride?: string) => {
    setUploadName(student?.fullName || "");
    setUploadClass(student?.kelas || "");
    setUploadCategory(categoryOverride || "Eco Art");
    setUploadProductName("");
    setUploadDesc("");
    setUploadImage(null);
    setShowUploadModal(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = async () => {
    if (
      !uploadName.trim() ||
      !uploadClass.trim() ||
      !uploadProductName.trim() ||
      !uploadImage
    ) {
      if (pushToast) {
        pushToast(
          "Harap isi Nama, Kelas, Nama Karya/Produk, dan pilih gambar!",
          "info",
        );
      } else {
        alert(
          "Harap isi semua form (Nama, Kelas, Nama Karya) dan pilih gambar!",
        );
      }
      return;
    }
    setIsUploading(true);
    try {
      if (db) {
        await addDoc(collection(db, "gallery_artworks"), {
          productName: uploadProductName,
          productDesc: uploadDesc,
          creatorName: uploadName,
          creatorClass: uploadClass,
          category: uploadCategory,
          imageUrl: uploadImage,
          createdAt: new Date().toISOString(),
        });
      }
      setShowUploadModal(false);
      setUploadName("");
      setUploadClass("");
      setUploadProductName("");
      setUploadDesc("");
      setUploadImage(null);
      if (pushToast) {
        pushToast("Karyamu berhasil dipublikasikan di Galeri! 🎉", "success");
      }
      fetchArtworks(); // Reload
    } catch (e) {
      console.error(e);
      if (pushToast) {
        pushToast("Gagal mengunggah karya", "error");
      } else {
        alert("Gagal mengunggah karya");
      }
    } finally {
      setIsUploading(false);
    }
  };

  const CATEGORIES_CONFIG = [
    {
      id: "Eco Art" as const,
      label: "Eco Art",
      icon: "artist_palette",
      gradient: "from-amber-400 via-orange-400 to-amber-500",
      bgPattern: "bg-amber-50/60",
      accent: "text-amber-600",
      border: "border-amber-200",
      glow: "shadow-[0_15px_40px_rgba(245,158,11,0.15)]",
      desc: "membuat Eco Pigeon Art dari bahan dasar bisa dari sampah organik dan anorganik dibebaskan",
      tagColor: "bg-amber-50 text-amber-700 border-amber-250",
    },
    {
      id: "Eco Cover Book" as const,
      label: "Eco Cover Book",
      icon: "book",
      gradient: "from-sky-400 via-blue-500 to-indigo-600",
      bgPattern: "bg-blue-50/60",
      accent: "text-blue-600",
      border: "border-blue-200",
      glow: "shadow-[0_15px_40px_rgba(37,99,235,0.15)]",
      desc: "Sampul buku daur ulang kertas/daun kering",
      tagColor: "bg-blue-50 text-blue-700 border-blue-250",
    },
    {
      id: "Eco Flower" as const,
      label: "Eco Flower",
      icon: "blossom",
      gradient: "from-rose-400 via-pink-400 to-red-500",
      bgPattern: "bg-rose-50/60",
      accent: "text-rose-600",
      border: "border-rose-200",
      glow: "shadow-[0_15px_40px_rgba(244,63,94,0.15)]",
      desc: "Dekorasi bunga dari limbah botol & plastik bekas",
      tagColor: "bg-rose-50 text-rose-700 border-rose-250",
    },
    {
      id: "Eco Frame" as const,
      label: "Eco Frame",
      icon: "framed_picture",
      gradient: "from-emerald-400 via-teal-400 to-emerald-500",
      bgPattern: "bg-emerald-50/60",
      accent: "text-emerald-600",
      border: "border-emerald-200",
      glow: "shadow-[0_15px_40px_rgba(16,185,129,0.15)]",
      desc: "Kombinasi pigura & bingkai foto dari anyaman kardus",
      tagColor: "bg-emerald-50 text-emerald-700 border-emerald-250",
    },
    {
      id: "Eco Poster Digital" as const,
      label: "Eco Poster",
      icon: "artist_palette",
      gradient: "from-purple-400 via-fuchsia-400 to-purple-500",
      bgPattern: "bg-purple-50/60",
      accent: "text-purple-600",
      border: "border-purple-200",
      glow: "shadow-[0_15px_40px_rgba(168,85,247,0.15)]",
      desc: "Poster lingkungan digital yang digambar langsung di aplikasi",
      tagColor: "bg-purple-50 text-purple-700 border-purple-250",
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState<
    | "Eco Art"
    | "Eco Cover Book"
    | "Eco Flower"
    | "Eco Frame"
    | "Eco Poster Digital"
    | null
  >(null);
  const activeTab = selectedCategory || "Eco Art";

  const getCountForCat = (catId: string) => {
    return artworks.filter((art) => {
      const artCat = art.category || "Eco Art";
      return artCat.toLowerCase() === catId.toLowerCase();
    }).length;
  };

  const filteredArtworks = artworks.filter((art) => {
    const artCat = art.category || "Eco Art"; // fallback to Eco Art for older records
    return artCat.toLowerCase() === activeTab.toLowerCase();
  });

  return (
    <div className="w-full flex flex-col min-h-screen bg-slate-50 relative pb-32">
      <AnimatePresence mode="wait">
        {selectedCategory === null ? (
          // VIEW 1: DASHBOARD UTAMA - PAPAN KATEGORI KARYA BESAR & INTERAKTIF
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col w-full"
          >
            {/* Hero Header */}
            <div
              className="text-white p-8 md:p-12 shadow-md relative overflow-hidden"
              style={{ background: theme.accentGradient }}
            >
              <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10 gap-6">
                <div>
                  <h1 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-md flex items-center flex-wrap gap-4">
                    Galeri Karya Inovasi
                    <div className="relative inline-flex transition-transform hover:scale-110 duration-300">
                      {/* 3D Nature Theme Cozy Game Cool Tone & Glowing Aesthetic (Responsive for Mobile & Desktop) */}
                      <div className="relative w-11 h-11 md:w-[3.5rem] md:h-[3.5rem]">
                        {/* First child div: contains glowing backing and 3D depth plate */}
                        <div className="absolute inset-0">
                          <div
                            className="absolute inset-0 bg-emerald-450 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] blur-md opacity-85 animate-pulse"
                            style={{ animationDuration: "2.5s" }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-teal-700 to-teal-900 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] transform translate-y-0.5 md:translate-y-1 opacity-90 shadow-[0_4px_10px_rgba(4,120,87,0.4)]" />
                        </div>

                        {/* Second child div: main leaf faceplate containing the 3D leaf icon */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 via-teal-300 to-green-400 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] border-2 border-white flex items-center justify-center shadow-inner overflow-hidden">
                          <div className="absolute top-1 left-1 w-4 h-4 bg-white/65 rounded-full blur-[2px] z-0" />
                          <svg
                            className="absolute inset-0 w-full h-full text-emerald-500/20 stroke-current z-0 pointer-events-none"
                            viewBox="0 0 100 100"
                            fill="none"
                          >
                            <path
                              d="M15,85 C50,50 50,50 85,15"
                              strokeWidth="4"
                              strokeLinecap="round"
                            />
                            <path
                              d="M50,50 C40,40 25,43 15,45"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                            <path
                              d="M50,50 C60,60 75,57 85,55"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                          </svg>
                          <Icon3D
                            name="leaf"
                            className="w-[24px] h-[24px] md:w-[32px] md:h-[32px] drop-shadow-[0_2px_8px_rgba(255,255,255,0.7)] relative z-10 filter brightness-110 saturate-125 animate-bounce-slow"
                          />
                        </div>
                      </div>
                    </div>
                  </h1>
                  <p className="text-lg md:text-xl font-medium max-w-2xl text-teal-50">
                    Ruang pameran karya ramah lingkungan yang didekorasi penuh
                    warna oleh para pahlawan bumi.
                  </p>
                </div>
                <button
                  onClick={() => openUploadModal()}
                  className="bg-white text-teal-600 hover:text-white hover:bg-emerald-600 font-extrabold px-6 py-3.5 rounded-2xl font-black text-lg flex items-center shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:scale-105 active:scale-95 transition-all w-full md:w-auto justify-center border-2 border-slate-100 hover:border-emerald-500 cursor-pointer"
                >
                  <Upload className="mr-2 animate-bounce" size={20} /> UNGGAH
                  KARYA BARU
                </button>
              </div>
            </div>

            {/* Main Selection Area: Papan Karya Besar & Interaktif */}
            <div className="max-w-7xl mx-auto w-full px-4 md:px-8 mt-12 mb-8">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-black bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-250 tracking-wider inline-flex items-center gap-1.5 uppercase shadow-sm">
                  <Sparkles
                    size={12}
                    className="animate-spin text-emerald-500"
                    style={{ animationDuration: "3s" }}
                  />{" "}
                  PILIH PAPAN KARYA KAMU
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-850 tracking-tight mt-3">
                  Pilih Kategori Papan Karya
                </h2>
                <p className="text-slate-550 text-sm md:text-base font-semibold mt-2 leading-relaxed">
                  Tekan salah satu papan karya besar berdesain imut di bawah ini
                  untuk membuka halaman pameran galeri khusus dan menjelajahi
                  karya inovasi dari para siswa!
                </p>
              </div>

              {/* Big Board Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                {CATEGORIES_CONFIG.map((cat, idx) => {
                  const karyaCount = getCountForCat(cat.id);
                  return (
                    <motion.div
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`group cursor-pointer relative rounded-[32px] overflow-hidden border-3 ${cat.border} ${cat.bgPattern} ${cat.glow} hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.12)] p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2`}
                    >
                      {/* Watermark grid and decoration */}
                      <div className="absolute right-0 top-0 w-32 h-32 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />

                      <div className="flex gap-6 items-start">
                        {/* 3D Giant Cute Cozy Icon Base */}
                        <div
                          className={`w-20 h-20 md:w-24 md:h-24 rounded-[26px] bg-gradient-to-tr ${cat.gradient} p-0.5 shadow-lg relative shrink-0 flex items-center justify-center overflow-hidden border-2 border-white/60 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
                        >
                          <div className="absolute inset-0 bg-white/10 opacity-30 pointer-events-none" />
                          <Icon3D
                            name={cat.icon}
                            className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)] filter brightness-105 saturate-[1.25] transform group-hover:rotate-12 transition-transform duration-500 z-10"
                          />
                        </div>

                        {/* Text Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-xl md:text-2xl font-black text-slate-850 tracking-tight group-hover:text-emerald-700 transition-colors">
                              {cat.label}
                            </h3>
                            <span className="bg-white/90 border border-slate-200 text-slate-500 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                              Board {idx + 1}
                            </span>
                          </div>
                          <p className="text-slate-550 text-xs md:text-sm font-semibold mt-2.5 leading-relaxed line-clamp-3">
                            {cat.desc}
                          </p>
                        </div>
                      </div>

                      {/* Interactive Bottom Deck */}
                      <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
                        {/* Artwork Counter tag with cute ecological leaf badge */}
                        <div className="flex items-center gap-2 bg-white/90 px-3.5 py-2 rounded-2xl border border-slate-200/80 shadow-inner">
                          <Icon3D
                            name="seedling"
                            className="w-[18px] h-[18px] animate-pulse"
                          />
                          <span className="text-slate-700 text-xs font-black">
                            {karyaCount} Karya Siswa
                          </span>
                        </div>

                        {/* Beautiful cozy enter label */}
                        <div className="flex items-center gap-1.5 text-xs font-black text-slate-700 group-hover:text-emerald-700 group-hover:underline transition-all">
                          <span>Masuk Papan Karya</span>
                          <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-slate-200 group-hover:translate-x-1 transition-transform group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-600 shadow-sm text-lg font-normal">
                            →
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Tips Banner at bottom for wholesome environment */}
              <div className="mt-16 bg-white/70 border-3 border-dashed border-emerald-100 rounded-[32px] p-6 text-center max-w-4xl mx-auto backdrop-blur-sm">
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
                  <div
                    className="animate-spin"
                    style={{ animationDuration: "12s" }}
                  >
                    <Icon3D name="recycle" className="w-12 h-12" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-extrabold text-slate-850 text-base">
                      Ayo Berkontribusi, Sahabat Bumi!
                    </h4>
                    <p className="text-slate-500 text-xs md:text-sm font-medium mt-0.5">
                      Setiap sampah yang berhasil kamu daur ulang menjadi
                      kerajinan cantik bernilai tinggi akan menyelamatkan bumi
                      dari polusi! Unggah karyamu sekarang!
                    </p>
                  </div>
                  <button
                    onClick={() => openUploadModal()}
                    className="shrink-0 bg-emerald-550 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs px-5 py-3 rounded-2xl shadow hover:scale-[1.03] transition-all cursor-pointer"
                  >
                    Mulai Unggah ✨
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          // VIEW 2: HALAMAN SUB-PAGE INDEPENDEN (Kategori Terpilih) - "memunculkan page baru lagi"
          <motion.div
            key="category-page"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col w-full"
          >
            {/* Elegant Sub-page Top Cozy Bar */}
            <div className="bg-white border-b border-slate-200 py-3.5 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 shadow-sm">
              <button
                onClick={() => setSelectedCategory(null)}
                className="group flex items-center gap-2 text-slate-700 hover:text-emerald-600 bg-slate-100 hover:bg-emerald-50 font-black text-xs md:text-sm px-4 py-2.5 rounded-2xl border border-slate-200 hover:border-emerald-250 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <span className="inline-block transition-transform group-hover:-translate-x-1 duration-200">
                  ←
                </span>{" "}
                Kembali ke Papan Utama
              </button>

              <div className="flex items-center gap-2">
                <Icon3D
                  name={
                    CATEGORIES_CONFIG.find((c) => c.id === selectedCategory)
                      ?.icon || "star"
                  }
                  className="w-7 h-7"
                />
                <span className="text-xs md:text-sm font-black text-slate-400 uppercase tracking-widest hidden sm:inline">
                  Papan Karya
                </span>
                <span className="text-xs md:text-sm font-black text-slate-800 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
                  {selectedCategory}
                </span>
              </div>

              <button
                onClick={() => openUploadModal(selectedCategory)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs md:text-sm px-4.5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer border border-emerald-600"
              >
                <Upload size={14} strokeWidth={2.5} /> Unggah Karya
              </button>
            </div>

            {/* Custom Theme Banner based on dynamic selected Category */}
            {(() => {
              const currentCat = CATEGORIES_CONFIG.find(
                (c) => c.id === selectedCategory,
              );
              return (
                <div
                  className={`text-white p-8 md:p-14 relative overflow-hidden shadow-inner`}
                  style={{ background: theme.accentGradient }}
                >
                  <div className="absolute top-0 left-0 w-full h-full opacity-25 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

                  {/* Glowing blobs inside banners */}
                  <div className="absolute top-1/2 left-2/3 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none -translate-y-1/2" />

                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10 gap-6 max-w-7xl mx-auto w-full">
                    <div className="flex gap-4 md:gap-6 items-center">
                      <div className="w-16 h-16 md:w-24 md:h-24 rounded-3xl bg-white/25 border-4 border-white/60 flex items-center justify-center shrink-0 shadow-2xl relative overflow-hidden">
                        <Icon3D
                          name={currentCat?.icon || "star"}
                          className="w-11 h-11 md:w-16 md:h-16 drop-shadow-md filter brightness-110 saturate-[1.1] animate-bounce-slow"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-emerald-800/40 text-emerald-100 text-[10px] tracking-widest font-black px-2 py-0.5 rounded-full uppercase border border-emerald-500/30">
                            Pameran Terbuka
                          </span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight mt-1 mb-2 drop-shadow-md">
                          {selectedCategory}
                        </h1>
                        <p className="text-white/90 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
                          {currentCat?.desc}
                        </p>
                      </div>
                    </div>

                    {/* Stats Widget */}
                    <div className="bg-black/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 shrink-0 w-full md:w-auto text-center md:text-right flex md:flex-col justify-between md:justify-center gap-1.5 shadow-md">
                      <span className="text-white/80 text-[10px] font-black uppercase tracking-widest">
                        Total Karya Aktif
                      </span>
                      <span className="text-3xl md:text-4xl font-black text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)]">
                        {getCountForCat(selectedCategory)}{" "}
                        <span className="text-base font-bold text-teal-100">
                          Karya
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Sub-page Grid representing only filtered gallery items */}
            <div className="max-w-7xl mx-auto w-full p-6 md:p-8">
              {loading ? (
                <div className="flex justify-center p-24">
                  <div className="w-14 h-14 border-6 border-slate-200 border-t-emerald-500 rounded-full animate-spin" />
                </div>
              ) : (
                <>
                  {filteredArtworks.length === 0 ? (
                    // Cozy empty space
                    <div className="bg-white rounded-[32px] p-16 text-center border-4 border-dashed border-slate-200 shadow-sm mt-4 max-w-2xl mx-auto">
                      <div className="w-20 h-20 mx-auto mb-4 relative flex items-center justify-center">
                        <div className="absolute inset-0 bg-rose-500/10 rounded-full blur-xl animate-pulse" />
                        <Icon3D
                          name={
                            CATEGORIES_CONFIG.find(
                              (c) => c.id === selectedCategory,
                            )?.icon || "star"
                          }
                          className="w-16 h-16 animate-bounce"
                        />
                      </div>
                      <h2 className="text-2xl font-black text-slate-700 mb-2">
                        Papan {selectedCategory} Belum Memiliki Karya
                      </h2>
                      <p className="text-slate-550 max-w-md mx-auto text-xs md:text-sm leading-relaxed mb-6">
                        Mari berkontribusi mendaur ulang sampah di sekitar
                        lingkunganmu dan jadilah siswa kreatif pertama yang
                        mempublikasikan karya unik di{" "}
                        <span className="font-extrabold text-emerald-600 font-black">
                          {selectedCategory}
                        </span>
                        !
                      </p>
                      <button
                        onClick={() => openUploadModal(selectedCategory)}
                        className="bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white hover:scale-105 active:scale-95 transition-all text-xs md:text-sm font-black px-6 py-3 rounded-2xl border border-emerald-250 cursor-pointer shadow-sm"
                      >
                        Mulai Unggah Karya Pertama Anda ✨
                      </button>
                    </div>
                  ) : (
                    <div>
                      {/* Grid header details */}
                      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 px-2">
                        <div className="flex items-center gap-2">
                          <Icon3D
                            name="seedling"
                            className="w-[18px] h-[18px]"
                          />
                          <h3 className="text-sm font-black text-slate-700">
                            Terdaftar {filteredArtworks.length} Karya Inovatif
                            Siswa
                          </h3>
                        </div>
                        <div className="text-xs font-bold text-slate-450">
                          Tekan kartu karya untuk membaca proses cara membuatnya
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2">
                        {filteredArtworks.map((art, i) => (
                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            key={art.id}
                            onClick={() => setSelectedArt(art)}
                            className="bg-white rounded-3xl shadow-[0_10px_25px_rgba(0,0,0,0.03)] border border-slate-150 overflow-hidden cursor-pointer group hover:-translate-y-2 hover:shadow-[0_20px_35px_rgba(0,0,0,0.08)] transition-all"
                          >
                            <div className="h-48 w-full bg-slate-50 relative overflow-hidden group-hover:bg-slate-100/50 transition-colors flex items-center justify-center">
                              <img
                                src={art.imageUrl}
                                alt={art.productName}
                                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                              />
                              {student?.kelas === "Guru" && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setArtToDelete(art);
                                  }}
                                  disabled={isDeleting}
                                  className="absolute top-3 left-3 bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity shadow-sm z-10 border border-red-200 cursor-pointer flex items-center justify-center hover:scale-110 active:scale-90 transition-transform"
                                  title="Hapus Karya"
                                >
                                  <Trash2
                                    size={14}
                                    className="text-red-500 font-extrabold"
                                  />
                                </button>
                              )}
                              <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm text-teal-600">
                                <Maximize2 size={16} strokeWidth={3} />
                              </div>
                            </div>

                            <div className="p-5 border-t border-slate-100 flex flex-col gap-1.5">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-[9px] uppercase font-black tracking-widest px-2.5 py-0.5 rounded-full border ${
                                    CATEGORIES_CONFIG.find(
                                      (c) => c.id === art.category,
                                    )?.tagColor ||
                                    "bg-slate-50 border-slate-200 text-slate-500"
                                  }`}
                                >
                                  {art.category || "Eco Art"}
                                </span>
                              </div>
                              <h3 className="font-extrabold text-slate-800 text-base leading-tight line-clamp-1 group-hover:text-emerald-600 transition-colors">
                                {art.productName}
                              </h3>

                              {/* Student Name & Class info */}
                              <div className="text-xs text-slate-600 font-bold flex flex-col gap-0.5 mt-0.5 h-9 justify-center">
                                <div className="truncate">
                                  Oleh:{" "}
                                  <span className="text-emerald-600 font-extrabold">
                                    {art.creatorName || "Anonim"}
                                  </span>
                                </div>
                                {art.creatorClass && (
                                  <div className="text-[11px] text-slate-450">
                                    Kelas:{" "}
                                    <span className="text-pink-600 font-extrabold">
                                      {art.creatorClass}
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* Calendar icon with Day, Date, Time, hour / minutes */}
                              <div className="text-[10px] text-slate-400 font-medium mt-1 pt-2 border-t border-slate-100 flex items-center gap-1.5">
                                <span className="text-xs">🕒</span>
                                <span
                                  className="truncate"
                                  title={formatIndonesianDateTime(
                                    art.createdAt,
                                  )}
                                >
                                  {formatIndonesianDateTime(art.createdAt)}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Back button at bottom for easier navigation */}
            <div className="flex justify-center mt-12 pb-16 px-4">
              <button
                onClick={() => setSelectedCategory(null)}
                className="bg-white hover:bg-slate-50 text-slate-700 font-black text-sm px-6 py-3 rounded-2xl border-2 border-slate-200 shadow-sm transition-all focus:ring-4 focus:ring-slate-100 active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>←</span> Kembali Lihat Papan Lainnya
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Gallery Item Detail Modal */}
      <AnimatePresence>
        {selectedArt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] p-4 flex items-center justify-center bg-slate-900/90 backdrop-blur-lg"
          >
            <div className="absolute top-6 right-6">
              <button
                onClick={() => setSelectedArt(null)}
                className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors border border-white/20 cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="w-full max-w-5xl bg-white rounded-[32px] overflow-hidden flex flex-col md:flex-row shadow-[0_0_100px_rgba(0,0,0,0.3)] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex-1 bg-slate-50 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-slate-200 max-h-[50vh] md:max-h-full">
                <img
                  src={selectedArt.imageUrl}
                  alt={selectedArt.productName}
                  className="w-full max-h-[40vh] md:max-h-[60vh] object-contain drop-shadow-2xl"
                />
              </div>
              <div className="w-full md:w-96 p-8 bg-white flex flex-col h-full justify-between">
                <div>
                  <div className="bg-teal-50 text-teal-700 font-extrabold px-3 py-1.5 rounded-full inline-block text-xs mb-6 w-max border border-teal-200">
                    {selectedArt.category || "Eco Art"}
                  </div>
                  <h2 className="text-3xl font-black text-slate-800 mb-2 leading-tight">
                    {selectedArt.productName}
                  </h2>

                  <div className="text-xs text-slate-500 font-bold flex flex-col gap-1.5 pb-4 border-b border-slate-100 mb-6">
                    <div className="text-sm">
                      Oleh:{" "}
                      <span className="text-teal-600 font-black">
                        {selectedArt.creatorName || "Budi Santoso"}
                      </span>
                    </div>
                    {selectedArt.creatorClass && (
                      <div className="text-slate-400">
                        Kelas:{" "}
                        <span className="text-pink-600 font-black">
                          {selectedArt.creatorClass}
                        </span>
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 className="font-extrabold text-slate-500 text-xs mb-2 uppercase tracking-widest">
                      Deskripsi / Cara Kerja
                    </h4>
                    <p className="text-slate-700 leading-relaxed text-sm font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100 max-h-48 overflow-y-auto whitespace-pre-wrap">
                      {selectedArt.productDesc ||
                        "Pelajar tidak menyematkan deskripsi tertulis untuk karya inovasi ini."}
                    </p>
                  </div>

                  {/* Teacher Grading Section */}
                  {(selectedArt.guruGrade || student?.kelas === "Guru") && (
                    <div className="mt-6 bg-slate-50 border-2 border-emerald-100 rounded-2xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-extrabold text-emerald-700 text-xs uppercase tracking-widest flex items-center gap-1.5">
                          <Sparkles size={14} /> Umpan Balik Guru
                        </h4>
                        {student?.kelas === "Guru" && !isGrading && (
                          <button
                            onClick={() => setIsGrading(true)}
                            className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
                          >
                            {selectedArt.guruGrade
                              ? "Edit Nilai"
                              : "Beri Nilai"}
                          </button>
                        )}
                      </div>

                      {isGrading ? (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase">
                              Nilai (0-100 atau A/B/C)
                            </label>
                            <input
                              type="text"
                              value={gradeValue}
                              onChange={(e) => setGradeValue(e.target.value)}
                              className="w-full mt-1 p-2 border border-slate-200 rounded-lg text-sm font-bold"
                              placeholder="Contoh: 85 atau A"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase">
                              Catatan
                            </label>
                            <textarea
                              value={gradeNotes}
                              onChange={(e) => setGradeNotes(e.target.value)}
                              className="w-full mt-1 p-2 border border-slate-200 rounded-lg text-sm"
                              placeholder="Karya yang sangat inovatif..."
                              rows={2}
                            ></textarea>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={handleSaveGrade}
                              disabled={isGradeSaving}
                              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-lg text-xs transition-colors"
                            >
                              {isGradeSaving ? "Menyimpan..." : "Simpan Nilai"}
                            </button>
                            <button
                              onClick={() => setIsGrading(false)}
                              className="px-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-xs transition-colors"
                            >
                              Batal
                            </button>
                          </div>
                        </div>
                      ) : selectedArt.guruGrade ? (
                        <div className="bg-white rounded-xl p-3 border border-emerald-50 shadow-sm relative overflow-hidden">
                          <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl"></div>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 text-white rounded-full flex items-center justify-center font-black text-sm shadow-md">
                              {selectedArt.guruGrade}
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-semibold text-slate-600 mb-0.5">
                                {selectedArt.guruGradeNotes ||
                                  "Telah dinilai oleh Guru"}
                              </div>
                              <div className="text-[10px] font-bold text-emerald-600/70">
                                — {selectedArt.guruName || "Guru Pendamping"}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-xs font-semibold text-slate-500 text-center py-2">
                          Belum ada nilai dari guru
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2 mb-4">
                    <span className="text-lg">🕒</span>
                    <div className="text-[11px] font-bold text-slate-400 leading-tight">
                      <div>DIUNGGAH SEJAK:</div>
                      <div className="text-slate-600 text-xs mt-0.5">
                        {formatIndonesianDateTime(selectedArt.createdAt)}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (pushToast)
                        pushToast("Menyukai karya ini!", "success");
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold py-3 px-4 rounded-2xl shadow-md cursor-pointer hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <Heart size={18} fill="currentColor" /> Suka Karya Ini
                  </button>

                  {(student?.kelas === "Guru" ||
                    student?.fullName === selectedArt.creatorName ||
                    student?.nickname === selectedArt.creatorName) && (
                    <button
                      onClick={() => setArtToDelete(selectedArt)}
                      disabled={isDeleting}
                      className="w-full mt-3 flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-750 hover:to-rose-750 text-white font-extrabold py-3 px-4 rounded-2xl shadow-md cursor-pointer hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                    >
                      <Trash2 size={18} /> Hapus Karya
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Styled Interactive Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] p-4 flex items-center justify-center bg-slate-900/95 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 15 }}
              className="w-full max-w-2xl bg-white rounded-[32px] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.4)] p-8 relative max-h-[92vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🚀</span>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                    Kirim Karya Baru
                  </h2>
                </div>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-1.5 uppercase tracking-widest">
                      Nama Lengkap Siswa
                    </label>
                    <input
                      type="text"
                      value={uploadName}
                      disabled
                      className="w-full p-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-500 font-bold bg-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-1.5 uppercase tracking-widest">
                      Kelas
                    </label>
                    <input
                      type="text"
                      value={uploadClass}
                      disabled
                      className="w-full p-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-500 font-bold bg-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-1.5 uppercase tracking-widest">
                      Kategori Pilihan
                    </label>
                    <select
                      value={uploadCategory}
                      onChange={(e) => setUploadCategory(e.target.value)}
                      className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white text-slate-800 font-extrabold cursor-pointer"
                    >
                      <option value="Eco Art">🎨 Eco Art</option>
                      <option value="Eco Cover Book">📚 Eco Cover Book</option>
                      <option value="Eco Flower">🌸 Eco Flower</option>
                      <option value="Eco Frame">🖼️ Eco Frame</option>
                      <option value="Eco Poster Digital">
                        🖌️ Eco Poster Digital
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-1.5 uppercase tracking-widest">
                      Nama Karya Inovatif
                    </label>
                    <input
                      type="text"
                      value={uploadProductName}
                      onChange={(e) => setUploadProductName(e.target.value)}
                      placeholder="Contoh: Cover Daun Kering"
                      className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-850 font-bold bg-slate-50/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 mb-1.5 uppercase tracking-widest">
                    Bagaimana itu dibuat? (Opsional)
                  </label>
                  <textarea
                    value={uploadDesc}
                    onChange={(e) => setUploadDesc(e.target.value)}
                    placeholder="Jelaskan bahan bekas yang digunakan dan cara kerjanya secara singkat..."
                    rows={2}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-850 font-medium resize-none bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 mb-1.5 uppercase tracking-widest">
                    Pilih Gambar atau Ambil Foto Karya
                  </label>
                  <div className="mt-1 flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-200 border-dashed rounded-2xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <ImageIcon className="w-8 h-8 mb-2 text-slate-400" />
                        <p className="text-xs text-slate-500 text-center px-4 font-bold">
                          <span className="text-teal-600">
                            Klik untuk mencari berkas
                          </span>{" "}
                          atau seret berkas foto hasil karya ke sini
                        </p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {uploadImage && (
                  <div className="p-4 border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50 flex flex-col items-center justify-center relative overflow-hidden">
                    <img
                      src={uploadImage}
                      alt="Preview Unggah"
                      className="max-h-44 object-contain rounded-xl shadow-md z-10"
                    />
                    <button
                      type="button"
                      onClick={() => setUploadImage(null)}
                      className="absolute top-2 right-2 bg-red-100 hover:bg-red-200 text-red-600 p-1.5 rounded-full z-20 shadow cursor-pointer transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}

                {/* Real-time Webswap preview containing day/time/class details */}
                <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-100/70 mt-2">
                  <span className="text-[10px] uppercase font-black text-emerald-600/80 tracking-widest block mb-2">
                    ✨ Live preview postingan di Webswap:
                  </span>
                  <div className="flex gap-3.5 items-center">
                    <div className="w-12 h-12 rounded-xl bg-slate-200 shrink-0 flex items-center justify-center text-xl shadow-inner border border-white">
                      {uploadImage ? "🖼️" : "🌱"}
                    </div>
                    <div className="min-w-0 flex-1 text-left">
                      <div className="font-extrabold text-slate-800 text-sm leading-tight truncate">
                        {uploadProductName || "[Nama Karya]"}
                      </div>
                      <div className="text-[11px] text-slate-500 font-bold mt-0.5">
                        Oleh:{" "}
                        <span className="text-teal-650 font-black">
                          {uploadName || "[Nama Kamu]"}
                        </span>{" "}
                        {uploadClass ? `(Kelas: ${uploadClass})` : ""} •{" "}
                        <span className="text-emerald-600 font-extrabold">
                          {uploadCategory}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-semibold mt-1">
                        🕒 {formatIndonesianDateTime(new Date().toISOString())}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleUploadClick}
                  disabled={isUploading}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 disabled:text-slate-400 text-white font-black py-4 rounded-2xl shadow-[0_10px_20px_rgba(16,185,129,0.2)] transition-all mt-4 cursor-pointer text-center"
                >
                  {isUploading
                    ? "Memproses Unggahan Karya..."
                    : "PUBLIKASIKAN KE GALERI KARYA ✨"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Confirmation Modal for Deleting Artwork in IFrame Safely */}
      <AnimatePresence>
        {artToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1100] p-4 flex items-center justify-center bg-slate-900/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="w-full max-w-md bg-white rounded-[28px] overflow-hidden shadow-2xl border border-rose-100 p-6 relative text-center"
            >
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-150 shadow-sm animate-pulse">
                <Trash2 size={28} />
              </div>

              <h3 className="text-xl font-black text-slate-850 tracking-tight">
                Hapus Karya Permanen?
              </h3>

              <p className="text-slate-550 text-xs md:text-sm font-semibold mt-2.5 leading-relaxed">
                Apakah Ibu/Pak{" "}
                <span className="text-emerald-600 font-extrabold">
                  {student?.fullName || "Guru"}
                </span>{" "}
                yakin ingin menghapus karya{" "}
                <strong className="text-rose-600">
                  "{artToDelete.productName}"
                </strong>{" "}
                ini dari galeri kelas secara permanen? Tindakan ini tidak dapat
                dibatalkan.
              </p>

              {artToDelete.imageUrl && (
                <div className="my-4 p-2 bg-slate-50 border border-slate-150 rounded-2xl flex items-center gap-3 text-left">
                  <img
                    src={artToDelete.imageUrl}
                    alt={artToDelete.productName}
                    className="w-12 h-12 rounded-lg object-contain bg-white border"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black text-slate-800 truncate">
                      {artToDelete.productName}
                    </div>
                    <div className="text-[11px] text-slate-500 font-bold mt-0.5 truncate">
                      Oleh: {artToDelete.creatorName || "Anonim"}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setArtToDelete(null)}
                  disabled={isDeleting}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm bg-white hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  onClick={() => {
                    if (artToDelete) {
                      handleDeleteArt(artToDelete.id);
                    }
                  }}
                  disabled={isDeleting}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-extrabold text-sm shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isDeleting ? "Menghapus..." : "Ya, Hapus Permanen"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
