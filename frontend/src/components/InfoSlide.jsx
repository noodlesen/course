export default function InfoSlide({ text, onNext }) {
  return (
    <div style={{ padding: "20px" }}>
      <p>{text}</p>
      <button onClick={onNext}>Далее</button>
    </div>
  );
}
