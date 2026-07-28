import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useMemo,
} from "react";
import {
  syncProgress,
  registerStudent as registerStudentApi,
  saveQuizScore as saveQuizScoreApi,
  updateQuizScoreMood,
  updateLiveQuizScoreAPI,
  fetchAllQuizEntries,
  subscribeToQuizEntries,
  fetchAllThreads,
  subscribeToThreads,
  saveThread,
  subscribeToBroadcasts,
} from "../utils/api";
import { localStorage } from "./utils/storage";


export type TabId =
  | "pojok"
  | "asesmen"
  | "zona"
  | "kuis"
  | "diskusi"
  | "skor"
  | "siswa"
  | "profil"
  | "beranda"
  | "galeri"
  | "panduan"
  | "proyek"
  | "maskot"
  | "aktivitas"
  | "administrasi"
  | "pengaturan"
  | "reward"
  | "kelompok"
  | "modul-ajar-guru"
  | "rapor";

export type QuizType =
  | "pretest"
  | "kuis"
  | "posttest"
  | "login"
  | "tugas"
  | "game"
  | "baca";

export type Mood = "senang" | "sedih" | "marah" | "bingung" | "clueless";

export const MOODS: {
  id: Mood;
  emoji: string;
  label: string;
  color: string;
}[] = [
  {
    id: "senang",
    emoji: "",
    label: "Senang",
    color: "bg-emerald-100 text-emerald-700 border-emerald-300",
  },
  {
    id: "sedih",
    emoji: "",
    label: "Sedih",
    color: "bg-sky-100 text-sky-700 border-sky-300",
  },
  {
    id: "marah",
    emoji: "",
    label: "Marah",
    color: "bg-rose-100 text-rose-700 border-rose-300",
  },
  {
    id: "bingung",
    emoji: "",
    label: "Bingung",
    color: "bg-amber-100 text-amber-700 border-amber-300",
  },
  {
    id: "clueless",
    emoji: "",
    label: "Tidak Tahu",
    color: "bg-purple-100 text-purple-700 border-purple-300",
  },
];

export type Player = {
  id: string;
  name: string;
  avatar: string;
  score: number;
};

export type QuizEntry = {
  id: string;
  studentId?: string;
  name: string;
  nickname?: string;
  kelas?: string;
  quizType: QuizType;
  stars: number;
  total: number;
  date: string;
  mood?: Mood;
  attempts?: number;
};

export type EssayEntry = {
  id: string;
  studentId?: string;
  name: string;
  nickname?: string;
  kelas?: string;
  answers: Record<string, string>;
  date: string;
};

export type Student = {
  fullName: string;
  kelas: string;
  nickname: string;
  avatar?: string;
  avatarBg?: string;
  registeredAt: string;
  supabaseId?: string;
  email?: string;
  birthYear?: string;
  profileCover?: string;
  bio?: string;
  status?: string;
  avatarDecoration?: string;
  profileEffect?: string;
};

export type ProjectStep = { id: string; label: string; done: boolean };
export type ProjectMember = {
  name: string;
  avatar: string;
  role: string;
  color: string;
};

export type DiscussionReply = {
  id: string;
  author: string;
  avatar: string;
  text: string;
  date: string;
};
export type DiscussionThread = {
  id: string;
  author: string;
  avatar: string;
  title: string;
  text: string;
  date: string;
  likes: number;
  likedByMe?: boolean;
  tag?: string;
  replies: DiscussionReply[];
};

type Toast = { id: number; text: string; type: "success" | "info" | "error" };

export type NotifKind =
  | "score"
  | "xp"
  | "badge"
  | "activity"
  | "social"
  | "project";
export type Notification = {
  id: string;
  kind: NotifKind;
  title: string;
  detail?: string;
  emoji: string;
  date: string;
  read?: boolean;
};

const NOTIF_KEY = "Notifikasi WEBSWAP Kelas V SDN MEKARBIRU";
const STUDENT_KEY = "Profil Siswa WEBSWAP";

const CLASS_KEY = "Leaderboard Kelas V SDN MEKARBIRU";
const DISCUSSION_KEY = "Diskusi Kelas V SDN MEKARBIRU";

