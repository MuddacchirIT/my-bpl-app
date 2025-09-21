import dollarImg from "../assets/images/dollar01.png";
import navImg from "../assets/images/logo.png";
export default function Navber() {
  return (
    <div className="max-w-[1320px] mx-auto bg-[#CFF0DC] mb-5">
      <div className="navbar bg-base-100 shadow-sm mt-5">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">
            <img className="w-[60px] h-[60px]" src={navImg} alt="" />
          </a>
        </div>
        <div className="flex justify-center items-center gap-2 shadow-xl h-[48px] w-[120px] rounded-xl border border-gray-300">
          <span>0</span>
          <span>Coin</span>
          <img
            className="w-[20px] h-[20px] rounded-full"
            src={dollarImg}
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
