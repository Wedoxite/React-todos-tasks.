import {initializeApp} from 'firebase/app'
import{getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut} from 'firebase/auth'
import {addDoc, collection, getFirestore} from 'firebase/firestore'

const fireBaseConfig = {
  apiKey: import.meta.env.VITE_API_URL,
  authDomain : import.meta.env.VITE_AUTHDOMAIN,
  projectId : import.meta.env.VITE_PROJECTID,
  storageBucket : import.meta.env. VITE_STORAGEBUCKET,
  messagingSenderId : import.meta.env.VITE_MESSAGINSENDERID,
  appId : import.meta.env.VITE_APPID,
  measurementId : import.meta.env.VITE_MEASUREMENTID
  // apiKey: "AIzaSyBipqXwSEM-oGXd88bVK-4y_inQTnQTd2s",
  // authDomain: "todo-task-8951e.firebaseapp.com",
  // projectId: "todo-task-8951e",
  // storageBucket: "todo-task-8951e.firebasestorage.app",
  // messagingSenderId: "89333180314",
  // appId: "1:89333180314:web:196b12ae169a51fe78fc23",
  // measurementId: "G-EF1ZVFSJHJ"

}
const app = initializeApp(fireBaseConfig)
const auth = getAuth(app)
export const db = getFirestore(app)

async function loginWithEmailAndPassword(email,password) {
  try {
    await signInWithEmailAndPassword(auth,email,password)
  } catch (error) {
    console.log(error);
    
  }
}
async function registerWithEmailAndPassword(name,email,password) {
  try {
    const response = await createUserWithEmailAndPassword(auth,email,password)
    const user = response.user;
    await addDoc(collection(db,'Users'),{
      uid : user.uid,
      name,
      authProvider : 'local',
      email
    })
  } catch (error) {
    console.log(error);
    
  }
}

async function logout() {
  signOut(auth)
}

export {
   auth,
   loginWithEmailAndPassword,
   registerWithEmailAndPassword,
   logout
} 