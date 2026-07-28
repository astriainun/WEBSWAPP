import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { useNavTheme } from "../../nav-theme-context";
import {
  MessageCircle,
  Heart,
  Send,
  Plus,
  ArrowLeft,
  Pin,
  Tag,
  Sparkles,
  Check,
  Trash2,
  Image,
  Video,
  Users,
  Trash,
  Paperclip,
  Smile,
  Camera,
  ShieldAlert,
} from "lucide-react";
import {
  subscribeToGroupChats,
  sendGroupChatMessage,
  deleteGroupChatMessage,
  GroupChatMessage,
  fetchAllStudents,
} from "../../../utils/api";

const TAGS = ["Umum", "Tanya Bu Guru", "Proyek", "Game", "Pengumuman"];

const TAG_STYLES: Record<
  string,
  { bg: string; text: string; border: string; bgBadge: string; icon: string }
> = {
  Umum: {
    bg: "bg-sky-100/90 text-sky-800",
    text: "text-sky-700",
    border: "border-sky-200",
    bgBadge: "bg-sky-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png",
  },
  "Tanya Bu Guru": {
    bg: "bg-amber-100/90 text-amber-800",
    text: "text-amber-700",
    border: "border-amber-200",
    bgBadge: "bg-amber-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Herb/3D/herb_3d.png",
  },
  Proyek: {
    bg: "bg-indigo-100/90 text-indigo-800",
    text: "text-indigo-700",
    border: "border-indigo-200",
    bgBadge: "bg-indigo-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bookmark/3D/bookmark_3d.png",
  },
  Game: {
    bg: "bg-emerald-100/90 text-emerald-800",
    text: "text-emerald-700",
    border: "border-emerald-200",
    bgBadge: "bg-emerald-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Four%20leaf%20clover/3D/four_leaf_clover_3d.png",
  },
  Pengumuman: {
    bg: "bg-rose-100/90 text-rose-800",
    text: "text-rose-700",
    border: "border-rose-200",
    bgBadge: "bg-rose-50",
    icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Water%20droplet/3D/water_droplet_3d.png",
  },
};

const FILTER_ICONS: Record<string, string> = {
  Semua:
    "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Globe%20showing%20Americas/3D/globe_showing_americas_3d.png",
  Umum: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png",
  "Tanya Bu Guru":
    "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Herb/3D/herb_3d.png",
  Proyek:
    "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bookmark/3D/bookmark_3d.png",
  Game: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Four%20leaf%20clover/3D/four_leaf_clover_3d.png",
  Pengumuman:
    "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Water%20droplet/3D/water_droplet_3d.png",
};

