import { useState } from 'react';
import { Link, useParams } from 'react-router';
import PlayerList from '../components/PlayerList.jsx';
import './QueuePage.css';

const SHOW_AVATARS = 6;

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

export default function QueuePage({ games, joinRequests, onRequestJoin }) {
  const { gameId } = useParams();
  const [note, setNote]=useState('');
  const selectedGame = games.find((game) => game.id === gameId);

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
  const currentRequest = joinRequests.find((request) => request.gameId === gameId);
  function handleJoinSubmit(event){
    event.preventDefault();
    const message=note.trim();
    if(!message||currentRequest){
      return ;
    }
    onRequestJoin(gameId, message, isFull ? 'waitlist' : 'queue');
    setNote('');
  }
  let joinActions = <p>This game has already happened.</p>;
  if (!isClosed) {
  if (currentRequest) {
    const listLabel = currentRequest.listType === 'waitlist'? 'Waitlist': 'Queue';
    const message = currentRequest.status === 'accepted' ? `${listLabel} request accepted.`: `${listLabel} request submitted. Waiting for the host to review.`;
    joinActions = <p role="status">{message}</p>;
  } else {
    joinActions = (
      <form className="join-form" onSubmit={handleJoinSubmit}>
        <div className="join-note-field">
          <label htmlFor="join-note">Note to the host</label>
          <textarea id="join-note" value={note} onChange={(event) => setNote(event.target.value)} rows={2} required/>
        </div>
        <button type="submit" className="join-button">
          {isFull ? 'Request to Join Waitlist' : 'Request to Join Queue'}
        </button>
      </form>);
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
        </section>
        <section className="details-card">
          <h2>Players</h2>
          <h3>Queue ({playerCount}/{selectedGame.maxPlayers})</h3>
          <PlayerList count={Math.min(playerCount, SHOW_AVATARS)} />
          <Link to={`/queue/${selectedGame.id}/players`} className="view-players">View All Players</Link>
          {joinActions}
        </section>
      </div>
    </main>
  );
}