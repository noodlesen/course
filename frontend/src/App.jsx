// src/App.jsx
import { useState, useEffect } from "react";

import InfoSlide from "./components/InfoSlide/InfoSlide";
import QuizSlide from "./components/QuizSlide";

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
          setProgress(
            JSON.parse(localStorage.getItem(`progress_${COURSE_ID}`)) || {}
          );
        }
      } else {
        setProgress(
          JSON.parse(localStorage.getItem(`progress_${COURSE_ID}`)) || {}
        );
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
    return <InfoSlide text={slide.text} onNext={nextSlide} />;
  }

if (slide.kind === "quiz") {
  return (
    <QuizSlide
      questions={slide.questions}
      onFinish={nextSlide}  // onFinish вместо onComplete
    />
  );
}


}
