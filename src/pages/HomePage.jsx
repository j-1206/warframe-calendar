import { useEffect } from "react";
import ContentCalendar from "../components/ContentCalendar.jsx";

export default function HomePage({
  contents,
  onToggleDone,
  onChangePriority,
  onAddContent,
  onDeleteContent,
  onResetContents,
}) {
  const totalCount = contents.length;
  const doneCount = contents.filter((item) => item.isDone).length;

  useEffect(() => {
    document.title = `(${doneCount}/${totalCount}) 워프레임 캘린더`;
  }, [doneCount, totalCount]);

  return (
    <main>
      <h1>워프레임 일일·주간 캘린더</h1>
      <ContentCalendar
        contents={contents}
        onToggleDone={onToggleDone}
        onChangePriority={onChangePriority}
        onAddContent={onAddContent}
        onDeleteContent={onDeleteContent}
        onResetContents={onResetContents}
      />
    </main>
  );
}