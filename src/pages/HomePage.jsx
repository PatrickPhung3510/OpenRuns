import { useState } from 'react';
import './HomePage.css'
import GameCard from '../components/GameCard.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import { Link } from 'react-router';
import GameMap from '../components/GameMap.jsx';
import FaqItem from '../components/FaqItem.jsx';
import { FAQS } from '../data/faq.js';

const HOW_IT_WORKS = [
  {title: 'Find a Game', description: 'Search by sport, location, and date to see pickup games near you.'},
  {title: 'Join the Roster', description: 'Check how many spots are open and add yourself to the game.'},
  {title: 'Show Up and Play!', description: 'Meet new players and get active in your local community!'},
];

export default function HomePage({ games, profile, user, bookmarkedIds, onToggleBookmark }){
    const [searchDraft, setSearchDraft] = useState({sports: [], zip: '', date: '', });
    const [filters, setFilters] = useState({sports: [], zip: '', date: '',});
    const [showBookmarkOnly, setShowBookmarkOnly] = useState(false);
    const sportOptions = [];
    for (const game of games) {
      if (!sportOptions.includes(game.sport)) {
        sportOptions.push(game.sport);
      }
    }
    function handleSearchFieldChange(event) {
      const { name, value } = event.target;
      setSearchDraft((current) => {return { ...current, [name]: value };});
    }
    function handleSportChange(event) {
      const { checked, value } = event.target;
      setSearchDraft((current) => {
        const sports = checked? [...current.sports, value]: current.sports.filter((sport) => {return sport !== value;});
        return { ...current, sports };
      });
    }
    function handleSearch(event) {
      event.preventDefault();
      setFilters(searchDraft);
    }
    function handleClearFilters() {
      const empty = { sports: [], zip: '', date: '' };
      setSearchDraft(empty);
      setFilters(empty);
      setShowBookmarkOnly(false);
    }
    function handleBookmarkChanged(event) {
      setShowBookmarkOnly(event.target.checked);
    }
    const hasFilters = filters.sports.length > 0 || filters.zip !== '' || filters.date !== '' || showBookmarkOnly;
    const displayedGames = games.filter((game) => {
        const isAvailable = game.status !== 'closed';
        const matchesSport = filters.sports.length === 0 || filters.sports.includes(game.sport);
        const matchesZip = filters.zip === '' || game.zipcode === filters.zip;
        const matchesDate = filters.date === '' || game.dateKey === filters.date;
        const matchesBookmarked = !showBookmarkOnly || bookmarkedIds.includes(game.id);
        return isAvailable && matchesSport && matchesZip && matchesDate && matchesBookmarked;
    });
    const stepItems = HOW_IT_WORKS.map((step, index) => {
           return (<HowItWorks key={step.title} number={index + 1} title={step.title} description={step.description} />
          );});
    const sportCheckboxes = sportOptions.map((sport) => {
      return (
      <label key={sport}>
        <input type="checkbox" name="sport" value={sport} checked={searchDraft.sports.includes(sport)} onChange={handleSportChange}/>
        {' '}{sport}
      </label>
      );});
    const gameCards = displayedGames.map((game) => {
      return (
        <GameCard
          key={game.id}
          game={game}
          profile={profile}
          isBookmarked={bookmarkedIds.includes(game.id)}
          onToggleBookmark={onToggleBookmark}
        />
      );
    });
    const faqItems = FAQS.map((faq) => {
      return (
        <FaqItem key={faq.id} id={faq.id} question={faq.question} answer={faq.answer} user={user} />
      );
    });
    return (
    <main>
      <section className="homepage-intro">
        <h1>Find your next pickup game here.</h1>
        <p>
          Discover local pickup sport games, meet new players, and engage in your local community!
        </p>
        <div className="hero-actions">
          <a href="#search" className="hero-button hero-button-primary">Browse games</a>
          <Link to="/create-game" className="hero-button hero-button-secondary">Host a game</Link>
        </div>
      </section>
      <section className="how-it-works">
        <h2>How It Works</h2>
        <ol className="steps">
          {stepItems}
        </ol>
      </section>
      <section className="game-search" id="search">
        <h2>Search</h2>
        <form onSubmit={handleSearch}>
            <div className="search-fields">
                <div className="search-field">
                    <span className="search-label">Sports</span>
                    <details className="sport-dropdown">
                      <summary className="sport-toggle">Select Sports</summary>
                      <fieldset className="sport-filter">
                        <legend>Sport</legend>
                        {sportCheckboxes}
                      </fieldset>
                    </details>
                </div>
                <div className="search-field">
                    <label htmlFor="search-zip">ZIP Code</label>
                    <input
                    id="search-zip"
                    name="zip"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    placeholder="Enter ZIP code"
                    value={searchDraft.zip}
                    onChange={handleSearchFieldChange}
                    />
                </div>
                <div className="search-field">
                    <label htmlFor="search-date">Date</label>
                     <input 
                     id="search-date" 
                     name="date" 
                     type="date" 
                     value={searchDraft.date}
                     onChange={handleSearchFieldChange}
                     />
                </div>
            </div>
    <button type="submit">Search</button>
  </form>
</section>
      <div className="game-content">
        <section className="game-map">
          <h2>Available Games on the Map</h2>
          <GameMap games={displayedGames} />
        </section>
        <section className="available-games">
          <header className="filter-results-header">
            <h2>Available Games</h2>
            <output className="filter-results-count" htmlFor="search-zip search-date">
              <strong>{displayedGames.length} of {games.length}</strong>
            </output>
            <label className="bookmark-filter-label">
              <input
                type="checkbox"
                checked={showBookmarkOnly}
                onChange={handleBookmarkChanged}
              />
              Bookmarked only
            </label>
            <button type="button" className="clear-filters" onClick={handleClearFilters} disabled={!hasFilters}>
              Clear filters
            </button>
          </header>
          <div className="game-list">
            {displayedGames.length === 0 && <p>You haven't bookmarked any games.</p>}
            {gameCards}
          </div>
        </section>
      </div>
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        <ul className="faq-list">
          {faqItems}
        </ul>
      </section>
    </main>
    );
}