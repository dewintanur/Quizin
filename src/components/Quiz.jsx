import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Result from "./Result";

function getLocalQuiz(code) {
  const all = JSON.parse(localStorage.getItem("localQuizzes") || "[]");
  return all.find((q) => q.code === code);
}

function decodeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function translateText(text) {
  const dictionary = {
    Which: "Manakah",
    What: "Apa",
    Who: "Siapa",
    "How many": "Berapa banyak",
    How: "Bagaimana",
    When: "Kapan",
    True: "Benar",
    False: "Salah",
    Question: "Pertanyaan",
    Answer: "Jawaban",
    and: "dan",
    or: "atau",
    is: "adalah",
  };
  let translated = text;
  for (const [en, id] of Object.entries(dictionary)) {
    const regex = new RegExp(`\\b${en}\\b`, "gi");
    translated = translated.replace(regex, id);
  }
  return translated;
}

export default function Quiz({ user }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [done, setDone] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const code = params.get("code");
  const isResume = params.get("resume") === "true";
  const categoryParam = params.get("category");

  //  Load pertanyaan
  useEffect(() => {
    async function loadQuestions() {
      const saved = JSON.parse(localStorage.getItem("quizProgress") || "null");

      if (isResume && saved && !saved.isFinished) {
        setQuestions(saved.questions);
        setAnswers(saved.answers || []);
        setCurrentIndex(saved.currentIndex || 0);
        setTimeLeft(saved.timeLeft || 60);
        return;
      }

      if (code) {
        const localQuiz = getLocalQuiz(code);
        if (!localQuiz) return navigate("/start");

        const formatted = localQuiz.questions.map((q) => ({
          question: q.question,
          correct: q.correct,
          answers: shuffleArray([...q.answers]),
        }));
        setQuestions(formatted);
        return;
      }

      const selectedCategory =
        categoryParam ||
        localStorage.getItem("currentQuizCategory") ||
        "Soal Umum";

      let apiUrl = "";
      switch (selectedCategory) {
        case "Soal Matematika":
          apiUrl =
            "https://opentdb.com/api.php?amount=10&category=19&type=multiple";
          break;
        case "Soal Bahasa":
          apiUrl =
            "https://opentdb.com/api.php?amount=10&category=10&type=multiple";
          break;
        case "Soal IPA":
          apiUrl =
            "https://opentdb.com/api.php?amount=10&category=17&type=multiple";
          break;
        default:
          apiUrl = "https://opentdb.com/api.php?amount=10&type=multiple";
      }

      try {
        const res = await fetch(apiUrl);
        const data = await res.json();

        const formatted = data.results.map((q) => ({
          question: translateText(decodeHtml(q.question)),
          correct: translateText(decodeHtml(q.correct_answer)),
          answers: shuffleArray([
            translateText(decodeHtml(q.correct_answer)),
            ...q.incorrect_answers.map((a) => translateText(decodeHtml(a))),
          ]),
        }));

        localStorage.setItem(
          `cached_${selectedCategory}`,
          JSON.stringify(formatted)
        );
        setQuestions(formatted);
      } catch {
        const cached = JSON.parse(
          localStorage.getItem(`cached_${selectedCategory}`) || "[]"
        );
        setQuestions(
          cached.length > 0
            ? cached
            : [
                {
                  question: "API sedang dibatasi. Ini soal contoh:",
                  correct: "Jawaban benar",
                  answers: shuffleArray([
                    "Jawaban benar",
                    "Salah 1",
                    "Salah 2",
                    "Salah 3",
                  ]),
                },
              ]
        );
      }
    }

    loadQuestions();
  }, [isResume, code, categoryParam, navigate]);

  //  Timer
  useEffect(() => {
    if (done || questions.length === 0) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        const newTime = t - 1;
        if (newTime <= 0) {
          clearInterval(timer);
          setDone(true);
          return 0;
        }
        return newTime;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [done, questions]);

  //  Simpan progres
  useEffect(() => {
    if (questions.length > 0 && !done) {
      localStorage.setItem(
        "quizProgress",
        JSON.stringify({
          code,
          questions,
          answers,
          currentIndex,
          timeLeft,
          isFinished: false,
        })
      );
    }
  }, [answers, currentIndex, timeLeft, done, questions, code]);

  const handleAnswer = (answer) => {
    const q = questions[currentIndex];
    const isCorrect = answer === q.correct;
    const newAnswers = [...answers, { ...q, answer, isCorrect }];
    const nextIndex = currentIndex + 1;

    setAnswers(newAnswers);
    setCurrentIndex(nextIndex);

    if (nextIndex >= questions.length) {
      setDone(true);
      localStorage.setItem(
        "quizProgress",
        JSON.stringify({ isFinished: true })
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  if (done) {
    return (
      <Result
        answers={answers}
        total={questions.length}
        onRestart={() => navigate("/start")}
        onLogout={handleLogout}
      />
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-indigo-100 font-[Poppins,sans-serif] text-gray-700">
        Memuat soal...
      </div>
    );
  }

  const q = questions[currentIndex];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-b from-indigo-100 to-indigo-300 font-[Poppins,sans-serif] px-6 py-10">
      {/* Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-6">
        <div className="bg-[#d7f87d] text-gray-800 font-semibold px-6 py-2 rounded-full text-lg shadow">
          {code ? `Kode: ${code}` : "Quiz"}
        </div>
        <div className="flex gap-3 items-center">
          <div className="bg-pink-300 text-gray-800 px-4 py-2 rounded-full font-medium">
            {currentIndex + 1}/{questions.length}
          </div>
          <div className="bg-blue-400 text-white px-4 py-2 rounded-full font-medium">
            ⏱ {minutes}:{seconds.toString().padStart(2, "0")}
          </div>
        </div>
      </div>

      {/* Soal */}
      <div className="w-full max-w-4xl bg-[#a58cfb] rounded-3xl p-8 shadow-xl">
        <div className="bg-white rounded-2xl p-6 mb-8 text-center text-gray-800 font-medium text-lg">
          {q.question}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {q.answers.map((a, i) => {
            const colors = [
              "bg-[#94f8ef]",
              "bg-[#f8a7a7]",
              "bg-[#f6d57a]",
              "bg-[#ebf87d]",
            ];
            return (
              <button
                key={i}
                onClick={() => handleAnswer(a)}
                className={`${colors[i]} text-gray-900 py-3 rounded-full font-semibold text-lg hover:opacity-80 transition`}
              >
                {a}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="mt-8 bg-red-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-600 transition"
      >
        Keluar
      </button>
    </div>
  );
}
