import './HomePage.css'
import GameCard from '../components/GameCard.jsx';
import { GAMES } from '../data/games.js';

export default function HomePage(){
    return (
    <main>
      <section className="homepage-intro">
        <h1>Find your next pickup game here.</h1>
        <p>
          Discover local pickup sport games, meet new players and engage in
          your local community!
        </p>
      </section>
      <section className="how-it-works">
        <h2>How It Works</h2>
        <ol className="steps">
          <li className="step">
            <h3>Find a Game</h3>
            <p>Search by sport, location, and date to see pickup games near you.</p>
          </li>
          <li className="step">
            <h3>Join the Roster</h3>
            <p>Check how many spots are open and add yourself to the game.</p>
          </li>
          <li className="step">
            <h3>Show Up and Play!</h3>
            <p>Meet new players and get active in your local community!</p>
          </li>
        </ol>
      </section>
      <section className="game-search">
        <h2>Search</h2>
      </section>
      <div className="game-content">
        <section className="game-map">
          <h2>Available Games on the Map</h2>
        </section>
        <section className="available-games">
          <h2>Available Games</h2>
          <div className="game-list">
            {GAMES.filter((game) => game.status !== 'closed').map((game) => (<GameCard key={game.id} game={game} />))}
          </div>
        </section>
      </div>
    </main>
    );
}