import { Link, useParams } from 'react-router';
import { useState } from 'react';
import PlayerList from '../components/PlayerList.jsx';
import { GAMES } from '../data/games.js';
import './QueuePage.css';

function getStatusLabel(game) {
  if (game.status === 'closed') {
    return 'Closed';
  }
  if (game.players >= game.maxPlayers) {
    return 'Full';
  }
  return 'Open';
}

export default function PeoplePage({ joinRequests, onAccept, onRemove }) {
  const { gameId } = useParams();
  const [showHostView, setShowHostView] = useState(false);
  let selectedGame = undefined;
  for (const game of GAMES) {
    if (String(game.id) === gameId) {
      selectedGame = game;
    }
  }
  if (!selectedGame) {
    return (
      <main className="game-details">
        <Link to="/" className="back-link">Back to Games List</Link>
        <section className="details-intro">
          <h1>Game Not Found</h1>
          <p className="details-p">Game Not Found</p>
        </section>
      </main>
    );
  }
  const gameRequests = joinRequests.filter((request) => request.gameId === gameId);
  const pending = gameRequests.filter((request) => request.status === 'pending');
  const acceptedQueue = gameRequests.filter((request) => request.status === 'accepted' && request.listType === 'queue');
  const acceptedWaitlist = gameRequests.filter((request) => request.status === 'accepted' && request.listType === 'waitlist');
  const queueCount = selectedGame.players + acceptedQueue.length;
  return (
    <main className="game-details">
      <Link to={`/queue/${selectedGame.id}`} className="back-link">Back to Game Detail</Link>
      <section className="details-intro">
        <h1>{selectedGame.title}</h1>
        <p className="details-p">Sport: {selectedGame.sport} | Skill Level: {selectedGame.skillLevel} | Status: {getStatusLabel(selectedGame)}</p>
      </section>
      <label>
  <input
    type="checkbox"
    checked={showHostView}
    onChange={(event) => setShowHostView(event.target.checked)}
  />
  {' '}Host view (demo)
  </label>
  <div className="details-content">
    <section className="details-card">
      <h2>Queue ({queueCount}/{selectedGame.maxPlayers})</h2>
      <PlayerList count={selectedGame.players} />
      {acceptedQueue.map((request) => (<Applicant key={request.id} request={request} />))}
    </section>
    <section className="details-card">
      <h2>Waitlist ({acceptedWaitlist.length})</h2>
      {acceptedWaitlist.map((request) => (<Applicant key={request.id} request={request} />))}
    </section>
    {showHostView && (
      <section className="details-card">
        <h2>Pending Requests ({pending.length})</h2>
        {pending.length === 0 && <p>No pending requests.</p>}
        {pending.map((request) => (
          <article key={request.id}>
            <Applicant request={request} />
            <p>{request.listType === 'waitlist' ? 'Waitlist' : 'Queue'} request</p>
            <p>{request.note}</p>
            <button type="button" onClick={() => onAccept(request.id)} disabled={request.listType === 'queue' &&queueCount >= selectedGame.maxPlayers}>
            Accept
            </button>
            {' '}
            <button type="button" onClick={() => onRemove(request.id)}>
              Remove
            </button>
          </article>))}
    </section>)}
  </div>
</main>
  );
}
function Applicant({request}) {
  const { name, avatarUrl } = request.player;
  const displayName = name || 'Player';
  return (
    <Link className="applicant-link" to={`/queue/${request.gameId}/players/${request.id}`}>
      <img src={avatarUrl || '/img/Profile_Placeholder.png'} alt="" width={40} height={40}/>
      {' '}{displayName}
    </Link>
  );
}