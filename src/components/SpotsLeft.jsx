export default function SpotsLeft({ players, maxPlayers }) {
  const spotsOpen = Math.max(maxPlayers - players, 0);

  let message = 'Game is full.';
  if (spotsOpen > 0) {
    message = 'Spots are open!';
  }

  return (
    <p className="spots-left">
      Spots: {spotsOpen} of {maxPlayers} remaining | {message}
    </p>
  );
}