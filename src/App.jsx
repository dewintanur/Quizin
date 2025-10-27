import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SelectRole from "./components/SelectRole";
import Login from "./components/Login";
import StartForm from "./components/StartForm";
import Quiz from "./components/Quiz";
import CreateQuiz from "./components/CreateQuiz";
import MyQuizzes from "./components/MyQuizzes";

export default function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Saat pertama kali load, ambil data dari localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedRole = localStorage.getItem("role");
    const savedCategory = localStorage.getItem("currentQuizCategory");

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedRole) setRole(savedRole);
    if (savedCategory) setSelectedCategory(savedCategory);
  }, []);

  //  Logout user sepenuhnya
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("currentQuizCategory");
    localStorage.removeItem("quizProgress");
    setUser(null);
    setRole(null);
    setSelectedCategory(null);
  };

  // Setelah login berhasil
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("role", role);
  };

  // Saat user mulai quiz dari StartForm
  const handleStart = (categoryTitle) => {
    setSelectedCategory(categoryTitle);
    localStorage.setItem("currentQuizCategory", categoryTitle);
  };

  // Jika user punya progress, kita ambil kategorinya dari localStorage
  const getEffectiveCategory = () => {
    const progress = JSON.parse(localStorage.getItem("quizProgress") || "null");
    if (progress && !progress.isFinished) {
      // quiz yang sedang berjalan
      return progress.category || selectedCategory;
    }
    return selectedCategory || localStorage.getItem("currentQuizCategory");
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Pilih Role */}
        <Route path="/" element={<SelectRole onSelectRole={setRole} />} />

        {/* Login untuk pemain / pembuat */}
        <Route
          path="/login"
          element={
            role ? (
              <Login onLogin={handleLogin} role={role} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Halaman Start (khusus pemain) */}
        <Route
          path="/start"
          element={
            user && role === "pemain" ? (
              <StartForm
                user={user}
                onLogout={handleLogout}
                onStart={handleStart}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Halaman Quiz */}
        <Route
          path="/quiz"
          element={
            user && role === "pemain" ? (
              <Quiz user={user} category={getEffectiveCategory()} />
            ) : (
              <Navigate to="/start" replace />
            )
          }
        />

        {/* Daftar kuis milik pembuat */}
        <Route
          path="/myquizzes"
          element={
            user && role === "pembuat" ? (
              <MyQuizzes user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Halaman membuat quiz baru */}
        <Route
          path="/create"
          element={
            user && role === "pembuat" ? (
              <CreateQuiz user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
