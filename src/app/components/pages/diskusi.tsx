import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { useNavTheme } from "../../nav-theme-context";
import { 
  MessageCircle, Heart, Send, Plus, ArrowLeft, Pin, Tag, Sparkles, Check,
  Trash2, Image, Video, Users, Trash, Paperclip, Smile, Camera, ShieldAlert
} from "lucide-react";
import { 
  subscribeToGroupChats, sendGroupChatMessage, deleteGroupChatMessage, 
  GroupChatMessage, fetchAllStudents 
} from "../../../utils/api";

const TAGS = ["Umum", "Tanya Bu Guru", "Proyek", "Game", "Pengumuman"];

const TAG_STYLES: Record<string, { bg: string; text: string; border: string; bgBadge: string; icon: string }> = {
  Umum: { 
    bg: "bg-sky-100/90 text-sky-800", 
    text: "text-sky-700", 
    border: "border-sky-200",
    bgBadge: "bg-sky-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png" 
  },
  "Tanya Bu Guru": { 
    bg: "bg-amber-100/90 text-amber-800", 
    text: "text-amber-700", 
    border: "border-amber-200",
    bgBadge: "bg-amber-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Herb/3D/herb_3d.png" 
  },
  Proyek: { 
    bg: "bg-indigo-100/90 text-indigo-800", 
    text: "text-indigo-700", 
    border: "border-indigo-200",
    bgBadge: "bg-indigo-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bookmark/3D/bookmark_3d.png" 
  },
  Game: { 
    bg: "bg-emerald-100/90 text-emerald-800", 
    text: "text-emerald-700", 
    border: "border-emerald-200",
    bgBadge: "bg-emerald-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Four%20leaf%20clover/3D/four_leaf_clover_3d.png" 
  },
  Pengumuman: { 
    bg: "bg-rose-100/90 text-rose-800", 
    text: "text-rose-700", 
    border: "border-rose-200",
    bgBadge: "bg-rose-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Water%20droplet/3D/water_droplet_3d.png" 
  },
};

const FILTER_ICONS: Record<string, string> = {
  Semua: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Globe%20showing%20Americas/3D/globe_showing_americas_3d.png",
  Umum: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png",
  "Tanya Bu Guru": "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Herb/3D/herb_3d.png",
  Proyek: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bookmark/3D/bookmark_3d.png",
  Game: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Four%20leaf%20clover/3D/four_leaf_clover_3d.png",
  Pengumuman: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Water%20droplet/3D/water_droplet_3d.png",
};

function get3DCozyAvatar(avatar: string, name: string) {
  // 1. Prioritize the actual custom avatar selected by the user in their profile
  if (avatar) {
    const clean = avatar.split("|")[0];
    if (clean && (clean.startsWith("http") || clean.startsWith("/") || clean.startsWith("data:") || clean.length > 5)) {
      return clean;
    }
  }

  const lowercaseName = name.toLowerCase();
  
  if (lowercaseName.includes("ratna") || lowercaseName.includes("guru") || lowercaseName.includes("teacher")) {
    // Elegant, cute 3D Swan or Woodland animal instead of owl
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Swan/3D/swan_3d.png";
  }
  
  if (lowercaseName.includes("aisyah")) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Cat%20face/3D/cat_face_3d.png";
  }
  if (lowercaseName.includes("bima")) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tiger%20face/3D/tiger_face_3d.png";
  }
  if (lowercaseName.includes("dito")) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Dog%20face/3D/dog_face_3d.png";
  }
  if (lowercaseName.includes("sari")) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Fox/3D/fox_3d.png";
  }
  if (lowercaseName.includes("anak") || lowercaseName.includes("murid") || !avatar) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Rabbit/3D/rabbit_3d.png";
  }
  
  const clean = avatar.split("|")[0];
  if (clean && (clean.startsWith("http") || clean.startsWith("/") || clean.startsWith("data:"))) {
    return clean;
  }
  
  if (avatar.includes("🦊")) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Fox/3D/fox_3d.png";
  }
  if (avatar.includes("🐱") || avatar.includes("Cat")) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Cat%20face/3D/cat_face_3d.png";
  }
  if (avatar.includes("🐯") || avatar.includes("Tiger")) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tiger%20face/3D/tiger_face_3d.png";
  }
  if (avatar.includes("🐶") || avatar.includes("Dog")) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Dog%20face/3D/dog_face_3d.png";
  }
  
  return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bear/3D/bear_3d.png";
}

