// 작품 목록 (포스터 격자)
// props: picks(작품 배열) → map으로 카드 여러 개
import PickCard from "./PickCard";

const PickList = ({ picks }) => (
  <div className="poster-grid">
    {picks.map((pick) => (
      <PickCard key={pick.id} pick={pick} />
    ))}
  </div>
);

export default PickList;
