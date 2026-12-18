import { useEffect } from "react";
import CompleteButton from "../components/CompleteButton.jsx";
import PriorityRating from "../components/PriorityRating.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

export default function ContentDetailPage({
  id,
  contents,
  onToggleDone,
  onChangePriority,
}) {
  const item = contents.find((entry) => String(entry.id) === String(id));

  useEffect(() => {
    if (item) {
      document.title = `${item.name} | 워프레임 캘린더`;
    } else {
      document.title = "없는 컨텐츠 | 워프레임 캘린더";
    }
  }, [item]);

  if (!item) {
    return (
      <NotFoundPage
        message="주소가 잘못되었거나 존재하지 않는 컨텐츠입니다."
      />
    );
  }

  return (
    <main>
      <a href="#/" className="back">
        ← 캘린더로
      </a>
      <article className="detail">
        <span className="detail-cycle">{item.cycle}</span>
        <h1>
          {item.name}
          {item.isKey && <span className="isKey">필수</span>}
          {item.isCustom && <span className="isCustom">직접 추가</span>}
        </h1>
        <p className="location">{item.location}</p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <PriorityRating
            priority={item.priority ?? 0}
            onChangePriority={(priority) => onChangePriority(item.id, priority)}
          />
        </div>
        {item.resetInfo && <p className="reset-info">{item.resetInfo}</p>}
        {item.reward && <p className="reward">주요 보상: {item.reward}</p>}
        <p className="desc">
          {item.desc ||
            `${item.location}에서 진행하는 ${item.cycle} 컨텐츠입니다.`}
        </p>
        <div className="detail-actions">
          <CompleteButton
            isDone={Boolean(item.isDone)}
            onToggle={() => onToggleDone(item.id)}
          />
        </div>
      </article>
    </main>
  );
}
