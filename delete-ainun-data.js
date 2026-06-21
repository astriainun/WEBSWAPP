import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import fs from "fs";

const firebaseUrl = new URL('./firebase-applet-config.json', import.meta.url);
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseUrl, 'utf-8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function deleteAinunData(cName) {
  const querySnapshot = await getDocs(collection(db, cName));
  for (const docSnapshot of querySnapshot.docs) {
    const data = docSnapshot.data();
    if (data.name?.toLowerCase().includes('ainun') || data.fullName?.toLowerCase().includes('ainun') || data.author?.toLowerCase().includes('ainun') || data.nickname?.toLowerCase().includes('ainun') || data.email?.toLowerCase().includes('ainun') || data.name?.toLowerCase().includes('aku')) {
      await deleteDoc(doc(db, cName, docSnapshot.id));
      console.log(`Deleted ${cName} ${docSnapshot.id}`);
    }
  }
}

async function main() {
  await deleteAinunData('quiz_entries');
  await deleteAinunData('posters');
  await deleteAinunData('threads');
  await deleteAinunData('group_chats');
  await deleteAinunData('refleksi');
  process.exit(0);
}

main();
