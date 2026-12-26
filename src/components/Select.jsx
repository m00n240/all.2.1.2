// 재사용 선택 상자
// props: label, id, options(보기 목록: 글자 배열 또는 { value, label } 배열), placeholder(맨 위 안내 문구), error, 나머지는 <select>에 전달
const Select = ({ label, id, options, placeholder, error, ...rest }) => (
  <div className="field">
    {label && <label htmlFor={id}>{label}</label>}
    <select id={id} className={error ? "invalid" : ""} aria-invalid={Boolean(error)} {...rest}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => {
        const { value, label: text } = typeof option === "string" ? { value: option, label: option } : option;
        return (
          <option key={value} value={value}>
            {text}
          </option>
        );
      })}
    </select>
    {error && <p className="field-error">{error}</p>}
  </div>
);

export default Select;
