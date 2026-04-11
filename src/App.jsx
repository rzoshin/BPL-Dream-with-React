import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/homepage/banner/Banner";
import Players from "./components/homepage/players/Players";
import Navbar from "./components/navbar/Navbar";
import Subscribe from "./components/homepage/subscription/Subscribe";

// Data
const fetchPlayer = async () => {
  const res = await fetch('/data.json');
  return res.json();
}
function App() {
  const playersPromise = fetchPlayer();
  const [coin, setCoin] = useState(5000000);
  return (
    <div className="max-w-[82%] mx-auto">
      <header>
        <Navbar coin={coin}></Navbar>
        <Banner/>
        <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
          <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin}/>
        </Suspense>
        <Subscribe></Subscribe>
        
      </header>
    </div>
  );
}

export default App;
