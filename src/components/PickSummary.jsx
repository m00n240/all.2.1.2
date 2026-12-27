// 작품 한 편을 크게 보여 줌: 왼쪽 포스터 + 오른쪽 정보 (추천 결과와 상세 페이지가 같이 씀)
// props: pick(작품 데이터), heading(제목 태그: "h1" 또는 "h2"), children(아래에 넣을 버튼)
import { getPickMeta, getTypeLabel } from "../lib/constants";
import MoodTags from "./MoodTags";
import Poster from "./Poster";

const PickSummary = ({ pick, heading: Heading = "h1", children }) => {
  const { title, type, creator, image, imageSource, moods, reason, intro } = pick;
  return (
    <article className="summary">
      <div>
        <Poster title={title} moods={moods} image={image} />
        {image && imageSource && <p className="photo-source">사진 출처: {imageSource}</p>}
      </div>
      <div className="summary-body">
        <p className="card-meta">{getPickMeta(pick)}</p>
        <Heading className="summary-title">{title}</Heading>
        {creator && <p className="card-meta">{creator}</p>}
        <MoodTags moods={moods} />
        {reason && (
          <div className="reason-box">
            <h3>이래서 추천해요</h3>
            <p>{reason}</p>
          </div>
        )}
        {intro && (
          <div>
            <h3>{getTypeLabel(type)} 소개</h3>
            <p className="intro-text">{intro}</p>
          </div>
        )}
        {children}
      </div>
    </article>
  );
};

export default PickSummary;
