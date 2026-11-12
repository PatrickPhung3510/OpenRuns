import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

document.title = 'Openruns | Pickup Sports Finder';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <div className="site-title">
            <h1>Openruns</h1>
            <p>Pickup Sports Finder</p>
        </div>
        <App />
    </StrictMode>
)
