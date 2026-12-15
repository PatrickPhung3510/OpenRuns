import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { ref, push } from 'firebase/database';
import { db } from '../firebase.js';
import './CreateGamePage.css';
  const CITIES = [
  { name: 'Seattle, WA'},
  { name: 'Bellevue, WA'},
  { name: 'Sammamish, WA'},
  { name: 'Kirkland, WA'},
  { name: 'Issaquah, WA'},
];

async function searchNominatim(query) {
  const params = new URLSearchParams({
    q: query,
    countrycodes: 'us',
    format: 'jsonv2',
    limit: '1',
  });
  const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`);
  if (!response.ok) {
    throw new Error('Could not look up the location.');
  }
  const results = await response.json();
  if (results.length === 0) {
    return null;
  }
  return {
    latitude: Number(results[0].lat),
    longitude: Number(results[0].lon),
  };
}

async function findCoordinates(place, city, zipcode) {
  const shortName = place.replace(/\s+park$/i, '');
  const attempts = [
    `${place}, ${city}`,
    `${shortName}, ${city}`,
    `${place}, ${zipcode}`,
    zipcode,
  ];

  for (const query of attempts) {
    const coordinates = await searchNominatim(query);
    if (coordinates) {
      return coordinates;
    }
  }
  return null;
}

export default function CreateGamePage({ user }) {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    sport: '',
    skillLevel: '',
    location: '',
    city: '',
    zipcode: '',
    date: '',
    time: '',
    maxPlayers: '',
    description: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  function handleSubmit(event) {
    event.preventDefault();
    if (!user) { return; }
    setError('');
    setSubmitting(true);
    const newGame = {
      title: `${form.sport} at ${form.location.trim()}`,
      sport: form.sport,
      skillLevel: form.skillLevel,
      location: `${form.location.trim()}, ${form.city}`,
      city: form.city,
      zipcode: form.zipcode.trim(),
      date: form.date,
      time: form.time,
      maxPlayers: Number(form.maxPlayers),
      players: 1,
      description: form.description.trim(),
      hostId: user.uid,
      hostName: user.displayName || 'Host',
      createdAt: Date.now(),
    };
    findCoordinates(form.location.trim(), form.city, form.zipcode.trim()).then((coordinates) => {
      if (!coordinates) {
        setError('Could not find that ZIP code. Please check it and try again.');
        setSubmitting(false);
        return;
      }
      const gameToPublish = {
        ...newGame,
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
      };
      return push(ref(db, 'games'), gameToPublish)
        .then((newGameRef) => {
          navigate(`/queue/${newGameRef.key}`);
        })
        .catch((error) => {
          console.error(error);
          setError('Could not publish the game. Please try again.');
          setSubmitting(false);
        });
    })
    .catch((error) => {
      console.error(error);
      setError('Could not look up the location. Please try again.');
      setSubmitting(false);
    });
  }

  if (!user) {
    return (
      <main>
        <section className="game-search">
          <div className="form-container">
            <h2>Log in to host a game</h2>
            <p>You need an account to create a pickup game.</p>
            <Link to="/login">Log In / Sign Up</Link>
          </div>
        </section>
      </main>
    );
  }

  const cityOptions = CITIES.map((city) => {
    return <option key={city.name} value={city.name}>{city.name}</option>;
  });

  return (
    <main>
      <section className="game-search">
        <div className="form-container">
          <h2>Game Details</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="sport-select">Sport</label>
            <select
              name="sport"
              id="sport-select"
              value={form.sport}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a sport</option>
              <option value="Baseball">Baseball</option>
              <option value="Basketball">Basketball</option>
              <option value="Volleyball">Volleyball</option>
              <option value="Soccer">Soccer</option>
              <option value="Tennis">Tennis</option>
              <option value="Pickleball">Pickleball</option>
            </select>

            <label htmlFor="skill-level">Skill Level</label>
            <select
              name="skillLevel"
              id="skill-level"
              value={form.skillLevel}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a skill level</option>
              <option value="All Levels">All levels Welcome</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <label htmlFor="city-select">City</label>
            <select
              name="city"
              id="city-select"
              value={form.city}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a city</option>
              {cityOptions}
            </select>

            <div className="location-row">
              <div className="location-field">
                <label htmlFor="location">Park or Court</label>
                <input
                  type="text"
                  name="location"
                  id="location"
                  placeholder="e.g. Green Lake Park"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="zipcode-field">
                <label htmlFor="zipcode">ZIP Code</label>
                <input
                  type="text"
                  name="zipcode"
                  id="zipcode"
                  placeholder="e.g. 98195"
                  inputMode="numeric"
                  maxLength={5}
                  value={form.zipcode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="datetime-row">
              <div className="date-field">
                <label htmlFor="game-date">Date</label>
                <input
                  type="date"
                  id="game-date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="time-field">
                <label htmlFor="game-time">Time</label>
                <input
                  type="time"
                  id="game-time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label htmlFor="max-players">Max Players</label>
            <input
              type="number"
              id="max-players"
              name="maxPlayers"
              min="2"
              max="30"
              placeholder="e.g. 10"
              value={form.maxPlayers}
              onChange={handleChange}
              required
            />

            <label htmlFor="game-description">Description</label>
            <textarea
              id="game-description"
              name="description"
              rows={4}
              placeholder="Tell more about your games!"
              value={form.description}
              onChange={handleChange}
            />

            {error && <p role="alert">{error}</p>}
            <button type="submit" disabled={submitting}>
              {submitting ? 'Publishing...' : 'Publish Game'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}