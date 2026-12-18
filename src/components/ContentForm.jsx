import { useState } from "react";

export default function ContentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [cycle, setCycle] = useState("일일");
  const [isKey, setIsKey] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      id: Date.now(),
      name: name.trim(),
      location: location.trim() || "위치 미지정",
      cycle,
      resetInfo: cycle === "일일" ? "매일 리셋" : "매주 리셋",
      priority: 0,
      isDone: false,
      isKey,
      isCustom: false,
    });

    setName("");
    setLocation("");
    setCycle("일일");
    setIsKey(false);
  }

  return (
    <form className="content-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="컨텐츠 이름"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="위치 / NPC"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <select value={cycle} onChange={(e) => setCycle(e.target.value)}>
        <option value="일일">일일</option>
        <option value="주간">주간</option>
      </select>
      <label className="key-checkbox">
        <input
          type="checkbox"
          checked={isKey}
          onChange={(e) => setIsKey(e.target.checked)}
        />
        <span>필수</span>
      </label>
      <button type="submit" disabled={!name.trim()}>
        추가
      </button>
    </form>
  );
}