export default function Loading({
  message = "워프레임 캘린더를 준비하는 중입니다...",
}) {
  return (
    <main>
      <p className="loading">{message}</p>
    </main>
  );
}
