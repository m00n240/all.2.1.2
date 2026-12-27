// 여러 개 고르는 버튼 묶음 (등록 폼의 "어울리는 기분"에 씀)
// props: label(묶음 이름), options([{ value, label, emoji }]), selected(고른 값 배열), max(최대 개수), onChange(새 배열을 부모에게 알림), error(에러 문구)
const StickerPicker = ({ label, options, selected, max, onChange, error }) => {
  const isFull = selected.length >= max;

  // 이미 고른 것을 누르면 빼고, 아니면 더함
  const toggle = (value) =>
    onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);

  return (
    <div className="field">
      <span className="field-label">{label} <small>{selected.length}/{max}</small></span>
      <div className="stickers" role="group" aria-label={label}>
        {options.map(({ value, label: text, emoji }) => {
          const isOn = selected.includes(value);
          return (
            <button key={value} type="button" className={isOn ? "sticker on" : "sticker"} aria-pressed={isOn} disabled={!isOn && isFull} onClick={() => toggle(value)}>
              {emoji && <span className="sticker-emoji" aria-hidden="true">{emoji}</span>}
              {text}
            </button>
          );
        })}
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default StickerPicker;
