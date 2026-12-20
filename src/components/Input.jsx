// 재사용 입력칸 (label + input + 에러 문구를 한 묶음으로)
// props: label, id, error(에러 문구가 있으면 빨간 테두리+문구), 나머지는 <input>에 전달
const Input = ({ label, id, error, ...rest }) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <input id={id} className={error ? "invalid" : ""} aria-invalid={Boolean(error)} {...rest} />
    {error && <p className="field-error">{error}</p>}
  </div>
);

export default Input;
