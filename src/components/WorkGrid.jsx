// 작품 목록: 검색 결과와 추천작이 같이 씀
// props: works(작품 배열), renderActions(작품마다 아래에 넣을 버튼을 만들어 주는 함수)
import Poster from "./Poster";

const WorkGrid = ({ works, renderActions }) => (
  <ul className="poster-grid">
    {works.map((work) => (
      <li key={work.id} className="work">
        <Poster title={work.title} type={work.type} image={work.image} />
        <h3 className="card-title">{work.title}</h3>
        <p className="card-sub">{[work.creator, work.year].filter(Boolean).join(" · ")}</p>
        <div className="work-actions">{renderActions(work)}</div>
      </li>
    ))}
  </ul>
);

export default WorkGrid;
