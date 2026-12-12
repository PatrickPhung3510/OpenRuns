import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

const firebaseConfig = { 
    apiKey: "AIzaSyAIH7_7Hbihg12dbulxYxLPyKIo-jDJN_Q",
    authDomain: "pickup-sports-finder.firebaseapp.com",
    databaseURL: "https://pickup-sports-finder-default-rtdb.firebaseio.com",
    projectId: "pickup-sports-finder",
    storageBucket: "pickup-sports-finder.firebasestorage.app",
    messagingSenderId: "658076308025",
    appId: "1:658076308025:web:8e8dd2f25b4f55e36ef3e8"
 };

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);