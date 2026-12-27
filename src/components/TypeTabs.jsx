// 종류 탭: 전체 / 영화 / 드라마 / 애니 (작품 개수를 같이 보여 줌)
// props: picks(전체 작품 배열, 개수를 셀 때 씀), value(선택된 종류, ""면 전체), onChange
import { TYPES } from "../lib/constants";

const TypeTabs = ({ picks, value, onChange }) => (
  <div className="tabs" role="group" aria-label="종류">
    {[{ value: "", label: "전체" }, ...TYPES].map((type) => (
      <button key={type.value} type="button" className={`tab ${value === type.value ? "active" : ""}`} aria-pressed={value === type.value} onClick={() => onChange(type.value)}>
        {type.label} <span>{type.value ? picks.filter((pick) => pick.type === type.value).length : picks.length}</span>
      </button>
    ))}
  </div>
);

export default TypeTabs;
