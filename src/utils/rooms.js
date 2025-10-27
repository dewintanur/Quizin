// src/utils/rooms.js
export function makeRoomCode(len = 5) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars
  let s = "";
  for (let i = 0; i < len; i++)
    s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export function saveLocalQuiz(quiz) {
  const all = JSON.parse(localStorage.getItem("localQuizzes") || "[]");
  all.push(quiz);
  localStorage.setItem("localQuizzes", JSON.stringify(all));
}

export function getLocalQuiz(code) {
  const all = JSON.parse(localStorage.getItem("localQuizzes") || "[]");
  return all.find((q) => q.code === code);
}
