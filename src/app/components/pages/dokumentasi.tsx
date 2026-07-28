import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Camera, Image as ImageIcon, MapPin, Sparkles, Heart, Leaf } from "lucide-react";
import { useNavTheme } from "../../nav-theme-context";

export function Dokumentasi({ onClose }: { onClose: () => void }) {
  const { theme } = useNavTheme();

  const galleries = [
    {
      id: "penelitian",
      title: "Sekolah Mitra Penelitian",
      school: "SDN Mekarbiru",
      frameColor: "#a7f3d0", // emerald-200
      frameBorderColor: "#34d399", // emerald-400
      lanyardColor: "#10b981", // emerald-500
      textColor: "#047857", // emerald-700
      bgColor: "#ecfdf5", // emerald-50
      images: [
        {
          url: "",
          caption: "Kegiatan observasi awal dan wawancara dengan guru kelas 5 terkait pembelajaran lingkungan hidup di SDN Mekarbiru.",
          date: "Desember 2025",
        },
        {
          url: "",
          caption: "Pengenalan prototipe awal WEBSWAP kepada siswa-siswi SDN Mekarbiru. Antusiasme siswa sangat tinggi saat mencoba media interaktif ini.",
          date: "Januari 2026",
        },
        {
          url: "",
          caption: "Pelaksanaan pembelajaran dan simulasi pemilahan sampah menggunakan WEBSWAP secara berkelompok.",
          date: "Maret 2026",
        },
        {
          url: "",
          caption: "Evaluasi akhir dan penutupan kegiatan penelitian di SDN Mekarbiru bersama guru dan siswa kelas 5.",
          date: "Mei 2026",
        },
      ]
    },
    {
      id: "pengujian",
      title: "Sekolah Mitra Pengujian",
      school: "SDN Cibiru 10",
      frameColor: "#99f6e4", // teal-200
      frameBorderColor: "#2dd4bf", // teal-400
      lanyardColor: "#14b8a6", // teal-500
      textColor: "#0f766e", // teal-700
      bgColor: "#f0fdfa", // teal-50
      images: [
        {
          url: "",
          caption: "Kegiatan pengujian dan uji coba soal Pre-Test kepada siswa SDN Cibiru 10, sebelum soal tersebut digunakan untuk penelitian di SDN Mekarbiru.",
          date: "November 2025",
        },
      ]
    }
  ];

  return (
    <div 
      className="flex flex-col h-full overflow-hidden"
      style={{ backgroundColor: theme.pageBg, color: theme.bodyColor }}
    >
      {/* Header */}
      <div 
        className="px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm border-b backdrop-blur-md"
        style={{ 
          backgroundColor: theme.cardBg + 'cc',
          borderColor: theme.cardBorder
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            style={{ backgroundColor: theme.accentColor + '20', color: theme.accentColor }}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-black text-xl flex items-center gap-2 leading-[1.5]" style={{ fontFamily: "'DynaPuff', cursive", color: theme.accentColor }}>
              <Camera className="w-5 h-5" style={{ color: theme.accentColor }} />
              Dokumentasi
            </h2>
            <p className="text-xs font-medium opacity-80 leading-[1.5]" style={{ fontFamily: "'DynaPuff', cursive", color: theme.accentColor }}>
              Album Perjalanan & Kenangan WEBSWAP
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-8 relative">
        {/* Background Decorative Elements - Cute 3D */}
        <div className="absolute top-10 left-10 pointer-events-none">
          <motion.div animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-300 to-purple-400 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(236,72,153,0.3)] opacity-40 blur-[2px]" />
        </div>
        <div className="absolute top-40 right-10 pointer-events-none">
          <motion.div animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="w-32 h-32 rounded-3xl bg-gradient-to-br from-teal-300 to-emerald-400 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(20,184,166,0.3)] opacity-40 blur-[2px]" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />
        </div>
        <div className="absolute top-1/2 left-5 pointer-events-none">
          <motion.div animate={{ y: [0, -25, 0], rotate: [0, 20, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(245,158,11,0.3)] opacity-50 blur-[1px]" />
        </div>
        <div className="absolute bottom-40 left-20 pointer-events-none">
          <motion.div animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="w-28 h-28 rounded-3xl bg-gradient-to-br from-sky-300 to-blue-400 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(56,189,248,0.3)] opacity-40 blur-[2px]" style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }} />
        </div>
        <div className="absolute bottom-20 right-10 pointer-events-none">
          <motion.div animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} className="w-24 h-24 rounded-full bg-gradient-to-br from-fuchsia-300 to-pink-500 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2),0_10px_15px_rgba(217,70,239,0.3)] opacity-40 blur-[1px]" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Hero Section */}
          <div className="mb-12 text-center max-w-2xl mx-auto pt-8">
            <div 
              className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-3 shadow-lg"
              style={{ 
                background: theme.accentGradient || `linear-gradient(135deg, ${theme.accentColor}, #818cf8)`,
                color: 'white'
              }}
            >
              <ImageIcon className="w-10 h-10" />
            </div>
            <style>
              {`@import url('https://fonts.googleapis.com/css2?family=DynaPuff:wght@400;700&display=swap');`}
            </style>
            <h1 
              className="text-3xl md:text-5xl font-black mb-4 tracking-tight leading-[1.5]"
              style={{ fontFamily: "'DynaPuff', cursive", color: theme.headingColor }}
            >
              Kenangan Bersama WEBSWAP
            </h1>
            <p 
              className="font-medium leading-[1.5] opacity-90 text-lg"
              style={{ fontFamily: "'DynaPuff', cursive", color: theme.bodyColor }}
            >
              Seluruh rekam jejak, dokumentasi penelitian, serta pengujian media interaktif WEBSWAP bersama siswa-siswi hebat di sekolah.
            </p>
          </div>

          {/* Galleries */}
          <div className="space-y-24 relative z-10">
            {galleries.map((gallery, gIdx) => (
              <div key={gallery.id} className="relative">
                <div className="mb-10 text-center">
                  <h2 className="text-2xl font-black mb-3 tracking-widest leading-[1.5]" style={{ fontFamily: "'DynaPuff', cursive", color: gallery.textColor }}>
                    {gallery.title}
                  </h2>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm shadow-sm" style={{ fontFamily: "'DynaPuff', cursive", backgroundColor: gallery.bgColor, color: gallery.textColor, border: `2px solid ${gallery.frameBorderColor}` }}>
                    <MapPin className="w-4 h-4" />
                    {gallery.school}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-16 gap-x-8 xl:gap-x-16 relative w-full max-w-5xl mx-auto justify-items-center px-4">
                  {gallery.images.map((img, i) => (
                    <div key={i} className="relative flex justify-center items-center w-full">
                      {/* Horizontal Glass Vine (Desktop) */}
                      {i % 2 === 0 && i < gallery.images.length - 1 && (
                        <div className="hidden lg:flex absolute top-1/2 left-[50%] w-[calc(100%+2rem)] xl:w-[calc(100%+4rem)] h-20 -translate-y-1/2 z-0 items-center justify-center pointer-events-none">
                          {/* Stalk */}
                          <div className="absolute left-0 right-0 h-4 bg-gradient-to-r from-amber-600/30 to-amber-700/30 backdrop-blur-sm border-y border-white/40 rounded-full shadow-sm" />
                          
                          {/* Leaves (Glass Trees style) */}
                          <motion.div 
                            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                            className="absolute bg-gradient-to-b from-emerald-300/40 to-teal-400/30 backdrop-blur-md shadow-[inset_0_4px_10px_rgba(255,255,255,0.6)] border border-white/50 flex justify-center pt-1"
                            style={{ width: '40px', height: '40px', borderRadius: '50% 50% 40% 40%', top: '0px', left: '20%', transform: 'rotate(-20deg)' }}
                          >
                            <div className="w-4 h-4 bg-white/40 rounded-full blur-sm" />
                          </motion.div>
                          
                          <motion.div 
                            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                            className="absolute bg-gradient-to-b from-teal-300/40 to-emerald-400/30 backdrop-blur-md shadow-[inset_0_4px_10px_rgba(255,255,255,0.6)] border border-white/50 flex justify-center pt-1"
                            style={{ width: '48px', height: '48px', borderRadius: '50% 50% 40% 40%', bottom: '0px', left: '50%', transform: 'rotate(25deg)' }}
                          >
                            <div className="w-5 h-5 bg-white/40 rounded-full blur-sm" />
                          </motion.div>

                          <motion.div 
                            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                            className="absolute bg-gradient-to-b from-green-300/40 to-emerald-400/30 backdrop-blur-md shadow-[inset_0_4px_10px_rgba(255,255,255,0.6)] border border-white/50 flex justify-center pt-1"
                            style={{ width: '36px', height: '36px', borderRadius: '50% 50% 40% 40%', top: '5px', left: '80%', transform: 'rotate(-10deg)' }}
                          >
                            <div className="w-4 h-4 bg-white/40 rounded-full blur-sm" />
                          </motion.div>
                        </div>
                      )}

                      {/* Mobile Glass Vine */}
                      {i < gallery.images.length - 1 && (
                        <div className="flex lg:hidden absolute top-[50%] left-1/2 w-20 h-[calc(100%+4rem)] -translate-x-1/2 z-0 justify-center pointer-events-none">
                          {/* Stalk */}
                          <div className="absolute top-0 bottom-0 w-4 bg-gradient-to-b from-amber-600/30 to-amber-700/30 backdrop-blur-sm border-x border-white/40 rounded-full shadow-sm" />
                          
                          {/* Leaves */}
                          <motion.div 
                            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                            className="absolute bg-gradient-to-b from-emerald-300/40 to-teal-400/30 backdrop-blur-md shadow-[inset_0_4px_10px_rgba(255,255,255,0.6)] border border-white/50 flex justify-center pt-1"
                            style={{ width: '40px', height: '40px', borderRadius: '50% 50% 40% 40%', top: '20%', left: '0px', transform: 'rotate(-40deg)' }}
                          >
                            <div className="w-4 h-4 bg-white/40 rounded-full blur-sm" />
                          </motion.div>
                          
                          <motion.div 
                            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                            className="absolute bg-gradient-to-b from-teal-300/40 to-emerald-400/30 backdrop-blur-md shadow-[inset_0_4px_10px_rgba(255,255,255,0.6)] border border-white/50 flex justify-center pt-1"
                            style={{ width: '48px', height: '48px', borderRadius: '50% 50% 40% 40%', top: '50%', right: '0px', transform: 'rotate(40deg)' }}
                          >
                            <div className="w-5 h-5 bg-white/40 rounded-full blur-sm" />
                          </motion.div>

                          <motion.div 
                            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                            className="absolute bg-gradient-to-b from-green-300/40 to-emerald-400/30 backdrop-blur-md shadow-[inset_0_4px_10px_rgba(255,255,255,0.6)] border border-white/50 flex justify-center pt-1"
                            style={{ width: '36px', height: '36px', borderRadius: '50% 50% 40% 40%', top: '80%', left: '10px', transform: 'rotate(-20deg)' }}
                          >
                            <div className="w-4 h-4 bg-white/40 rounded-full blur-sm" />
                          </motion.div>
                        </div>
                      )}

                      <motion.div
                        className="relative z-10 group w-full max-w-sm flex flex-col justify-center"
                        initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -2 : 2 }}
                        whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -2 : 2 }}
                        viewport={{ once: true, margin: "-50px" }}
                        whileHover={{ scale: 1.05, rotate: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                      >
                        {/* Wooden Frame */}
                        <div 
                          className="rounded-xl overflow-hidden shadow-2xl relative border-8"
                          style={{ 
                            borderColor: gallery.frameColor, // Frame color
                            backgroundColor: gallery.bgColor,
                            boxShadow: `0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1), inset 0 0 20px ${gallery.frameBorderColor}40`
                          }}
                        >
                          <div className="relative aspect-[4/3] overflow-hidden flex items-center justify-center p-4" style={{ backgroundColor: gallery.bgColor }}>
                            {img.url ? (
                              <img
                                src={img.url}
                                alt={img.caption}
                                className="w-full h-full object-cover rounded shadow-inner"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-center p-4" style={{ borderColor: gallery.frameBorderColor, backgroundColor: 'white' }}>
                                 <Camera className="w-8 h-8 mb-2 opacity-50" style={{ color: gallery.textColor }} />
                                 <span className="text-sm font-bold opacity-60" style={{ fontFamily: "'DynaPuff', cursive", color: gallery.textColor }}>Foto Akan Segera Hadir</span>
                              </div>
                            )}
                            
                            {/* Leaf Motif Decor */}
                            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform rotate-12" style={{ backgroundColor: gallery.lanyardColor, color: gallery.textColor }}>
                              <Leaf className="w-5 h-5" />
                            </div>
                          </div>
                          
                          <div className="p-5 flex flex-col border-t-2" style={{ borderColor: gallery.frameBorderColor, backgroundColor: 'white' }}>
                            <div className="flex items-center justify-between mb-3">
                              <div 
                                className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                                style={{ fontFamily: "'DynaPuff', cursive", backgroundColor: gallery.bgColor, color: gallery.textColor, border: `1px solid ${gallery.frameBorderColor}` }}
                              >
                                <MapPin className="w-3.5 h-3.5" />
                                {gallery.school}
                              </div>
                              <span className="text-xs font-extrabold uppercase tracking-wider opacity-60" style={{ fontFamily: "'DynaPuff', cursive", color: gallery.textColor }}>
                                {img.date}
                              </span>
                            </div>
                            <p className="text-sm font-bold leading-relaxed opacity-90" style={{ fontFamily: "'DynaPuff', cursive", color: gallery.textColor }}>
                              {img.caption}
                            </p>
                          </div>
                        </div>
                      </motion.div>

                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div 
            className="mt-16 text-center p-8 rounded-3xl border-2 relative overflow-hidden"
            style={{ 
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
            }}
          >
             <div className="absolute top-0 right-0 p-4 opacity-20">
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                 <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-300 to-amber-400 shadow-[inset_0_-5px_10px_rgba(0,0,0,0.1)] blur-[2px]" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />
               </motion.div>
             </div>
            <h3 
              className="font-black text-2xl md:text-3xl mb-3" 
              style={{ fontFamily: "'DynaPuff', cursive", color: theme.headingColor }}
            >
              Perjalanan yang Berharga
            </h3>
            <p 
              className="text-base md:text-lg max-w-xl mx-auto font-medium opacity-90 relative z-10"
              style={{ fontFamily: "'DynaPuff', cursive", color: theme.bodyColor }}
            >
              Terima kasih kepada seluruh siswa, guru, dan pihak sekolah yang telah menjadi bagian dari perjalanan penelitian dan pengembangan WEBSWAP.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
