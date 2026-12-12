import { GAMES } from '../data/games';
import GameCard from '../components/GameCard';
import './MyGamePage.css';

export default function MyGamePage({ profile }) {
  const upcoming = GAMES.filter((g) => g.status !== 'closed');
  const expired = GAMES.filter((g) => g.status === 'closed');

  return (
    <main>
      <section className="my-games">
        <h2>My Upcoming Games</h2>
        <div className="my-game-list">
          {upcoming.map((game) => (
            <GameCard key={game.id} game={game} profile={profile} />
          ))}
        </div>

        <h2>Expired Games</h2>
        <div className="my-game-list">
          {expired.map((game) => (
            <GameCard key={game.id} game={game} profile={profile} />
          ))}
        </div>
      </section>
    </main>
  );
}