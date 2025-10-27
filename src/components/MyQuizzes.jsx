import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MyQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const saved = JSON.parse(localStorage.getItem("localQuizzes") || "[]");
    const myQuizzes = saved.filter((q) => q.createdBy === user?.name);
    setQuizzes(myQuizzes);
  }, []);

  const handleDelete = (code) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) return;
    const all = JSON.parse(localStorage.getItem("localQuizzes") || "[]");
    const updated = all.filter((q) => q.code !== code);
    localStorage.setItem("localQuizzes", JSON.stringify(updated));
    setQuizzes(updated);
  };

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("currentQuizCategory");
    localStorage.removeItem("quizProgress");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-300 py-10 font-[Poppins,sans-serif]">
      <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-md p-10 rounded-3xl shadow-xl border border-white/30">
        {/* Header with Logout */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800">My Quizzes</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-semibold transition"
          >
            Logout
          </button>
        </div>

        {quizzes.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">
            You haven't created any quizzes yet
          </p>
        ) : (
          quizzes.map((quiz) => (
            <div
              key={quiz.code}
              className="bg-gradient-to-br from-white to-green-50 rounded-2xl p-6 shadow-md mb-8 hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-2xl text-gray-800">
                  {quiz.title}
                </h3>
                <span className="text-sm text-gray-500 italic">
                  Created by:{" "}
                  <span className="font-semibold text-green-700">
                    {quiz.createdBy || "Unknown"}
                  </span>
                </span>
              </div>

              <div className="text-gray-700 space-y-1 mb-4">
                <p>
                  <span className="font-semibold">Number of Questions:</span>{" "}
                  {quiz.questions.length}
                </p>
                <p>
                  <span className="font-semibold">Quiz Code:</span>{" "}
                  <span className="bg-yellow-200 px-2 py-1 rounded-md font-mono">
                    {quiz.code}
                  </span>
                </p>
              </div>

              <div className="flex gap-3 mb-5">
                <button
                  onClick={() => navigate(`/quiz?code=${quiz.code}`)}
                  className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 font-semibold transition"
                >
                  Play Quiz
                </button>
                <button
                  onClick={() => handleDelete(quiz.code)}
                  className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 font-semibold transition"
                >
                  Delete
                </button>
              </div>

              {quiz.results && quiz.results.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-3 text-gray-700 text-lg">
                    Player Results:
                  </h4>
                  <div className="overflow-x-auto rounded-lg border border-gray-200">
                    <table className="w-full text-sm border-collapse">
                      <thead className="bg-gray-100 text-gray-700">
                        <tr>
                          <th className="p-3 border">Player Name</th>
                          <th className="p-3 border">Final Score</th>
                          <th className="p-3 border">Date Played</th>
                        </tr>
                      </thead>
                      <tbody>
                        {quiz.results.map((r, i) => (
                          <tr
                            key={i}
                            className={`text-center ${
                              i % 2 === 0 ? "bg-white" : "bg-gray-50"
                            } hover:bg-green-50`}
                          >
                            <td className="border p-3 font-medium text-gray-700">
                              {r.player}
                            </td>
                            <td className="border p-3">
                              <span
                                className={`px-3 py-1 rounded-full text-white font-semibold ${
                                  r.score >= 80
                                    ? "bg-green-500"
                                    : r.score >= 50
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                                }`}
                              >
                                {r.score}
                              </span>
                            </td>
                            <td className="border p-3 text-gray-600">
                              {r.date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))
        )}

        <div className="mt-10 text-center">
          <button
            onClick={() => navigate("/create")}
            className="bg-green-500 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-green-600 transition shadow-md hover:shadow-lg"
          >
            + Create New Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
