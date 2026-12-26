// 동그란 선택 버튼 묶음, 하나만 고름 (종류 필터, 기록 상태에 씀)
// props: options(보기: 글자 배열 또는 { value, label } 배열), value(선택된 값), onChange(바뀐 값을 부모에게 알려 주는 함수),
//        allLabel(전체 버튼 글자, 있으면 "전체" 버튼이 생김), label(묶음 이름)
const ChipGroup = ({ options, value, onChange, allLabel, label }) => (
  <div className="chip-group" role="group" aria-label={label}>
    {allLabel && (
      <button type="button" className={`chip ${value === "" ? "active" : ""}`} aria-pressed={value === ""} onClick={() => onChange("")}>
        {allLabel}
      </button>
    )}
    {options.map((option) => {
      const { value: optionValue, label: text } = typeof option === "string" ? { value: option, label: option } : option;
      return (
        <button key={optionValue} type="button" className={`chip ${value === optionValue ? "active" : ""}`} aria-pressed={value === optionValue} onClick={() => onChange(optionValue)}>
          {text}
        </button>
      );
    })}
  </div>
);

export default ChipGroup;