type Store = {
  tab: TabId;
  setTab: (t: TabId) => void;

  musicEnabled: boolean;
  setMusicEnabled: (v: boolean) => void;
  musicTrack: string;
  setMusicTrack: (track: string) => void;
  musicVolume: number;
  setMusicVolume: (v: number) => void;
  musicWidgetVisible: boolean;
  setMusicWidgetVisible: (v: boolean) => void;
  petEnabled: boolean;
  setPetEnabled: (v: boolean) => void;

  user: {
    name: string;
    avatar: string;
    avatarBg: string;
    xp: number;
    level: number;
    streak: number;
    badges: string[];
    trash: number;
  };
  addXP: (amount: number, reason?: string) => void;
  addBadge: (b: string) => void;

  leaderboard: Player[];

  projectSteps: ProjectStep[];
  toggleStep: (id: string) => void;
  projectMembers: ProjectMember[];
  posterUploaded: boolean;
  uploadPoster: () => void;

  toasts: Toast[];
  pushToast: (text: string, type?: "success" | "info" | "error") => void;

  classLeaderboard: QuizEntry[];
  submitQuizScore: (input: {
    id?: string;
    name: string;
    quizType: QuizType;
    stars: number;
    total: number;
    mood?: Mood;
    isLiveStart?: boolean;
  }) => string;
  updateLiveQuizScore: (id: string, stars: number) => void;
  setEntryMood: (id: string, mood: Mood) => void;
  clearClassLeaderboard: () => void;

  classEssays: EssayEntry[];
  submitEssay: (answers: Record<string, string>) => void;

  threads: DiscussionThread[];
  addThread: (input: {
    author: string;
    avatar: string;
    title: string;
    text: string;
    tag?: string;
  }) => void;
  addReply: (
    threadId: string,
    reply: { author: string; avatar: string; text: string },
  ) => void;
  toggleLike: (threadId: string) => void;
  readThreadReplies: Record<string, number>;
  markThreadAsRead: (threadId: string) => void;
  unreadDiscussionsCount: number;

  notifications: Notification[];
  pushNotif: (n: Omit<Notification, "id" | "date" | "read">) => void;
  markAllNotifRead: () => void;
  clearNotifs: () => void;

  student: Student | null;
  registerStudent: (input: {
    fullName: string;
    kelas: string;
    nickname: string;
  }) => void;
  loginLocalStudent: (record: any) => void;
  resetStudent: () => void;
  setAvatar: (avatar: string) => void;
  setAvatarBg: (avatarBg: string) => void;
  setProfileCover: (cover: string) => void;
  updateNickname: (nickname: string) => void;
  updateFullName: (fullName: string) => void;
  updateKelas: (kelas: string) => void;
  updateBio: (bio: string) => void;
  updateStatus: (status: string) => void;
  updateAvatarDecoration: (avatarDecoration: string) => void;
  updateProfileEffect: (profileEffect: string) => void;

  completedNodes: string[];
  markNodeCompleted: (id: string) => void;
};

const Ctx =
  (window as any).__WEBSWAP_STORE_CTX__ ||
  (() => {
    const c = createContext<Store | null>(null);
    (window as any).__WEBSWAP_STORE_CTX__ = c;
    return c;
  })();

const SEED_THREADS: DiscussionThread[] = [];

export function StoreProvider({ children }: { children: ReactNode }) {
  const existing = useContext(Ctx);
  if (existing) return <>{children}</>;
  return <StoreProviderInner>{children}</StoreProviderInner>;
}

