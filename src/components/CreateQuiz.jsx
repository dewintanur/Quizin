import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateQuiz() {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState({
    question: "",
    answers: ["", "", "", ""],
    correct: "",
  });

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleAddQuestion = () => {
    if (!current.question || !current.correct) {
      alert("Lengkapi pertanyaan dan jawaban benar!");
      return;
    }
    setQuestions([...questions, current]);
    setCurrent({ question: "", answers: ["", "", "", ""], correct: "" });
  };

  const handleSaveQuiz = () => {
    if (!title || questions.length === 0) {
      alert("Isi judul dan minimal 1 soal!");
      return;
    }

    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    const all = JSON.parse(localStorage.getItem("localQuizzes") || "[]");

    all.push({
      code,
      title,
      questions,
      createdBy: user?.name || "Unknown",
      results: [],
    });

    localStorage.setItem("localQuizzes", JSON.stringify(all));

    alert(`Quiz berhasil dibuat! Kode kamu: ${code}`);
    navigate("/myquizzes");
  };

  return (
    <div className="min-h-screen bg-indigo-100 flex flex-col items-center py-10 font-[Poppins,sans-serif]">
      <div className="bg-white shadow-lg rounded-3xl p-8 w-full max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-6">Buat Quiz Baru</h2>

        <input
          type="text"
          placeholder="Judul Quiz"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />

        <div className="mb-6">
          <input
            type="text"
            placeholder="Pertanyaan"
            value={current.question}
            onChange={(e) =>
              setCurrent({ ...current, question: e.target.value })
            }
            className="w-full p-3 border rounded-lg mb-3"
          />
          {current.answers.map((ans, i) => (
            <input
              key={i}
              type="text"
              placeholder={`Jawaban ${i + 1}`}
              value={ans}
              onChange={(e) => {
                const newAns = [...current.answers];
                newAns[i] = e.target.value;
                setCurrent({ ...current, answers: newAns });
              }}
              className="w-full p-2 border rounded-lg mb-2"
            />
          ))}
          <input
            type="text"
            placeholder="Jawaban benar"
            value={current.correct}
            onChange={(e) =>
              setCurrent({ ...current, correct: e.target.value })
            }
            className="w-full p-2 border rounded-lg mb-2"
          />
          <button
            onClick={handleAddQuestion}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Tambah Soal
          </button>
        </div>

        {questions.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-2">
              Soal yang sudah ditambahkan:
            </h3>
            <ul className="list-disc ml-6">
              {questions.map((q, i) => (
                <li key={i}>{q.question}</li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={handleSaveQuiz}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Simpan Quiz
        </button>
      </div>
    </div>
  );
}
