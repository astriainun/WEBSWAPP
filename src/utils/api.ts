import {
  collection,
  doc,
  setDoc,
  getDocs,
  updateDoc,
  query,
  orderBy,
  arrayUnion,
  arrayRemove,
  onSnapshot,
  deleteDoc,
  addDoc,
} from "firebase/firestore";
import {
  db,
  handleFirestoreError,
  OperationType,
} from "../lib/firebase/firebase";
import { localStorage } from "../app/utils/storage";


// ─── Project & Posters types ──────────────────────────────────────────────────

export type Poster = {
  id: string;
  groupName: string;
  members: string[];
  imageData: string;
  uploadedBy: string;
  timestamp: number;
  likes: string[];
  comments: {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    text: string;
    timestamp: number;
  }[];
};

export async function uploadPosterData(
  poster: Omit<Poster, "id">,
): Promise<boolean> {
  try {
    const posterDoc = doc(collection(db, "posters"));
    await setDoc(posterDoc, { ...poster, id: posterDoc.id });
    return true;
  } catch (error) {
    console.error("uploadPosterData failed", error);
    return false;
  }
}

export async function fetchAllPosters(): Promise<Poster[]> {
  try {
    const q = query(collection(db, "posters"), orderBy("timestamp", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => doc.data() as Poster);
  } catch (error) {
    console.error("fetchAllPosters failed", error);
    return [];
  }
}

export async function togglePosterLike(
  posterId: string,
  userId: string,
  isLiked: boolean,
): Promise<void> {
  try {
    const posterDoc = doc(db, "posters", posterId);
    await updateDoc(posterDoc, {
      likes: isLiked ? arrayRemove(userId) : arrayUnion(userId),
    });
  } catch (error) {
    console.error("togglePosterLike failed", error);
  }
}

export async function addPosterComment(
  posterId: string,
  comment: any,
): Promise<void> {
  try {
    const posterDoc = doc(db, "posters", posterId);
    await updateDoc(posterDoc, {
      comments: arrayUnion(comment),
    });
  } catch (error) {
    console.error("addPosterComment failed", error);
  }
}

// ─── Student types ────────────────────────────────────────────────────────────

export type StudentProgress = {
  xp: number;
  level: number;
  stars: number;
  streak: number;
  badges: string[];
  quizzesDone: number;
  gamesDone: number;
  completedNodes?: string[];
  projectSteps?: { id: string; label: string; done: boolean }[];
  posterUploaded?: boolean;
  notifications?: any[];
  updatedAt?: string;
};

export type StudentRecord = {
  id: string;
  fullName: string;
  nickname: string;
  kelas: string;
  avatar: string;
  registeredAt: string;
  lastActive: string;
  progress: StudentProgress;
  password?: string;
  email?: string;
  birthYear?: string;
  friends?: string[];
  bio?: string;
  status?: string;
  avatarDecoration?: string;
  profileEffect?: string;
  profileCover?: string;
};

// ─── API helpers ──────────────────────────────────────────────────────────────

export async function registerStudent(params: {
  id: string;
  fullName: string;
  nickname: string;
  kelas: string;
  password?: string;
  email?: string;
  birthYear?: string;
  avatar?: string;
}): Promise<boolean> {
  try {
    const students = await fetchAllStudents();
    if (params.email && students.some((s) => s.email?.toLowerCase().trim() === params.email?.toLowerCase().trim())) {
      console.warn("Email already exists");
      throw new Error("Email sudah digunakan.");
    }
    const studentDoc = doc(db, "students", params.id);
    await setDoc(studentDoc, {
      fullName: params.fullName,
      nickname: params.nickname,
      kelas: params.kelas,
      password: params.password || "",
      email: params.email || "",
      birthYear: params.birthYear || "",
      avatar: params.avatar || "",
      registeredAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      progress: {
        xp: 0,
        level: 1,
        stars: 0,
        streak: 0,
        badges: [],
        quizzesDone: 0,
        gamesDone: 0,
      },
    });
    return true;
  } catch (error) {
    console.error("registerStudent failed", error);
    throw error;
  }
}

export async function loginStudent(
  email: string,
  password?: string,
): Promise<StudentRecord | null> {
  try {
    const students = await fetchAllStudents();
    const match = students.find(
      (s) =>
        s.email?.toLowerCase().trim() === email.toLowerCase().trim() &&
        s.password?.trim() === password?.trim(),
    );
    return match || null;
  } catch (error) {
    console.error("loginStudent failed", error);
    return null;
  }
}

export async function updatePassword(
  email: string,
  newPassword: string,
): Promise<boolean> {
  try {
    const students = await fetchAllStudents();
    const match = students.find(
      (s) => s.email?.toLowerCase().trim() === email.toLowerCase().trim(),
    );
    if (!match) return false;

    const studentDoc = doc(db, "students", match.id);
    await updateDoc(studentDoc, { password: newPassword });
    return true;
  } catch (error) {
    console.error("updatePassword failed", error);
    return false;
  }
}

export async function fetchAllStudents(): Promise<StudentRecord[]> {
  try {
    const q = query(
      collection(db, "students"),
      orderBy("registeredAt", "desc"),
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data() as StudentRecord;
      if (data.kelas === "Umum") {
        data.kelas = "V";
      }
      return { ...data, id: doc.id };
    });
  } catch (error) {
    console.error("fetchAllStudents failed", error);
    return [];
  }
}

