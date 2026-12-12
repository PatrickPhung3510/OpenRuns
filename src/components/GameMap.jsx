import { useEffect } from 'react';
import { Map, setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';

setWorkerUrl(workerUrl);

export default function GameMap() {
  useEffect(() => {
    const map = new Map({
      container: 'game-map',
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [-122.3321, 47.6062],//seattle coordinate
      zoom: 11,
    });
    function removeMap() {
      map.remove();
    }
    return removeMap;
  }, []);
  return <div id="game-map" className="game-map-canvas" />;
}