import { useStore } from "../../store";
import {
  ClipboardList,
  Filter,
  Send,
  X,
  MessageSquareWarning,
} from "lucide-react";
import { useState } from "react";
import { sendBroadcast } from "../../../utils/api";

export function AdministrasiGuru() {
  const { classEssays, classLeaderboard, student, pushToast } = useStore();
  const [filter, setFilter] = useState<
    "all" | "pretest" | "posttest" | "kuis" | "essay"
  >("all");

  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSendBroadcast = async () => {
    if (!broadcastMessage.trim()) return;
    setIsSending(true);
    await sendBroadcast(
      student?.nickname || student?.fullName || "Guru",
      broadcastMessage,
    );
    setBroadcastMessage("");
    setShowBroadcastModal(false);
    setIsSending(false);
    if (pushToast) pushToast("Pesan Siaran berhasil dikirim", "success");
  };

  const combined = [
    ...classLeaderboard.map((e) => ({ ...e, typeStr: e.quizType })),
    ...classEssays.map((e) => ({
      ...e,
      typeStr: "essay",
      stars: 0,
      total: 0,
      quizType: "essay",
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filtered = combined.filter((e) => {
    if (filter === "all") return true;
    if (filter === "essay") return e.typeStr === "essay";
    return e.quizType === filter;
  });

  return (
    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-200 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <ClipboardList size={28} className="text-rose-500" />
          <h1 className="text-2xl font-black text-slate-800">
            Administrasi Guru
          </h1>
        </div>
        <button
          onClick={() => setShowBroadcastModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl shadow-md transition-colors whitespace-nowrap"
        >
          <MessageSquareWarning size={16} /> Broadcast Pesan
        </button>
      </div>

      <p className="text-slate-600 mb-6 font-medium">
        Rekap nilai siswa (Pretest, Kuis, Posttest) dan jawaban Eco Esai.
      </p>

      {showBroadcastModal && (
        <div className="absolute inset-x-8 top-24 z-50 bg-slate-800 text-white p-6 rounded-2xl shadow-2xl border border-slate-700 animate-in fade-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold flex items-center gap-2">
              <Send size={18} className="text-emerald-400" /> Kirim Pesan Siaran
            </h3>
            <button
              onClick={() => setShowBroadcastModal(false)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <p className="text-sm text-slate-300 mb-4">
            Pesan ini akan muncul sebagai 'Push Notification' (Toast) di layar
            semua siswa yang sedang login di kelas.
          </p>
          <textarea
            value={broadcastMessage}
            onChange={(e) => setBroadcastMessage(e.target.value)}
            placeholder="Contoh: Jangan lupa kumpulkan tugas hari ini jam 5 sore!"
            rows={3}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 mb-4 resize-none"
          />
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setShowBroadcastModal(false)}
              className="px-4 py-2 font-bold text-slate-300 hover:text-white transition-colors"
            >
              Batal
            </button>
            <button
              onClick={handleSendBroadcast}
              disabled={isSending || !broadcastMessage.trim()}
              className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold rounded-xl shadow transition-colors flex items-center gap-2"
            >
              {isSending ? "Mengirim..." : "Kirim Sekarang"} <Send size={14} />
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <Filter size={16} className="text-slate-400" />
        {(["all", "pretest", "kuis", "posttest", "essay"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 ${filter === f ? "bg-rose-500 text-white font-bold" : "bg-slate-100 text-slate-600 hover:bg-slate-200"} rounded-xl text-sm transition-colors whitespace-nowrap`}
          >
            {f === "all" ? "Semua Aktivitas" : f.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((item, idx) => (
          <div
            key={item.id || idx}
            className="bg-slate-50 border border-slate-200 p-5 rounded-2xl"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-slate-800">
                  {item.name} {item.kelas ? `(Kelas ${item.kelas})` : ""}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {new Date(item.date).toLocaleString("id-ID", {
                    dateStyle: "long",
                    timeStyle: "short",
                  })}{" "}
                  •
                  <span
                    className={`ml-1 font-bold ${item.typeStr === "essay" ? "text-fuchsia-600" : "text-emerald-600"}`}
                  >
                    {item.typeStr.toUpperCase()}
                  </span>
                </p>
              </div>
              {item.typeStr !== "essay" &&
                typeof item.stars !== "undefined" && (
                  <div className="bg-amber-100 text-amber-600 px-3 py-1 rounded-lg font-black text-sm">
                    ⭐ {item.stars} / {item.total}
                  </div>
                )}
            </div>

            {item.typeStr === "essay" && "answers" in item && (
              <div className="mt-4 space-y-3 pl-3 border-l-2 border-slate-200">
                {Object.entries((item as any).answers).map(([qId, ans]) => (
                  <div
                    key={qId}
                    className="bg-white p-3 border border-slate-100 rounded-xl text-sm"
                  >
                    <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-xs mr-2">
                      {qId.toUpperCase()}
                    </span>
                    {ans as string}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-10 text-slate-400 font-bold">
            Belum ada data terekam.
          </div>
        )}
      </div>
    </div>
  );
}
