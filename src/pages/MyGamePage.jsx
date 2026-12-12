import GameCard from '../components/GameCard';
import './MyGamePage.css';

export default function MyGamePage({ games, profile }) {
  const upcoming = games.filter((g) => g.status !== 'closed');
  const expired = games.filter((g) => g.status === 'closed');
  const upcomingCards = upcoming.map((game)=>{
    return <GameCard key={game.id} game={game} profile={profile} />;
  });
  const expiredCards = expired.map((game)=>{
    return <GameCard key={game.id} game={game} profile={profile} />;
  });
  return (
    <main>
      <section className="my-games">
        <h2>My Upcoming Games</h2>
        <div className="my-game-list">
          {upcomingCards}
        </div>

        <h2>Expired Games</h2>
        <div className="my-game-list">
          {expiredCards}
        </div>
      </section>
    </main>
  );
}