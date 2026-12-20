import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { onAuthStateChanged, updateProfile } from 'firebase/auth';
import { ref, onValue, set, get, update, remove, query, orderByChild, equalTo } from 'firebase/database';
import { auth, db } from './firebase.js';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import CreateGamePage from './pages/CreateGamePage.jsx';
import MyGamePage from './pages/MyGamePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import EditProfilePage from './pages/EditProfilePage.jsx';
import QueuePage from './pages/QueuePage.jsx';
import PeoplePage from './pages/PeoplePage.jsx';
import PlayerProfilePage from './pages/PlayerProfilePage.jsx';
import RequireLogin from './components/RequireLogin.jsx';

const EMPTY_PROFILE = {
  name: '',
  avatarUrl: '',
  zipcode: '',
  sports: [],
  socialTags: [],
  skillLevels: [],
};

function normalizeGame(id, raw) {
  const start = new Date(`${raw.date}T${raw.time || '00:00'}`);

  const savedRequests = raw.requests || {};
  const requests = Object.keys(savedRequests).map((requestId) => ({
    ...savedRequests[requestId],
    id: requestId,
    gameId: id,
  }));
  const acceptedPlayers = requests.filter(
    (request) => request.status === 'accepted' && request.listType === 'queue'
  ).length;
  const players = (raw.players || 0) + acceptedPlayers;

  let status = 'open';
  if (start < new Date()) {
    status = 'closed';
  } else if (players >= raw.maxPlayers) {
    status = 'full';
  }

  return {
    ...raw,
    id,
    requests,
    players,
    dateKey: raw.date,
    date: start.toLocaleString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
    status,
  };
}

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profile, setProfile] = useState(EMPTY_PROFILE);

  const [games, setGames] = useState([]);
  const [gamesLoaded, setGamesLoaded] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) {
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

    return () => {
      unsubscribe();
      setProfile(EMPTY_PROFILE);
    };
  }, [user]);

  useEffect(() => {
    const gamesRef = ref(db, 'games');
    const unsubscribe = onValue(
      gamesRef,
      (snapshot) => {
        const data = snapshot.val() || {};
        const gameList = Object.keys(data)
          .map((key) => normalizeGame(key, data[key]))
          .sort((a, b) =>
            `${a.dateKey}${a.time}`.localeCompare(`${b.dateKey}${b.time}`)
          );
        setGames(gameList);
        setGamesLoaded(true);
      },
      (error) => {
        console.error('Could not load games:', error);
        setGamesLoaded(true);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) {
      return;
    }
    const bookmarksRef = ref(db, `users/${user.uid}/bookmarks`);
    const unsubscribe = onValue(bookmarksRef, (snapshot) => {
      setBookmarkedIds(Object.keys(snapshot.val() || {}));
    });
    return () => {
      unsubscribe();
      setBookmarkedIds([]);
    };
  }, [user]);

  async function saveProfile(newProfile) {
    setProfile(newProfile);
    if (!user) {
      return;
    }

    await set(ref(db, `users/${user.uid}/profile`), newProfile);
    await updateProfile(auth.currentUser, { displayName: newProfile.name });

    const hostedGames = await get(
      query(ref(db, 'games'), orderByChild('hostId'), equalTo(user.uid))
    );
    const updates = {};
    hostedGames.forEach((game) => {
      updates[`games/${game.key}/hostName`] = newProfile.name;
    });
    if (Object.keys(updates).length > 0) {
      await update(ref(db), updates);
    }
  }

  function submitJoinRequest(gameId, note, listType) {
    if (!user) {
      return Promise.reject(new Error('You must be logged in to join a game.'));
    }
    const request = {
      playerId: user.uid,
      player: {
        name: profile.name || user.displayName || 'Player',
        avatarUrl: profile.avatarUrl || '',
        sports: profile.sports,
        skillLevels: profile.skillLevels,
        socialTags: profile.socialTags,
      },
      note,
      listType,
      status: 'pending',
      createdAt: Date.now(),
    };
    return set(ref(db, `games/${gameId}/requests/${user.uid}`), request);
  }

  function acceptJoinRequest(gameId, requestId) {
    return set(ref(db, `games/${gameId}/requests/${requestId}/status`), 'accepted');
  }

  function removeJoinRequest(gameId, requestId) {
    return remove(ref(db, `games/${gameId}/requests/${requestId}`));
  }

  function promoteWaitlistPlayer(gameId, requestId) {
    const listTypeRef = ref(db, `games/${gameId}/requests/${requestId}/listType`);
    return set(listTypeRef, 'queue');
  }

  function toggleBookmark(gameId) {
    if (!user) {
      return;
    }
    const bookmarkRef = ref(db, `users/${user.uid}/bookmarks/${gameId}`);
    if (bookmarkedIds.includes(gameId)) {
      remove(bookmarkRef);
    } else {
      set(bookmarkRef, true);
    }
  }

  let bookmarkStatus;
  if (user) {
    bookmarkStatus = toggleBookmark;
  }

  if (authLoading || !gamesLoaded) {
    return <p>Loading...</p>;
  }

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={Boolean(user)} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              games={games}
              profile={profile}
              user={user}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={bookmarkStatus}
            />
          }
        />
        <Route
          path="/my-games"
          element={
            <RequireLogin
              user={user}
              title="Log in to see your games"
              message="You need an account to see your games."
            >
              <MyGamePage
                games={games}
                profile={profile}
                user={user}
                bookmarkedIds={bookmarkedIds}
                onToggleBookmark={bookmarkStatus}
              />
            </RequireLogin>
          }
        />
        <Route
          path="/create-game"
          element={
            <RequireLogin
              user={user}
              title="Log in to host a game"
              message="You need an account to create a pickup game."
            >
              <CreateGamePage user={user} />
            </RequireLogin>
          }
        />
        <Route
          path="/profile"
          element={
            <RequireLogin
              user={user}
              title="Log in to view your profile"
              message="You need an account to see your profile."
            >
              <ProfilePage profile={profile} />
            </RequireLogin>
          }
        />
        <Route
          path="/profile/edit"
          element={
            <RequireLogin
              user={user}
              title="Log in to edit your profile"
              message="You need an account to edit your profile."
            >
              <EditProfilePage profile={profile} onSave={saveProfile} />
            </RequireLogin>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/queue/:gameId"
          element={
            <QueuePage
              games={games}
              user={user}
              onRequestJoin={submitJoinRequest}
              onRemoveRequest={removeJoinRequest}
            />
          }
        />
        <Route
          path="/queue/:gameId/players"
          element={
            <PeoplePage
              games={games}
              user={user}
              onAccept={acceptJoinRequest}
              onRemove={removeJoinRequest}
              onPromote={promoteWaitlistPlayer}
            />
          }
        />
        <Route
          path="/queue/:gameId/players/:requestId"
          element={<PlayerProfilePage games={games} />}
        />
        <Route
          path="*"
          element={
            <main>
              <section className="login-prompt">
                <h1>404 Page not found</h1>
                <Link to="/">Back to Games List</Link>
              </section>
            </main>
          }
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

