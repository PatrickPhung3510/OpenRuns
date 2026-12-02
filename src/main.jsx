import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAIH7_7Hbihg12dbulxYxLPyKIo-jDJN_Q",
  authDomain: "pickup-sports-finder.firebaseapp.com",
  databaseURL: "https://pickup-sports-finder-default-rtdb.firebaseio.com",
  projectId: "pickup-sports-finder",
  storageBucket: "pickup-sports-finder.firebasestorage.app",
  messagingSenderId: "658076308025",
  appId: "1:658076308025:web:8e8dd2f25b4f55e36ef3e8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

document.title = 'Openruns | Pickup Sports Finder';

createRoot(document.getElementById('root')).render(
    <App />
)
