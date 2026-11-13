import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from "./components/Navbar.jsx";
import HomePage  from "./pages/homepage.jsx";
export default function App() {
    return (
        <BrowserRouter>
        <Navbar />
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/my-games" element={<h1>My Games</h1>} />
            <Route path="/cerate-game" element={<h1>Create a Game</h1>} />
            <Route path="/profile" element={<h1>My Profile</h1>} />
            <Route path="/login" element={<h1>Log In</h1>} />
        </Routes>
        </BrowserRouter>
    );
}

