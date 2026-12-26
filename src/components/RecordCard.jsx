// 기록 카드 하나 (목록에서 반복)
// props: record(기록 데이터)
import { Link } from "react-router-dom";
import { formatDate } from "../lib/validate";
import StarRating from "./StarRating";
import TypeBadge from "./TypeBadge";

const RecordCard = ({ record }) => {
  const { id, title, type, rating, review, watchedAt, createdAt } = record; // 구조분해 할당
  return (
    <article className="card">
      <Link to={`/records/${id}`} className="card-link">
        <div className="card-top">
          <TypeBadge type={type} />
          <StarRating value={rating} size="sm" />
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-review">{review}</p>
        <p className="card-date">{watchedAt ? `${watchedAt.replaceAll("-", ". ")}. 봄` : `${formatDate(createdAt)} 기록`}</p>
      </Link>
    </article>
  );
};

export default RecordCard;
