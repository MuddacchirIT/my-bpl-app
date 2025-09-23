import { Suspense } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers";
import Navber from "./components/Navbar";
import SelectedPlayers from "./components/SelectedPlayers";

const fetchPlayers = async () => {
  const res = await fetch("../public/players.json");
  return res.json();
};
function App() {
  const playersPromise = fetchPlayers();
  return (
    <>
      <Navber></Navber>
      <Suspense
        fallback={<span className="loading loading-bars loading-xl"></span>}
      >
        <AvailablePlayers playersPromise={playersPromise}></AvailablePlayers>
      </Suspense>

      <SelectedPlayers></SelectedPlayers>
    </>
  );
}

export default App;
