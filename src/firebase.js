
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyCLhAZwQeApfjH0sH6kJGWHUVT1Nv45ENo",
  authDomain: "majdur-c1d42.firebaseapp.com",
  projectId: "majdur-c1d42",
  storageBucket: "majdur-c1d42.appspot.com",
  messagingSenderId: "136169525033",
  appId: "1:136169525033:web:9e00232221f95dcb56b138"
};
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage };
export const googleProvider = new GoogleAuthProvider();