// 커스텀 훅: 작품 "목록" 데이터 + 로딩/에러 상태를 한 번에 관리
// 페이지는 const { picks, status, error, reload } = usePicks(); 만 쓰면 됨
import { useCallback, useEffect, useState } from "react";
import { fetchPicks } from "../lib/pickApi";

export const usePicks = () => {
  const [picks, setPicks] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = useState(null);

  // useCallback: reload 함수를 매번 새로 만들지 않게 기억 (메모이제이션)
  const reload = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      setPicks(await fetchPicks());
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  // 화면이 처음 나타날 때 한 번 데이터 요청 (reload는 바뀌지 않으므로 1번만 실행)
  useEffect(() => {
    reload();
  }, [reload]);

  return { picks, status, error, reload };
};
