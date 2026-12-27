// 목록을 불러오는 동안 보여 주는 회색 자리 (스켈레톤)
// props: count(카드 개수)
const PickSkeleton = ({ count = 10 }) => (
  <div className="poster-grid" role="status" aria-label="작품을 불러오는 중">
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="skeleton-card" aria-hidden="true">
        <div className="poster skeleton" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line short" />
      </div>
    ))}
  </div>
);

export default PickSkeleton;
