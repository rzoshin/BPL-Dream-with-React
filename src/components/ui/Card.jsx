import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa6";
import '../../styles/Card.css'
import { useState } from "react";
import { toast } from "react-toastify";

const Card = ({player, setCoin, coin, selectedPlayers, setSelectedPlayers}) => {
  const [isSelected, setSelected] = useState(false);
  const handleSelected = () => 
    {
    let newCoin = coin - player.price;
    if (newCoin >= 0) {
      setCoin(`${coin - player.price}`);
      setSelected(!isSelected);
      setSelectedPlayers([...selectedPlayers, player]);
      }
      else 
        {
        toast.error("You don't have enough coins to select this player.");
        return;
        }
        toast.success(`${player.player_name} has been selected!`); 
    }
  return (
    <div>
      <div className="card bg-base-100 border border-[#131313]/30 flex-column p-6 rounded-2xl">
        <figure>
          <img src={player.playerimg} alt={player.player_name} />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            <FaUser />
            {player.player_name}
          </h2>
          <div className="flex justify-between text-[#131313]/50">
            <span className="flex items-center gap-2">
              <FaFlag />
              {player.player_country}
            </span>
            <button className="badge badge-md text-[#131313]/50">
              {player.player_type}
            </button>
          </div>
          <div className="divider"></div>
          <div className="flex-column">
            <div className="font-bold mb-4">Rating: {player.rating}</div>
            <div className="flex justify-between mb-3">
              <span className="font-semibold">{player.batting_style}</span>
              <span className="font-normal text-[#131313]/70">
                {player.bowling_style}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <div className="font-semibold">Price: {player.price}</div>
              <button 
                className={`btn font-normal text-sm ${isSelected ? 'bg-[#E7FE29]' : ''}`}
                onClick={handleSelected}
                disabled={isSelected}
              >
                {isSelected ? 'Selected' : 'Choose Player'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
