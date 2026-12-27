// 찜한 작품 (/favorites): 전체 작품 중에서 하트를 누른 것만 보여 줌
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import PickList from "../components/PickList";
import PickSkeleton from "../components/PickSkeleton";
import { useFavorites } from "../context/FavoriteContext";
import { usePicks } from "../hooks/usePicks";

const FavoritesPage = () => {
  const { picks, status, error, reload } = usePicks();
  const { favorites } = useFavorites();
  // 찜한 순서대로 작품을 찾음 (그 사이 삭제된 작품은 빠짐)
  const saved = favorites.map((id) => picks.find((pick) => pick.id === id)).filter(Boolean);

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>찜한 작품</h1>
          <p className="lead">보고 싶은 작품을 모아 뒀어요. 이 브라우저에만 저장돼요.</p>
        </div>
      </div>
      {status === "loading" && <PickSkeleton count={5} />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && saved.length === 0 && (
        <EmptyState message="아직 찜한 작품이 없어요">
          <p className="state-detail">포스터 위의 하트를 누르면 여기에 모여요.</p>
          <Link to="/picks" className="btn btn-primary">작품 둘러보기</Link>
        </EmptyState>
      )}
      {status === "success" && saved.length > 0 && <PickList picks={saved} />}
    </section>
  );
};

export default FavoritesPage;
