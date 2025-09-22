import dollarImg from "../assets/images/dollar01.png";
import navImg from "../assets/images/logo.png";
export default function Navber() {
  return (
    <div className="max-w-[1320px] mx-auto bg-[#CFF0DC] my-5">
      <div className="navbar bg-base-100 rounded-sm border-0 shadow-sm py-5 mt-5">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">
            <img className="w-[60px] h-[60px]" src={navImg} alt="" />
          </a>
        </div>
        <div>
          <a href=""></a>
        </div>
        <div className="flex justify-center items-center gap-2 px-3 text-xl font-semibold shadow-xl h-[48px] w-auto rounded-xl border-0 bg-gray-100">
          <span>5000000000</span>
          <span>Dollar</span>
          <img
            className="w-[25px] h-[25px] rounded-full"
            src={dollarImg}
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
