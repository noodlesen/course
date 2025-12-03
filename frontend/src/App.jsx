// src/App.jsx
import { useState, useEffect } from "react";

export default function App() {
  const COURSE_ID = 1; // пример
  const [course, setCourse] = useState(null);
  const [user, setUser] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState({}); // локальный прогресс

  useEffect(() => {
    async function loadCourse() {
      const res = await fetch(`/api/course/${COURSE_ID}/`, {
        credentials: "include",
      });
      const data = await res.json();
      setCourse(data);
      setUser(data.user || null);

      // Загружаем прогресс
      if (data.user) {
        const resProgress = await fetch(`/api/course/${COURSE_ID}/progress/`, {
          credentials: "include",
        });
        if (resProgress.ok) {
          const progressData = await resProgress.json();
          const lastSlide = progressData.progress.currentSlide || 0;
          setCurrentSlide(lastSlide);
          setProgress(progressData.progress);
        } else {
          setProgress(JSON.parse(localStorage.getItem(`progress_${COURSE_ID}`)) || {});
        }
      } else {
        setProgress(JSON.parse(localStorage.getItem(`progress_${COURSE_ID}`)) || {});
      }
    }
    loadCourse();
  }, []);

  if (!course) return <div>Loading...</div>;

  const slide = course.slides[currentSlide];

  function saveProgress(newProgress) {
    setProgress(newProgress);
    localStorage.setItem(`progress_${COURSE_ID}`, JSON.stringify(newProgress));

    if (user) {
      fetch(`/api/course/${COURSE_ID}/save_progress/`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProgress),
      });
    }
  }

  function nextSlide() {
    const next = currentSlide + 1;
    const newProgress = { ...progress, currentSlide: next };
    saveProgress(newProgress);
    setCurrentSlide(next);
  }

  if (slide.kind === "info") {
    return (
      <div>
        <p>{slide.text}</p>
        <button onClick={nextSlide}>Next</button>
      </div>
    );
  }

  if (slide.kind === "quiz") {
    return <QuizSlide slide={slide} onComplete={nextSlide} saveProgress={saveProgress} progress={progress} />;
  }

  return <div>Unknown slide type</div>;
}

// // Компонент для квиза
// function QuizSlide({ slide, onComplete, saveProgress, progress }) {
//   const [index, setIndex] = useState(progress.quizIndex || 0);
//   const [answers, setAnswers] = useState(progress.answers || []);

//   const question = slide.questions[index];

//   function selectAnswer(i) {
//     const newAnswers = [...answers, i];
//     setAnswers(newAnswers);

//     const newProgress = { ...progress, quizIndex: index + 1, answers: newAnswers };
//     saveProgress(newProgress);

//     if (index + 1 < slide.questions.length) {
//       setIndex(index + 1);
//     } else {
//       onComplete(); // закончился квиз
//     }
//   }

//   return (
//     <div>
//       <h2>React here</h2>
//       <p>{question.q}</p>
//       {question.a.map((ans, i) => (
//         <button key={i} onClick={() => selectAnswer(i)}>
//           {ans}
//         </button>
//       ))}
//     </div>
//   );
// }


function QuizSlide({ slide, onComplete, saveProgress }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const question = slide.questions[index];

  function selectAnswer(i) {
    const newAnswers = [...answers, i];
    setAnswers(newAnswers);

    if (index + 1 < slide.questions.length) {
      setIndex(index + 1);
    } else {
      // квиз завершён, сохраняем прогресс
      saveProgress({ quizAnswers: newAnswers });
      onComplete();
    }
  }

  return (
    <div>
      <p>{question.q}</p>
      {question.a.map((ans, i) => (
        <button key={i} onClick={() => selectAnswer(i)}>
          {ans}
        </button>
      ))}
    </div>
  );
}
