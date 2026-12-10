export default function SpotsLeft({ players, maxPlayers }) {
    const spotsOpen = maxPlayers - players;

    if (spotsOpen > 0) {
        return (
            <p className="spots-left">
                Spots: {spotsOpen} of {maxPlayers} remaining | Spots are open!
            </p>
        );
    }

    return (
        <p className="spots-left">
            Spots: {spotsOpen} of {maxPlayers} remaining | Game is full.
        </p>
    );
}