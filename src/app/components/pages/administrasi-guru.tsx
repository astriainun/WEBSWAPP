import { useStore } from "../../store";
import { ClipboardList, Filter } from "lucide-react";
import { useState } from "react";

export function AdministrasiGuru() {
  const { classEssays, classLeaderboard } = useStore();
  const [filter, setFilter] = useState<"all" | "pretest" | "posttest" | "kuis" | "essay">("all");

  const combined = [
    ...classLeaderboard.map(e => ({ ...e, typeStr: e.quizType })),
    ...classEssays.map(e => ({ ...e, typeStr: "essay", stars: 0, total: 0, quizType: "essay" }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filtered = combined.filter(e => {
    if (filter === "all") return true;
    if (filter === "essay") return e.typeStr === "essay";
    return e.quizType === filter;
  });

  return (
    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <ClipboardList size={28} className="text-rose-500" />
        <h1 className="text-2xl font-black text-slate-800">Administrasi Guru</h1>
      </div>

      <p className="text-slate-600 mb-6 font-medium">Rekap nilai siswa (Pretest, Kuis, Posttest) dan jawaban Eco Esai.</p>

      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <Filter size={16} className="text-slate-400" />
        {(["all", "pretest", "kuis", "posttest", "essay"] as const).map(f => (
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
          <div key={item.id || idx} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-slate-800">{item.name} {item.kelas ? `(Kelas ${item.kelas})` : ""}</h3>
                <p className="text-xs text-slate-500 font-medium">
                  {new Date(item.date).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })} • 
                  <span className={`ml-1 font-bold ${item.typeStr === "essay" ? "text-fuchsia-600" : "text-emerald-600"}`}>
                    {item.typeStr.toUpperCase()}
                  </span>
                </p>
              </div>
              {item.typeStr !== "essay" && typeof item.stars !== "undefined" && (
                <div className="bg-amber-100 text-amber-600 px-3 py-1 rounded-lg font-black text-sm">
                  ⭐ {item.stars} / {item.total}
                </div>
              )}
            </div>

            {item.typeStr === "essay" && "answers" in item && (
              <div className="mt-4 space-y-3 pl-3 border-l-2 border-slate-200">
                {Object.entries((item as any).answers).map(([qId, ans]) => (
                  <div key={qId} className="bg-white p-3 border border-slate-100 rounded-xl text-sm">
                    <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-xs mr-2">{qId.toUpperCase()}</span>
                    {(ans as string)}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-10 text-slate-400 font-bold">Belum ada data terekam.</div>
        )}
      </div>
    </div>
  );
}
