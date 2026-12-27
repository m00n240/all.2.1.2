// 전역 상태(Context): 알림 메시지(토스트)
// 어느 페이지에서든 showToast("저장했어요")를 부르면 화면 아래에 알림이 뜸 (보너스: 전역 상태)
import { createContext, useCallback, useContext, useMemo, useState } from "react";

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null); // { message, type } 또는 null

  const showToast = useCallback((message, type = "success") => {
    const next = { message, type, key: Date.now() };
    setToast(next);
    // 2.5초 뒤 자동으로 사라짐 (그 사이 새 알림이 떴으면 새 알림은 그대로 둠)
    setTimeout(() => setToast((current) => (current === next ? null : current)), 2500);
  }, []);

  // useMemo: toast가 바뀔 때만 새 객체를 만들어 불필요한 리렌더링을 줄임
  const value = useMemo(() => ({ toast, showToast }), [toast, showToast]);

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};

// 다른 컴포넌트에서 쓰는 방법: const { showToast } = useToast();
export const useToast = () => useContext(ToastContext);
