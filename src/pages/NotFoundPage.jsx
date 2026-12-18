import { useEffect } from "react";

export default function NotFoundPage({
  message = "요청하신 페이지를 찾을 수 없습니다.",
}) {
  useEffect(() => {
    document.title = "페이지를 찾을 수 없습니다 | 워프레임 캘린더";
  }, []);

  return (
    <main>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>{message}</p>
      <a href="#/" className="back">
        ← 캘린더로 돌아가기
      </a>
    </main>
  );
}
