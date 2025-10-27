import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";

export default function Login({ onLogin, role }) {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Please enter your name 😊");

    const user = { name, loggedAt: Date.now(), role };
    localStorage.setItem("user", JSON.stringify(user));
    onLogin(user);

    // navigate based on role
    if (role === "player") {
      navigate("/start");
    } else if (role === "creator") {
      navigate("/myquizzes");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-indigo-100 to-indigo-300 font-[Poppins,sans-serif] px-6">
      <div className="text-center w-full max-w-2xl">
        <img src={Logo} alt="Quizin Logo" className="mx-auto w-24 h-24 mb-6" />

        <h1 className="text-5xl font-extrabold text-gray-800 mb-4 tracking-tight drop-shadow-sm">
          Welcome to{" "}
          <span className="text-indigo-600 drop-shadow-md">Quizin</span>
        </h1>
        <p className="text-lg text-gray-600 mb-12">
          Enter your name to start{" "}
          {role === "player" ? "playing" : "creating quizzes"}!
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex w-full bg-[#a58cfb] rounded-full overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-200"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name here..."
            className="flex-1 px-8 py-5 bg-[#a58cfb] text-white placeholder-white/80 text-lg focus:outline-none"
          />
          <button
            type="submit"
            className="bg-[#d7f87d] text-gray-900 px-10 py-5 font-bold text-lg rounded-r-full hover:bg-lime-300 active:scale-95 transition-all"
          >
            Start
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-12">
          © 2025 Quizin — Learn while having fun
        </p>
      </div>
    </div>
  );
}
