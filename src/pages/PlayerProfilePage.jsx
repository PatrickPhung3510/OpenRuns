import { useParams } from 'react-router';
import ProfilePage from './ProfilePage.jsx';

export default function PlayerProfilePage({ games }) {
  const { gameId, requestId } = useParams();
  const game = games.find((item) => item.id === gameId);
  const request = game
    ? game.requests.find((item) => item.id === requestId)
    : undefined;
  if (!request) {
    return <main><h1>Player profile not found</h1></main>;
  }
  return <ProfilePage profile={request.player} readOnly />;
}