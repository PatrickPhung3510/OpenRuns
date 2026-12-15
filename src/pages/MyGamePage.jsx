import GameCard from '../components/GameCard';
import './MyGamePage.css';

export default function MyGamePage({ games, profile, bookmarkedIds, onToggleBookmark }) {
  const upcoming = games.filter((g) => g.status !== 'closed');
  const expired = games.filter((g) => g.status === 'closed');
  const bookmarked = games.filter((g) => bookmarkedIds.includes(g.id));
  function renderCard(game) {
    return (
      <GameCard
        key={game.id}
        game={game}
        profile={profile}
        isBookmarked={bookmarkedIds.includes(game.id)}
        onToggleBookmark={onToggleBookmark}
      />
    );
  }
  const upcomingCards = upcoming.map(renderCard);
  const expiredCards = expired.map(renderCard);
  const bookmarkedCards = bookmarked.map(renderCard);
  let bookmarkedContent = bookmarkedCards;
  if (bookmarkedCards.length === 0) {
    bookmarkedContent = <p>You haven't bookmarked any games yet</p>;
  }

  return (
    <main>
      <section className="my-games">
        <h2>My Upcoming Games</h2>
        <div className="my-game-list">
          {upcomingCards}
        </div>

        <h2>My Bookmarked Games</h2>
        <div className="my-game-list">
          {bookmarkedContent}
        </div>

        <h2>Expired Games</h2>
        <div className="my-game-list">
          {expiredCards}
        </div>
      </section>
    </main>
  );
}