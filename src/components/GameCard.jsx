import { useNavigate } from 'react-router';

export default function GameCard({ game }) {
  const navigate = useNavigate();
  const statusLabel = game.status.charAt(0).toUpperCase() + game.status.slice(1);

  return (
    <article className="game-card">
      <header className="game-card-heading">
        <h3>{game.title}</h3>
        <span className={`status-tag status-${game.status}`}>{statusLabel}</span>
      </header>
      <p>Sport: {game.sport}</p>
      <p>Location: {game.location}</p>
      <p>Date: {game.date}</p>
      <p>Skill Level: {game.skillLevel}</p>
      <p>Players: {game.players}/{game.maxPlayers}</p>
      {game.status !== 'closed' && <p>Status: {statusLabel}</p>}
      <button type="button" onClick={() => navigate(`/queue/${game.id}`)}>
        Details
      </button>
    </article>
  );
}