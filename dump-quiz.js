import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import fs from "fs";

const firebaseUrl = new URL('./firebase-applet-config.json', import.meta.url);
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseUrl, 'utf-8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function main() {
  const querySnapshot = await getDocs(collection(db, 'quiz_entries'));
  for (const docSnapshot of querySnapshot.docs) {
    console.log(docSnapshot.id, docSnapshot.data());
  }
  process.exit(0);
}

main();
