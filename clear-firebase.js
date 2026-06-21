import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import fs from "fs";

const firebaseUrl = new URL('./firebase-applet-config.json', import.meta.url);
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseUrl, 'utf-8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function clearCollection(path) {
  const querySnapshot = await getDocs(collection(db, path));
  for (const docSnapshot of querySnapshot.docs) {
    await deleteDoc(doc(db, path, docSnapshot.id));
    console.log(`Deleted ${path}/${docSnapshot.id}`);
  }
}

async function main() {
  await clearCollection('students');
  await clearCollection('quiz_entries');
  await clearCollection('posters');
  await clearCollection('threads');
  await clearCollection('group_chats');
  await clearCollection('refleksi');
  console.log("Database cleared.");
  process.exit(0);
}

main();
