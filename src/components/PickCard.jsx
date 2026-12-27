// 작품 카드 하나 (목록에서 반복)
// props: pick(작품 데이터)
import { memo } from "react";
import { Link } from "react-router-dom";
import { getPickMeta } from "../lib/constants";
import FavoriteButton from "./FavoriteButton";
import MoodTags from "./MoodTags";
import Poster from "./Poster";

const PickCard = ({ pick }) => {
  const { id, title, image, moods, reason, intro } = pick; // 구조분해 할당
  return (
    <article className="card">
      <Link to={`/picks/${id}`} className="card-link">
        <Poster title={title} moods={moods} image={image} />
        <h3 className="card-title">{title}</h3>
        <p className="card-meta">{getPickMeta(pick)}</p>
        <MoodTags moods={moods} />
        {/* 추천하는 이유가 있으면 그것을, 없으면 작품 소개를 2줄까지 */}
        <p className="card-text">{reason || intro}</p>
      </Link>
      {/* 하트는 링크 바깥에 있어서, 눌러도 상세 페이지가 열리지 않음 */}
      <FavoriteButton id={id} title={title} />
    </article>
  );
};

// memo: 검색어를 칠 때처럼 목록이 다시 그려져도, pick이 그대로인 카드는 다시 그리지 않음
export default memo(PickCard);
