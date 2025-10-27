import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function Result({ answers, total, onRestart, onLogout }) {
  const correct = answers.filter((a) => a.isCorrect).length;
  const wrong = answers.length - correct;
  const unanswered = total - answers.length;
  const score = correct * 10;

  const stats = [
    { label: "Total Soal", value: total, color: "bg-[#94f8ef]" },
    {
      label: "Jumlah Dikerjakan",
      value: answers.length,
      color: "bg-[#f8a7a7]",
    },
    { label: "Benar", value: correct, color: "bg-[#ebf87d]" },
    { label: "Salah", value: wrong, color: "bg-[#f6d57a]" },
    { label: "Belum Dijawab", value: unanswered, color: "bg-[#8ca2f8]" },
    { label: "Total Score", value: score, color: "bg-[#f88cf8]" },
  ];

  //Simpan hasil ke quiz di localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const quizProgress = JSON.parse(
      localStorage.getItem("quizProgress") || "{}"
    );
    const quizCode =
      quizProgress?.code || localStorage.getItem("currentQuizCode");

    if (!user || !quizCode) return;

    const allQuizzes = JSON.parse(localStorage.getItem("localQuizzes") || "[]");
    const updated = allQuizzes.map((quiz) => {
      if (quiz.code === quizCode) {
        const newResult = {
          player: user.name,
          score,
          date: new Date().toLocaleString(),
        };
        const results = quiz.results
          ? [...quiz.results, newResult]
          : [newResult];
        return { ...quiz, results };
      }
      return quiz;
    });

    localStorage.setItem("localQuizzes", JSON.stringify(updated));

    localStorage.removeItem("quizProgress");
    localStorage.removeItem("currentQuizCode");
  }, [score]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#a58cfb] font-[Poppins,sans-serif] px-6 py-10 text-gray-800">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-[#dbf873] text-gray-800 font-semibold text-2xl px-10 py-3 rounded-full shadow mb-10"
      >
        Hasil Quiz
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="bg-[#b38cfb] rounded-3xl p-10 shadow-lg w-full max-w-md space-y-6"
      >
        {stats.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center text-lg font-medium"
          >
            <span>{item.label}</span>
            <span
              className={`${item.color} px-6 py-2 rounded-full min-w-[130px] text-center shadow-md`}
            >
              {item.value}
            </span>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="flex gap-4 mt-10"
      >
        <button
          onClick={onRestart}
          className="bg-[#d48cf8] text-white font-medium px-6 py-2 rounded-full shadow hover:brightness-110 transition"
        >
          Kembali ke Beranda
        </button>
        <button
          onClick={onLogout}
          className="bg-[#dbf873] text-gray-800 font-medium px-6 py-2 rounded-full shadow hover:brightness-110 transition"
        >
          Logout
        </button>
      </motion.div>
    </div>
  );
}
