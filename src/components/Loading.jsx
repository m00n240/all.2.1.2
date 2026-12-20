// 공통 로딩 화면 (모든 페이지가 같이 씀)
// props: message(보여 줄 문구)
const Loading = ({ message = "불러오는 중..." }) => (
  <div className="state-box" role="status">
    <div className="spinner" aria-hidden="true" />
    <p>{message}</p>
  </div>
);

export default Loading;
