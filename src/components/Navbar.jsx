import { Link, NavLink } from 'react-router';
import './NavBar.css';

export default function Navbar({ isLoggedIn }) {
    return(
    <header className="site-header">
        <nav className="main-nav" aria-label="main-naviagation?">
            <Link to="/" className="homepage">Pickup Sports Finder</Link>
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