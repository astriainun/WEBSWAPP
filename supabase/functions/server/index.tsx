import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-f0868ce1/health", (c) => {
  return c.json({ status: "ok" });
});

// ===== POSTER GALLERY ROUTES =====

// Get all posters (sorted by timestamp, newest first)
app.get("/make-server-f0868ce1/posters", async (c) => {
  try {
    const posters = await kv.getByPrefix("poster:");
    // Sort by timestamp descending
    const sorted = posters.sort((a, b) => b.timestamp - a.timestamp);
    return c.json({ success: true, posters: sorted });
  } catch (error) {
    console.log("Error fetching posters:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Upload new poster
app.post("/make-server-f0868ce1/posters", async (c) => {
  try {
    const body = await c.req.json();
    const { groupName, members, imageData, uploadedBy } = body;

    if (!groupName || !members || !imageData) {
      return c.json({ success: false, error: "Missing required fields: groupName, members, imageData" }, 400);
    }

    const posterId = `poster:${Date.now()}`;
    const poster = {
      id: posterId,
      groupName,
      members,
      imageData,
      uploadedBy,
      timestamp: Date.now(),
      likes: [],
      comments: [],
    };

    await kv.set(posterId, poster);
    console.log(`New poster uploaded by group: ${groupName}`);

    return c.json({ success: true, poster });
  } catch (error) {
    console.log("Error uploading poster:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Like a poster
app.post("/make-server-f0868ce1/posters/:id/like", async (c) => {
  try {
    const posterId = c.req.param("id");
    const body = await c.req.json();
    const { userId } = body;

    if (!userId) {
      return c.json({ success: false, error: "Missing userId" }, 400);
    }

    const poster = await kv.get(posterId);
    if (!poster) {
      return c.json({ success: false, error: "Poster not found" }, 404);
    }

    // Toggle like
    const likes = poster.likes || [];
    const idx = likes.indexOf(userId);
    if (idx > -1) {
      likes.splice(idx, 1); // Unlike
    } else {
      likes.push(userId); // Like
    }

    poster.likes = likes;
    await kv.set(posterId, poster);
    console.log(`Poster ${posterId} liked/unliked by ${userId}. Total likes: ${likes.length}`);

    return c.json({ success: true, likes: likes.length, isLiked: idx === -1 });
  } catch (error) {
    console.log("Error liking poster:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Add comment to poster
app.post("/make-server-f0868ce1/posters/:id/comment", async (c) => {
  try {
    const posterId = c.req.param("id");
    const body = await c.req.json();
    const { userId, userName, text, userAvatar } = body;

    if (!userId || !userName || !text) {
      return c.json({ success: false, error: "Missing required fields: userId, userName, text" }, 400);
    }

    const poster = await kv.get(posterId);
    if (!poster) {
      return c.json({ success: false, error: "Poster not found" }, 404);
    }

    const comment = {
      id: `comment:${Date.now()}`,
      userId,
      userName,
      userAvatar: userAvatar || "🧒",
      text,
      timestamp: Date.now(),
    };

    poster.comments = [...(poster.comments || []), comment];
    await kv.set(posterId, poster);
    console.log(`New comment on poster ${posterId} by ${userName}: ${text}`);

    return c.json({ success: true, comment });
  } catch (error) {
    console.log("Error adding comment:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get single poster details
app.get("/make-server-f0868ce1/posters/:id", async (c) => {
  try {
    const posterId = c.req.param("id");
    const poster = await kv.get(posterId);

    if (!poster) {
      return c.json({ success: false, error: "Poster not found" }, 404);
    }

    return c.json({ success: true, poster });
  } catch (error) {
    console.log("Error fetching poster:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ===== STUDENT ROUTES =====

// Register student (POST /students)
app.post("/make-server-f0868ce1/students", async (c) => {
  try {
    const body = await c.req.json();
    const { id, fullName, nickname, kelas, avatar } = body;

    if (!id || !fullName || !nickname) {
      return c.json({ success: false, error: "Missing required fields: id, fullName, nickname" }, 400);
    }

    const studentKey = `student:${id}`;
    const existing = await kv.get(studentKey);

    if (!existing) {
      const student = {
        id,
        fullName,
        nickname,
        kelas: kelas || "5 SD",
        avatar: avatar || "🐰",
        registeredAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
      };
      await kv.set(studentKey, student);
      console.log(`New student registered: ${nickname} (${id})`);
    } else {
      // Update avatar & lastActive if already registered
      await kv.set(studentKey, { ...existing, avatar: avatar || existing.avatar, lastActive: new Date().toISOString() });
    }

    // Initialize progress if not exists
    const progressKey = `progress:${id}`;
    const existingProgress = await kv.get(progressKey);
    if (!existingProgress) {
      await kv.set(progressKey, {
        studentId: id,
        xp: 0,
        level: 1,
        stars: 0,
        streak: 0,
        badges: [],
        quizzesDone: 0,
        gamesDone: 0,
        updatedAt: new Date().toISOString(),
      });
    }

    return c.json({ success: true, id });
  } catch (error) {
    console.log("Error registering student:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get all students with progress (GET /students)
app.get("/make-server-f0868ce1/students", async (c) => {
  try {
    const students = await kv.getByPrefix("student:");
    const progresses = await kv.getByPrefix("progress:");

    const progressMap: Record<string, any> = {};
    for (const p of progresses) {
      if (p.studentId) progressMap[p.studentId] = p;
    }

    const combined = students.map((s: any) => ({
      ...s,
      progress: progressMap[s.id] || { xp: 0, level: 1, stars: 0, streak: 0, badges: [], quizzesDone: 0, gamesDone: 0 },
    }));

    // Sort by XP descending
    combined.sort((a: any, b: any) => (b.progress?.xp || 0) - (a.progress?.xp || 0));

    console.log(`Fetched ${combined.length} students`);
    return c.json({ success: true, students: combined });
  } catch (error) {
    console.log("Error fetching students:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Update student progress (PUT /students/:id/progress)
app.put("/make-server-f0868ce1/students/:id/progress", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();

    const progressKey = `progress:${id}`;
    const studentKey = `student:${id}`;

    // Update lastActive & avatar on student record
    const student = await kv.get(studentKey);
    if (student) {
      await kv.set(studentKey, {
        ...student,
        lastActive: new Date().toISOString(),
        avatar: body.avatar || student.avatar,
      });
    }

    await kv.set(progressKey, {
      studentId: id,
      xp: body.xp || 0,
      level: body.level || 1,
      stars: body.stars || 0,
      streak: body.streak || 0,
      badges: body.badges || [],
      quizzesDone: body.quizzesDone || 0,
      gamesDone: body.gamesDone || 0,
      updatedAt: new Date().toISOString(),
    });

    console.log(`Progress updated for student ${id}: XP=${body.xp}, Level=${body.level}`);
    return c.json({ success: true });
  } catch (error) {
    console.log("Error updating progress:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get quiz scores for a student (POST /students/:id/quiz)
app.post("/make-server-f0868ce1/students/:id/quiz", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();

    const scoresKey = `scores:${id}`;
    const existing = (await kv.get(scoresKey)) || { studentId: id, entries: [] };
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      quizType: body.quizType,
      stars: body.stars,
      total: body.total,
      date: new Date().toISOString(),
    };
    existing.entries = [...(existing.entries || []), entry].slice(-50);
    await kv.set(scoresKey, existing);

    return c.json({ success: true, entry });
  } catch (error) {
    console.log("Error saving quiz score:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get all quiz scores (for class leaderboard) (GET /quiz-scores)
app.get("/make-server-f0868ce1/quiz-scores", async (c) => {
  try {
    const allScores = await kv.getByPrefix("scores:");
    const flat: any[] = [];
    for (const record of allScores) {
      for (const entry of (record.entries || [])) {
        flat.push({ ...entry, studentId: record.studentId });
      }
    }
    flat.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return c.json({ success: true, scores: flat });
  } catch (error) {
    console.log("Error fetching quiz scores:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);
