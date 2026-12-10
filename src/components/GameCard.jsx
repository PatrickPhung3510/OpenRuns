import { useNavigate } from 'react-router';

import SpotsLeft from './SpotsLeft.jsx';
import ProfileMatch from './ProfileMatch.jsx';

export default function GameCard({ game, profile }) {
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
      <SpotsLeft players={game.players} maxPlayers={game.maxPlayers} />
      <ProfileMatch
        sport={game.sport}
        skillLevel={game.skillLevel}
        mySports={profile.sports}
        mySkillLevels={profile.skillLevels}
      />
      <button type="button" onClick={() => navigate(`/queue/${game.id}`)}>
        Details
      </button>
    </article>
  );
}