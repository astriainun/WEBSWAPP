import { useMemo, useState, useEffect } from "react";
import { useStore } from "../../store";
import { useNavTheme } from "../../nav-theme-context";
import { Icon3D } from "../icon3d";

export function RiwayatAktivitas() {
  const { theme } = useNavTheme();
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    import("../../../utils/api").then(({ fetchAllActivities }) => {
      fetchAllActivities().then(data => setActivities(data));
    });
  }, []);

  const [filterPeriod, setFilterPeriod] = useState<
    "semua" | "hari_ini" | "kemarin" | "minggu_ini" | "bulan_ini"
  >("semua");

  // Format date helper
  const formatDateStr = (dateString?: string) => {
    if (!dateString) return "";
    const d = new Date(dateString);
    const now = new Date();

    // reset times for compare
    const d0 = new Date(d);
    d0.setHours(0, 0, 0, 0);
    const n0 = new Date(now);
    n0.setHours(0, 0, 0, 0);

    const diff = n0.getTime() - d0.getTime();
    if (diff === 0)
      return (
        "Hari ini, " +
        d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
      );
    if (diff === 86400000)
      return (
        "Kemarin, " +
        d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
      );

    return d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const filteredActivities = useMemo(() => {
    const sorted = [...activities].sort(
      (a, b) =>
        new Date(b.date || Date.now()).getTime() -
        new Date(a.date || Date.now()).getTime(),
    );

    if (filterPeriod === "semua") return sorted;

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const todayTime = now.getTime();

    return sorted.filter((e) => {
      const d = new Date(e.date || Date.now());
      d.setHours(0, 0, 0, 0);
      const eTime = d.getTime();
      const diffDays = (todayTime - eTime) / (1000 * 60 * 60 * 24);

      if (filterPeriod === "hari_ini") return diffDays === 0;
      if (filterPeriod === "kemarin") return diffDays === 1;
      if (filterPeriod === "minggu_ini") return diffDays <= 7;
      if (filterPeriod === "bulan_ini") return diffDays <= 30;
      return true;
    });
  }, [activities, filterPeriod]);

  // Aggregate active students based on filtered activities
  const activeStudents = useMemo(() => {
    const students = new Map<string, { count: number; latest: string, avatar: string, name: string }>();
    filteredActivities.forEach((e) => {
      const key = e.userId || e.userName || "Anonim";
      if (!students.has(key)) {
        students.set(key, {
          count: 0,
          latest: e.date || new Date().toISOString(),
          avatar: e.userAvatar || "",
          name: e.userName || "Anonim"
        });
      }
      students.get(key)!.count++;
    });
    return Array.from(students.entries())
      .map(([id, data]) => ({ id, ...data }))
      .sort((a, b) => b.count - a.count);
  }, [filteredActivities]);

  return (
    <div className="space-y-6">
      <div
        className="rounded-[40px] p-8 text-white shadow-xl relative overflow-hidden"
        style={{ background: theme.accentGradient }}
      >
        <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute bottom-[-10px] right-2 w-28 h-28 opacity-60">
          <Icon3D
            name="chart_with_upwards_trend"
            className="w-full h-full drop-shadow-md"
          />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">📊</span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                opacity: 0.9,
              }}
            >
              Pantauan Aktivitas
            </span>
          </div>
          <h1
            style={{
              fontSize: 32,
              fontWeight: 900,
              lineHeight: 1.1,
              color: theme.headingColor,
            }}
          >
            Riwayat Aktivitas
            <br />
            Siswa
          </h1>
          <p
            className="mt-4 max-w-lg"
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "rgba(255,255,255,0.9)",
            }}
          >
            Lihat siapa saja yang telah belajar dan bermain aktif menyelesaikan
            berbagai aktivitas di WEBSWAP secara lengkap!
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="flex flex-wrap gap-2">
        {(
          ["semua", "hari_ini", "kemarin", "minggu_ini", "bulan_ini"] as const
        ).map((p) => (
          <button
            key={p}
            onClick={() => setFilterPeriod(p)}
            className={`px-4 py-2 rounded-full text-sm font-bold border-2 transition-all shadow-sm ${filterPeriod === p ? "bg-amber-500 text-white border-amber-500" : "bg-white text-slate-500 border-slate-200 hover:border-amber-300 hover:text-amber-600"}`}
          >
            {p === "semua"
              ? "Semua Waktu"
              : p === "hari_ini"
                ? "Hari Ini"
                : p === "kemarin"
                  ? "Kemarin"
                  : p === "minggu_ini"
                    ? "7 Hari Terakhir"
                    : "30 Hari Terakhir"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="rounded-[32px] p-8 border-[3px] bg-white shadow-sm flex flex-col h-[600px]"
          style={{ borderColor: theme.cardBorder }}
        >
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-xl font-black text-slate-800">
              Daftar Aktivitas
            </h2>
            <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold shadow-inner flex items-center gap-2">
              <Icon3D name="memo" className="w-4 h-4" />
              {filteredActivities.length} Riwayat
            </div>
          </div>

          {filteredActivities.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-400">
              <Icon3D
                name="sleeping_face"
                className="w-16 h-16 opacity-50 mb-3"
              />
              <p className="font-bold">
                Belum ada aktivitas tercatat pada periode ini.
              </p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
              {filteredActivities.map((act, i) => (
                <div
                  key={i}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex gap-4 items-center shadow-sm hover:-translate-y-1 transition-transform"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm shrink-0 bg-white">
                    <img src={"https://api.dicebear.com/7.x/notionists/svg?seed=" + encodeURIComponent(act.userAvatar || act.userName || "P")} className="w-8 h-8 filter drop-shadow-sm" alt="avatar"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-black text-slate-800 truncate">
                      {act.userName} <span className="text-slate-400 font-semibold text-sm">melakukan</span>
                    </div>
                    <div className="text-sm font-bold text-slate-600 truncate mt-0.5">
                      {act.action}
                    </div>
                    <div className="text-xs font-semibold text-indigo-500 truncate mt-0.5">
                      {act.target}
                    </div>
                  </div>
                  <div className="text-xs font-bold text-slate-400 text-right shrink-0">
                    {formatDateStr(act.date)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          className="rounded-[32px] p-8 border-[3px] bg-white shadow-sm flex flex-col h-[600px]"
          style={{ borderColor: theme.cardBorder }}
        >
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-xl font-black text-slate-800">Siswa Aktif</h2>
            <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold shadow-inner flex items-center gap-2">
              <Icon3D name="busts_in_silhouette" className="w-4 h-4" />
              {activeStudents.length} Siswa
            </div>
          </div>

          {activeStudents.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-400">
              <Icon3D name="ghost" className="w-16 h-16 opacity-50 mb-3" />
              <p className="font-bold">Belum ada siswa yang ikut serta.</p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {activeStudents.map((stud, i) => (
                <div
                  key={i}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex gap-4 items-center shadow-sm hover:scale-[1.02] transition-transform"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm border bg-white">
                    <img src={"https://api.dicebear.com/7.x/notionists/svg?seed=" + encodeURIComponent(stud.avatar || stud.name || "P")} className="w-8 h-8 filter drop-shadow-sm" alt="avatar"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-black text-slate-800 truncate">
                      {stud.name}
                    </div>
                    <div className="text-sm font-bold text-slate-500 truncate">
                      {stud.count} aktivitas diselesaikan
                    </div>
                  </div>
                  <div className="w-8 shrink-0 flex items-center justify-center">
                    <span className="text-sm font-black text-amber-500">
                      #{i + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
