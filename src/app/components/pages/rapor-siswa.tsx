import React, { useState, useEffect, useRef } from "react";
import { useStore } from "../../store";
import { fetchAllStudents, type StudentRecord } from "../../../utils/api";
import { FileDown, Users, UserRound, ArrowRight, Loader } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import daunLogo from "../../../imports/Daun_Webswap.webp";

export function RaporSiswaSection() {
  const { student } = useStore();
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const isGuru = student?.kelas === "Guru";

  useEffect(() => {
    if (isGuru) {
      setLoading(true);
      fetchAllStudents().then((res) => {
        // filter out Guru accounts from the student list
        setStudents(res.filter((s) => s.kelas !== "Guru"));
        setLoading(false);
      });
    }
  }, [isGuru]);

  if (!student) return null;

  return (
    <div className="mt-8 bg-white/80 p-6 rounded-[32px] shadow-sm border-2 border-emerald-100 flex flex-col items-center">
      <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex justify-center items-center mb-4">
        <FileDown size={32} />
      </div>
      <h3 className="text-xl font-bold text-emerald-900 mb-2 font-fredoka">
        Buku Rapor Siswa
      </h3>
      <p className="text-center text-sm font-semibold text-emerald-600 mb-6">
        {isGuru
          ? "Laporan progres seluruh murid yang dapat dicetak."
          : "Unduh laporan otomatis kemajuan belajar kamu dalam bentuk PDF."}
      </p>

      {isGuru ? (
        <div className="w-full">
          {loading ? (
            <div className="flex justify-center flex-col items-center py-6 gap-2 text-emerald-500">
              <Loader className="animate-spin" size={32} />
              <span className="font-bold">Memuat data siswa...</span>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {students.map((s) => (
                <RaporCard key={s.id} studentRecord={s} isGuru={true} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="w-full max-w-sm">
          {/* We pass undefined studentRecord to signify it's for current logged in user (since we'll read from useStore or pass mapped student) */}
          <RaporCard isGuru={false} />
        </div>
      )}
    </div>
  );
}

export function RaporCard({
  studentRecord,
  isGuru,
}: {
  studentRecord?: StudentRecord;
  isGuru: boolean;
}) {
  const { student, user, classLeaderboard } = useStore();
  const [generating, setGenerating] = useState(false);

  // Use either the passed record (for teacher viewing a student) or current store context (for student viewing themself)
  const targetStudent = studentRecord || {
    id: student?.supabaseId || "",
    fullName: student?.fullName || "",
    nickname: student?.nickname || "",
    kelas: student?.kelas || "",
    avatar: user.avatar,
    progress: {
      xp: user.xp,
      level: user.level,
      quizzesDone: classLeaderboard.filter(
        (e) => e.nickname === student?.nickname || e.name === student?.fullName,
      ).length,
      gamesDone: user.trash,
      badges: user.badges || [],
    },
  };

  const studentEntries = classLeaderboard.filter(
    (e) =>
      e.nickname === targetStudent.nickname ||
      e.name === targetStudent.fullName,
  );
  const pretestEntry = studentEntries.find((e) => e.quizType === "pretest");
  const posttestEntry = studentEntries.find((e) => e.quizType === "posttest");

  const pretestScore = pretestEntry
    ? Math.round((pretestEntry.stars / Math.max(pretestEntry.total, 1)) * 100)
    : 0;
  const posttestScore = posttestEntry
    ? Math.round((posttestEntry.stars / Math.max(posttestEntry.total, 1)) * 100)
    : 0;
  const pretestText = pretestEntry
    ? `${pretestScore} / 100`
    : "Belum Mengerjakan";
  const posttestText = posttestEntry
    ? `${posttestScore} / 100`
    : "Belum Mengerjakan";

  const handleDownload = async () => {
    setGenerating(true);
    // Create an off-screen element
    const container = document.createElement("div");
    container.style.position = "absolute";
    container.style.left = "-9999px";
    container.style.top = "-9999px";
    document.body.appendChild(container);

    // Build the HTML component physically in DOM to get captured. Width is 794px for A4 proportions at 96dpi.
    const d = new Date().toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    container.innerHTML = `
      <div id="rapor-pdf" style="width: 794px; padding: 40px; background: white; font-family: sans-serif; color: #1f2937;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 4px solid #10b981; padding-bottom: 20px; margin-bottom: 30px;">
          <div style="display: flex; align-items: center; gap: 16px;">
            <img src="${daunLogo}" alt="Logo" style="width: 60px; height: 60px; object-fit: contain;" />
            <div>
              <h1 style="font-size: 32px; font-weight: 800; color: #047857; margin: 0;">Rapor WEBSWAP</h1>
              <p style="font-size: 16px; font-weight: 600; color: #059669; margin: 4px 0 0;">Laporan Progres Belajar Siswa</p>
            </div>
          </div>
          <div style="font-size: 14px; color: #6b7280; text-align: right;">
            <p style="margin: 0;"><b>Tgl Dicetak:</b> ${d}</p>
          </div>
        </div>
        
        <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 40px; background: #ecfdf5; padding: 24px; border-radius: 16px;">
          <div style="width: 80px; height: 80px; background: #d1fae5; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 36px;">
            👤
          </div>
          <div>
            <h2 style="font-size: 24px; font-weight: 800; margin: 0 0 4px 0; color: #065f46;">${targetStudent.fullName}</h2>
            <div style="display: flex; gap: 16px; margin-top: 8px;">
               <span style="background: #ffffff; padding: 4px 12px; border-radius: 999px; font-size: 14px; font-weight: 700; color: #059669; border: 1px solid #10b981;">Kelas: ${targetStudent.kelas}</span>
               <span style="background: #ffffff; padding: 4px 12px; border-radius: 999px; font-size: 14px; font-weight: 700; color: #059669; border: 1px solid #10b981;">Total: ${targetStudent.progress?.xp || 0} XP</span>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
          <div style="background: #fff; border: 2px solid #e5e7eb; border-radius: 16px; padding: 20px;">
            <h3 style="font-size: 18px; margin: 0 0 16px 0; color: #374151;">Skor & XP</h3>
            <div style="font-size: 36px; font-weight: 800; color: #f59e0b; margin-bottom: 8px;">${targetStudent.progress?.xp || 0} XP</div>
            <p style="margin: 0; font-size: 14px; color: #6b7280;">Total Experience Points didapat dari misi dan tugas.</p>
          </div>
          <div style="background: #fff; border: 2px solid #e5e7eb; border-radius: 16px; padding: 20px;">
            <h3 style="font-size: 18px; margin: 0 0 16px 0; color: #374151;">Hasil Evaluasi</h3>
            <ul style="list-style: none; padding: 0; margin: 0; font-size: 16px; font-weight: 600; color: #4b5563;">
              <li style="margin-bottom: 8px; display: flex; justify-content: space-between;"><span>Nilai Pre-Test:</span> <span style="color: #059669;">${pretestText}</span></li>
              <li style="display: flex; justify-content: space-between;"><span>Nilai Post-Test:</span> <span style="color: #059669;">${posttestText}</span></li>
            </ul>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr; gap: 20px; margin-bottom: 30px;">
          <div style="background: #fff; border: 2px solid #e5e7eb; border-radius: 16px; padding: 20px;">
            <h3 style="font-size: 18px; margin: 0 0 16px 0; color: #374151;">Aktivitas Pembelajaran</h3>
            <ul style="list-style: none; padding: 0; margin: 0; font-size: 16px; font-weight: 600; color: #4b5563;">
              <li style="margin-bottom: 8px; display: flex; justify-content: space-between;"><span>Total Kuis Diselesaikan:</span> <span>${targetStudent.progress?.quizzesDone || 0} Kuis</span></li>
              <li style="display: flex; justify-content: space-between;"><span>Total Game Diselesaikan:</span> <span>${targetStudent.progress?.gamesDone || 0} Game</span></li>
            </ul>
          </div>
        </div>

        <div style="background: #fff; border: 2px solid #e5e7eb; border-radius: 16px; padding: 20px;">
           <h3 style="font-size: 18px; margin: 0 0 16px 0; color: #374151;">Koleksi Lencana</h3>
           <div style="display: flex; gap: 12px; flex-wrap: wrap;">
             ${
               (targetStudent.progress?.badges || [])
                 .map(
                   (b: string) => `
               <div style="background: #f3f4f6; padding: 8px 16px; border-radius: 999px; font-size: 24px; border: 1px solid #d1d5db;">
                 ${b}
               </div>
             `,
                 )
                 .join("") ||
               '<div style="font-size:14px; color:#9ca3af; font-style:italic;">Belum ada lencana</div>'
             }
           </div>
        </div>
        
        <div style="margin-top: 40px; text-align: center; color: #9ca3af; font-size: 14px;">
           Dicetak secara otomatis oleh sistem WEBSWAP.
        </div>
      </div>
    `;

    try {
      const el = document.getElementById("rapor-pdf");
      if (el) {
        const canvas = await html2canvas(el, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4",
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(
          `Rapor_WEBSWAP_${targetStudent.fullName.replace(/\s+/g, "_")}.pdf`,
        );
      }
    } catch (err) {
      console.error(err);
    }

    document.body.removeChild(container);
    setGenerating(false);
  };

  if (isGuru) {
    return (
      <div className="bg-white border-2 border-emerald-100 p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-xl">
            👤
          </div>
          <div>
            <div className="font-bold text-emerald-900">
              {targetStudent.fullName}
            </div>
            <div className="text-xs font-semibold text-emerald-600">
              Total: {targetStudent.progress?.xp || 0} XP
            </div>
          </div>
        </div>
        <button
          onClick={handleDownload}
          disabled={generating}
          className="bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white p-3 rounded-xl transition-colors shrink-0 disabled:opacity-50"
        >
          {generating ? (
            <Loader size={20} className="animate-spin" />
          ) : (
            <FileDown size={20} />
          )}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleDownload}
      disabled={generating}
      className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg border-b-4 border-indigo-800 active:translate-y-1 active:border-b-0 transition-transform flex items-center justify-center gap-2 disabled:opacity-75 disabled:active:translate-y-0 disabled:active:border-b-4"
    >
      {generating ? (
        <Loader size={24} className="animate-spin" />
      ) : (
        <FileDown size={24} />
      )}
      {generating ? "Menyiapkan Rapor..." : "Unduh PDF Rapor"}
    </button>
  );
}
