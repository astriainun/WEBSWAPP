import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import fs from "fs";

const firebaseUrl = new URL('./firebase-applet-config.json', import.meta.url);
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseUrl, 'utf-8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function checkCollection(cName) {
  const querySnapshot = await getDocs(collection(db, cName));
  for (const docSnapshot of querySnapshot.docs) {
    const data = docSnapshot.data();
    console.log(cName, docSnapshot.id, data.name || data.fullName || data.author, data);
  }
}

async function main() {
  await checkCollection('students');
  await checkCollection('quiz_entries');
  await checkCollection('posters');
  await checkCollection('threads');
  await checkCollection('group_chats');
  await checkCollection('refleksi');
  process.exit(0);
}

main();
