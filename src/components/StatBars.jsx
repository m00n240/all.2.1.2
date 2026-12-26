// 가로 막대 그래프
// props: title, rows([{ label, count }]), emptyText(데이터가 없을 때 문구)
const StatBars = ({ title, rows, emptyText }) => {
  const max = Math.max(...rows.map((row) => row.count), 1); // 가장 긴 막대 = 100%
  return (
    <section className="stat-card">
      <h2 className="section-title">{title}</h2>
      {rows.length === 0 && <p className="card-sub">{emptyText}</p>}
      <ul>
        {rows.map(({ label, count }) => (
          <li key={label} className="stat-row">
            <span>{label}</span>
            <span className="stat-track"><span className="stat-fill" style={{ width: `${(count / max) * 100}%` }} /></span>
            <strong>{count}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default StatBars;
