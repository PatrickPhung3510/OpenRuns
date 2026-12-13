import { Link } from 'react-router';

const DEFAULT_AVATAR = '/img/Profile_Placeholder.png';

function RosterEntry({ name, avatarUrl, label, profilePath }) {
  const displayName = name || 'Player';

  let nameElement = <span className="roster-name">{displayName}</span>;
  if (profilePath) {
    nameElement = (
      <Link className="roster-name" to={profilePath}>{displayName}</Link>
    );
  }

  return (
    <li className="roster-entry">
      <img
        className="roster-avatar"
        src={avatarUrl || DEFAULT_AVATAR}
        alt=""
        width={40}
        height={40}
      />
      {nameElement}
      {label && <span className="roster-label">{label}</span>}
    </li>
  );
}

export default function PlayerRoster({ game }) {
  const acceptedPlayers = game.requests.filter(
    (request) => request.status === 'accepted' && request.listType === 'queue'
  );

  const playerEntries = acceptedPlayers.map((request) => {
    return (
      <RosterEntry
        key={request.id}
        name={request.player.name}
        avatarUrl={request.player.avatarUrl}
        profilePath={`/queue/${game.id}/players/${request.id}`}
      />
    );
  });

  const openSpots = game.maxPlayers - game.players;

  return (
    <div>
      <ul className="player-roster">
        <RosterEntry name={game.hostName} label="Host" />
        {playerEntries}
      </ul>
      {openSpots > 0 && (
        <p className="roster-open">
          {openSpots} {openSpots === 1 ? 'spot' : 'spots'} still open
        </p>
      )}
    </div>
  );
}