function StoreProviderInner({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<TabId>("beranda");
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [musicTrack, setMusicTrack] = useState(
    "https://drive.google.com/uc?export=download&id=14Ie25JxPyuaKDt0GOjzCKDgQWbLlrcQF&confirm=t",
  );
  const [musicVolume, setMusicVolume] = useState(0.4);
  const [musicWidgetVisible, setMusicWidgetVisible] = useState(true);
  const [petEnabled, setPetEnabled] = useState(true);
  const progressSyncTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [user, setUser] = useState<{
    name: string;
    avatar: string;
    avatarBg: string;
    xp: number;
    level: number;
    streak: number;
    badges: string[];
    trash: number;
  }>(() => {
    let progress = {
      name: "Kids",
      avatar: "",
      avatarBg: "nature",
      xp: 0,
      level: 1,
      streak: 0,
      badges: [] as string[],
      trash: 0,
    };
    try {
      const raw =
        typeof window !== "undefined"
          ? localStorage.getItem(STUDENT_KEY)
          : null;
      if (raw) {
        const s = JSON.parse(raw);
        if (s.progress) {
          progress = {
            name: s.nickname || "Kids",
            avatar: s.avatar || "",
            avatarBg: s.avatarBg || "nature",
            xp: s.progress.xp || 0,
            level: s.progress.level || 1,
            streak: s.progress.streak || 0,
            badges: s.progress.badges || [],
            trash: s.progress.gamesDone || 0,
          };
        } else {
          progress.name = s.nickname || "Kids";
          if (s.avatar) progress.avatar = s.avatar;
          if (s.avatarBg) progress.avatarBg = s.avatarBg;
        }
      }
    } catch {}
    return progress;
  });
  const [leaderboard, setLeaderboard] = useState<Player[]>([]);
  const [projectSteps, setProjectSteps] = useState<ProjectStep[]>([
    { id: "tema", label: "Tentukan tema sampah", done: false },
    { id: "riset", label: "Riset & kumpulkan data", done: false },
    { id: "sketsa", label: "Sketsa kasar poster", done: false },
    { id: "warna", label: "Pewarnaan & finishing", done: false },
    { id: "upload", label: "Unggah hasil akhir", done: false },
    { id: "presentasi", label: "Presentasi ke kelas", done: false },
  ]);
  const [posterUploaded, setPosterUploaded] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const [classLeaderboard, setClassLeaderboard] = useState<QuizEntry[]>(() => {
    try {
      const raw =
        typeof window !== "undefined" ? localStorage.getItem(CLASS_KEY) : null;
      const parsed = raw ? (JSON.parse(raw) as QuizEntry[]) : [];
      return parsed.map((p) => {
        const mapped = { ...p, quizType: (p as any).quizType ?? "kuis" };
        if (mapped.kelas === "Umum") mapped.kelas = "V";
        return mapped;
      });
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CLASS_KEY, JSON.stringify(classLeaderboard));
    } catch {}
  }, [classLeaderboard]);

  const [classEssays, setClassEssays] = useState<EssayEntry[]>(() => {
    try {
      const raw =
        typeof window !== "undefined"
          ? localStorage.getItem("webswap_essays")
          : null;
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("webswap_essays", JSON.stringify(classEssays));
    } catch {}
  }, [classEssays]);

  const [threads, setThreads] = useState<DiscussionThread[]>(() => {
    try {
      const raw =
        typeof window !== "undefined"
          ? localStorage.getItem(DISCUSSION_KEY)
          : null;
      const parsed = raw ? (JSON.parse(raw) as DiscussionThread[]) : null;
      return parsed && parsed.length ? parsed : SEED_THREADS;
    } catch {
      return SEED_THREADS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(DISCUSSION_KEY, JSON.stringify(threads));
    } catch {}
  }, [threads]);

  const [readThreadReplies, setReadThreadReplies] = useState<
    Record<string, number>
  >(() => {
    try {
      const raw =
        typeof window !== "undefined"
          ? localStorage.getItem("WEBSWAP_READ_THREADS")
          : null;
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const markThreadAsRead = useCallback(
    (threadId: string) => {
      setReadThreadReplies((prev) => {
        const found = threads.find((t) => t.id === threadId);
        const replyCount = found ? found.replies.length : 0;
        const updated = { ...prev, [threadId]: replyCount };
        try {
          localStorage.setItem("WEBSWAP_READ_THREADS", JSON.stringify(updated));
        } catch {}
        return updated;
      });
    },
    [threads],
  );

  const unreadDiscussionsCount = useMemo(() => {
    let count = 0;
    for (const t of threads) {
      const readCount = readThreadReplies[t.id];
      if (readCount === undefined) {
        count += 1 + t.replies.length;
      } else if (readCount < t.replies.length) {
        count += t.replies.length - readCount;
      }
    }
    return count;
  }, [threads, readThreadReplies]);

  useEffect(() => {
    const unsubscribeThreads = subscribeToThreads((data) => {
      setThreads(data as DiscussionThread[]);
    });
    const unsubscribeQuizzes = subscribeToQuizEntries((data) => {
      setClassLeaderboard(
        data.map(
          (p) =>
            ({ ...p, quizType: (p as any).quizType ?? "kuis" }) as QuizEntry,
        ),
      );
    });
    return () => {
      unsubscribeThreads();
      unsubscribeQuizzes();
    };
  }, []);

  const projectMembers: ProjectMember[] = [
    {
      name: "Kids",
      avatar:
        "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Frog/3D/frog_3d.png",
      role: "Ketua",
      color: "from-yellow-300 to-orange-400",
    },
    {
      name: "Aisyah",
      avatar:
        "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Cat%20face/3D/cat_face_3d.png",
      role: "Ilustrator",
      color: "from-orange-300 to-rose-400",
    },
    {
      name: "Bima",
      avatar:
        "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tiger%20face/3D/tiger_face_3d.png",
      role: "Penulis",
      color: "from-slate-200 to-slate-400",
    },
    {
      name: "Dito",
      avatar:
        "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Dog%20face/3D/dog_face_3d.png",
      role: "Warna",
      color: "from-lime-300 to-emerald-500",
    },
    {
      name: "Sari",
      avatar:
        "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Fox/3D/fox_3d.png",
      role: "Riset",
      color: "from-sky-300 to-blue-500",
    },
  ];

  const [student, setStudent] = useState<Student | null>(() => {
    try {
      const raw =
        typeof window !== "undefined"
          ? localStorage.getItem(STUDENT_KEY)
          : null;
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Student;
      if (parsed.kelas === "Umum") parsed.kelas = "V";
      return parsed;
    } catch {
      return null;
    }
  });

  const [completedNodes, setCompletedNodes] = useState<string[]>(() => {
    try {
      const raw =
        typeof window !== "undefined"
          ? localStorage.getItem("WEBSWAP_COMPLETED_NODES")
          : null;
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "WEBSWAP_COMPLETED_NODES",
        JSON.stringify(completedNodes),
      );
    } catch {}
  }, [completedNodes]);

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    try {
      const raw =
        typeof window !== "undefined" ? localStorage.getItem(NOTIF_KEY) : null;
      return raw ? (JSON.parse(raw) as Notification[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        NOTIF_KEY,
        JSON.stringify(notifications.slice(0, 100)),
      );
    } catch {}
  }, [notifications]);

  const markNodeCompleted = useCallback((id: string) => {
    setCompletedNodes((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  useEffect(() => {
    try {
      if (student) localStorage.setItem(STUDENT_KEY, JSON.stringify(student));
      else localStorage.removeItem(STUDENT_KEY);
    } catch {}
    if (student) {
      setUser((u) => ({
        ...u,
        avatar: student.avatar || u.avatar,
        avatarBg: student.avatarBg || u.avatarBg || "nature",
      }));
    }
  }, [student]);

  const setAvatar = useCallback((avatar: string) => {
    setUser((u) => ({ ...u, avatar }));
    setStudent((s) => (s ? { ...s, avatar } : s));
  }, []);

  const setAvatarBg = useCallback((avatarBg: string) => {
    setUser((u) => ({ ...u, avatarBg }));
    setStudent((s) => (s ? { ...s, avatarBg } : s));
  }, []);

  const setProfileCover = useCallback((profileCover: string) => {
    setStudent((s) => (s ? { ...s, profileCover } : s));
  }, []);

  const updateNickname = useCallback((nickname: string) => {
    setUser((u) => ({ ...u, name: nickname }));
    setStudent((s) => (s ? { ...s, nickname } : s));
  }, []);

  const updateFullName = useCallback((fullName: string) => {
    setStudent((s) => (s ? { ...s, fullName } : s));
  }, []);

  const updateKelas = useCallback((kelas: string) => {
    setStudent((s) => (s ? { ...s, kelas } : s));
  }, []);

  const updateBio = useCallback((bio: string) => {
    setStudent((s) => (s ? { ...s, bio } : s));
  }, []);
  const updateStatus = useCallback((status: string) => {
    setStudent((s) => (s ? { ...s, status } : s));
  }, []);
  const updateAvatarDecoration = useCallback((avatarDecoration: string) => {
    setStudent((s) => (s ? { ...s, avatarDecoration } : s));
  }, []);
  const updateProfileEffect = useCallback((profileEffect: string) => {
    setStudent((s) => (s ? { ...s, profileEffect } : s));
  }, []);

  // Auto-register existing students who don't have a supabaseId yet
  useEffect(() => {
    if (student && !student.supabaseId) {
      const newId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const updated = { ...student, supabaseId: newId };
      setStudent(updated);
      localStorage.setItem(STUDENT_KEY, JSON.stringify(updated));
      registerStudentApi({
        id: newId,
        fullName: student.fullName,
        nickname: student.nickname,
        kelas: student.kelas,
        avatar: student.avatar || "",
      }).catch(err => console.error("Auto-register failed", err));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced progress sync to Supabase whenever XP/level/badges change (with profile healing)
  useEffect(() => {
    if (!student?.supabaseId) return;
    if (progressSyncTimer.current) clearTimeout(progressSyncTimer.current);
    progressSyncTimer.current = setTimeout(() => {
      const rawAvatar = user.avatar || student.avatar || "";
      const cleanAvatar = rawAvatar.split("|")[0];
      const avatarValue = `${cleanAvatar}|${user.avatarBg || student.avatarBg || "nature"}`;
      syncProgress(
        student.supabaseId!,
        {
          completedNodes,
          projectSteps,
          posterUploaded,
          notifications,
          xp: user.xp,
          level: user.level,
          streak: user.streak,
          badges: user.badges,
          avatar: avatarValue,
          stars: classLeaderboard
            .filter(
              (e) =>
                e.nickname === student.nickname || e.name === student.fullName,
            )
            .reduce((acc, e) => acc + e.stars, 0),
          quizzesDone: classLeaderboard.filter(
            (e) =>
              e.nickname === student.nickname || e.name === student.fullName,
          ).length,
          gamesDone: user.trash,
        },
        {
          fullName: student.fullName,
          nickname: student.nickname,
          kelas: student.kelas,
          registeredAt: student.registeredAt,
          email: student.email,
          password: (student as any).password,
          profileCover: student.profileCover || "",
          bio: student.bio || "",
          status: student.status || "",
          avatarDecoration: student.avatarDecoration || "",
          profileEffect: student.profileEffect || "",
        },
      );
    }, 4000);
    return () => {
      if (progressSyncTimer.current) clearTimeout(progressSyncTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    user.xp,
    user.level,
    user.streak,
    user.badges,
    user.avatar,
    user.avatarBg,
    user.trash,
    completedNodes,
    projectSteps,
    posterUploaded,
    notifications,
    student?.nickname,
    student?.fullName,
    student?.kelas,
    student?.avatarBg,
    student?.profileCover,
    student?.bio,
    student?.status,
    student?.avatarDecoration,
    student?.profileEffect,
  ]);

  const registerStudent = useCallback(
    ({
      fullName,
      kelas,
      nickname,
      email,
      birthYear,
    }: {
      fullName: string;
      kelas: string;
      nickname: string;
      email?: string;
      birthYear?: string;
    }) => {
      const s: Student = {
        fullName: fullName.trim(),
        kelas: kelas.trim(),
        nickname: nickname.trim(),
        registeredAt: new Date().toISOString(),
        email,
        birthYear,
      };
      setStudent(s);
      setUser((u) => ({ ...u, name: s.nickname }));
      const entryId =
        Date.now().toString() + "-" + Math.random().toString(36).substr(2, 5);
      const entry: QuizEntry = {
        id: entryId,
        studentId: "anonymous",
        name: s.nickname || s.fullName,
        nickname: s.nickname,
        kelas: s.kelas,
        quizType: "login",
        stars: 0,
        total: 0,
        attempts: 1,
        date: new Date().toISOString(),
      };
      setClassLeaderboard((arr) => [...arr, entry]);
      saveQuizScoreApi("anonymous", entry);
    },
    [],
  );

  const loginLocalStudent = useCallback((record: any) => {
    const s: Student = {
      fullName: record.fullName,
      kelas: record.kelas === "Umum" ? "V" : record.kelas,
      nickname: record.nickname,
      avatar: record.avatar,
      registeredAt: record.registeredAt,
      supabaseId: record.id,
    };
    setStudent(s);
    const entryId =
      Date.now().toString() + "-" + Math.random().toString(36).substr(2, 5);
    const entry: QuizEntry = {
      id: entryId,
      studentId: s.supabaseId || "anonymous",
      name: s.nickname || s.fullName,
      nickname: s.nickname,
      kelas: s.kelas,
      quizType: "login",
      stars: 0,
      total: 0,
      attempts: 1,
      date: new Date().toISOString(),
    };
    setClassLeaderboard((arr) => [...arr, entry]);
    saveQuizScoreApi(s.supabaseId || "anonymous", entry);
    if (record.progress) {
      setUser((u) => ({
        ...u,
        name: s.nickname,
        xp: record.progress.xp || 0,
        level: record.progress.level || 1,
        streak: record.progress.streak || 0,
        badges: record.progress.badges || [],
        trash: record.progress.gamesDone || 0,
      }));
      if (record.progress.completedNodes) {
        setCompletedNodes(record.progress.completedNodes);
      }
      if (record.progress.projectSteps) {
        setProjectSteps(record.progress.projectSteps);
      }
      if (typeof record.progress.posterUploaded === "boolean") {
        setPosterUploaded(record.progress.posterUploaded);
      }
      if (record.progress.notifications) {
        setNotifications(record.progress.notifications);
      }
    } else {
      setUser((u) => ({ ...u, name: s.nickname }));
    }
  }, []);

  const resetStudent = useCallback(() => {
    setStudent(null);
    localStorage.removeItem(STUDENT_KEY);
    setTimeout(() => window.location.reload(), 100);
  }, []);

  const pushNotif = useCallback(
    (n: Omit<Notification, "id" | "date" | "read">) => {
      const item: Notification = {
        id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        date: new Date().toISOString(),
        read: false,
        ...n,
      };
      setNotifications((arr) => [item, ...arr].slice(0, 100));
    },
    [],
  );

  const markAllNotifRead = useCallback(() => {
    setNotifications((arr) => arr.map((n) => ({ ...n, read: true })));
  }, []);

  const clearNotifs = useCallback(() => {
    setNotifications([]);
  }, []);

  const pushToast = useCallback(
    (text: string, type: "success" | "info" | "error" = "success") => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t, { id, text, type }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
    },
    [],
  );

  useEffect(() => {
    if (!student || student.kelas === "Guru") return;
    const unsub = subscribeToBroadcasts((bc: any) => {
      pushToast(`📢 ${bc.teacherName}: ${bc.message}`, "info");
    });
    return () => unsub();
  }, [pushToast, student?.kelas, student?.supabaseId]);

  const addXP = useCallback(
    (amount: number, reason?: string) => {
      setUser((u) => {
        const xp = u.xp + amount;
        const level = Math.max(1, Math.floor(xp / 350));
        return { ...u, xp, level };
      });
      setLeaderboard((lb) =>
        lb
          .map((p) => (p.id === "kids" ? { ...p, score: p.score + amount } : p))
          .sort((a, b) => b.score - a.score),
      );
      if (amount > 0) {
        pushToast(`+${amount} XP${reason ? ` · ${reason}` : ""}`);
        pushNotif({
          kind: "xp",
          emoji: "",
          title: `+${amount} XP didapat!`,
          detail: reason
            ? `Dari: ${reason}. Lanjut semangat ya! `
            : "Lanjut semangat ya!",
        });
      }
    },
    [pushToast, pushNotif],
  );

  const addBadge = useCallback(
    (b: string) => {
      let added = false;
      setUser((u) => {
        if (u.badges.includes(b)) return u;
        added = true;
        return { ...u, badges: [...u.badges, b] };
      });
      if (added) {
        pushToast(`Lencana baru ${b}!`, "info");
        pushNotif({
          kind: "badge",
          emoji: b,
          title: `Lencana baru ${b}!`,
          detail: "Keren! Pajang kebanggaanmu di profil ",
        });
      }
    },
    [pushToast, pushNotif],
  );

  const toggleStep = useCallback(
    (id: string) => {
      let becameDone = false;
      setProjectSteps((s) =>
        s.map((step) => {
          if (step.id === id) {
            becameDone = !step.done;
            return { ...step, done: !step.done };
          }
          return step;
        }),
      );
      if (becameDone) {
        addXP(20, "Langkah proyek selesai");
        pushNotif({
          kind: "project",
          emoji: "",
          title: "Langkah proyek selesai!",
          detail: "Tim Hijau makin dekat ke garis finish ",
        });
      }
    },
    [addXP, pushNotif],
  );

  const uploadPoster = useCallback(() => {
    setPosterUploaded(true);
    setProjectSteps((s) =>
      s.map((st) => (st.id === "upload" ? { ...st, done: true } : st)),
    );
    addXP(100, "Poster diunggah!");
    addBadge("");
    pushNotif({
      kind: "project",
      emoji: "",
      title: "Poster berhasil diunggah!",
      detail: "Hasil karya tim sudah masuk. Siap presentasi ke kelas ",
    });
  }, [addXP, addBadge, pushNotif]);

  const submitQuizScore = useCallback(
    ({
      id,
      name,
      quizType,
      stars,
      total,
      mood,
      isLiveStart,
    }: {
      id?: string;
      name: string;
      quizType: QuizType;
      stars: number;
      total: number;
      mood?: Mood;
      isLiveStart?: boolean;
    }) => {
      const entryId =
        id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      if (!id) {
        const entry: QuizEntry = {
          id: entryId,
          studentId: student?.supabaseId || "anonymous",
          name: name.trim(),
          nickname: student?.nickname,
          kelas: student?.kelas,
          quizType,
          stars,
          total,
          date: new Date().toISOString(),
          mood,
        };
        setClassLeaderboard((arr) => [...arr, entry]);
        saveQuizScoreApi(student?.supabaseId || "anonymous", entry);
      } else {
        // it already exists, meaning we are just updating its final stars and firing notification
        updateLiveQuizScoreAPI(entryId, stars);
      }

      if (isLiveStart) return entryId;
      const labels: Partial<Record<QuizType, string>> = {
        pretest: "Soal Awal (Pretest)",
        kuis: "Eco Quiz",
        posttest: "Soal Akhir (Posttest)",
      };
      const emojis: Partial<Record<QuizType, string>> = {
        pretest: "⭐",
        kuis: "🚀",
        posttest: "🎯",
      };
      pushToast(
        `Skor ${name} (${labels[quizType] || quizType}) tersimpan: ${stars}/${total} `,
        "success",
      );
      const pct = Math.round((stars / total) * 100);
      const cheer =
        stars === total
          ? "SEMPURNA! "
          : stars >= 15
            ? "Keren banget! "
            : stars >= 10
              ? "Bagus, terus belajar! "
              : "Tetap semangat ya! ";
      pushNotif({
        kind: "score",
        emoji: emojis[quizType] || "⭐",
        title: `${labels[quizType] || quizType} selesai · ${stars}/${total} `,
        detail: `${name} mendapat ${stars} bintang (${pct}%). ${cheer}`,
      });
      return entryId;
    },
    [pushToast, pushNotif, student],
  );

  const updateLiveQuizScore = useCallback((id: string, stars: number) => {
    setClassLeaderboard((arr) =>
      arr.map((e) => (e.id === id ? { ...e, stars } : e)),
    );
    updateLiveQuizScoreAPI(id, stars);
  }, []);

  const setEntryMood = useCallback((id: string, mood: Mood) => {
    setClassLeaderboard((arr) =>
      arr.map((e) => (e.id === id ? { ...e, mood } : e)),
    );
    updateQuizScoreMood(id, mood);
  }, []);

  const clearClassLeaderboard = useCallback(() => {
    setClassLeaderboard([]);
    pushToast("Leaderboard kelas dikosongkan", "info");
  }, [pushToast]);

  const submitEssay = useCallback(
    (answers: Record<string, string>) => {
      const entryId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const entry: EssayEntry = {
        id: entryId,
        studentId: student?.supabaseId || "anonymous",
        name: student?.fullName || "Anonim",
        nickname: student?.nickname,
        kelas: student?.kelas,
        answers,
        date: new Date().toISOString(),
      };
      setClassEssays((arr) => [entry, ...arr]);
      pushToast("Jawaban eco essay berhasil disimpan!", "success");
      pushNotif({
        kind: "activity",
        emoji: "📝",
        title: "Eco Esai Selesai",
        detail: "Kamu telah mengumpulkan jawaban.",
      });
    },
    [student, pushToast, pushNotif],
  );

  const addThread = useCallback(
    ({
      author,
      avatar,
      title,
      text,
      tag,
    }: {
      author: string;
      avatar: string;
      title: string;
      text: string;
      tag?: string;
    }) => {
      const t: DiscussionThread = {
        id: `t-${Date.now()}`,
        author,
        avatar,
        title,
        text,
        tag,
        date: new Date().toISOString(),
        likes: 0,
        replies: [],
      };
      setThreads((arr) => [t, ...arr]);
      saveThread(t);
      pushToast("Diskusi baru dibuat", "info");
      pushNotif({
        kind: "social",
        emoji: "",
        title: `${author} memulai diskusi baru`,
        detail: title,
      });
    },
    [pushToast, pushNotif],
  );

  const addReply = useCallback(
    (
      threadId: string,
      reply: { author: string; avatar: string; text: string },
    ) => {
      let threadTitle = "";
      let updatedThread: any = null;
      setThreads((arr) =>
        arr.map((t) => {
          if (t.id !== threadId) return t;
          threadTitle = t.title;
          updatedThread = {
            ...t,
            replies: [
              ...t.replies,
              {
                id: `r-${Date.now()}`,
                ...reply,
                date: new Date().toISOString(),
              },
            ],
          };
          return updatedThread;
        }),
      );
      if (updatedThread) {
        saveThread(updatedThread);
      }
      pushNotif({
        kind: "social",
        emoji: "↩",
        title: `Balasan baru dari ${reply.author}`,
        detail: `Pada diskusi: ${threadTitle}`,
      });
    },
    [pushNotif],
  );

  const toggleLike = useCallback(
    (threadId: string) => {
      let liked = false;
      let threadTitle = "";
      let updatedThread: any = null;
      setThreads((arr) =>
        arr.map((t) => {
          if (t.id !== threadId) return t;
          liked = !t.likedByMe;
          threadTitle = t.title;
          updatedThread = {
            ...t,
            likes: t.likes + (t.likedByMe ? -1 : 1),
            likedByMe: !t.likedByMe,
          };
          return updatedThread;
        }),
      );
      if (updatedThread) {
        saveThread(updatedThread);
      }
      if (liked)
        pushNotif({
          kind: "social",
          emoji: "",
          title: "Kamu menyukai sebuah diskusi",
          detail: threadTitle,
        });
    },
    [pushNotif],
  );

  return (
    <Ctx.Provider
      value={{
        tab,
        setTab,
        musicEnabled,
        setMusicEnabled,
        musicTrack,
        setMusicTrack,
        musicVolume,
        setMusicVolume,
        musicWidgetVisible,
        setMusicWidgetVisible,
        petEnabled,
        setPetEnabled,
        user,
        addXP,
        addBadge,
        leaderboard: leaderboard.map((p) =>
          p.id === "kids"
            ? {
                ...p,
                name: `${user.name} (kamu)`,
                avatar:
                  user.avatar ||
                  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Frog/3D/frog_3d.png",
              }
            : p,
        ),
        projectSteps,
        toggleStep,
        projectMembers: projectMembers.map((p) =>
          p.name === "Kids" || p.name === user.name
            ? {
                ...p,
                name: user.name || "Kids",
                avatar:
                  user.avatar ||
                  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Frog/3D/frog_3d.png",
              }
            : p,
        ),
        posterUploaded,
        uploadPoster,
        toasts,
        pushToast,
        classLeaderboard,
        submitQuizScore,
        updateLiveQuizScore,
        setEntryMood,
        clearClassLeaderboard,
        classEssays,
        submitEssay,
        threads,
        addThread,
        addReply,
        toggleLike,
        readThreadReplies,
        markThreadAsRead,
        unreadDiscussionsCount,
        notifications,
        pushNotif,
        markAllNotifRead,
        clearNotifs,
        student,
        registerStudent,
        loginLocalStudent,
        resetStudent,
        setAvatar,
        setAvatarBg,
        setProfileCover,
        updateNickname,
        updateFullName,
        updateKelas,
        updateBio,
        updateStatus,
        updateAvatarDecoration,
        updateProfileEffect,
        completedNodes,
        markNodeCompleted,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx as Store;
}
