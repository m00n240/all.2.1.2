// 커스텀 훅: "내" 기록 목록 + 로딩/에러 상태를 한 번에 관리
// 페이지는 const { records, status, error, reload } = useRecords(); 만 쓰면 됨
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchRecords } from "../lib/recordApi";

export const useRecords = () => {
  const { user } = useAuth();
  const uid = user?.uid;
  const [records, setRecords] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = useState(null);

  // useCallback: uid가 그대로면 같은 함수를 계속 씀 (메모이제이션)
  const reload = useCallback(async () => {
    if (!uid) return;
    setStatus("loading");
    setError(null);
    try {
      setRecords(await fetchRecords(uid));
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, [uid]);

  // 화면이 처음 나타날 때, 그리고 다른 계정으로 바뀔 때 다시 불러옴
  useEffect(() => {
    reload();
  }, [reload]);

  return { records, status, error, reload };
};
