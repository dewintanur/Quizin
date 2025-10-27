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

  // Load data from localStorage on first render
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedRole = localStorage.getItem("role");
    const savedCategory = localStorage.getItem("currentQuizCategory");

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedRole) setRole(savedRole);
    if (savedCategory) setSelectedCategory(savedCategory);
  }, []);

  // Full logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("currentQuizCategory");
    localStorage.removeItem("quizProgress");
    setUser(null);
    setRole(null);
    setSelectedCategory(null);
  };

  // After successful login
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("role", role);
  };

  // When player starts a quiz
  const handleStart = (categoryTitle) => {
    setSelectedCategory(categoryTitle);
    localStorage.setItem("currentQuizCategory", categoryTitle);
  };

  // Get active category if player has ongoing quiz
  const getEffectiveCategory = () => {
    const progress = JSON.parse(localStorage.getItem("quizProgress") || "null");
    if (progress && !progress.isFinished) {
      return progress.category || selectedCategory;
    }
    return selectedCategory || localStorage.getItem("currentQuizCategory");
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Select Role */}
        <Route path="/" element={<SelectRole onSelectRole={setRole} />} />

        {/* Login for player / creator */}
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

        {/* Start page (player only) */}
        <Route
          path="/start"
          element={
            user && role === "player" ? (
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

        {/* Quiz page */}
        <Route
          path="/quiz"
          element={
            user && role === "player" ? (
              <Quiz user={user} category={getEffectiveCategory()} />
            ) : (
              <Navigate to="/start" replace />
            )
          }
        />

        {/* Creator's quiz list */}
        <Route
          path="/myquizzes"
          element={
            user && role === "creator" ? (
              <MyQuizzes user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Create new quiz */}
        <Route
          path="/create"
          element={
            user && role === "creator" ? (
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
