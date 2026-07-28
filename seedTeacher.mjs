import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import fs from "fs";

const configStr = fs.readFileSync("./firebase-applet-config.json", "utf-8");
const config = JSON.parse(configStr);
const app = initializeApp(config);
const db = getFirestore(app);

async function run() {
  await setDoc(doc(db, "students", "teacher-ainun"), {
    fullName: "Ibu Ainun",
    nickname: "Ibu Ainun",
    kelas: "Guru",
    password: "ainun123",
    email: "astriainun93@gmail.com",
    birthYear: "",
    avatar: "",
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
  console.log("Teacher seeded!");
  process.exit(0);
}
run();
