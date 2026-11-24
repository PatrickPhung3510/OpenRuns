import { useState } from 'react';
import './HomePage.css'
import GameCard from '../components/GameCard.jsx';
import { GAMES } from '../data/games.js';

export default function HomePage(){
    const [filters, setFilters] = useState({ sports: [], zip: '', date: '' });
    const sportOptions = [...new Set(GAMES.map((game) => game.sport))];
    function handleSearch(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        setFilters({
            sports: formData.getAll('sport'),
            zip: formData.get('zip'),
            date: formData.get('date'),
        });
    }
    const displayedGames = GAMES.filter((game) => {
        const isAvailable=game.status !== 'closed';
        const matchesSport =filters.sports.length === 0 || filters.sports.includes(game.sport);
        const matchesZip = filters.zip === '' || game.location.includes(filters.zip);
        const matchesDate = filters.date === '' || game.dateKey === filters.date;
        return isAvailable&&matchesSport && matchesZip && matchesDate;
    });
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
        <h2>Search </h2>//search function is related to number of gamecards so there are only three rn it will display three sports
        <form onSubmit={handleSearch}>
            <div className="search-fields">
                <div className="search-field">
                    <span className="search-label">Sports</span>
                    <div className="sport-dropdown">
                        <input type="checkbox" id="toggle-drop" />
                        <label htmlFor="toggle-drop" className="sport-toggle">Select Sports</label>
                        <fieldset className="sport-filter">
                            <legend>Sport</legend>
                            {sportOptions.map((sport) => (<label key={sport}> <
                                input type="checkbox" name="sport" value={sport} /> {sport}
                            </label>))}
                        </fieldset>
                    </div>
                </div>
                <div className="search-field">
                    <label htmlFor="search-zip">ZIP Code</label>
                    <input
                    id="search-zip"
                    name="zip"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    placeholder="Enter ZIP code"/>
                </div>
                <div className="search-field">
                    <label htmlFor="search-date">Date</label>
                     <input id="search-date" name="date" type="date" />
                </div>
            </div>
    <button type="submit">Search</button>
  </form>
</section>
      <div className="game-content">
        <section className="game-map">
          <h2>Available Games on the Map</h2>
          <div className="map-placeholder">
            <img src="/img/map.png" alt="map placeholder with map of great seattle area"></img>
          </div>
        </section>
        <section className="available-games">
          <h2>Available Games</h2>
          <div className="game-list">
            {displayedGames.length === 0 && <p>No games match your search.</p>}
            {displayedGames.map((game) => (<GameCard key={game.id} game={game} />))}
          </div>
        </section>
      </div>
    </main>
    );
}