import { use } from "react";
import flagImg from "../assets/images/flagpng.jpg";
import userImg from "../assets/images/user01.png";
export default function AvailablePlayers({ playersPromise }) {
  const PlayersData = use(playersPromise);
  console.log(PlayersData);
  return (
    <div className="max-w-[1320px] mx-auto grid grid-cols-3 gap-x-20 gap-y-20">
      {PlayersData.map((player) => (
        <div key={player.id} className="card bg-base-100 w-96 shadow-sm p-4">
          <figure>
            <img
              className="w-full h-[240px] object-cover"
              src={player.player_image}
              alt="Image"
            />
          </figure>
          <div className="mt-4">
            <div className="flex">
              <img className="h-7" src={userImg} alt="user" />
              <h2 className="card-title ml-2">{player.player_name}</h2>
            </div>
            <div className="flex justify-between mt-4 border-b-1 border-gray-400 pb-4">
              <div className="flex items-center">
                <img className="h-7" src={flagImg} alt="flag" />
                <span className="ml-2 font-semibold">
                  {player.player_country}
                </span>
              </div>
              <button className="btn">{player.playing_role}</button>
            </div>
            <div className="flex justify-between font-bold py-1.5">
              <span>Rating :</span>
              <span>{player.rating}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="font-bold">{player.batting_style}</span>
              <span>{player.bowling_style}</span>
            </div>
            <div className="card-actions mt-4 flex justify-between items-center">
              <p className="font-bold">Price: {player.price}</p>
              <button className="btn">Choose Player</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
