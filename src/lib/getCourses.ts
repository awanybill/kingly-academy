import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";


export async function getCourses() {

  const coursesCollection = collection(db, "courses");

  const snapshot = await getDocs(coursesCollection);


  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

}