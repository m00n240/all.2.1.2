// 재사용 버튼
// props: variant(모양: primary/outline/danger), loading(진행 중이면 스피너+비활성화), 나머지는 <button>에 그대로 전달
const Button = ({ variant = "primary", loading = false, children, ...rest }) => (
  <button className={`btn btn-${variant}`} disabled={loading || rest.disabled} {...rest}>
    {loading && <span className="btn-spinner" aria-hidden="true" />}
    {children}
  </button>
);

export default Button;
