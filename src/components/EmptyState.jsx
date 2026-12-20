// 공통 빈 상태 화면
// props: message(안내 문구), children(아래에 넣을 버튼 등)
const EmptyState = ({ message = "표시할 데이터가 없습니다.", children }) => (
  <div className="state-box">
    <p className="state-title">{message}</p>
    {children}
  </div>
);

export default EmptyState;
