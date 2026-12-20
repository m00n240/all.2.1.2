// 목록 위의 검색창 + 과목 필터
// props: keyword, subject(현재 값), onKeywordChange, onSubjectChange(바꾸는 함수), count(결과 개수)
// 값(state)은 부모 페이지가 가지고, 여기서는 보여 주고 바뀐 값을 부모에게 알려 주기만 함 (상태 끌어올리기)
import { SUBJECTS } from "../lib/constants";
import Select from "./Select";

const FilterBar = ({ keyword, subject, onKeywordChange, onSubjectChange, count }) => (
  <div className="filter-bar">
    <input
      type="search"
      className="search-input"
      placeholder="제목·내용 검색"
      aria-label="검색"
      value={keyword}
      onChange={(event) => onKeywordChange(event.target.value)}
    />
    <Select
      id="subject-filter"
      aria-label="과목 필터"
      options={SUBJECTS}
      placeholder="전체 과목"
      value={subject}
      onChange={(event) => onSubjectChange(event.target.value)}
    />
    <span className="filter-count">{count}개</span>
  </div>
);

export default FilterBar;
