// 커스텀 훅: 공부 기록 "목록" 데이터 + 로딩/에러 상태를 한 번에 관리
// 페이지는 const { studies, status, error, reload } = useStudies(); 만 쓰면 됨
import { useCallback, useEffect, useState } from "react";
import { fetchStudies } from "../lib/studyApi";

export const useStudies = () => {
  const [studies, setStudies] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = useState(null);

  // useCallback: reload 함수를 매번 새로 만들지 않게 기억 (보너스: 메모이제이션)
  const reload = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const data = await fetchStudies();
      setStudies(data);
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  // useEffect: 화면이 처음 나타날 때 한 번 데이터 요청 (의존성 [reload]는 바뀌지 않으므로 1번 실행)
  useEffect(() => {
    reload();
  }, [reload]);

  return { studies, status, error, reload };
};
