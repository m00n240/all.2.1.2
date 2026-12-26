// 커스텀 훅: 작품 검색 결과 + 로딩/에러 상태
// type이나 keyword가 바뀌면 다시 검색함 (의존성 [type, keyword, attempt])
import { useEffect, useState } from "react";
import { fetchWorks } from "../lib/workApi";

export const useWorks = (type, keyword) => {
  const [works, setWorks] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0); // "다시 시도"를 누른 횟수

  useEffect(() => {
    let ignore = false; // 새 검색이 시작되면 true가 되어, 늦게 도착한 옛날 결과를 버림
    setStatus("loading");

    // 글자를 칠 때마다 검색하지 않고, 0.4초 동안 멈추면 검색
    const timer = setTimeout(
      async () => {
        try {
          const result = await fetchWorks(type, keyword.trim());
          if (ignore) return;
          setWorks(result);
          setStatus("success");
        } catch (err) {
          if (ignore) return;
          setError(err.message);
          setStatus("error");
        }
      },
      keyword.trim() ? 400 : 0
    );

    // 정리 함수: 다음 검색 직전에 실행됨
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [type, keyword, attempt]);

  return { works, status, error, reload: () => setAttempt((count) => count + 1) };
};
