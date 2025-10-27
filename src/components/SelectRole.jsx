import React from "react";
import { useNavigate } from "react-router-dom";
import { FaGamepad, FaEdit } from "react-icons/fa";
import Logo from "../assets/logo.png";

export default function SelectRole({ onSelectRole }) {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    onSelectRole(role);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-indigo-100 to-indigo-300 font-[Poppins,sans-serif] px-6 relative overflow-hidden">
      <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-indigo-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-80px] w-96 h-96 bg-green-200 rounded-full opacity-30 animate-pulse"></div>

      <div className="text-center w-full max-w-2xl bg-white/50 backdrop-blur-md rounded-3xl p-12 shadow-xl">
        <img src={Logo} alt="Quizin Logo" className="mx-auto w-24 h-24 mb-6" />

        <h1 className="text-5xl font-extrabold text-gray-800 mb-6 drop-shadow-sm">
          Select Your Role
        </h1>
        <p className="text-gray-700 mb-12 text-lg">
          Ready for the challenge? Choose your role below!
        </p>

        <div className="flex flex-col md:flex-row gap-8 justify-center">
          <button
            onClick={() => handleSelect("player")}
            className="flex items-center gap-3 justify-center bg-indigo-500 text-white px-12 py-6 rounded-2xl text-2xl font-semibold shadow-lg hover:bg-indigo-600 hover:scale-105 transition-all"
          >
            <FaGamepad className="text-3xl" />
            Player
          </button>
          <button
            onClick={() => handleSelect("creator")}
            className="flex items-center gap-3 justify-center bg-green-400 text-gray-900 px-12 py-6 rounded-2xl text-2xl font-semibold shadow-lg hover:bg-green-500 hover:scale-105 transition-all"
          >
            <FaEdit className="text-3xl" />
            Quiz Creator
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-12 z-10">
        © 2025 Quizin — Learn while having fun
      </p>
    </div>
  );
}
