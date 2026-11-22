import { useState } from 'react';
import { useNavigate } from 'react-router';
import './CreateGamePage.css';

export default function CreateGamePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    sport: '',
    skillLevel: '',
    location: '',
    zipcode: '',
    date: '',
    time: '',
    maxPlayers: '',
    description: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('New game:', form);
    navigate('/my-games');
  };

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
              <option value="baseball">Baseball</option>
              <option value="basketball">Basketball</option>
              <option value="volleyball">Volleyball</option>
              <option value="soccer">Soccer</option>
              <option value="tennis">Tennis</option>
              <option value="pickleball">Pickleball</option>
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
              <option value="all">All levels Welcome</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>

            <div className="location-row">
              <div className="location-field">
                <label htmlFor="location">Location</label>
                <input
                  type="text"
                  name="location"
                  id="location"
                  placeholder="Enter Location"
                  value={form.location}
                  onChange={handleChange}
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

            <button type="submit">Publish Game</button>
          </form>
        </div>
      </section>
    </main>
  );
}