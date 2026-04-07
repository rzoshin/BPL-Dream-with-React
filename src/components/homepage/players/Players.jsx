import { use, useState } from "react";
import Available from "./available/Available";
import Selected from "./selected/Selected";

const Players = ({playersPromise, setCoin, coin}) => {
    const players = use(playersPromise)
    console.log(players)

    const [selectedType, setSelectedType] = useState("available");
    console.log(selectedType);
    return (
        <div className="my-8">
            <div className="flex justify-between items-center mb-5">
                {
                    selectedType == "available" ? <h2 className="font-bold text-[28px]">Available Players</h2> : <h2 className="font-bold text-[28px]">Selected Players</h2>
                }
                <div>
                    <button onClick={() => {setSelectedType("available")}}className={`btn ${selectedType == "available" ? 'bg-[#E7FE29]' : ''} rounded-r-none rounded-l-xl`}>Available</button>
                    <button onClick={() => {setSelectedType("selected")}} className={`btn ${selectedType == "selected" ? 'bg-[#E7FE29]' : ''} rounded-l-none rounded-r-xl`}>Selected</button>
                </div>
            </div>
            {
                selectedType == "available" ? <Available players={players} setCoin={setCoin} coin={coin}/> : <Selected players={players} />
            }
            
        </div>
    );
};

export default Players;