// 기록 카드 하나 (목록에서 반복)
// props: record(기록 데이터)
import { memo } from "react";
import { Link } from "react-router-dom";
import { MOODS } from "../lib/constants";
import Poster from "./Poster";
import StarRating from "./StarRating";
import TypeBadge from "./TypeBadge";

const RecordCard = ({ record }) => {
  const { id, title, type, image, status, rating, moods } = record; // 구조분해 할당
  const emojis = MOODS.filter((mood) => moods.includes(mood.value));
  return (
    <Link to={`/records/${id}`} className="card">
      <Poster title={title} type={type} image={image} />
      <h3 className="card-title">{title}</h3>
      <div className="card-meta">
        <TypeBadge type={type} />
        {status === "wish" ? <span className="card-sub">보고 싶어요</span> : <StarRating value={rating} size="sm" />}
      </div>
      {emojis.length > 0 && (
        <p className="card-moods">
          {emojis.map((mood) => <span key={mood.value} role="img" aria-label={mood.label} title={mood.label}>{mood.emoji}</span>)}
        </p>
      )}
    </Link>
  );
};

// memo: 검색어를 칠 때처럼 목록이 다시 그려져도, record가 그대로인 카드는 다시 그리지 않음
export default memo(RecordCard);
