import { useState } from "react";

export default function QuizSlide({ questions, onFinish }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const current = questions[index];

  function chooseAnswer(i) {
    const newAnswers = [...answers, i];
    setAnswers(newAnswers);

    const last = index === questions.length - 1;

    if (!last) {
      setIndex(index + 1);
      return;
    }

    const correctCount = newAnswers.filter((a, idx) => {
      return a === questions[idx].correct;
    }).length;

    onFinish({
      answers: newAnswers,
      correct: correctCount,
      total: questions.length
    });
  }

  if (index >= questions.length) {
    return null;
  }

  return (
    <div style={{ padding: "20px" }}>
      <p>{current.q}</p>
      {current.a.map((option, i) => (
        <button
          key={i}
          style={{ display: "block", margin: "8px 0" }}
          onClick={() => chooseAnswer(i)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
