import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function StartForm({ user, onLogout, onStart }) {
  const [gameCode, setGameCode] = useState("");
  const [hasProgress, setHasProgress] = useState(false);
  const [progressData, setProgressData] = useState(null);
  const navigate = useNavigate();

  // Cek apakah ada progress tersimpan (yang belum selesai)
  useEffect(() => {
    const progress = JSON.parse(localStorage.getItem("quizProgress") || "null");
    if (progress && !progress.isFinished) {
      setHasProgress(true);
      setProgressData(progress);
    } else {
      setHasProgress(false);
      setProgressData(null);
    }
  }, []);

  // Join pakai kode game
  const handleJoin = (e) => {
    e.preventDefault();
    if (!gameCode.trim()) return alert("Masukkan kode game dulu ya 🎮");

    localStorage.setItem("currentQuizCode", gameCode);
    onStart?.({ type: "custom", code: gameCode });
    navigate(`/quiz?code=${gameCode}`);
  };

  // 🔹 Pilih kategori umum
  const handleSelectQuiz = (title) => {
    localStorage.setItem("currentQuizCategory", title);
    onStart?.(title);
    navigate(`/quiz?category=${encodeURIComponent(title)}`);
  };

  //  Lanjutkan quiz yang belum selesai
  const handleContinue = () => {
    if (!progressData) return alert("Tidak ada quiz yang bisa dilanjutkan 😅");
    navigate(`/quiz?resume=true`);
  };

  //  Mulai quiz baru (hapus progress lama)
  const handleStartNew = () => {
    localStorage.removeItem("quizProgress");
    setHasProgress(false);
    const lastCategory =
      localStorage.getItem("currentQuizCategory") || "Soal Umum";
    onStart?.(lastCategory);
    navigate(`/quiz?category=${encodeURIComponent(lastCategory)}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    onLogout?.();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-b from-indigo-100 to-indigo-300 font-[Poppins,sans-serif] px-6 py-10">
      {/* Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-12">
        <div className="bg-[#d7f87d] text-gray-800 font-semibold px-6 py-2 rounded-full text-lg shadow">
          Halo, {user?.name || "Pemain"} 👋
        </div>
        <button
          onClick={handleLogout}
          className="bg-[#d7f87d] text-gray-900 font-semibold px-6 py-2 rounded-full text-lg hover:bg-lime-300 transition"
        >
          Logout
        </button>
      </div>

      {/* 🔸 Tombol Lanjutkan / Mulai Baru jika ada progress */}
      {hasProgress && (
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <button
            onClick={handleContinue}
            className="bg-[#a58cfb] text-white px-8 py-4 rounded-full font-semibold text-lg shadow hover:bg-[#967cf6] active:scale-95 transition"
          >
            🔁 Lanjutkan Quiz Sebelumnya
          </button>
          <button
            onClick={handleStartNew}
            className="bg-[#f6c76e] text-gray-900 px-8 py-4 rounded-full font-semibold text-lg shadow hover:bg-[#ffd88c] active:scale-95 transition"
          >
            ✨ Mulai Quiz Baru
          </button>
        </div>
      )}

      {/* Gabung dengan Kode Game */}
      <form
        onSubmit={handleJoin}
        className="flex w-full max-w-3xl bg-[#a58cfb] rounded-full overflow-hidden shadow-lg mb-12"
      >
        <input
          type="text"
          value={gameCode}
          onChange={(e) => setGameCode(e.target.value)}
          placeholder="Masukkan Kode Game (misal: ABC123)"
          className="flex-1 px-6 py-4 text-lg bg-[#a58cfb] text-white placeholder-white focus:outline-none"
        />
        <button
          type="submit"
          className="bg-[#f6c76e] text-gray-900 font-semibold px-8 py-4 rounded-r-full hover:bg-[#ffd88c] active:scale-95 transition-all"
        >
          Gabung
        </button>
      </form>

      {/* Pilihan Quiz Umum */}
      <div className="w-full max-w-3xl text-left">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Coba Quiz Seru Lainnya ✨
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {["Soal Matematika", "Soal Bahasa", "Soal IPA", "Soal Umum"].map(
            (title, i) => (
              <button
                key={i}
                onClick={() => handleSelectQuiz(title)}
                className="bg-[#f6c76e] text-gray-900 py-4 rounded-full text-lg font-medium shadow hover:bg-[#ffd88c] active:scale-95 transition"
              >
                {title}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
