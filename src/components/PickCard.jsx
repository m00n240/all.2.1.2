// 추천 카드 하나 (목록에서 반복)
// props: pick(추천 데이터)
import { memo } from "react";
import { Link } from "react-router-dom";
import { MOODS } from "../lib/constants";
import Poster from "./Poster";
import StarRating from "./StarRating";
import TypeBadge from "./TypeBadge";

const PickCard = ({ pick }) => {
  const { id, title, type, image, rating, moods, reason } = pick; // 구조분해 할당
  const labels = MOODS.filter((mood) => moods.includes(mood.value));
  return (
    <Link to={`/picks/${id}`} className="card">
      <Poster title={title} type={type} image={image} />
      <h3 className="card-title">{title}</h3>
      <div className="card-meta">
        <TypeBadge type={type} />
        <StarRating value={rating} size="sm" />
      </div>
      <p className="card-sub">{labels.map((mood) => `${mood.emoji} ${mood.label}`).join(", ")}</p>
      <p className="card-reason">{reason}</p>
    </Link>
  );
};

// memo: 검색어를 칠 때처럼 목록이 다시 그려져도, pick이 그대로인 카드는 다시 그리지 않음
export default memo(PickCard);
