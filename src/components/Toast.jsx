// 화면 아래에 잠깐 뜨는 알림 (전역 상태 ToastContext를 읽어서 그림)
import { useToast } from "../context/ToastContext";

const Toast = () => {
  const { toast } = useToast();
  if (!toast) return null; // 알림이 없으면 아무것도 안 그림
  return (
    <div key={toast.key} className={`toast toast-${toast.type}`} role="status">
      {toast.message}
    </div>
  );
};

export default Toast;
