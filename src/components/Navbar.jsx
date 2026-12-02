import { Link, NavLink } from 'react-router';
import './Navbar.css';

export default function Navbar({ isLoggedIn }) {
    return(
    <header className="site-header">
        <nav className="main-nav" aria-label="Main navigation">
            <Link to="/" className="homepage">Pickup Sports Finder<span>.</span></Link>
            <ul className="navLinks">
                <li>
                    <NavLink to="/" end>Find Games</NavLink>
                </li>
                <li>
                    <NavLink to="/my-games">My Games</NavLink>
                </li>
                <li>
                    <NavLink to="/create-game">Create a Game</NavLink>
                </li>
				<li>{isLoggedIn ? (<NavLink to="/profile">My Profile</NavLink>) :
                (<NavLink to="/login">Log In</NavLink>)}
                </li>
            </ul>
        </nav>
    </header>
    );
}