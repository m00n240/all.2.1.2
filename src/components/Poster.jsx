// 포스터: 사진이 있으면 사진, 없거나 안 열리면 종류별 색 바탕에 제목을 적은 표지
// props: title, type, image(사진 주소), size("card" | "large")
import { useState } from "react";
import { getTypeLabel } from "../lib/constants";

const Poster = ({ title, type, image, size = "card" }) => {
  const [brokenImage, setBrokenImage] = useState(""); // 열기에 실패한 사진 주소

  if (image && image !== brokenImage) {
    return (
      <div className={`poster poster-${size}`}>
        <img src={image} alt={`${title} 포스터`} loading="lazy" onError={() => setBrokenImage(image)} />
      </div>
    );
  }
  return (
    <div className={`poster poster-${size} poster-blank cover-${type}`}>
      <span className="poster-type">{getTypeLabel(type)}</span>
      <strong className="poster-title">{title || "제목"}</strong>
    </div>
  );
};

export default Poster;