function get3DCozyAvatar(avatar: string, name: string) {
  // 1. Prioritize the actual custom avatar selected by the user in their profile
  if (avatar) {
    const clean = avatar.split("|")[0];
    if (
      clean &&
      (clean.startsWith("http") ||
        clean.startsWith("/") ||
        clean.startsWith("data:") ||
        clean.length > 5)
    ) {
      return clean;
    }
  }

  const lowercaseName = name.toLowerCase();

  if (
    lowercaseName.includes("ratna") ||
    lowercaseName.includes("guru") ||
    lowercaseName.includes("teacher")
  ) {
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
  if (
    lowercaseName.includes("anak") ||
    lowercaseName.includes("murid") ||
    !avatar
  ) {
    return "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Rabbit/3D/rabbit_3d.png";
  }

  const clean = avatar.split("|")[0];
  if (
    clean &&
    (clean.startsWith("http") ||
      clean.startsWith("/") ||
      clean.startsWith("data:"))
  ) {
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
  const { theme } = useNavTheme();
  const {
    threads,
    addThread,
    addReply,
    toggleLike,
    user,
    pushToast,
    readThreadReplies,
    markThreadAsRead,
    student,
  } = useStore();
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
    fetchAllStudents()
      .then((res) => {
        setClassmates(res);
      })
      .catch((err) => console.error("Gagal mengambil teman sekelas", err));
  }, []);

  // Scroll smoothly to bottom on new chats
  useEffect(() => {
    if (activeTab === "chat") {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, activeTab]);

  async function handleSendChatMessage(
    customImageUrl?: string,
    mediaType?: "image" | "video",
  ) {
    if (!student) {
      pushToast(
        "Silakan login atau daftar terlebih dahulu untuk menggunakan chat live!",
        "error",
      );
      return;
    }

    if (!chatInput.trim() && !customImageUrl) return;

    try {
      const payload: Omit<GroupChatMessage, "id"> = {
        studentId: student.supabaseId || "anon",
        author: student.nickname || student.fullName || "Murid",
        avatar: student.avatar || user.avatar || "",
        text: chatInput.trim(),
        date: new Date().toISOString(),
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
      pushToast(
        "Ukuran file maksimal adalah 1MB demi kebersihan bumi!",
        "info",
      );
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
      <div
        className="flex bg-slate-50 p-1.5 rounded-2xl mb-6 border-[2.5px] border-slate-100 font-black text-xs md:text-sm shadow-inner"
        style={{ borderColor: theme.cardBorder }}
      >
        <button
          onClick={() => {
            setActiveTab("forum");
            setOpenId(null);
          }}
          className={`flex-grow md:flex-initial py-2.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === "forum"
              ? "text-white shadow-md font-black"
              : "text-slate-500 hover:bg-slate-100 font-bold"
          }`}
          style={
            activeTab === "forum" ? { background: theme.accentGradient } : {}
          }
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
          style={
            activeTab === "chat" ? { background: theme.accentGradient } : {}
          }
        >
          <img
            src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png"
            className="w-5 h-5 object-contain filter drop-shadow-sm"
            style={{
              filter: activeTab === "chat" ? "brightness(1.5)" : "none",
            }}
            alt=""
          />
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

  const open = openId ? (threads.find((t) => t.id === openId) ?? null) : null;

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
      tag,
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
      text: reply.trim(),
    });
    setReply("");
    pushToast("Balasan terkirim! 💬", "success");
  }

  // ——— DETAIL VIEW
  if (open) {
    const threadStyle = open.tag
      ? (TAG_STYLES[open.tag] ?? {
          bg: "bg-slate-100 text-slate-800",
          text: "text-slate-700",
          border: "border-slate-200",
          bgBadge: "bg-slate-50",
          icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png",
        })
      : {
          bg: "bg-slate-100 text-slate-800",
          text: "text-slate-700",
          border: "border-slate-200",
          bgBadge: "bg-slate-50",
          icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png",
        };

    const avatarUrl = get3DCozyAvatar(open.avatar, open.author);

    return (
      <div
        className="rounded-[32px] p-6 border-[4px] max-w-4xl mx-auto"
        style={{
          backgroundColor: theme.cardBg,
          borderColor: theme.chipBorder,
          boxShadow: `0 12px 0 ${theme.chipBorder}`,
        }}
      >
        <button
          onClick={() => setOpenId(null)}
          className="flex items-center gap-1.5 hover:opacity-80 font-extrabold mb-5 cursor-pointer text-xs md:text-sm transition-opacity"
          style={{ color: theme.accentColor }}
        >
          <ArrowLeft size={16} strokeWidth={3} /> Kembali ke daftar diskusi
        </button>

        <div className="flex flex-col md:flex-row items-stretch md:items-start gap-4">
          <div className="w-16 h-16 rounded-[22px] border-[3.5px] border-white shadow-md flex items-center justify-center p-1.5 shrink-0 mx-auto md:mx-0 bg-white">
            <img
              src={avatarUrl}
              className="w-full h-full object-contain drop-shadow-md"
              alt={open.author}
            />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
              {open.tag && (
                <span
                  className={`${threadStyle.bg} border-2 ${threadStyle.border} rounded-2xl px-3 py-1 inline-flex items-center gap-1.5`}
                  style={{ fontSize: 11, fontWeight: 800 }}
                >
                  <img
                    src={threadStyle.icon}
                    className="w-4 h-4 object-contain"
                    alt={open.tag}
                  />
                  {open.tag}
                </span>
              )}
              <span
                className="font-bold ml-1"
                style={{ fontSize: 11, color: theme.mutedColor }}
              >
                {timeAgo(open.date)}
              </span>
            </div>

            <h1
              className="mt-2 text-center md:text-left tracking-tight leading-snug drop-shadow-sm"
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: theme.headingColor,
              }}
            >
              {open.title}
            </h1>

            <div
              className="font-bold text-center md:text-left mt-1 text-xs"
              style={{ color: theme.mutedColor }}
            >
              ditulis oleh{" "}
              <span
                className="font-black"
                style={{ color: theme.headingColor }}
              >
                {open.author}
              </span>
            </div>

            <div
              className="mt-5 leading-relaxed rounded-[24px] p-5 border-[3px] shadow-sm bg-white/50"
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: theme.bodyColor,
                borderColor: theme.chipBorder,
              }}
            >
              {open.text}
            </div>

            <div
              className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b pb-5"
              style={{ borderColor: theme.chipBorder }}
            >
              <button
                onClick={() => toggleLike(open.id)}
                className={`flex items-center justify-center gap-1.5 rounded-2xl px-4 py-2 border-[2.5px] cursor-pointer hover:scale-105 active:scale-95 transition-all drop-shadow-sm ${open.likedByMe ? "bg-rose-500 text-white border-rose-600 shadow-[0_4px_0_#e11d48]" : "bg-white text-slate-600 hover:text-slate-800 shadow-[0_4px_0_rgba(0,0,0,0.1)]"}`}
                style={
                  !open.likedByMe
                    ? { borderColor: theme.chipBorder, color: theme.bodyColor }
                    : { fontSize: 12, fontWeight: 800 }
                }
              >
                <Heart
                  size={14}
                  className={open.likedByMe ? "fill-white" : ""}
                  strokeWidth={2.5}
                />{" "}
                Suka · {open.likes}
              </button>

              <div
                className="flex items-center gap-2 font-extrabold border-2 rounded-2xl px-3 py-1.5 bg-white/50"
                style={{
                  fontSize: 11,
                  color: theme.mutedColor,
                  borderColor: theme.chipBorder,
                }}
              >
                <img
                  src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png"
                  className="w-4 h-4 object-contain opacity-80"
                  alt="Replies"
                />
                {open.replies.length} balasan aktif
              </div>
            </div>
          </div>
        </div>

        {/* Reply Section */}
        <div className="mt-6">
          <div
            className="mb-4 flex items-center gap-2 font-black text-sm md:text-base"
            style={{ color: theme.headingColor }}
          >
            <img
              src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png"
              className="w-5 h-5 object-contain"
              alt="Bubble"
            />
            Daftar Balasan
          </div>

          <div className="space-y-3 pl-0 md:pl-5">
            {open.replies.length === 0 && (
              <div
                className="text-center py-10 bg-white/50 rounded-[24px] border-[3px] border-dashed p-4"
                style={{ borderColor: theme.chipBorder }}
              >
                <img
                  src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Rabbit/3D/rabbit_3d.png"
                  className="w-14 h-14 mx-auto mb-2 opacity-50"
                  alt="No Reply Bunny"
                />
                <div
                  className="font-extrabold text-xs"
                  style={{ color: theme.mutedColor }}
                >
                  Belum ada respon tertulis di sini. Jadilah yang pertama
                  memberikan solusi hijau!
                </div>
              </div>
            )}

            {open.replies.map((r) => {
              const replyAvatar = get3DCozyAvatar(r.avatar, r.author);
              return (
                <div
                  key={r.id}
                  className="flex items-start gap-3 bg-white/80 rounded-2xl p-4 border-[2.5px]"
                  style={{ borderColor: theme.chipBorder }}
                >
                  <div
                    className="w-10 h-10 rounded-xl bg-white border-2 flex items-center justify-center p-1 shrink-0 overflow-hidden shadow-sm"
                    style={{ borderColor: theme.chipBorder }}
                  >
                    <img
                      src={replyAvatar}
                      className="w-full h-full object-contain"
                      alt={r.author}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-black"
                        style={{ fontSize: 12, color: theme.headingColor }}
                      >
                        {r.author}
                      </span>
                      <span
                        className="font-bold"
                        style={{ fontSize: 10, color: theme.mutedColor }}
                      >
                        {timeAgo(r.date)}
                      </span>
                    </div>
                    <div
                      className="mt-1 font-bold leading-relaxed text-xs md:text-sm"
                      style={{ color: theme.bodyColor }}
                    >
                      {r.text}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Form for Reply */}
          <div
            className="mt-6 border-[3.5px] rounded-[28px] p-4 bg-white/50"
            style={{ borderColor: theme.chipBorder }}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span
                  className="font-black text-xs"
                  style={{ color: theme.headingColor }}
                >
                  Menulis balasan sebagai:
                </span>
                <input
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Nama kamu"
                  className="bg-white rounded-xl px-3 py-1 border-[2.5px] font-extrabold outline-none text-[11px] focus:border-slate-400 transition-colors"
                  style={{
                    borderColor: theme.chipBorder,
                    color: theme.bodyColor,
                  }}
                />
              </div>

              <div className="flex gap-2">
                <input
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitReply()}
                  placeholder="Ketik ide tanggapanmu..."
                  className="flex-1 bg-white rounded-xl px-3.5 py-2.5 outline-none border-[3px] font-extrabold text-xs shadow-inner focus:border-slate-400 transition-colors"
                  style={{
                    borderColor: theme.chipBorder,
                    color: theme.bodyColor,
                  }}
                />
                <button
                  onClick={submitReply}
                  className="text-white rounded-2xl px-5 grid place-items-center shadow-[0_4px_0_rgba(0,0,0,0.2)] hover:scale-105 active:translate-y-1 active:shadow-[0_1px_0_rgba(0,0,0,0.2)] transition-all cursor-pointer"
                  style={{ background: theme.accentGradient }}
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
  const filtered =
    filter === "Semua" ? threads : threads.filter((t) => t.tag === filter);

  return (
    <div
      className="rounded-[32px] p-5 md:p-6 border-[4px] max-w-4xl mx-auto relative overflow-hidden"
      style={{
        backgroundColor: theme.cardBg,
        borderColor: theme.chipBorder,
        boxShadow: `0 12px 0 ${theme.chipBorder}`,
      }}
    >
      {/* Cool 3D Header Block */}
      <div
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b pb-5"
        style={{ borderColor: theme.chipBorder }}
      >
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <div
              className="w-14 h-14 bg-gradient-to-br border-[3.5px] border-white shadow-[0_4px_8px_rgba(0,0,0,0.1)] rounded-[22px] flex items-center justify-center p-2"
              style={{ background: theme.accentGradient }}
            >
              <img
                src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png"
                className="w-full h-full object-contain drop-shadow"
                alt="Chat"
              />
            </div>
            <div className="absolute -top-1 -right-1 z-10 drop-shadow">
              <img
                src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png"
                className="w-7 h-7 object-contain"
                alt="Leaf"
              />
            </div>
          </div>
          <div>
            <h2
              className="font-extrabold text-lg md:text-xl tracking-tight leading-tight flex items-center gap-1.5 font-black drop-shadow-sm"
              style={{ color: theme.headingColor }}
            >
              Diskusi Kelas V{" "}
              <span
                className="border-2 rounded-xl px-2 py-0.5 text-[10px] uppercase font-black tracking-wider"
                style={{
                  backgroundColor: theme.chipBg,
                  borderColor: theme.chipBorder,
                  color: theme.chipColor,
                }}
              >
                SDN MEKARBIRU
              </span>
            </h2>
            <p
              className="font-bold text-xs mt-1"
              style={{ color: theme.bodyColor }}
            >
              Forum diskusi - Tanya, diskusikan, & bagikan ide pemeliharaan
              bumi!
            </p>
          </div>
        </div>

        <button
          onClick={() => setComposeOpen((o) => !o)}
          className="text-white rounded-2xl px-4 py-3 flex items-center justify-center gap-1.5 shadow-[0_4px_0_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95 transition-all font-extrabold text-[12px] md:text-sm shrink-0 cursor-pointer"
          style={{ background: theme.accentGradient }}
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
                  ? "text-white shadow-[0_4px_0_rgba(0,0,0,0.3)] scale-105"
                  : "bg-white border-transparent hover:scale-105 shadow-[0_4px_0_rgba(0,0,0,0.1)]"
              }`}
              style={
                isSelected
                  ? {
                      background: theme.accentGradient,
                      borderColor: "transparent",
                    }
                  : { color: theme.bodyColor, borderColor: theme.chipBorder }
              }
            >
              {filterIcon && (
                <img
                  src={filterIcon}
                  className="w-5 h-5 object-contain shrink-0"
                  alt={t}
                />
              )}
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
            <div
              className="rounded-[28px] border-3 p-5 space-y-3.5 shadow-md"
              style={{
                backgroundColor: theme.chipBg,
                borderColor: theme.chipBorder,
              }}
            >
              <div className="flex items-center gap-2">
                <img
                  src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png"
                  className="w-5 h-5 object-contain"
                  alt=""
                />
                <span
                  className="font-black text-xs md:text-sm"
                  style={{ color: theme.headingColor }}
                >
                  Buat Topik Baru
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label
                    className="block text-[11px] font-bold mb-1 ml-1"
                    style={{ color: theme.bodyColor }}
                  >
                    Nama Pengarang
                  </label>
                  <input
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Nama kamu"
                    className="w-full bg-white rounded-2xl px-3.5 py-2.5 outline-none border-[3px] text-slate-700 font-extrabold shadow-inner text-xs md:text-sm focus:border-slate-300 transition-colors"
                    style={{ borderColor: theme.chipBorder }}
                  />
                </div>
                <div>
                  <label
                    className="block text-[11px] font-bold mb-1 ml-1"
                    style={{ color: theme.bodyColor }}
                  >
                    Kategori Diskusi
                  </label>
                  <div
                    className="flex items-center gap-1.5 flex-wrap bg-white rounded-2xl p-2 border-[3px]"
                    style={{ borderColor: theme.chipBorder }}
                  >
                    {TAGS.map((tt) => (
                      <button
                        type="button"
                        key={tt}
                        onClick={() => setTag(tt)}
                        className={`rounded-xl px-2.5 py-1.5 border-2 text-[10px] font-black transition-all cursor-pointer ${
                          tag === tt
                            ? "text-white"
                            : "bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100"
                        }`}
                        style={
                          tag === tt
                            ? {
                                background: theme.accentGradient,
                                borderColor: "transparent",
                              }
                            : {}
                        }
                      >
                        {tt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  className="block text-[11px] font-bold mb-1 ml-1"
                  style={{ color: theme.bodyColor }}
                >
                  Judul Diskusi
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Mengapa pemilahan sampah organik itu paling krusial?"
                  className="w-full bg-white rounded-2xl px-3.5 py-2.5 outline-none border-[3px] text-slate-800 font-extrabold shadow-inner text-xs md:text-sm focus:border-slate-300 transition-colors"
                  style={{ borderColor: theme.chipBorder }}
                />
              </div>

              <div>
                <label
                  className="block text-[11px] font-bold mb-1 ml-1"
                  style={{ color: theme.bodyColor }}
                >
                  Isi Pesan
                </label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Silakan tuliskan pendapat, pertanyaan, atau ide kamu di sini secara sopan..."
                  rows={4}
                  className="w-full bg-white rounded-2xl px-3.5 py-2.5 outline-none border-[3px] text-slate-700 font-semibold shadow-inner text-xs md:text-sm resize-none focus:border-slate-300 transition-colors"
                  style={{ borderColor: theme.chipBorder }}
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
                  className="text-white font-extrabold rounded-2xl px-5 py-2.5 text-xs shadow-[0_4px_0_rgba(0,0,0,0.2)] hover:translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_rgba(0,0,0,0.2)] transition-all cursor-pointer"
                  style={{ background: theme.accentGradient }}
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
          <div
            className="text-center py-14 bg-white/50 rounded-[32px] border-[3px] border-dashed p-6"
            style={{ borderColor: theme.chipBorder }}
          >
            <img
              src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png"
              className="w-20 h-20 mx-auto mb-3 animate-bounce"
              style={{ animationDuration: "3s" }}
              alt="Empty Chat"
            />
            <div
              className="font-black text-sm"
              style={{ color: theme.headingColor }}
            >
              Tidak ada objek diskusi di kategori ini
            </div>
            <div
              className="font-bold text-xs mt-1"
              style={{ color: theme.bodyColor }}
            >
              Mari klik tombol di atas untuk memulai obrolan perdana!
            </div>
          </div>
        )}

        {filtered.map((t) => {
          const threadStyle = t.tag
            ? (TAG_STYLES[t.tag] ?? {
                bg: "bg-slate-100 text-slate-800",
                text: "text-slate-700",
                border: "border-slate-200",
                bgBadge: "bg-slate-50",
                icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png",
              })
            : {
                bg: "bg-slate-100 text-slate-800",
                text: "text-slate-700",
                border: "border-slate-200",
                bgBadge: "bg-slate-50",
                icon: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Seedling/3D/seedling_3d.png",
              };

          const isPinned = t.tag === "Pengumuman";
          const threadAvatar = get3DCozyAvatar(t.avatar, t.author);

          const readCount = readThreadReplies[t.id];
          const isUnread =
            readCount === undefined || readCount < t.replies.length;
          const unreadRepliesCount =
            readCount === undefined
              ? t.replies.length
              : t.replies.length - readCount;

          return (
            <motion.button
              key={t.id}
              whileHover={{ y: -3 }}
              onClick={() => setOpenId(t.id)}
              className={`w-full text-left rounded-[28px] p-5 border-[3.5px] flex flex-col md:flex-row gap-4 transition-all relative ${
                isPinned
                  ? "bg-gradient-to-br from-[#fef2f2] to-[#fff1f2]/40 border-rose-200 shadow-[0_6px_0_#fecdd3]"
                  : isUnread
                    ? "shadow-[0_6px_0_rgba(20,184,166,0.2)] hover:shadow-[0_6px_0_rgba(20,184,166,0.4)]"
                    : "drop-shadow-sm active:translate-y-0.5"
              }`}
              style={
                !isPinned && !isUnread
                  ? {
                      backgroundColor: theme.chipBg,
                      borderColor: theme.chipBorder,
                      boxShadow: `0 6px 0 ${theme.chipBorder}`,
                    }
                  : !isPinned && isUnread
                    ? {
                        backgroundColor: theme.cardBg,
                        borderColor: theme.accentColor,
                      }
                    : {}
              }
            >
              <div
                className="w-12 h-12 rounded-[20px] bg-white border-2 grid place-items-center shrink-0 p-1 shadow-sm mx-auto md:mx-0 overflow-hidden"
                style={{ borderColor: theme.chipBorder }}
              >
                <img
                  src={threadAvatar}
                  className="w-full h-full object-contain drop-shadow"
                  alt={t.author}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
                  {isPinned && (
                    <span className="bg-rose-500 text-white rounded-xl px-2.5 py-0.5 inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider">
                      <Pin size={10} className="fill-white" /> Penting
                    </span>
                  )}
                  {t.tag && (
                    <span
                      className={`${threadStyle.bg} border-2 ${threadStyle.border} rounded-2xl px-2.5 py-0.5 text-[10px] font-black inline-flex items-center gap-1`}
                    >
                      <img
                        src={threadStyle.icon}
                        className="w-3.5 h-3.5 object-contain"
                        alt={t.tag}
                      />
                      {t.tag}
                    </span>
                  )}
                  {isUnread ? (
                    <span className="bg-rose-50 border-2 border-rose-200 text-rose-600 rounded-2xl px-2.5 py-0.5 text-[10px] font-black inline-flex items-center gap-1 animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      Belum Dibaca{" "}
                      {unreadRepliesCount > 0 ? `(${unreadRepliesCount})` : ""}
                    </span>
                  ) : (
                    <span
                      className="bg-slate-50 border border-slate-150 rounded-2xl px-2.5 py-0.5 text-[10px] font-bold inline-flex items-center gap-1"
                      style={{ color: theme.bodyColor }}
                    >
                      <Check
                        size={10}
                        strokeWidth={3}
                        style={{ color: theme.mutedColor }}
                      />
                      Sudah Dibaca
                    </span>
                  )}
                  <span
                    className="font-extrabold"
                    style={{ fontSize: 11, color: theme.mutedColor }}
                  >
                    {timeAgo(t.date)}
                  </span>
                </div>

                <div
                  className="mt-2 text-center md:text-left truncate font-black tracking-tight"
                  style={{ fontSize: 16, color: theme.headingColor }}
                >
                  {t.title}
                </div>

                <div
                  className="mt-1 line-clamp-2 leading-relaxed text-center md:text-left font-bold text-xs"
                  style={{ fontSize: 12, color: theme.bodyColor }}
                >
                  {t.text}
                </div>

                <div
                  className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-3.5 pt-3 text-[11px] font-extrabold border-t border-black/5"
                  style={{ color: theme.bodyColor }}
                >
                  <span className="inline-flex items-center gap-1 text-rose-500">
                    <Heart size={12} className="fill-none" strokeWidth={3} />{" "}
                    {t.likes} Suka
                  </span>
                  <span
                    className="inline-flex items-center gap-1"
                    style={{ color: theme.accentColor }}
                  >
                    <img
                      src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Speech%20balloon/3D/speech_balloon_3d.png"
                      className="w-4 h-4 object-contain"
                      alt=""
                    />
                    {t.replies.length} Balasan
                  </span>
                  <span style={{ color: theme.mutedColor }}>
                    oleh <b style={{ color: theme.headingColor }}>{t.author}</b>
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
