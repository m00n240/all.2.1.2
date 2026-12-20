// 공통 에러 화면
// props: message(에러 이유), onRetry(다시 시도 함수, 있으면 버튼이 보임)
import Button from "./Button";

const ErrorState = ({ message, onRetry }) => (
  <div className="state-box state-error" role="alert">
    <p className="state-title">요청에 실패했습니다. 다시 시도하세요.</p>
    {message && <p className="state-detail">{message}</p>}
    {onRetry && (
      <Button variant="outline" onClick={onRetry}>
        다시 시도
      </Button>
    )}
  </div>
);

export default ErrorState;
