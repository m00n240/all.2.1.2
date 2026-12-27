// 포스터 (2:3): 사진이 있으면 사진, 없거나 안 열리면 대체 그림(연한 바탕 + 기분 이모지)
// props: title, moods(기분 배열), image(사진 주소)
import { useState } from "react";
import { MOODS } from "../lib/constants";

const Poster = ({ title, moods = [], image }) => {
  const [brokenImage, setBrokenImage] = useState(""); // 열기에 실패한 사진 주소

  if (image && image !== brokenImage) {
    return (
      <div className="poster">
        <img src={image} alt={`${title} 포스터`} loading="lazy" onError={() => setBrokenImage(image)} />
      </div>
    );
  }
  const mood = MOODS.find((item) => item.value === moods[0]);
  return (
    <div className={`poster poster-blank blank-${mood?.value ?? "none"}`} role="img" aria-label={`${title || "작품"} 포스터 준비 중`}>
      <span aria-hidden="true">{mood?.emoji ?? "🎬"}</span>
    </div>
  );
};

export default Poster;