export async function syncProgress(
  studentId: string,
  progress: Omit<StudentProgress, "updatedAt"> & { avatar?: string },
  studentProfile?: {
    fullName: string;
    nickname: string;
    kelas: string;
    registeredAt?: string;
    email?: string;
    password?: string;
    profileCover?: string;
    bio?: string;
    status?: string;
    avatarDecoration?: string;
    profileEffect?: string;
  },
): Promise<void> {
  try {
    const studentDoc = doc(db, "students", studentId);
    const progressWithDate = {
      ...progress,
      updatedAt: new Date().toISOString(),
    };

    const dataToSave = {
      progress: progressWithDate,
      avatar: progress.avatar || "",
      lastActive: new Date().toISOString(),
      ...(studentProfile
        ? {
            fullName: studentProfile.fullName,
            nickname: studentProfile.nickname,
            kelas: studentProfile.kelas,
            registeredAt:
              studentProfile.registeredAt || new Date().toISOString(),
            email: studentProfile.email || "",
            password: studentProfile.password || "",
            profileCover: studentProfile.profileCover || "",
          }
        : {}),
    };

    await setDoc(studentDoc, dataToSave, { merge: true });

    // Mirror to localStorage under "Profil Siswa WEBSWAP" to persist across instant reloads
    const rawLocal = localStorage.getItem("Profil Siswa WEBSWAP");
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal);
      parsed.progress = progressWithDate;
      parsed.avatar = progress.avatar || parsed.avatar || "";
      localStorage.setItem("Profil Siswa WEBSWAP", JSON.stringify(parsed));
    }
  } catch (error) {
    console.error("syncProgress failed", error);
  }
}

