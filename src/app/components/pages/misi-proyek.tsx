import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import { useStore } from "../../store";
import { AvatarImage } from "../avatar-utils";
import { Icon3D } from "../icon3d";
import {
  Upload,
  ChevronRight,
  Check,
  MessageCircle,
  Send,
  Heart,
  Share2,
  Users,
  Eye,
  Sparkles,
} from "lucide-react";
import {
  fetchAllPosters,
  uploadPosterData,
  togglePosterLike,
  addPosterComment,
  type Poster,
} from "../../../utils/api";

type ChatMsg = {
  id: number;
  name: string;
  avatar: string;
  text: string;
  me?: boolean;
};

export function MisiProyek({ compact = false }: { compact?: boolean }) {
  const {
    projectSteps,
    toggleStep,
    projectMembers,
    posterUploaded,
    uploadPoster,
    pushToast,
    student,
    user,
  } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [chat, setChat] = useState<ChatMsg[]>([
    {
      id: 1,
      name: "Aisyah",
      avatar:
        "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Cat%20face/3D/cat_face_3d.png",
      text: "Aku udah mulai sketsanya ya!",
    },
    {
      id: 2,
      name: "Bima",
      avatar:
        "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tiger%20face/3D/tiger_face_3d.png",
      text: "Kalimat utama: 'Pilah Sampahmu, Selamatkan Bumimu'",
    },
  ]);
  const [draft, setDraft] = useState("");

  // Gallery state
  const [view, setView] = useState<"workspace" | "gallery">("workspace");
  const [posters, setPosters] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(false);

  // Upload form state
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [memberInput, setMemberInput] = useState("");
  const [members, setMembers] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Comment state
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>(
    {},
  );
  const [viewingPoster, setViewingPoster] = useState<string | null>(null);

  const currentUserId = student?.nickname || user.name;

  const done = projectSteps.filter((s) => s.done).length;
  const progress = (done / projectSteps.length) * 100;

  // Fetch posters from server
  useEffect(() => {
    if (view === "gallery") {
      loadPosters();
    }
  }, [view]);

  async function loadPosters() {
    setLoading(true);
    try {
      const data = await fetchAllPosters();
      setPosters(data);
    } catch (err) {
      console.error("Error fetching posters:", err);
      pushToast("Error memuat gallery", "error");
    } finally {
      setLoading(false);
    }
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result as string);
      setShowUploadForm(true);
    };
    reader.readAsDataURL(f);
  }

  async function submitPoster() {
    if (!groupName.trim() || members.length === 0 || !selectedImage) {
      pushToast("Isi semua data: nama kelompok, anggota, dan poster!", "error");
      return;
    }

    setLoading(true);
    try {
      const success = await uploadPosterData({
        groupName,
        members,
        imageData: selectedImage,
        uploadedBy: currentUserId,
        timestamp: Date.now(),
        likes: [],
        comments: [],
      });

      if (success) {
        pushToast(`Poster "${groupName}" berhasil diunggah! 🎉`, "success");
        setShowUploadForm(false);
        setGroupName("");
        setMembers([]);
        setSelectedImage(null);
        uploadPoster();
        loadPosters();
        setView("gallery");
      } else {
        pushToast("Gagal mengunggah poster", "error");
      }
    } catch (err) {
      console.error("Error uploading poster:", err);
      pushToast("Error mengunggah poster", "error");
    } finally {
      setLoading(false);
    }
  }

  async function toggleLike(posterId: string) {
    try {
      const poster = posters.find((p) => p.id === posterId);
      if (!poster) return;

      const isLiked = poster.likes.includes(currentUserId);
      await togglePosterLike(posterId, currentUserId, isLiked);

      // Update local state
      setPosters((prev) =>
        prev.map((p) =>
          p.id === posterId
            ? {
                ...p,
                likes: !isLiked
                  ? [...p.likes, currentUserId]
                  : p.likes.filter((id) => id !== currentUserId),
              }
            : p,
        ),
      );
      pushToast(!isLiked ? "❤️ Liked!" : "Like dibatalkan", "info");
    } catch (err) {
      console.error("Error liking poster:", err);
    }
  }

  async function addComment(posterId: string) {
    const text = commentDrafts[posterId]?.trim();
    if (!text) return;

    try {
      const commentObj = {
        id: Date.now().toString(),
        userId: currentUserId,
        userName: currentUserId,
        userAvatar: user.avatar || "🧒",
        text,
        timestamp: Date.now(),
      };
      await addPosterComment(posterId, commentObj);

      // Update local state
      setPosters((prev) =>
        prev.map((p) =>
          p.id === posterId
            ? { ...p, comments: [...p.comments, commentObj] }
            : p,
        ),
      );
      setCommentDrafts((prev) => ({ ...prev, [posterId]: "" }));
      pushToast("Komentar terkirim! 💬", "success");
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  }

  function send() {
    if (!draft.trim()) return;
    setChat((c) => [
      ...c,
      {
        id: Date.now(),
        name: "Kids",
        avatar: "🐰",
        text: draft.trim(),
        me: true,
      },
    ]);
    setDraft("");
    pushToast("Pesan terkirim ke tim", "info");
  }

  function addMember() {
    if (memberInput.trim() && members.length < 5) {
      setMembers([...members, memberInput.trim()]);
      setMemberInput("");
    }
  }

  function removeMember(idx: number) {
    setMembers(members.filter((_, i) => i !== idx));
  }

  async function sharePoster(poster: Poster) {
    const shareText = `Lihat poster "${poster.groupName}" dari Tim ${poster.groupName} di WEBSWAP! 🎨✨`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Poster ${poster.groupName} - WEBSWAP`,
          text: shareText,
        });
        pushToast("Poster dibagikan! 🎉", "success");
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText);
      pushToast("Link disalin ke clipboard! 📋", "success");
    }
  }

  return (
    <div
      className={`rounded-3xl bg-gradient-to-br from-amber-100 via-yellow-50 to-white border border-white shadow-[0_8px_0_rgba(16,124,16,0.1)] p-6 relative overflow-hidden`}
    >
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-amber-200/40" />

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div
              className="text-emerald-900"
              style={{ fontSize: compact ? 16 : 20, fontWeight: 700 }}
            >
              🎨 Poster Lingkungan: "Sampahku, Tanggung Jawabku"
            </div>
            <div className="text-emerald-700/80 mt-1" style={{ fontSize: 12 }}>
              Proyek kelompok 5 anggota · Tema: Sampah
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="bg-amber-500 text-white rounded-full px-3 py-1 shadow"
              style={{ fontSize: 11, fontWeight: 600 }}
            >
              🎨 Aktif
            </span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 mb-4 bg-white/70 rounded-2xl p-1 border border-amber-200 w-fit">
          <button
            onClick={() => setView("workspace")}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
              view === "workspace"
                ? "bg-emerald-500 text-white shadow"
                : "text-emerald-700 hover:bg-emerald-50"
            }`}
            style={{ fontSize: 12, fontWeight: 600 }}
          >
            <Upload size={14} /> Ruang Kerja
          </button>
          <button
            onClick={() => setView("gallery")}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
              view === "gallery"
                ? "bg-emerald-500 text-white shadow"
                : "text-emerald-700 hover:bg-emerald-50"
            }`}
            style={{ fontSize: 12, fontWeight: 600 }}
          >
            <Eye size={14} /> Gallery Poster ({posters.length})
          </button>
        </div>

        {view === "workspace" ? (
          <div className={compact ? "space-y-4" : "grid grid-cols-12 gap-5"}>
            {/* Poster preview / upload */}
            <div className={compact ? "" : "col-span-4"}>
              <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-emerald-400 via-lime-400 to-yellow-300 shadow-lg shadow-amber-300/40 grid place-items-center text-white relative overflow-hidden border-4 border-white">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="poster"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-7xl">🌍</div>
                )}
                <div className="absolute bottom-3 left-3 right-3 bg-white/90 rounded-xl p-2 text-center">
                  <div
                    className="text-emerald-700"
                    style={{ fontSize: 11, fontWeight: 700 }}
                  >
                    "PILAH SAMPAHMU"
                  </div>
                  <div className="text-emerald-700/70" style={{ fontSize: 9 }}>
                    {posterUploaded ? "Final · Terunggah" : "Draft 2"}
                  </div>
                </div>
                <div
                  className={`absolute top-2 left-2 ${posterUploaded ? "bg-emerald-500" : "bg-rose-500"} text-white rounded-full px-2 py-0.5`}
                  style={{ fontSize: 9, fontWeight: 700 }}
                >
                  {posterUploaded ? "FINAL" : "DRAFT"}
                </div>
              </div>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="hidden"
              />
              <button
                onClick={() => fileRef.current?.click()}
                className="mt-3 w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl py-2.5 flex items-center justify-center gap-2 shadow-[0_4px_0_rgba(0,0,0,0.15)]"
                style={{ fontSize: 13, fontWeight: 600 }}
              >
                <Upload size={14} /> Unggah ke Gallery Publik
              </button>
            </div>

            {/* Info & checklist */}
            <div className={compact ? "" : "col-span-8 flex flex-col"}>
              <div>
                <div
                  className="text-emerald-700"
                  style={{ fontSize: 12, fontWeight: 600 }}
                >
                  👥 Tim Hijau · {projectMembers.length} anggota
                </div>
                <div className="flex items-start gap-2 mt-2 flex-wrap">
                  {projectMembers.map((a) => (
                    <div
                      key={a.name}
                      className="flex flex-col items-center"
                      title={`${a.name} – ${a.role}`}
                    >
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${a.color} grid place-items-center border-2 border-white shadow p-1`}
                      >
                        <AvatarImage avatar={a.avatar} />
                      </div>
                      <div
                        className="text-emerald-900 mt-1"
                        style={{ fontSize: 10, fontWeight: 600 }}
                      >
                        {a.name}
                      </div>
                      <div
                        className="text-emerald-700/60"
                        style={{ fontSize: 9 }}
                      >
                        {a.role}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {projectSteps.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => toggleStep(s.id)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 border text-left transition-all ${
                      s.done
                        ? "bg-emerald-50 border-emerald-200"
                        : "bg-white border-amber-200 hover:border-amber-400"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md grid place-items-center ${s.done ? "bg-emerald-500 text-white" : "bg-white border border-amber-300 text-transparent"}`}
                    >
                      <Check size={14} />
                    </div>
                    <span
                      className={
                        s.done
                          ? "text-emerald-800 line-through opacity-70"
                          : "text-emerald-900"
                      }
                      style={{ fontSize: 12 }}
                    >
                      {s.label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="text-emerald-700"
                    style={{ fontSize: 11, fontWeight: 600 }}
                  >
                    Progress Tim
                  </span>
                  <span
                    className="text-emerald-700"
                    style={{ fontSize: 11, fontWeight: 700 }}
                  >
                    {Math.round(progress)}% · {done}/{projectSteps.length}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-white/80 rounded-full overflow-hidden border border-amber-100">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-lime-500 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div
                  className="text-emerald-700/70 mt-1"
                  style={{ fontSize: 11 }}
                >
                  ⏰ Tenggat: 22 Mei 2026 · Hadiah +250 XP & Lencana 🎨
                </div>
              </div>

              {/* Tim chat */}
              <div className="mt-5 bg-white rounded-2xl border border-amber-200 p-3">
                <div
                  className="flex items-center gap-2 text-emerald-900 mb-2"
                  style={{ fontSize: 13, fontWeight: 700 }}
                >
                  <MessageCircle size={14} /> Obrolan Tim
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {chat.map((m) => (
                    <div
                      key={m.id}
                      className={`flex items-start gap-2 ${m.me ? "flex-row-reverse" : ""}`}
                    >
                      <div className="w-8 h-8 rounded-full bg-emerald-100 p-0.5 shrink-0 grid place-items-center">
                        <AvatarImage
                          avatar={m.avatar}
                          className="w-6 h-6 object-contain"
                        />
                      </div>
                      <div
                        className={`rounded-2xl px-3 py-2 max-w-[80%] ${m.me ? "bg-emerald-500 text-white" : "bg-emerald-50 text-emerald-900"}`}
                        style={{ fontSize: 12 }}
                      >
                        <div className="opacity-70" style={{ fontSize: 10 }}>
                          {m.name}
                        </div>
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    placeholder="Tulis pesan untuk tim..."
                    className="flex-1 bg-emerald-50 rounded-xl px-3 py-2 outline-none border border-transparent focus:border-emerald-300"
                    style={{ fontSize: 12 }}
                  />
                  <button
                    onClick={send}
                    className="bg-emerald-500 text-white rounded-xl px-3 grid place-items-center"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Gallery View
          <div>
            {loading && (
              <div className="text-center py-10">
                <div className="text-emerald-700" style={{ fontSize: 14 }}>
                  Memuat gallery... 🎨
                </div>
              </div>
            )}

            {!loading && posters.length === 0 && (
              <div className="text-center py-10 bg-white/50 rounded-2xl">
                <div className="text-5xl mb-3">🖼️</div>
                <div
                  className="text-emerald-900"
                  style={{ fontSize: 16, fontWeight: 700 }}
                >
                  Belum ada poster terunggah
                </div>
                <div
                  className="text-emerald-700/70 mt-1"
                  style={{ fontSize: 12 }}
                >
                  Jadilah yang pertama unggah poster kelompokmu!
                </div>
              </div>
            )}

            {/* Upload Form Modal */}
            {showUploadForm && (
              <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 backdrop-blur-sm p-4">
                <div className="bg-white rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="text-emerald-900"
                      style={{ fontSize: 18, fontWeight: 700 }}
                    >
                      🎨 Unggah Poster ke Gallery
                    </div>
                    <button
                      onClick={() => setShowUploadForm(false)}
                      className="text-emerald-700 hover:bg-emerald-50 rounded-xl px-3 py-1"
                      style={{ fontSize: 20 }}
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Nama Kelompok */}
                    <div>
                      <label
                        className="text-emerald-900 block mb-2"
                        style={{ fontSize: 12, fontWeight: 600 }}
                      >
                        Nama Kelompok
                      </label>
                      <input
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                        placeholder="Contoh: Kelompok 1 - Pejuang Lingkungan"
                        className="w-full bg-emerald-50 rounded-xl px-4 py-2.5 outline-none border border-transparent focus:border-emerald-300"
                        style={{ fontSize: 13 }}
                      />
                    </div>

                    {/* Anggota Kelompok */}
                    <div>
                      <label
                        className="text-emerald-900 block mb-2"
                        style={{ fontSize: 12, fontWeight: 600 }}
                      >
                        Anggota Kelompok (Max 5)
                      </label>
                      <div className="flex gap-2 mb-2">
                        <input
                          value={memberInput}
                          onChange={(e) => setMemberInput(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && addMember()}
                          placeholder="Nama anggota"
                          className="flex-1 bg-emerald-50 rounded-xl px-4 py-2.5 outline-none border border-transparent focus:border-emerald-300"
                          style={{ fontSize: 13 }}
                          disabled={members.length >= 5}
                        />
                        <button
                          onClick={addMember}
                          disabled={members.length >= 5}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl px-4 disabled:opacity-50"
                          style={{ fontSize: 12, fontWeight: 600 }}
                        >
                          + Tambah
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {members.map((m, i) => (
                          <div
                            key={i}
                            className="bg-emerald-100 text-emerald-900 rounded-full px-3 py-1 flex items-center gap-2"
                            style={{ fontSize: 11 }}
                          >
                            {m}
                            <button
                              onClick={() => removeMember(i)}
                              className="text-emerald-700 hover:text-emerald-900"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Preview Poster */}
                    {selectedImage && (
                      <div>
                        <label
                          className="text-emerald-900 block mb-2"
                          style={{ fontSize: 12, fontWeight: 600 }}
                        >
                          Preview Poster
                        </label>
                        <div className="relative">
                          {/* WEBSWAP Story Frame */}
                          <div className="bg-gradient-to-br from-emerald-400 via-lime-400 to-yellow-300 p-4 rounded-3xl shadow-lg">
                            <div className="bg-white rounded-2xl overflow-hidden shadow-xl relative">
                              <img
                                src={selectedImage}
                                alt="preview"
                                className="w-full aspect-[3/4] object-cover"
                              />
                              <div className="absolute top-3 left-3 bg-gradient-to-r from-emerald-500 to-lime-500 text-white rounded-full px-3 py-1.5 shadow-lg flex items-center gap-1.5">
                                <Sparkles size={14} />
                                <span style={{ fontSize: 11, fontWeight: 700 }}>
                                  WEBSWAP Story
                                </span>
                              </div>
                              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                                <div style={{ fontSize: 14, fontWeight: 700 }}>
                                  {groupName || "Nama Kelompok"}
                                </div>
                                <div
                                  className="flex items-center gap-1 mt-1"
                                  style={{ fontSize: 10 }}
                                >
                                  <Users size={10} /> {members.length} anggota
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Submit Button */}
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => setShowUploadForm(false)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl py-2.5"
                        style={{ fontSize: 13, fontWeight: 600 }}
                      >
                        Batal
                      </button>
                      <button
                        onClick={submitPoster}
                        disabled={
                          loading ||
                          !groupName.trim() ||
                          members.length === 0 ||
                          !selectedImage
                        }
                        className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl py-2.5 disabled:opacity-50 shadow-[0_4px_0_rgba(0,0,0,0.15)]"
                        style={{ fontSize: 13, fontWeight: 600 }}
                      >
                        {loading ? "Mengunggah..." : "🎉 Unggah ke Gallery"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posters.map((poster) => {
                const isLiked = poster.likes.includes(currentUserId);
                const isExpanded = viewingPoster === poster.id;

                return (
                  <div
                    key={poster.id}
                    className="bg-white rounded-3xl p-4 shadow-lg border border-emerald-100"
                  >
                    {/* WEBSWAP Story Frame */}
                    <div className="bg-gradient-to-br from-emerald-400 via-lime-400 to-yellow-300 p-3 rounded-2xl shadow-md mb-3">
                      <div className="bg-white rounded-xl overflow-hidden shadow-lg relative">
                        <img
                          src={poster.imageData}
                          alt={poster.groupName}
                          className="w-full aspect-[3/4] object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-gradient-to-r from-emerald-500 to-lime-500 text-white rounded-full px-2.5 py-1 shadow-lg flex items-center gap-1">
                          <Sparkles size={12} />
                          <span style={{ fontSize: 10, fontWeight: 700 }}>
                            WEBSWAP Story
                          </span>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-white">
                          <div style={{ fontSize: 13, fontWeight: 700 }}>
                            {poster.groupName}
                          </div>
                          <div
                            className="flex items-center gap-1 mt-0.5"
                            style={{ fontSize: 9 }}
                          >
                            <Users size={9} /> {poster.members.length} anggota
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Info & Actions */}
                    <div className="space-y-2">
                      {/* Members */}
                      <div className="bg-emerald-50 rounded-xl px-3 py-2">
                        <div
                          className="text-emerald-700"
                          style={{ fontSize: 10, fontWeight: 600 }}
                        >
                          Anggota:
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {poster.members.map((m, i) => (
                            <span
                              key={i}
                              className="text-emerald-900"
                              style={{ fontSize: 10 }}
                            >
                              {m}
                              {i < poster.members.length - 1 ? "," : ""}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Like & Share Buttons */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleLike(poster.id)}
                          className={`flex-1 rounded-xl py-2 flex items-center justify-center gap-1.5 transition-all ${
                            isLiked
                              ? "bg-rose-500 text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-rose-50"
                          }`}
                          style={{ fontSize: 12, fontWeight: 600 }}
                        >
                          <Heart
                            size={14}
                            fill={isLiked ? "currentColor" : "none"}
                          />
                          {poster.likes.length}
                        </button>
                        <button
                          onClick={() => sharePoster(poster)}
                          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-xl py-2 flex items-center justify-center gap-1.5"
                          style={{ fontSize: 12, fontWeight: 600 }}
                        >
                          <Share2 size={14} /> Bagikan
                        </button>
                      </div>

                      {/* Comments Section */}
                      <div className="bg-gray-50 rounded-xl p-2">
                        <button
                          onClick={() =>
                            setViewingPoster(isExpanded ? null : poster.id)
                          }
                          className="text-emerald-700 w-full text-left flex items-center gap-1"
                          style={{ fontSize: 11, fontWeight: 600 }}
                        >
                          <MessageCircle size={12} /> {poster.comments.length}{" "}
                          Komentar
                        </button>

                        {isExpanded && (
                          <div className="mt-2 space-y-2">
                            {/* Comments List */}
                            <div className="space-y-1.5 max-h-40 overflow-y-auto">
                              {poster.comments.map((c) => (
                                <div
                                  key={c.id}
                                  className="bg-white rounded-lg px-2 py-1.5"
                                >
                                  <div className="flex items-center gap-1">
                                    <span style={{ fontSize: 12 }}>
                                      {c.userAvatar}
                                    </span>
                                    <span
                                      className="text-emerald-900"
                                      style={{ fontSize: 10, fontWeight: 600 }}
                                    >
                                      {c.userName}
                                    </span>
                                  </div>
                                  <div
                                    className="text-emerald-700 mt-0.5"
                                    style={{ fontSize: 10 }}
                                  >
                                    {c.text}
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Add Comment */}
                            <div className="flex gap-1">
                              <input
                                value={commentDrafts[poster.id] || ""}
                                onChange={(e) =>
                                  setCommentDrafts({
                                    ...commentDrafts,
                                    [poster.id]: e.target.value,
                                  })
                                }
                                onKeyDown={(e) =>
                                  e.key === "Enter" && addComment(poster.id)
                                }
                                placeholder="Tulis komentar..."
                                className="flex-1 bg-white rounded-lg px-2 py-1.5 outline-none border border-gray-200 focus:border-emerald-300"
                                style={{ fontSize: 10 }}
                              />
                              <button
                                onClick={() => addComment(poster.id)}
                                className="bg-emerald-500 text-white rounded-lg px-2"
                              >
                                <Send size={12} />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Timestamp */}
                      <div
                        className="text-emerald-700/50 text-center"
                        style={{ fontSize: 9 }}
                      >
                        {new Date(poster.timestamp).toLocaleString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectMini() {
  const { setTab, projectSteps, projectMembers } = useStore();
  const done = projectSteps.filter((s) => s.done).length;
  const progress =
    projectSteps.length > 0 ? (done / projectSteps.length) * 100 : 0;
  return (
    <div className="card-3d bg-gradient-to-br from-amber-50 to-orange-50 p-4 relative overflow-hidden mt-6 mb-4 rounded-[32px] border-4 border-amber-100 shadow-[0_8px_0_#fcd34d]">
      <motion.div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-amber-200/50"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative">
        <div className="flex items-center gap-2">
          <motion.div
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-300 to-orange-400 grid place-items-center shadow-[0_4px_0_#d97706]"
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Icon3D name="rocket" className="w-6 h-6" />
          </motion.div>
          <div className="flex-1">
            <div
              className="text-emerald-900"
              style={{ fontSize: 14, fontWeight: 700 }}
            >
              Poster Lingkungan
            </div>
            <div
              className="text-emerald-800/80 font-medium"
              style={{ fontSize: 11 }}
            >
              Tema: Sampah · ({projectMembers.length} anggota)
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-3">
          {projectMembers.map((m, i) => (
            <motion.div
              key={i}
              className="w-8 h-8 rounded-xl bg-white grid place-items-center border border-slate-200 shadow-sm -ml-1 first:ml-0 p-0.5 relative z-10 hover:z-20"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            >
              <AvatarImage
                avatar={m.avatar}
                className="w-full h-full object-contain drop-shadow-sm"
              />
            </motion.div>
          ))}
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1">
            <span
              className="text-emerald-700 font-bold"
              style={{ fontSize: 11 }}
            >
              Progress {done}/{projectSteps.length} langkah
            </span>
            <span
              className="text-emerald-700"
              style={{ fontSize: 11, fontWeight: 800 }}
            >
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 w-full bg-slate-200 shadow-inner rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-400 to-lime-500 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.6)]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </div>
        </div>
        <motion.button
          onClick={() => setTab("proyek")}
          className="btn-3d w-full bg-amber-500 text-white rounded-xl py-3 mt-4 shadow-[0_4px_0_#d97706] flex items-center justify-center gap-1 hover:bg-amber-400 active:shadow-none active:translate-y-[4px]"
          style={{ fontSize: 13, fontWeight: 700 }}
        >
          Buka Proyek
        </motion.button>
      </div>
    </div>
  );
}
