import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import fs from "fs";

const firebaseUrl = new URL('./firebase-applet-config.json', import.meta.url);
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseUrl, 'utf-8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function deleteAinun() {
  const querySnapshot = await getDocs(collection(db, 'students'));
  for (const docSnapshot of querySnapshot.docs) {
    const data = docSnapshot.data();
    if (data.fullName?.toLowerCase().includes('ainun') || data.nickname?.toLowerCase().includes('ainun') || data.email?.toLowerCase().includes('ainun') || data.fullName?.toLowerCase().includes('aku')) {
      await deleteDoc(doc(db, 'students', docSnapshot.id));
      console.log(`Deleted student ${docSnapshot.id}`);
    }
  }
  process.exit(0);
}

deleteAinun();
