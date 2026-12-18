export default function CompleteButton({ isDone, onToggle }) {
  return (
    <button
      type="button"
      className={isDone ? "toggle-btn done" : "toggle-btn"}
      onClick={onToggle}
    >
      {isDone ? "✅ 완료" : "⬜ 진행 전"}
    </button>
  );
}
