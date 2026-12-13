import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router';
import { ref, remove } from 'firebase/database';
import { db } from '../firebase.js';
import PlayerRoster from '../components/PlayerRoster.jsx';
import './QueuePage.css';

function getStatusLabel(game, playerCount) {
  if (game.status === 'closed') {
    return 'Closed';
  }
  if (playerCount >= game.maxPlayers) {
    return 'Full';
  }
  return 'Open';
}

function DetailRow({ label, value }) {
  return <p><strong>{label}:</strong> {value}</p>;
}

export default function QueuePage({ games, user, onRequestJoin, onRemoveRequest }) {
  const { gameId } = useParams();
  const [note, setNote]=useState('');
  const selectedGame = games.find((game) => game.id === gameId);
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [joinError, setJoinError] = useState('');
  const [joinBusy, setJoinBusy] = useState(false);

  if (!selectedGame) {
    return (
      <main className="game-details">
        <Link to="/" className="back-link">&larr; Back to Games List</Link>
        <section className="details-intro">
          <h1>Game not found</h1>
          <p className="details-p">Game does not exist</p>
        </section>
      </main>
    );
  }

  const isClosed = selectedGame.status === 'closed';
  const playerCount = selectedGame.players;
  const statusLabel = getStatusLabel(selectedGame, playerCount);
  const spotsLeft = selectedGame.maxPlayers - playerCount;
  const isFull = spotsLeft <= 0;
  const currentRequest = user
    ? selectedGame.requests.find((request) => request.id === user.uid)
    : undefined;

  async function handleJoinSubmit(event) {
    event.preventDefault();
    const message = note.trim();
    if (!message || currentRequest) {
      return;
    }
    setJoinError('');
    setJoinBusy(true);
    try {
      await onRequestJoin(gameId, message, isFull ? 'waitlist' : 'queue');
      setNote('');
    } catch (err) {
      console.error(err);
      setJoinError('Could not send your request. Please try again.');
    }
    setJoinBusy(false);
  }

  async function handleLeave() {
    setJoinError('');
    setJoinBusy(true);
    try {
      await onRemoveRequest(gameId, user.uid);
    } catch (err) {
      console.error(err);
      setJoinError('Could not update your request. Please try again.');
    }
    setJoinBusy(false);
  }

  const isHost = Boolean(user) && selectedGame.hostId === user.uid;

  async function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${selectedGame.title}"? This cannot be undone.`
    );
    if (!confirmed) {
      return;
    }
    setDeleteError('');
    setDeleting(true);
    try {
      await remove(ref(db, `games/${gameId}`));
      navigate('/my-games');
    } catch (err) {
      console.error(err);
      setDeleteError('Could not delete the game. Please try again.');
      setDeleting(false);
    }
  }

  let joinActions = <p>This game has already happened.</p>;

  if (!isClosed) {
    if (!user) {
      joinActions = (
        <p><Link to="/login">Log in</Link> to request to join this game.</p>
      );
    } else if (isHost) {
      joinActions = (
        <p>
          You're hosting this game.{' '}
          <Link to={`/queue/${gameId}/players`}>Review join requests</Link>
        </p>
      );
    } else if (currentRequest) {
      const listLabel = currentRequest.listType === 'waitlist' ? 'Waitlist' : 'Queue';
      const isAccepted = currentRequest.status === 'accepted';
      const message = isAccepted ? `You're in the ${listLabel.toLowerCase()}!`
        : `${listLabel} request sent. Waiting for the host to review.`;
      let leaveButtonText = 'Cancel Request';
      if (isAccepted) {l
        leaveButtonText = 'Leave Game';
        if (currentRequest.listType === 'waitlist') {
          leaveButtonText = 'Leave Waitlist';
        }
      }
        joinActions = (
        <div>
          <p role="status">{message}</p>
          <button type="button" className="join-button" onClick={handleLeave} disabled={joinBusy}>
            {leaveButtonText}
          </button>
        </div>
      );
    } else {
      joinActions = (
        <form className="join-form" onSubmit={handleJoinSubmit}>
          <div className="join-note-field">
            <label htmlFor="join-note">Note to the host</label>
            <textarea id="join-note" value={note} onChange={(event) => setNote(event.target.value)} rows={2} required />
          </div>
          <button type="submit" className="join-button" disabled={joinBusy}>
            {isFull ? 'Request to Join Waitlist' : 'Request to Join Queue'}
          </button>
        </form>
      );
    }
  }
  

  return (
    <main className="game-details">
      <Link to="/" className="back-link">&larr; Back to Games List</Link>
      <section className="details-intro">
        <h1>{selectedGame.title}</h1>
        <p className="details-p">{selectedGame.sport} | {selectedGame.skillLevel} | {statusLabel}</p>
      </section>
      <div className="details-content">
        <section className="details-card">
          <h2>Game Information</h2>
          <DetailRow label="Sport" value={selectedGame.sport} />
          <DetailRow label="Skill Level" value={selectedGame.skillLevel} />
          <DetailRow label="Date" value={selectedGame.date} />
          <DetailRow label="Location" value={selectedGame.location} />
          <DetailRow label="Status" value={statusLabel} />
          {!isClosed && spotsLeft > 0 && (<DetailRow label="Spots Left" value={spotsLeft} />)}
          {selectedGame.hostName && <DetailRow label="Host" value={selectedGame.hostName} />}
          {selectedGame.description && <DetailRow label="Description" value={selectedGame.description} />}
          {isHost && (
            <>
              {deleteError && <p role="alert">{deleteError}</p>}
              <button
                type="button"
                className="delete-game-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Game'}
              </button>
            </>
          )}
        </section>
        <section className="details-card">
          <h2>Players</h2>
          <h3>Queue ({playerCount}/{selectedGame.maxPlayers})</h3>
          <PlayerRoster game={selectedGame} />
          <Link to={`/queue/${selectedGame.id}/players`} className="view-players">View All Players</Link>
          {joinActions}
          {joinError && <p role="alert">{joinError}</p>}
        </section>
      </div>
    </main>
  );
}