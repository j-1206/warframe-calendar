import CompleteButton from "./CompleteButton.jsx";
import PriorityRating from "./PriorityRating.jsx";

export default function ContentCard({
  id,
  name,
  location,
  cycle,
  reward,
  resetInfo,
  priority = 0,
  isDone,
  isKey = false,
  isCustom = false,
  onToggleDone,
  onChangePriority,
  onDelete,
}) {
  return (
    <div className="card">
      {(cycle || isKey || isCustom) && (
        <div className="card-badges">
          {cycle && <span className="cycle-badge">{cycle}</span>}
          {isKey && <span className="isKey">필수</span>}
          {isCustom && <span className="isCustom">직접 추가</span>}
        </div>
      )}
      <h3>
        <a href={`#/contents/${id}`}>{name}</a>
      </h3>
      <p className="location">{location}</p>
      <PriorityRating priority={priority} onChangePriority={onChangePriority} />
      {reward && <p className="reward">보상: {reward}</p>}
      {resetInfo && <p className="reset-info">{resetInfo}</p>}
      <div className="card-actions">
        {isDone !== undefined && (
          <CompleteButton isDone={isDone} onToggle={onToggleDone} />
        )}
        <button type="button" className="delete-btn" onClick={onDelete}>
          삭제
        </button>
      </div>
    </div>
  );
}