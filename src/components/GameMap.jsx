import { useEffect, useState } from 'react';
import { Map, Marker, Popup, setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';

setWorkerUrl(workerUrl);
const SPORT_EMOJIS = {
  baseball: '⚾',
  basketball: '🏀',
  football: '🏈',
  volleyball: '🏐',
  soccer: '⚽',
  tennis: '🎾',
  frisbee: '🥏',
  pingpong: '🏓',
  pickleball: '🌕',
};
export default function GameMap({ games }) {
  const [map, setMap] = useState(null);
  useEffect(() => {
    const gameMap = new Map({
      container: 'game-map',
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [-122.3321, 47.6062],
      zoom: 11,
    });
    setMap(gameMap);
    function removeMap() {gameMap.remove();}
    return removeMap;
  }, []);
  useEffect(() => {
    if (!map) {return;}
    const markers = [];
    for (const game of games) {
      const { latitude, longitude, sport, title, location } = game;
      const isLatitudeValid = typeof latitude === 'number' && latitude >= -90 && latitude <= 90;
      const isLongitudeValid = typeof longitude === 'number' && longitude >= -180 && longitude <= 180;
      if (!isLatitudeValid || !isLongitudeValid) {
        continue; }
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'game-map-pin';
      pin.textContent = SPORT_EMOJIS[sport.toLowerCase()] || '📍';
      pin.setAttribute('aria-label', `${title} at ${location}`);
      const popupContent = document.createElement('div');
      popupContent.className = 'game-map-popup';
      popupContent.textContent = title;
      const detailsLink = document.createElement('a');
      detailsLink.href = `/queue/${game.id}`;
      detailsLink.className = 'game-map-details-link';
      detailsLink.textContent = '→';
      detailsLink.setAttribute('aria-label', `View details for ${title}`);
      popupContent.appendChild(detailsLink);
      const popup = new Popup().setDOMContent(popupContent);
      const marker = new Marker({ element: pin }).setLngLat([longitude, latitude]).setPopup(popup).addTo(map);
      markers.push(marker);
    }
    function removeMarkers() {
      for (const marker of markers) {
        marker.remove();
      }
    }
    return removeMarkers;
  }, [map, games]);
  return <div id="game-map" className="game-map-canvas" />;
}