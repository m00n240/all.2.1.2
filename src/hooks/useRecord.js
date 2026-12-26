// 커스텀 훅: 기록 "하나(상세)" 데이터 + 로딩/에러/없음 상태
// id가 바뀌면 다시 불러옴 (의존성 [id])
import { useCallback, useEffect, useState } from "react";
import { fetchRecord } from "../lib/recordApi";

export const useRecord = (id) => {
  const [record, setRecord] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error" | "notfound"
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const data = await fetchRecord(id);
      setRecord(data);
      setStatus(data ? "success" : "notfound");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, [id]);

  // id가 바뀌면 reload도 새로 만들어지고 → effect가 다시 실행됨
  useEffect(() => {
    reload();
  }, [reload]);

  return { record, status, error, reload };
};
