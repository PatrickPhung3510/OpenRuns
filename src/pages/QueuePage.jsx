import { useState } from 'react';
import { Link, useParams } from 'react-router';
import PlayerList from '../components/PlayerList.jsx';
import { GAMES } from '../data/games.js';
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

export default function QueuePage() {
  const { gameId } = useParams();
  const [joinedGameId, setJoinedGameId] = useState(null);

  let selectedGame = undefined;
  for (const game of GAMES) {
    if (String(game.id) === gameId) {
      selectedGame = game;
    }
  }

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
  const hasJoined = joinedGameId === selectedGame.id;
  const joinsWaitlist = selectedGame.players >= selectedGame.maxPlayers;

  let playerCount = selectedGame.players;
  let waitlistCount = 0;
  if (hasJoined && joinsWaitlist) {
    waitlistCount = 1;
  }
  if (hasJoined && !joinsWaitlist) {
    playerCount = selectedGame.players + 1;
  }

  const statusLabel = getStatusLabel(selectedGame, playerCount);
  const spotsLeft = selectedGame.maxPlayers - playerCount;

  let action = 'Join';
  if (hasJoined) {
    action = 'Leave';
  }

  let position = 'Queue';
  if (joinsWaitlist) {
    position = 'Waitlist';
  }

  const joinLabel = `${action} ${position}`;

  let joinMessage = '';
  if (hasJoined && joinsWaitlist) {
    joinMessage = 'You are on the waitlist';
  } else if (hasJoined) {
    joinMessage = 'You are in the queue';
  }

  function handleJoinToggle() {
    if (hasJoined) {
      setJoinedGameId(null);
    } else {
      setJoinedGameId(selectedGame.id);
    }
  }

  let spotsRow = null;
  if (!isClosed && spotsLeft > 0) {
    spotsRow = <DetailRow label="Spots Left" value={spotsLeft} />;
  }

  let waitlistSection = null;
  if (waitlistCount > 0) {
    waitlistSection = (
      <>
        <h3>Waitlist ({waitlistCount})</h3>
        <PlayerList count={waitlistCount} />
      </>
    );
  }

  let joinActions = <p className="details-note">This game has already happened</p>;
  if (!isClosed) {
    joinActions = (
      <>
        <button type="button" className="join-button" onClick={handleJoinToggle}>{joinLabel}</button>
        <p className="details-note" role="status">{joinMessage}</p>
      </>
    );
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
          {spotsRow}
        </section>
        <section className="details-card">
          <h2>Players</h2>
          <h3>Queue ({playerCount}/{selectedGame.maxPlayers})</h3>
          <PlayerList count={Math.min(playerCount, SHOW_AVATARS)} />
          {waitlistSection}
          <Link to={`/queue/${selectedGame.id}/players`} className="view-players">View All Players</Link>
          {joinActions}
        </section>
      </div>
    </main>
  );
}