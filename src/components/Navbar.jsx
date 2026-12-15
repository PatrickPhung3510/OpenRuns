import { Link, NavLink, useNavigate } from 'react-router';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase.js';
import './Navbar.css';

export default function Navbar({ isLoggedIn }) {
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut(auth);
    navigate('/login');
  }

  return (
    <header className="site-header">
      <nav className="main-nav" aria-label="Main navigation">
        <Link to="/" className="homepage">
          Pickup Sports Finder<span>.</span>
        </Link>
        <ul className="navLinks navLinks-games">
          <li>
            <NavLink to="/" end>Find Games</NavLink>
          </li>
          <li>
            <NavLink to="/my-games">My Games</NavLink>
          </li>
          <li>
            <NavLink to="/create-game">Create a Game</NavLink>
          </li>
        </ul>
        <ul className="navLinks navLinks-login">
          <li className="nav-login">
            {isLoggedIn
              ? <NavLink to="/profile">My Profile</NavLink>
              : <NavLink to="/login" className="nav-cta">Log In / Sign Up</NavLink>}
          </li>
          {isLoggedIn && (
            <li className="nav-logout">
              <button type="button" className="logout-button" onClick={handleLogout}>
                Log Out
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}