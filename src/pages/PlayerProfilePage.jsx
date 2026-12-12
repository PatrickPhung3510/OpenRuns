import { useParams } from 'react-router';
import ProfilePage from './ProfilePage.jsx';

export default function PlayerProfilePage({ joinRequests }) {
  const { gameId, requestId } = useParams();
  const request = joinRequests.find((item) => item.gameId === gameId && item.id === requestId);
  if (!request) {
    return <main><h1>Player profile not found</h1></main>;
  }
  return <ProfilePage profile={request.player} readOnly />;
}