import { useState } from "react";
import ContentCard from "./ContentCard.jsx";
import ContentForm from "./ContentForm.jsx";

const cycles = [
  { key: "all", label: "전체" },
  { key: "일일", label: "일일" },
  { key: "주간", label: "주간" },
];

export default function ContentCalendar({
  contents,
  onToggleDone,
  onChangePriority,
  onAddContent,
  onDeleteContent,
  onResetContents,
}) {
  const [keyword, setKeyword] = useState("");
  const [cycle, setCycle] = useState("all");

  const doneCount = contents.filter((item) => item.isDone).length;
  const totalCount = contents.length;
  const percentDone =
    totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  const normalizedKeyword = keyword.trim().toLowerCase();
  const filtered = contents
    .filter((item) => cycle === "all" || item.cycle === cycle)
    .filter(
      (item) =>
        (item.name || "").toLowerCase().includes(normalizedKeyword) ||
        (item.location || "").toLowerCase().includes(normalizedKeyword)
    );

  return (
    <>
      <div className="stats">
        <div className="stat">
          전체 <b>{totalCount}</b>개
        </div>
        <div className="stat">
          완료 <b>{doneCount}</b>개
        </div>
        <div className="stat">
          진행률 <b>{percentDone}</b>%
        </div>
      </div>
      <div className="bar">
        <div style={{ width: `${percentDone}%` }} />
      </div>

      <ContentForm onAdd={onAddContent} />

      <input
        className="search"
        type="text"
        placeholder="컨텐츠 이름이나 위치를 입력하세요."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {cycles.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={cycle === tab.key ? "tab active" : "tab"}
            onClick={() => setCycle(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p>
        검색 결과 <b>{filtered.length}</b>개
      </p>

      {contents.length === 0 ? (
        <div className="notice empty-state">
          <p>등록된 컨텐츠가 없습니다. 위에서 추가하거나 기본 목록을 불러오세요.</p>
          <button
            type="button"
            className="retry-btn"
            onClick={onResetContents}
          >
            기본 컨텐츠 불러오기
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <p className="notice">
          {normalizedKeyword
            ? `'${keyword.trim()}'에 해당하는 컨텐츠가 없습니다.`
            : `${cycle} 컨텐츠가 없습니다.`}
        </p>
      ) : (
        <div className="content-grid">
          {filtered.map((item) => (
            <ContentCard
              key={item.id}
              {...item}
              onToggleDone={() => onToggleDone(item.id)}
              onChangePriority={(priority) =>
                onChangePriority(item.id, priority)
              }
              onDelete={() => onDeleteContent(item.id)}
            />
          ))}
        </div>
      )}
    </>
  );
}