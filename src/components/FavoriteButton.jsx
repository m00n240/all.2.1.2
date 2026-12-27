// 찜 버튼 (하트)
// props: id(작품 id), title(작품 제목), withLabel(true면 "찜하기" 글자가 있는 큰 버튼, 아니면 포스터 위 동그란 버튼)
import { Heart } from "lucide-react";
import { useFavorites } from "../context/FavoriteContext";

const FavoriteButton = ({ id, title, withLabel = false }) => {
  const { favorites, toggleFavorite } = useFavorites();
  const isOn = favorites.includes(id);

  return (
    <button
      type="button"
      className={`${withLabel ? "btn btn-outline" : "heart-button"} ${isOn ? "is-favorite" : ""}`}
      aria-pressed={isOn}
      aria-label={withLabel ? undefined : `${title} 찜하기`}
      onClick={() => toggleFavorite(id)}
    >
      <Heart size={20} aria-hidden="true" />
      {withLabel && (isOn ? "찜한 작품" : "찜하기")}
    </button>
  );
};

export default FavoriteButton;
