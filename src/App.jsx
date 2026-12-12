import {useState} from 'react';
import {BrowserRouter, Routes, Route, useParams} from 'react-router';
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
import { getDatabase, ref, set as firebaseSet } from 'firebase/database';

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [profile, setProfile]= useState(PROFILE);
    const [joinRequests, setJoinRequests] = useState([]);
    function submitJoinRequest(gameId, note, listType) {
        const request = { id: crypto.randomUUID(),gameId,player: { ...profile },note,listType, status: 'pending',};
        setJoinRequests((current) => [...current, request]);
    }
    function acceptJoinRequest(requestId) {
        setJoinRequests((current) =>current.map((request) =>request.id === requestId? { ...request, status: 'accepted' }: request));
    }
    function removeJoinRequest(requestId) {
        setJoinRequests((current) =>current.filter((request) => request.id !== requestId));
    }
    function handleLoginSuccess() {
        setIsLoggedIn(true);
    }
    return (
        <BrowserRouter>
        <Navbar isLoggedIn={isLoggedIn}/>
        <Routes>
            <Route path="/" element={<HomePage profile={profile} />} />
            <Route path="/my-games" element={<MyGamePage profile={profile} />} />
            <Route path="/create-game" element={<CreateGamePage />} />
            <Route path="/profile" element={<ProfilePage profile={profile}/>} />
            <Route path="/profile/edit" element={<EditProfilePage profile={profile} onSave={setProfile}/>} />
            <Route path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess}/>} />
            <Route path="/queue/:gameId" element={<QueuePage joinRequests={joinRequests} onRequestJoin={submitJoinRequest}/>} />
            <Route path="/queue/:gameId/players"element={<PeoplePage joinRequests={joinRequests} onAccept={acceptJoinRequest} onRemove={removeJoinRequest}/>}/>
            <Route path="/queue/:gameId/players/:requestId" element={<PlayerProfilePage joinRequests={joinRequests} />}/>
        </Routes>
        <Footer />
        </BrowserRouter>
    );
}
function PlayerProfilePage({ joinRequests }) {
  const { gameId, requestId } = useParams();
  const request = joinRequests.find((item) => item.gameId === gameId && item.id === requestId);
  if (!request) {
    return <main><h1>Player profile not found</h1></main>;
  }
  return <ProfilePage profile={request.player} readOnly />;
}