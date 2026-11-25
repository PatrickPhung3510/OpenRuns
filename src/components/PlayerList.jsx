export default function PlayerList({ count }) {
  if (count <= 0) {
    return <p className="player-empty">No players have joined</p>;
  }

  const avatars = [];
  for (let index = 0; index < count; index++) {
    avatars.push(
      <li key={index}>
        <img src="/img/Profile_Placeholder.png" alt="" />
      </li>
    );
  }

  return <ul className="player-list">{avatars}</ul>;
}