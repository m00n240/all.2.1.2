// 재사용 여러 줄 입력칸
// props: label, id, error, 나머지는 <textarea>에 전달
const TextArea = ({ label, id, error, ...rest }) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <textarea id={id} className={error ? "invalid" : ""} aria-invalid={Boolean(error)} {...rest} />
    {error && <p className="field-error">{error}</p>}
  </div>
);

export default TextArea;
