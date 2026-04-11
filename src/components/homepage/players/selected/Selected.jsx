import { RiDeleteBin6Line } from "react-icons/ri";
import '../../../../styles/Selected.css'
const Selected = ({setCoin, coin, selectedPlayers, setSelectedPlayers}) => {
    console.log(selectedPlayers);
    const handleDelete = (player) => {
        alert(`${player.player_name} has been removed from the selected players!`);
        let newSelected = selectedPlayers.filter(key => key.player_name != player.player_name);
        setSelectedPlayers(newSelected);
        let balance = Number(coin) + Number(player.price);
        setCoin(balance);
    }
    
    return (
        <div className="space-y-6">
            {
                selectedPlayers.length == 0 ?
                <div className="text-center py-20">
                    <h2 className="text-xl text-[#131313]/30 font-semibold">No player selected yet</h2>
                    <p className="text-[#131313]/30">Go to Available tab to select players</p>
                </div>
                : 
                selectedPlayers.map(player => {
                return (
                <div key={player.player_name} className="bg-base-100 border rounded-3xl p-6 flex justify-between items-center">
                    <div className="flex gap-6 items-center">
                        <img src={player.playerimg} alt="" width="80px"height="80px" />
                        <div>
                            <h2 className="text-xl font-semibold">{player.player_name}</h2>
                            <p>{player.batting_style}</p>
                            <p>{player.bowling_style}</p>
                        </div>
                    </div>
                    <div>
                        <button onClick={() => handleDelete(player)} class="btn btn-ghost text-red-500">
                            <RiDeleteBin6Line />
                        </button>
                    </div>
                </div>
                
            )})}
            
        </div>
    );
};

export default Selected;