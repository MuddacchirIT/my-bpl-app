import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers";
import Navber from "./components/Navbar";
import SelectedPlayers from "./components/SelectedPlayers";

const fetchPlayers = async () => {
  const res = await fetch("../public/players.json");
  return res.json();
};
function App() {
  const [toggle, setToggle] = useState(true);
  const playersPromise = fetchPlayers();
  return (
    <>
      <Navber></Navber>
      <div className="max-w-[1320px] mx-auto flex justify-between">
        <h1 className="text-2xl font-semibold">Available Players</h1>
        <div>
          <button
            onClick={() => setToggle(true)}
            className={`p-3 border-1 border-gray-800 text-xl font-semibold rounded-l-2xl rounded-r-0 ${
              toggle === true ? "bg-[#E7FE29]" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`p-3 border-1 border-gray-800 text-xl font-semibold rounded-r-2xl rounded-l-0 ${
              toggle === false ? "bg-[#E7FE29]" : ""
            }`}
          >
            Selected <span>(0)</span>
          </button>
        </div>
      </div>
      {toggle === true ? (
        <Suspense
          fallback={<span className="loading loading-bars loading-xl"></span>}
        >
          <AvailablePlayers playersPromise={playersPromise}></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers></SelectedPlayers>
      )}
    </>
  );
}

export default App;
