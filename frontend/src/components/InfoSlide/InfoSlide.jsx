import "./InfoSlide.css"; // относительный путь к CSS файлу

export default function InfoSlide({ text, onNext }) {
  return (
    <div className="info-slide">
      <p>{text}</p>
      <button onClick={onNext}>Далее</button>
    </div>
  );
}
