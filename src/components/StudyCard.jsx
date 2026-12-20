// 공부 기록 카드 하나 (목록에서 반복해서 씀)
// props: study(기록 데이터 객체)
import { Link } from "react-router-dom";
import { formatDate } from "../lib/validate";

const StudyCard = ({ study }) => {
  const { id, title, subject, content, minutes, studied_on } = study; // 구조분해 할당
  return (
    <article className="card">
      <Link to={`/studies/${id}`} className="card-link">
        <div className="card-top">
          <span className="badge">{subject}</span>
          <span className="card-date">{formatDate(studied_on)}</span>
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-content">{content}</p>
        <p className="card-meta">⏱ {minutes}분</p>
      </Link>
    </article>
  );
};

export default StudyCard;