export async function logActivity(
  studentId: string,
  studentName: string,
  avatarUrl: string,
  action: string,
  targetDetails: string,
) {
  try {
    await addDoc(collection(db, "activities"), {
      userId: studentId,
      userName: studentName,
      userAvatar: avatarUrl || "",
      action,
      target: targetDetails,
      date: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Failed to log activity", err);
  }
}

export async function fetchAllActivities() {
  try {
    const q = query(collection(db, "activities"), orderBy("date", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.warn("Failed fetching activities", err);
    return [];
  }
}

export async function logProfileVisit(
  targetStudentId: string,
  visitorId: string,
  visitorName: string,
  visitorAvatar: string,
) {
  if (targetStudentId === visitorId) return; // don't count self visits
  try {
    const visitsRef = collection(db, `students/${targetStudentId}/visits`);
    await addDoc(visitsRef, {
      visitorId,
      visitorName,
      visitorAvatar: visitorAvatar || "",
      date: new Date().toISOString()
    });
  } catch (err) {
    console.error("Failed to log profile visit", err);
  }
}

export async function fetchProfileVisits(studentId: string) {
  try {
    const q = query(
      collection(db, `students/${studentId}/visits`),
      orderBy("date", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error("Failed fetching visits", err);
    return [];
  }
}

export async function saveQuizScore(
  studentId: string,
  score: {
    id: string;
    name: string;
    nickname?: string;
    kelas?: string;
    quizType: string;
    stars: number;
    total: number;
    mood?: string;
  },
): Promise<void> {
  try {
    const entryId =
      score.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const entryDoc = doc(db, "quiz_entries", entryId);
    await setDoc(entryDoc, {
      studentId,
      ...score,
      id: entryId,
      date: new Date().toISOString(),
    });

    logActivity(studentId, score.name, "", `Menyelesaikan ${score.quizType.toUpperCase()}`, `Mendapat skor ${score.stars}/${score.total}`);
  } catch (error) {
    console.error("saveQuizScore failed", error);
  }
}

export async function updateQuizScoreMood(
  entryId: string,
  mood: string,
): Promise<void> {
  try {
    const entryDoc = doc(db, "quiz_entries", entryId);
    await updateDoc(entryDoc, { mood });
  } catch (error) {
    console.error("updateQuizScoreMood failed", error);
  }
}

export async function updateLiveQuizScoreAPI(
  entryId: string,
  stars: number,
): Promise<void> {
  try {
    const entryDoc = doc(db, "quiz_entries", entryId);
    await updateDoc(entryDoc, { stars });
  } catch (error) {
    console.error("updateLiveQuizScoreAPI failed", error);
  }
}

export function subscribeToQuizEntries(
  callback: (entries: any[]) => void,
): () => void {
  const q = query(collection(db, "quiz_entries"), orderBy("date", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      callback(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    },
    (error) => {
      console.error("subscribeToQuizEntries failed", error);
    },
  );
}

export async function fetchAllQuizEntries(): Promise<any[]> {
  try {
    const q = query(collection(db, "quiz_entries"), orderBy("date", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, "quiz_entries");
    return [];
  }
}

export async function fetchAllThreads(): Promise<any[]> {
  try {
    const q = query(collection(db, "threads"), orderBy("date", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, "threads");
    return [];
  }
}

export function subscribeToThreads(
  callback: (threads: any[]) => void,
): () => void {
  const q = query(collection(db, "threads"), orderBy("date", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      callback(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    },
    (error) => {
      console.error("subscribeToThreads failed", error);
    },
  );
}

export async function saveThread(thread: any): Promise<void> {
  try {
    const threadDoc = doc(db, "threads", thread.id);
    await setDoc(threadDoc, thread);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, "threads/" + thread.id);
  }
}

// ─── Group Chat APIs ──────────────────────────────────────────────────────────

export type GroupChatMessage = {
  id: string;
  studentId: string;
  author: string;
  avatar: string;
  text: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  date: string;
};

export function subscribeToGroupChats(
  callback: (messages: GroupChatMessage[]) => void,
): () => void {
  const q = collection(db, "group_chats");
  return onSnapshot(
    q,
    (snapshot) => {
      const msgs = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() }) as GroupChatMessage,
      );
      msgs.sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
      );
      callback(msgs);
    },
    (error) => {
      console.error("subscribeToGroupChats failed", error);
    },
  );
}

export async function sendBroadcast(teacherName: string, message: string) {
  try {
    return await addDoc(collection(db, "broadcasts"), {
      teacherName,
      message,
      createdAt: new Date().toISOString(),
    });
  } catch (e) {
    console.error(e);
  }
}

export function subscribeToBroadcasts(callback: (bc: any) => void) {
  const q = query(collection(db, "broadcasts"), orderBy("createdAt", "asc"));
  let firstRun = true;
  return onSnapshot(q, (snapshot) => {
    snapshot.docChanges().forEach((change) => {
      if (change.type === "added" && !firstRun) {
        callback({ id: change.doc.id, ...change.doc.data() });
      }
    });
    firstRun = false;
  });
}

export async function sendGroupChatMessage(
  msg: Omit<GroupChatMessage, "id">,
): Promise<void> {
  try {
    const chatDoc = doc(collection(db, "group_chats"));
    await setDoc(chatDoc, { ...msg, id: chatDoc.id });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, "group_chats");
  }
}

export async function deleteGroupChatMessage(messageId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, "group_chats", messageId));
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.DELETE,
      `group_chats/${messageId}`,
    );
  }
}

