export default function PriorityRating({ priority = 0, onChangePriority }) {
  return (
    <div className="priority-group" role="group" aria-label="중요도 설정">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="star-btn"
          aria-label={`중요도 ${n}점`}
          onClick={() => onChangePriority(n)}
        >
          {n <= priority ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}
