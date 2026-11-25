import { Link, useParams } from 'react-router';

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

export default function PeoplePage() {
  const { gameId } = useParams();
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

  return (
    <main className="game-details">
      <Link to={`/queue/${selectedGame.id}`} className="back-link">Back to Game Detail</Link>
      <section className="details-intro">
        <h1>{selectedGame.title}</h1>
        <p className="details-p">Sport: {selectedGame.sport} | Skill Level: {selectedGame.skillLevel} | Status: {getStatusLabel(selectedGame)}</p>
      </section>
      <div className="details-content">
        <section className="details-card">
          <h2>Queue ({selectedGame.players}/{selectedGame.maxPlayers})</h2>
          <PlayerList count={selectedGame.players} />
        </section>
        <section className="details-card">
          <h2>Waitlist (0)</h2>
          <PlayerList count={0} />
        </section>
      </div>
    </main>
  );
}