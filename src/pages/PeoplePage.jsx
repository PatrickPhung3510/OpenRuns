import { useState } from 'react';
import { Link, useParams } from 'react-router';
import PlayerRoster from '../components/PlayerRoster.jsx';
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

export default function PeoplePage({ games, user, onAccept, onRemove, onPromote }) {
  const { gameId } = useParams();
  const selectedGame = games.find((game) => game.id === gameId);
  const [promotingId, setPromotingId] = useState(null);
  const [promotionError, setPromotionError] = useState('');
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
  
  const isHost = Boolean(user) && selectedGame.hostId === user.uid;
  const gameRequests = selectedGame.requests;

  async function handleAction(action, requestId) {
    try {
      await action(gameId, requestId);
    } catch (err) {
      console.error(err);
      window.alert('Something went wrong. Please try again.');
    }
  }
  const pending = gameRequests.filter((request) => request.status === 'pending');
  const acceptedWaitlist = gameRequests.filter((request) => request.status === 'accepted' && request.listType === 'waitlist');
  const queueCount = selectedGame.players;
  const canPromote = isHost && selectedGame.status !== 'closed' && queueCount < selectedGame.maxPlayers;
  function handlePromote(requestId) {
    if (!canPromote || promotingId !== null) {
      return;
    }
    setPromotionError('');
    setPromotingId(requestId);
    onPromote(gameId, requestId)
    .then(() => {
      setPromotingId(null);
    })
    .catch((error) => {
      console.error(error);
      setPromotionError('Could not move the player to the queue.');
      setPromotingId(null);
    });
  }
  const waitlistApplicants = acceptedWaitlist.map((request) => {
    let buttonText = 'Move to Queue';
    if (promotingId === request.id) {
      buttonText = 'Moving...';
    }
    return (
    <article key={request.id}>
      <Applicant request={request} />
      {isHost && (
        <button
          type="button"
          onClick={() => { handlePromote(request.id); }}
          disabled={!canPromote || promotingId !== null}
        >
          {buttonText}
        </button>
      )}
    </article>
    );
  });
  const pendingApplicants = pending.map((request) => {
    const listLabel = request.listType === 'waitlist' ? 'Waitlist' : 'Queue';
    const isQueueFull =request.listType === 'queue' && queueCount >= selectedGame.maxPlayers;
    return (
    <article key={request.id}>
      <Applicant request={request} />
      <p>{listLabel} request</p>
      <p>{request.note}</p>
      <button type="button" onClick={() => handleAction(onAccept, request.id)} disabled={isQueueFull}>
        Accept
      </button>
      {' '}
      <button type="button" onClick={() => handleAction(onRemove, request.id)}>
        Remove
      </button>
    </article>);});
return (
    <main className="game-details">
      <Link to={`/queue/${selectedGame.id}`} className="back-link">Back to Game Detail</Link>
      <section className="details-intro">
        <h1>{selectedGame.title}</h1>
        <p className="details-p">Sport: {selectedGame.sport} | Skill Level: {selectedGame.skillLevel} | Status: {getStatusLabel(selectedGame)}</p>
      </section>
      
      <div className="details-content">
        <section className="details-card">
          <h2>Queue ({queueCount}/{selectedGame.maxPlayers})</h2>
          <PlayerRoster game={selectedGame} />
        </section>
        <section className="details-card">
          <h2>Waitlist ({acceptedWaitlist.length})</h2>
          {waitlistApplicants}
          {promotionError && <p role="alert">{promotionError}</p>}
        </section>
        {isHost && (
          <section className="details-card">
            <h2>Pending Requests ({pending.length})</h2>
            {pending.length === 0 && <p>No pending requests.</p>}
            {pendingApplicants}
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