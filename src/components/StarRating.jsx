// 별점 (고르기용 / 보기 전용 둘 다 씀)
// props:
//   value    : 지금 별점 (0~5)
//   onChange : 있으면 눌러서 고를 수 있는 버튼, 없으면 보기 전용
//   size     : "sm" | "md" | "lg" (글자 크기)
//   error    : 에러 문구 (고르기용일 때)
import { useState } from "react";

const STARS = [1, 2, 3, 4, 5];

const StarRating = ({ value, onChange, size = "md", error }) => {
  const [hover, setHover] = useState(0); // 마우스를 올린 별 (미리보기용 state)

  // 보기 전용: 별 5개를 채움/빈칸으로만 그림
  if (!onChange) {
    return (
      <span className={`stars stars-${size}`} role="img" aria-label={`별점 ${value}점`}>
        {STARS.map((star) => (
          <span key={star} className={star <= value ? "star on" : "star"} aria-hidden="true">★</span>
        ))}
      </span>
    );
  }

  const shown = hover || value; // 마우스를 올리고 있으면 그 개수, 아니면 고른 개수만큼 칠함
  return (
    <div className="field">
      <span className="field-label" id="rating-label">별점</span>
      <div className={`stars stars-${size} stars-input`} role="radiogroup" aria-labelledby="rating-label" onMouseLeave={() => setHover(0)}>
        {STARS.map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star}점`}
            className={star <= shown ? "star on" : "star"}
            onMouseEnter={() => setHover(star)}
            onClick={() => onChange(star)}
          >
            ★
          </button>
        ))}
        <span className="stars-text">{value ? `${value}점` : "선택 안 함"}</span>
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default StarRating;
