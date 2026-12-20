// 홈 (/): 서비스 소개 + 요약 숫자 + 최근 기록 3개
import { useMemo } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import StudyList from "../components/StudyList";
import { useStudies } from "../hooks/useStudies";

const HomePage = () => {
  const { studies, status, error, reload } = useStudies();

  // 총 공부 시간: studies가 바뀔 때만 다시 계산 (useMemo)
  const totalMinutes = useMemo(() => studies.reduce((sum, study) => sum + study.minutes, 0), [studies]);

  return (
    <section>
      <div className="hero">
        <h1>오늘 공부한 것을 기록해요</h1>
        <p>과목, 시간, 배운 내용을 남기고 다시 꺼내 보는 공부 기록장입니다.</p>
        <div className="hero-actions">
          <Link to="/studies/new" className="btn btn-primary">새 기록 쓰기</Link>
          <Link to="/studies" className="btn btn-outline">전체 기록 보기</Link>
        </div>
      </div>

      <h2 className="section-title">최근 기록</h2>
      {status === "loading" && <Loading />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && studies.length === 0 && (
        <EmptyState message="표시할 데이터가 없습니다.">
          <Link to="/studies/new" className="btn btn-primary">첫 기록 쓰기</Link>
        </EmptyState>
      )}
      {status === "success" && studies.length > 0 && (
        <>
          <div className="stats">
            <div className="stat">
              <span className="stat-value">{studies.length}</span>
              <span className="stat-label">기록 수</span>
            </div>
            <div className="stat">
              <span className="stat-value">{totalMinutes}</span>
              <span className="stat-label">총 공부 시간(분)</span>
            </div>
          </div>
          <StudyList studies={studies.slice(0, 3)} />
        </>
      )}
    </section>
  );
};

export default HomePage;
