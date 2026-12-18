export default function CalendarSection({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="content-grid">{children}</div>
    </section>
  );
}