function timeAgo(d: string) {
  const ms = Date.now() - new Date(d).getTime();
  const m = Math.floor(ms / 60000);
  if (m < 1) return "baru saja";
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  return `${Math.floor(h / 24)} hari lalu`;
}

export function Diskusi() {
  const { threads, addThread, addReply, toggleLike, user, pushToast, readThreadReplies, markThreadAsRead, student } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [authorName, setAuthorName] = useState(user.name);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tag, setTag] = useState<string>("Umum");
  const [reply, setReply] = useState("");
  const [filter, setFilter] = useState<string>("Semua");

  // Real-time Chat States
  const [activeTab, setActiveTab] = useState<"forum" | "chat">("forum");
  const [chatMessages, setChatMessages] = useState<GroupChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [classmates, setClassmates] = useState<any[]>([]);
  const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Subscribe to Live Group Chat messages in real time
  useEffect(() => {
    const unsubscribe = subscribeToGroupChats((msgs) => {
      setChatMessages(msgs);
    });
    return () => unsubscribe();
  }, []);

  // Fetch classmates on tab load
  useEffect(() => {
    fetchAllStudents().then((res) => {
      setClassmates(res);
    }).catch(err => console.error("Gagal mengambil teman sekelas", err));
  }, []);

  // Scroll smoothly to bottom on new chats
  useEffect(() => {
    if (activeTab === "chat") {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, activeTab]);

  async function handleSendChatMessage(customImageUrl?: string, mediaType?: "image" | "video") {
    if (!student) {
      pushToast("Silakan login atau daftar terlebih dahulu untuk menggunakan chat live!", "error");
      return;
    }
    
    if (!chatInput.trim() && !customImageUrl) return;

    try {
      const payload: Omit<GroupChatMessage, "id"> = {
        studentId: student.supabaseId || "anon",
        author: student.nickname || student.fullName || "Murid",
        avatar: student.avatar || user.avatar || "",
        text: chatInput.trim(),
        date: new Date().toISOString()
      };

      if (customImageUrl) {
        payload.mediaUrl = customImageUrl;
        payload.mediaType = mediaType || "image";
      }

      await sendGroupChatMessage(payload);
      setChatInput("");
      setAttachmentMenuOpen(false);
    } catch (e) {
      console.error(e);
      pushToast("Gagal mengirim pesan obrolan, mohon dicoba lagi!", "error");
    }
  }

  async function handleLocalFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Strict safety size limit (1MB max for Firestore document storage)
    if (file.size > 1024 * 1024) {
      pushToast("Ukuran file maksimal adalah 1MB demi kebersihan bumi!", "info");
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      const type = file.type.startsWith("video/") ? "video" : "image";
      await handleSendChatMessage(base64, type);
      setUploading(false);
      pushToast("Media berhasil terkirim! 🌿", "success");
    };
    reader.onerror = () => {
      setUploading(false);
      pushToast("Gagal membaca file dari perangkat!", "error");
    };
    reader.readAsDataURL(file);
  }

  function renderTabSwitcher() {
    return (
      <div className="flex bg-slate-50 p-1.5 rounded-2xl mb-6 border-[2.5px] border-slate-100 font-black text-xs md:text-sm shadow-inner" style={{ borderColor: theme.cardBorder }}>
        <button
          onClick={() => { setActiveTab("forum"); setOpenId(null); }}
          className={`flex-grow md:flex-initial py-2.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === "forum"
              ? "text-white shadow-md font-black"
              : "text-slate-500 hover:bg-slate-100 font-bold"
          }`}
          style={activeTab === "forum" ? { background: theme.accentGradient } : {}}
        >
          <MessageCircle size={15} strokeWidth={3} /> Forum Tanya Jawab
        </button>
        <button
          onClick={() => setActiveTab("chat")}
          className={`flex-grow md:flex-initial py-2.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer relative ${
            activeTab === "chat"
              ? "text-white shadow-md font-black"
              : "text-slate-500 hover:bg-slate-100 font-bold"
          }`}
          style={activeTab === "chat" ? { background: theme.accentGradient } : {}}
        >
          <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png" className="w-5 h-5 object-contain filter drop-shadow-sm" style={{ filter: activeTab === 'chat' ? 'brightness(1.5)' : 'none' }} alt="" />
          Obrolan Live Kelas 💬
          {chatMessages.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full w-5 h-5 text-[9px] flex items-center justify-center font-bold shadow-sm animate-pulse">
              {chatMessages.length}
            </span>
          )}
        </button>
      </div>
    );
  }

  const open = openId ? threads.find((t) => t.id === openId) ?? null : null;

  // Auto mark as read when thread is opened or replies update
  useEffect(() => {
    if (openId) {
      markThreadAsRead(openId);
    }
  }, [openId, open?.replies.length, markThreadAsRead]);

  function submitThread() {
    if (!title.trim() || !body.trim()) {
      pushToast("Judul dan isi diskusi wajib diisi", "info");
      return;
    }
    addThread({ 
      author: authorName.trim() || "Anonim", 
      avatar: user.avatar, 
      title: title.trim(), 
      text: body.trim(), 
      tag 
    });
    setTitle("");
    setBody("");
    setComposeOpen(false);
  }

  function submitReply() {
    if (!open || !reply.trim()) return;
    addReply(open.id, { 
      author: authorName.trim() || "Anonim", 
      avatar: user.avatar, 
      text: reply.trim() 
    });
    setReply("");
    pushToast("Balasan terkirim! 💬", "success");
  }

  // ——— DETAIL VIEW
  if (open) {
    const threadStyle = open.tag ? TAG_STYLES[open.tag] ?? {
      bg: "bg-slate-100 text-slate-800",
      text: "text-slate-700",
      border: "border-slate-200",
      bgBadge: "bg-slate-50",
      icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png"
    } : {
      bg: "bg-slate-100 text-slate-800",
      text: "text-slate-700",
      border: "border-slate-200",
      bgBadge: "bg-slate-50",
      icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png"
    };

    const avatarUrl = get3DCozyAvatar(open.avatar, open.author);

    return (
      <div className="rounded-[32px] bg-white p-6 border-[4px] border-sky-100 shadow-[0_12px_0_rgba(186,230,253,0.4)] md:shadow-[0_12px_0_#e0f2fe] max-w-4xl mx-auto">
        <button 
          onClick={() => setOpenId(null)} 
          className="flex items-center gap-1.5 text-sky-700 hover:text-sky-900 font-extrabold mb-5 cursor-pointer text-xs md:text-sm transition-colors"
        >
          <ArrowLeft size={16} strokeWidth={3} /> Kembali ke daftar diskusi
        </button>

        <div className="flex flex-col md:flex-row items-stretch md:items-start gap-4">
          <div className="w-16 h-16 rounded-[22px] bg-gradient-to-br from-sky-100 to-sky-50 border-[3.5px] border-white shadow-[0_4px_10px_rgba(186,230,253,0.3)] flex items-center justify-center p-1.5 shrink-0 mx-auto md:mx-0">
            <img src={avatarUrl} className="w-full h-full object-contain drop-shadow-md" alt={open.author} />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
              {open.tag && (
                <span className={`${threadStyle.bg} border-2 ${threadStyle.border} rounded-2xl px-3 py-1 inline-flex items-center gap-1.5`} style={{ fontSize: 11, fontWeight: 800 }}>
                  <img src={threadStyle.icon} className="w-4 h-4 object-contain" alt={open.tag} />
                  {open.tag}
                </span>
              )}
              <span className="text-slate-400 font-bold ml-1" style={{ fontSize: 11 }}>{timeAgo(open.date)}</span>
            </div>
            
            <h1 className="text-slate-800 mt-2 text-center md:text-left tracking-tight leading-snug" style={{ fontSize: 20, fontWeight: 900 }}>
              {open.title}
            </h1>
            
            <div className="text-slate-500 font-bold text-center md:text-left mt-1 text-xs">
              ditulis oleh <span className="text-slate-700 font-black">{open.author}</span>
            </div>

            <div className="mt-5 text-slate-750 leading-relaxed bg-[#f8fafc]/90 rounded-[24px] p-5 border-[3px] border-sky-50 shadow-inner" style={{ fontSize: 13, fontWeight: 600 }}>
              {open.text}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
              <button
                onClick={() => toggleLike(open.id)}
                className={`flex items-center justify-center gap-1.5 rounded-2xl px-4 py-2 border-[2.5px] cursor-pointer hover:scale-105 active:scale-95 transition-all md:shadow-[0_4px_0_rgba(244,63,94,0.15)] ${open.likedByMe ? "bg-rose-500 text-white border-rose-600 shadow-rose-200" : "bg-rose-50 text-rose-600 border-rose-200 shadow-rose-100"}`}
                style={{ fontSize: 12, fontWeight: 800 }}
              >
                <Heart size={14} className={open.likedByMe ? "fill-white" : ""} strokeWidth={2.5} /> Suka · {open.likes}
              </button>
              
              <div className="flex items-center gap-2 text-slate-500 font-extrabold border-2 border-slate-100/80 bg-slate-50/50 rounded-2xl px-3 py-1.5" style={{ fontSize: 11 }}>
                <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png" className="w-4 h-4 object-contain" alt="Replies" />
                {open.replies.length} balasan aktif
              </div>
            </div>
          </div>
        </div>

        {/* Reply Section */}
        <div className="mt-6">
          <div className="text-slate-800 mb-4 flex items-center gap-2 font-black text-sm md:text-base">
            <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png" className="w-5 h-5 object-contain" alt="Bubble" />
            Daftar Balasan
          </div>

          <div className="space-y-3 pl-0 md:pl-5">
            {open.replies.length === 0 && (
              <div className="text-center py-10 bg-slate-50/60 rounded-[24px] border-[3px] border-dashed border-slate-150 p-4">
                <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Rabbit/3D/rabbit_3d.png" className="w-14 h-14 mx-auto mb-2 opacity-50" alt="No Reply Bunny" />
                <div className="text-slate-400 font-extrabold text-xs">Belum ada respon tertulis di sini. Jadilah yang pertama memberikan solusi hijau!</div>
              </div>
            )}
            
            {open.replies.map((r) => {
              const replyAvatar = get3DCozyAvatar(r.avatar, r.author);
              return (
                <div key={r.id} className="flex items-start gap-3 bg-gradient-to-r from-sky-50/40 to-slate-50/40 rounded-2xl p-4 border-[2.5px] border-sky-50">
                  <div className="w-10 h-10 rounded-xl bg-white border-2 border-sky-100 flex items-center justify-center p-1 shrink-0 overflow-hidden shadow-sm">
                    <img src={replyAvatar} className="w-full h-full object-contain" alt={r.author} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-700 font-black" style={{ fontSize: 12 }}>{r.author}</span>
                      <span className="text-slate-400 font-bold" style={{ fontSize: 10 }}>{timeAgo(r.date)}</span>
                    </div>
                    <div className="text-slate-800 mt-1 font-bold leading-relaxed text-xs md:text-sm">{r.text}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Form for Reply */}
          <div className="mt-6 bg-[#f0f9ff]/50 border-[3.5px] border-[#bae6fd]/50 rounded-[28px] p-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sky-900 font-black text-xs">Menulis balasan sebagai:</span>
                <input
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Nama kamu"
                  className="bg-white rounded-xl px-3 py-1 text-slate-800 border-[2.5px] border-sky-100 focus:border-sky-300 font-extrabold outline-none text-[11px]"
                />
              </div>
              
              <div className="flex gap-2">
                <input
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitReply()}
                  placeholder="Ketik ide tanggapanmu..."
                  className="flex-1 bg-white rounded-xl px-3.5 py-2.5 outline-none border-[3px] border-sky-100 focus:border-sky-300 font-extrabold text-slate-700 text-xs shadow-inner"
                />
                <button 
                  onClick={submitReply} 
                  className="bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-white rounded-2xl px-5 grid place-items-center shadow-[0_4px_0_#0284c7] hover:translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#0284c7] transition-all cursor-pointer"
                >
                  <Send size={15} className="text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ——— LIST VIEW
  const filtered = filter === "Semua" ? threads : threads.filter((t) => t.tag === filter);

  return (
    <div className="rounded-[32px] bg-white p-5 md:p-6 border-[4px] border-sky-100 shadow-[0_12px_0_rgba(186,230,253,0.4)] md:shadow-[0_12px_0_#e0f2fe] max-w-4xl mx-auto relative overflow-hidden">
      
      {/* Cool 3D Header Block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-sky-50 pb-5">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <div className="w-14 h-14 bg-gradient-to-br from-sky-100 to-sky-50 border-[3.5px] border-white shadow-[0_4px_8px_rgba(186,230,253,0.3)] rounded-[22px] flex items-center justify-center p-2">
              <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png" className="w-full h-full object-contain" alt="Chat" />
            </div>
            <div className="absolute -top-1 -right-1">
              <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png" className="w-7 h-7 object-contain" alt="Leaf" />
            </div>
          </div>
          <div>
            <h2 className="text-slate-800 font-extrabold text-lg md:text-xl tracking-tight leading-tight flex items-center gap-1.5 font-black">
              Diskusi Kelas V <span className="bg-sky-50 text-sky-700 border-2 border-sky-150 rounded-xl px-2 py-0.5 text-[10px] uppercase font-black tracking-wider">SDN MEKARBIRU</span>
            </h2>
            <p className="text-slate-450 font-bold text-xs mt-1">Forum diskusi - Tanya, diskusikan, & bagikan ide pemeliharaan bumi!</p>
          </div>
        </div>
        
        <button
          onClick={() => setComposeOpen((o) => !o)}
          className="bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-white rounded-2xl px-4 py-3 flex items-center justify-center gap-1.5 shadow-[0_4px_0_#0284c7] hover:translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#0284c7] transition-all font-extrabold text-[12px] md:text-sm shrink-0 cursor-pointer"
        >
          <Plus size={15} strokeWidth={3} /> Diskusi Baru
        </button>
      </div>

      {/* 3D Filter Tags */}
      <div className="flex gap-2 overflow-x-auto pb-3 mx-[-20px] px-[20px] scrollbar-none mb-5">
        {["Semua", ...TAGS].map((t) => {
          const isSelected = filter === t;
          const filterIcon = FILTER_ICONS[t];
          return (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`rounded-2xl px-4 py-2 border-[3px] transition-all font-extrabold cursor-pointer shrink-0 text-xs flex items-center gap-2 ${
                isSelected 
                  ? "bg-gradient-to-b from-sky-400 to-sky-500 text-white border-sky-400 shadow-[0_4px_0_rgba(2,132,199,0.3)] hover:scale-102" 
                  : "bg-white text-slate-600 border-sky-100 hover:border-sky-200 shadow-[0_4px_0_rgba(186,230,253,0.15)] hover:bg-slate-50"
              }`}
            >
              {filterIcon && <img src={filterIcon} className="w-5 h-5 object-contain shrink-0" alt={t} />}
              {t}
            </button>
          );
        })}
      </div>

      {/* Compose Form */}
      <AnimatePresence>
        {composeOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: "auto", scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            className="overflow-hidden mb-6"
          >
            <div className="rounded-[28px] bg-gradient-to-b from-[#f0f9ff]/80 to-white/90 border-3 border-[#bae6fd]/60 p-5 space-y-3.5 shadow-md">
              <div className="flex items-center gap-2">
                <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png" className="w-5 h-5 object-contain" alt="" />
                <span className="text-sky-950 font-black text-xs md:text-sm">Buat Topik Baru</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-550 font-bold mb-1 ml-1">Nama Pengarang</label>
                  <input
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Nama kamu"
                    className="w-full bg-white rounded-2xl px-3.5 py-2.5 outline-none border-[3px] border-sky-50 focus:border-sky-300 text-slate-700 font-extrabold shadow-inner text-xs md:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-550 font-bold mb-1 ml-1">Kategori Diskusi</label>
                  <div className="flex items-center gap-1.5 flex-wrap bg-white rounded-2xl p-2 border-[3px] border-sky-50">
                    {TAGS.map((tt) => (
                      <button
                        type="button"
                        key={tt}
                        onClick={() => setTag(tt)}
                        className={`rounded-xl px-2.5 py-1.5 border-2 text-[10px] font-black transition-all cursor-pointer ${
                          tag === tt 
                            ? "bg-sky-500 text-white border-sky-500" 
                            : "bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100"
                        }`}
                      >
                        {tt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-550 font-bold mb-1 ml-1">Judul Diskusi</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Mengapa pemilahan sampah organik itu paling krusial?"
                  className="w-full bg-white rounded-2xl px-3.5 py-2.5 outline-none border-[3px] border-sky-50 focus:border-sky-300 text-slate-800 font-extrabold shadow-inner text-xs md:text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-550 font-bold mb-1 ml-1">Isi Pesan</label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Silakan tuliskan pendapat, pertanyaan, atau ide kamu di sini secara sopan..."
                  rows={4}
                  className="w-full bg-white rounded-2xl px-3.5 py-2.5 outline-none border-[3px] border-sky-50 focus:border-sky-300 text-slate-755 font-semibold shadow-inner text-xs md:text-sm resize-none"
                />
              </div>

              <div className="flex justify-end gap-3.5 pt-1">
                <button 
                  onClick={() => setComposeOpen(false)} 
                  className="bg-white border-[2.5px] border-slate-200 text-slate-500 font-extrabold rounded-2xl px-4 py-2 hover:bg-slate-50 active:scale-95 text-xs transition-all cursor-pointer"
                >
                  Batal
                </button>
                
                <button 
                  onClick={submitThread} 
                  className="bg-gradient-to-b from-sky-400 to-sky-500 text-white font-extrabold rounded-2xl px-5 py-2.5 text-xs shadow-[0_4px_0_#0284c7] hover:translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#0284c7] transition-all cursor-pointer"
                >
                  Posting Diskusi
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Threads Grid List */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="text-center py-14 bg-slate-50/50 rounded-[32px] border-[3px] border-dashed border-sky-200 p-6">
            <img 
              src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png" 
              className="w-20 h-20 mx-auto mb-3 animate-bounce" 
              style={{ animationDuration: "3s" }} 
              alt="Empty Chat" 
            />
            <div className="text-slate-600 font-black text-sm">Tidak ada objek diskusi di kategori ini</div>
            <div className="text-slate-400 font-bold text-xs mt-1">Mari klik tombol di atas untuk memulai obrolan perdana!</div>
          </div>
        )}
        
        {filtered.map((t) => {
          const threadStyle = t.tag ? TAG_STYLES[t.tag] ?? {
            bg: "bg-slate-100 text-slate-800",
            text: "text-slate-700",
            border: "border-slate-200",
            bgBadge: "bg-slate-50",
            icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png"
          } : {
            bg: "bg-slate-100 text-slate-800",
            text: "text-slate-700",
            border: "border-slate-200",
            bgBadge: "bg-slate-50",
            icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png"
          };
          
          const isPinned = t.tag === "Pengumuman";
          const threadAvatar = get3DCozyAvatar(t.avatar, t.author);

          const readCount = readThreadReplies[t.id];
          const isUnread = (readCount === undefined) || (readCount < t.replies.length);
          const unreadRepliesCount = readCount === undefined ? t.replies.length : (t.replies.length - readCount);

          return (
            <motion.button
              key={t.id}
              whileHover={{ y: -3 }}
              onClick={() => setOpenId(t.id)}
              className={`w-full text-left rounded-[28px] p-5 border-[3.5px] flex flex-col md:flex-row gap-4 transition-all relative ${
                isPinned 
                  ? "bg-gradient-to-br from-[#fef2f2] to-[#fff1f2]/40 border-rose-200 shadow-[0_6px_0_#fecdd3]" 
                  : isUnread
                    ? "bg-gradient-to-br from-[#f0f9ff]/70 to-white border-teal-300 shadow-[0_6px_0_rgba(20,184,166,0.3)] hover:border-teal-400"
                    : "bg-white border-sky-100 hover:border-sky-200 shadow-[0_6px_0_rgba(186,230,253,0.35)] hover:shadow-[0_6px_0_#bae6fd]/50 active:translate-y-0.5"
              }`}
            >
              <div className="w-12 h-12 rounded-[20px] bg-gradient-to-br from-sky-50 to-white border-2 border-sky-100 grid place-items-center shrink-0 p-1 shadow-sm mx-auto md:mx-0 overflow-hidden">
                <img src={threadAvatar} className="w-full h-full object-contain drop-shadow" alt={t.author} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
                  {isPinned && (
                    <span className="bg-rose-500 text-white rounded-xl px-2.5 py-0.5 inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider">
                      <Pin size={10} className="fill-white" /> Penting
                    </span>
                  )}
                  {t.tag && (
                    <span className={`${threadStyle.bg} border-2 ${threadStyle.border} rounded-2xl px-2.5 py-0.5 text-[10px] font-black inline-flex items-center gap-1`}>
                      <img src={threadStyle.icon} className="w-3.5 h-3.5 object-contain" alt={t.tag} />
                      {t.tag}
                    </span>
                  )}
                  {isUnread ? (
                    <span className="bg-rose-50 border-2 border-rose-200 text-rose-600 rounded-2xl px-2.5 py-0.5 text-[10px] font-black inline-flex items-center gap-1 animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      Belum Dibaca {unreadRepliesCount > 0 ? `(${unreadRepliesCount})` : ""}
                    </span>
                  ) : (
                    <span className="bg-slate-50 border border-slate-150 text-slate-450 rounded-2xl px-2.5 py-0.5 text-[10px] font-bold inline-flex items-center gap-1">
                      <Check size={10} strokeWidth={3} className="text-slate-500" />
                      Sudah Dibaca
                    </span>
                  )}
                  <span className="text-slate-400 font-extrabold" style={{ fontSize: 11 }}>{timeAgo(t.date)}</span>
                </div>
                
                <div className="text-slate-800 mt-2 text-center md:text-left truncate font-black tracking-tight" style={{ fontSize: 16 }}>
                  {t.title}
                </div>
                
                <div className="text-slate-500 mt-1 line-clamp-2 leading-relaxed text-center md:text-left font-bold text-xs" style={{ fontSize: 12 }}>
                  {t.text}
                </div>
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-3.5 text-slate-450 border-t border-slate-50 pt-3 text-[11px] font-extrabold">
                  <span className="inline-flex items-center gap-1 text-rose-500">
                    <Heart size={12} className="fill-none" strokeWidth={3} /> {t.likes} Suka
                  </span>
                  <span className="inline-flex items-center gap-1 text-sky-600">
                    <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png" className="w-4 h-4 object-contain" alt="" />
                    {t.replies.length} Balasan
                  </span>
                  <span className="text-slate-500">
                    oleh <b className="text-slate-700">{t.author}</b>
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
