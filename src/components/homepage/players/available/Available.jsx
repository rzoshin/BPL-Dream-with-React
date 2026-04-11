import Card from "../../../ui/Card";

const Available = ({ players, setCoin, coin, selectedPlayers, setSelectedPlayers}) => {
  return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.map((player) => {
          return <Card key={player.player_name} player={player} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Card>;
        })}
      </div>
  );
};

export default Available;
