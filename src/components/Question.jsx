import React from "react";

export default function Question({ data, onAnswer }) {
  return (
    <div>
      <h3>{data.question}</h3>
      {data.answers.map((a, idx) => (
        <button
          key={idx}
          onClick={() => onAnswer(a)}
          style={{ display: "block", margin: "6px 0" }}
        >
          {a}
        </button>
      ))}
    </div>
  );
}