// ─── Refleksi APIs ────────────────────────────────────────────────────────────

export type RefleksiMessage = {
  id: string;
  name: string;
  avatar: string;
  avatarBg: string;
  text: string; // Used for legacy fallback or combined text
  q1?: string; // Berkesan
  q2?: string; // Kesulitan
  q3?: string; // Memori
  q4?: string; // Pesan Ibu Ainun
  mood?: string; // wajah
  date: string;
  pinType: string;
  colorType: string;
};

export function subscribeToRefleksi(
  callback: (messages: RefleksiMessage[]) => void,
): () => void {
  const q = collection(db, "refleksi");
  return onSnapshot(
    q,
    (snapshot) => {
      const msgs = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() }) as RefleksiMessage,
      );
      msgs.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      );
      callback(msgs);
    },
    (error) => {
      console.error("subscribeToRefleksi failed", error);
    },
  );
}

export async function submitRefleksiMessage(
  msg: Omit<RefleksiMessage, "id">,
): Promise<void> {
  try {
    const rDoc = doc(collection(db, "refleksi"));
    await setDoc(rDoc, { ...msg, id: rDoc.id });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, "refleksi");
  }
}

export async function toggleFriend(
  currentStudentId: string,
  targetStudentId: string,
): Promise<string[]> {
  try {
    const studentDocRef = doc(db, "students", currentStudentId);
    const targetDocRef = doc(db, "students", targetStudentId);

    // First fetch current record to get existing friends
    const snap = await getDocs(query(collection(db, "students")));
    const match = snap.docs.find((d) => d.id === currentStudentId);
    if (!match) return [];

    const targetMatch = snap.docs.find((d) => d.id === targetStudentId);

    const data = match.data() as StudentRecord;
    const friends = data.friends || [];

    let newFriends = [];
    let isFollowing = false;
    if (friends.includes(targetStudentId)) {
      // Unfollow
      newFriends = friends.filter((id) => id !== targetStudentId);
    } else {
      // Follow
      newFriends = [...friends, targetStudentId];
      isFollowing = true;
    }

    await updateDoc(studentDocRef, { friends: newFriends });

    // Push notification to target user if followed
    if (isFollowing && targetMatch) {
      const targetData = targetMatch.data() as StudentRecord;
      const progress = targetData.progress || ({} as any);
      const notifications = progress.notifications || [];
      const newNotif = {
        id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        date: new Date().toISOString(),
        read: false,
        kind: "social",
        emoji: "👋",
        title: `${data.nickname} mulai mengikuti kamu!`,
        detail: "Saran: Ikuti balik temanmu ini untuk bertukar progres!",
      };
      await updateDoc(targetDocRef, {
        progress: {
          ...progress,
          notifications: [newNotif, ...notifications].slice(0, 100),
        },
      });
    }

    // Attempt local storage sync if the updated user is the currently logged in user
    const rawLocal = localStorage.getItem("Profil Siswa WEBSWAP");
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal);
      if (
        parsed.id === currentStudentId ||
        parsed.supabaseId === currentStudentId
      ) {
        parsed.friends = newFriends;
        localStorage.setItem("Profil Siswa WEBSWAP", JSON.stringify(parsed));
      }
    }

    return newFriends;
  } catch (error) {
    console.error("toggleFriend failed", error);
    return [];
  }
}
