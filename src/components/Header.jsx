export default function Header({ currentPath }) {
  return (
    <header className="site-header">
      <a href="#/" className="logo">
        📅 워프레임 캘린더
      </a>
      <nav>
        <a href="#/" className={currentPath === "/" ? "active" : ""}>
          캘린더
        </a>
        <a href="#/about" className={currentPath === "/about" ? "active" : ""}>
          소개
        </a>
      </nav>
    </header>
  );
}
