import {BrowserRouter, Routes, Route} from 'react-router';
import Navbar from "./components/Navbar.jsx";
import Footer from './components/Footer.jsx';
import HomePage  from "./pages/HomePage.jsx";
import LoginPage from './pages/LoginPage.jsx';
import CreateGamePage from './pages/CreateGamePage.jsx';
import MyGamePage from './pages/MyGamePage.jsx';
import QueuePage from './pages/QueuePage.jsx';

export default function App() {
    return (
        <BrowserRouter>
        <div className="site-title">
            <h1>Openruns</h1>
            <p>Pickup Sports Finder</p>
        </div>
        <Navbar />
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/my-games" element={<MyGamePage />} />
            <Route path="/create-game" element={<CreateGamePage />} />
            <Route path="/profile" element={<h1>My Profile</h1>} />
            <Route path="/login" element={<LoginPage />} />
        </Routes>
        <Footer />
        </BrowserRouter>
    );
}

