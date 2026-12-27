// 하나만 고르는 버튼 묶음 (기분·종류 고르기)
// props: options([{ value, label, emoji }]), value(선택된 값), onChange(바뀐 값을 부모에게 알려 주는 함수),
//        all({ label, emoji }, 있으면 "전체" 버튼이 맨 앞에 생김 → 값은 ""), label(묶음 이름), tile(true면 이모지가 위에 있는 큰 버튼)
const ChipGroup = ({ options, value, onChange, all, label, tile = false }) => {
  const items = all ? [{ value: "", ...all }, ...options] : options;
  return (
    <div className={tile ? "tile-group" : "chip-group"} role="group" aria-label={label}>
      {items.map((item) => (
        <button key={item.value} type="button" className={`${tile ? "tile" : "chip"} ${value === item.value ? "active" : ""}`} aria-pressed={value === item.value} onClick={() => onChange(item.value)}>
          {item.emoji && <span className="chip-emoji" aria-hidden="true">{item.emoji}</span>}
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default ChipGroup;
