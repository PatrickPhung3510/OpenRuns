import GameCard from '../components/GameCard';
import './MyGamePage.css';

export default function MyGamePage({ games, profile, user, bookmarkedIds, onToggleBookmark }) {
  const myGames = games.filter((g) => {
    const isHost = g.hostId === user.uid;
    const hasJoined = g.requests.some((request) => request.playerId === user.uid);
    return isHost || hasJoined;
  });
  const upcoming = myGames.filter((g) => g.status !== 'closed');
  const expired = myGames.filter((g) => g.status === 'closed');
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
  let upcomingContent = upcomingCards;
  if (upcomingCards.length === 0) {
    upcomingContent = <p>You aren't hosting or signed up for any games yet</p>;
  }
  const expiredCards = expired.map(renderCard);
  let expiredContent = expiredCards;
  if (expiredCards.length === 0) {
    expiredContent = <p>None of your games have finished yet</p>;
  }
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
          {upcomingContent}
        </div>

        <h2>My Bookmarked Games</h2>
        <div className="my-game-list">
          {bookmarkedContent}
        </div>

        <h2>Expired Games</h2>
        <div className="my-game-list">
          {expiredContent}
        </div>
      </section>
    </main>
  );
}