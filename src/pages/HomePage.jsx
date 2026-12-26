// 홈 (/): 소개 + 숫자 요약 + 최근 기록 3개
import { useMemo } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import RecordList from "../components/RecordList";
import { useRecords } from "../hooks/useRecords";

const HomePage = () => {
  const { records, status, error, reload } = useRecords();

  // records가 바뀔 때만 다시 계산 (useMemo)
  const summary = useMemo(() => {
    const movies = records.filter((record) => record.type === "movie").length;
    const average = records.length ? records.reduce((sum, record) => sum + record.rating, 0) / records.length : 0;
    return { total: records.length, movies, books: records.length - movies, average: average.toFixed(1) };
  }, [records]);

  return (
    <section>
      <div className="intro">
        <h1>본 것을 한 줄로 남겨요</h1>
        <p>영화와 책을 보고 나서 별점과 한 줄 감상만 적어 두는 기록장이에요.</p>
        <Link to="/records/new" className="btn btn-primary">+ 새 기록</Link>
      </div>

      {status === "loading" && <Loading />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && records.length === 0 && (
        <EmptyState message="표시할 데이터가 없습니다.">
          <Link to="/records/new" className="btn btn-primary">첫 기록 남기기</Link>
        </EmptyState>
      )}
      {status === "success" && records.length > 0 && (
        <>
          <dl className="summary">
            <div><dt>전체</dt><dd>{summary.total}</dd></div>
            <div><dt>영화</dt><dd>{summary.movies}</dd></div>
            <div><dt>책</dt><dd>{summary.books}</dd></div>
            <div><dt>평균 별점</dt><dd>{summary.average}</dd></div>
          </dl>
          <div className="section-head">
            <h2 className="section-title">최근 기록</h2>
            <Link to="/records" className="text-link">전체 보기 →</Link>
          </div>
          <RecordList records={records.slice(0, 3)} />
        </>
      )}
    </section>
  );
};

export default HomePage;
