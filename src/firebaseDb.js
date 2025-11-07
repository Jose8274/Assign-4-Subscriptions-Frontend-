import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCTrUppoOemCUW4jcJZi9klBw4Li5neLiE",
  authDomain: "subscriptions-7ff2d.firebaseapp.com",
  projectId: "subscriptions-7ff2d",
  storageBucket: "subscriptions-7ff2d.firebasestorage.app",
  messagingSenderId: "656711899851",
  appId: "1:656711899851:web:6e575921d3cb1cbaf7594e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export default db;
