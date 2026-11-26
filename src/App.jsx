import {useState} from 'react';
import {BrowserRouter, Routes, Route} from 'react-router';
import EditProfilePage from './pages/EditProfilePage.jsx';
import Navbar from "./components/Navbar.jsx";
import Footer from './components/Footer.jsx';
import HomePage  from "./pages/homepage.jsx";
import LoginPage from './pages/LoginPage.jsx';
import CreateGamePage from './pages/CreateGamePage.jsx';
import MyGamePage from './pages/MyGamePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import QueuePage from './pages/QueuePage.jsx';
import PeoplePage from './pages/PeoplePage.jsx';
import { PROFILE } from './data/profile.js';

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [profile, setProfile]= useState(PROFILE);
    const [joinRequests, setJoinRequests] = useState([]);
    function submitJoinRequest(gameId, note, listType) {
    const request = { id: crypto.randomUUID(),gameId,player: { ...profile },note,listType, status: 'pending',
    };
    setJoinRequests((current) => [...current, request]);
}
    function handleLoginSuccess() {
        setIsLoggedIn(true);
    }
    return (
        <BrowserRouter>
        <Navbar isLoggedIn={isLoggedIn}/>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/my-games" element={<MyGamePage />} />
            <Route path="/create-game" element={<CreateGamePage />} />
            <Route path="/profile" element={<ProfilePage profile={profile}/>} />
            <Route path="/profile/edit" element={<EditProfilePage profile={profile} onSave={setProfile}/>} />
            <Route path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess}/>} />
            <Route path="/queue/:gameId" element={<QueuePage joinRequests={joinRequests} onRequestJoin={submitJoinRequest}/>} />
            <Route path="/queue/:gameId/players" element={<PeoplePage />} />
        </Routes>
        <Footer />
        </BrowserRouter>
    );
}