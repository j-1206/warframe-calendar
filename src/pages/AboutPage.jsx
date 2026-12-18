import { useEffect } from "react";

export default function AboutPage() {
  useEffect(() => {
    document.title = "소개 | 워프레임 캘린더";
  }, []);

  return (
    <main>
      <h1>워프레임 캘린더 소개</h1>
      <div className="about-card">
        <p>
          워프레임의 일일·주간 컨텐츠 진행 현황을 한눈에 체크할 수 있는 개인용
          캘린더입니다.
        </p>
      </div>
    </main>
  );
}
