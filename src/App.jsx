import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import { onAuthStateChanged } from 'firebase/auth';
import { ref, onValue, set } from 'firebase/database';
import { auth, db } from './firebase.js';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/homepage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import CreateGamePage from './pages/CreateGamePage.jsx';
import MyGamePage from './pages/MyGamePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import EditProfilePage from './pages/EditProfilePage.jsx';
import QueuePage from './pages/QueuePage.jsx';
import PeoplePage from './pages/PeoplePage.jsx';
import PlayerProfilePage from './pages/PlayerProfilePage.jsx';
// import { getDatabase, ref, set as firebaseSet } from 'firebase/database';

const EMPTY_PROFILE = {
  name: '',
  avatarUrl: '',
  sports: [],
  socialTags: [],
  skillLevels: [],
};

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [joinRequests, setJoinRequests] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) {
      setProfile(EMPTY_PROFILE);
      return;
    }

    const uid = user.uid;
    const displayName = user.displayName || '';
    const profileRef = ref(db, `users/${uid}/profile`);

    const unsubscribe = onValue(profileRef, (snapshot) => {
      const saved = snapshot.val() || {};
      setProfile({
        ...EMPTY_PROFILE,
        name: displayName,
        ...saved,
        sports: saved.sports || [],
        socialTags: saved.socialTags || [],
        skillLevels: saved.skillLevels || [],
      });
    });

    return unsubscribe;
  }, [user]);

  function saveProfile(newProfile) {
    setProfile(newProfile);
    if (user) {
      set(ref(db, `users/${user.uid}/profile`), newProfile);
    }
  }

  function submitJoinRequest(gameId, note, listType) {
    const request = {
      id: crypto.randomUUID(),
      gameId,
      player: { ...profile },
      note,
      listType,
      status: 'pending',
    };
    setJoinRequests((current) => [...current, request]);
  }

  function acceptJoinRequest(requestId) {
    setJoinRequests((current) =>
      current.map((request) =>
        request.id === requestId ? { ...request, status: 'accepted' } : request
      )
    );
  }

  function removeJoinRequest(requestId) {
    setJoinRequests((current) =>
      current.filter((request) => request.id !== requestId)
    );
  }

  if (authLoading) {
    return <p>Loading...</p>;
  }

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={Boolean(user)} />
      <Routes>
        <Route path="/" element={<HomePage profile={profile} />} />
        <Route path="/my-games" element={<MyGamePage profile={profile} />} />
        <Route path="/create-game" element={<CreateGamePage />} />
        <Route path="/profile" element={<ProfilePage profile={profile} />} />
        <Route
          path="/profile/edit"
          element={<EditProfilePage profile={profile} onSave={saveProfile} />}
        />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/queue/:gameId"
          element={
            <QueuePage joinRequests={joinRequests} onRequestJoin={submitJoinRequest} />
          }
        />
        <Route
          path="/queue/:gameId/players"
          element={
            <PeoplePage
              joinRequests={joinRequests}
              onAccept={acceptJoinRequest}
              onRemove={removeJoinRequest}
            />
          }
        />
        <Route
          path="/queue/:gameId/players/:requestId"
          element={<PlayerProfilePage joinRequests={joinRequests} />}
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

