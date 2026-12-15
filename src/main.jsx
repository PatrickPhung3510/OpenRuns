import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

document.title = 'Openruns | Pickup Sports Finder';

createRoot(document.getElementById('root')).render(
    <App />
);
