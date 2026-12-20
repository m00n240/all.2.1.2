// 카드 목록 (Grid)
// props: studies(기록 배열) → map으로 카드 여러 개를 그림
import StudyCard from "./StudyCard";

const StudyList = ({ studies }) => (
  <div className="card-grid">
    {studies.map((study) => (
      <StudyCard key={study.id} study={study} />
    ))}
  </div>
);

export default StudyList;
