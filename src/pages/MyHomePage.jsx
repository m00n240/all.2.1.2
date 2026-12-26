// 로그인 후 홈: 최근 기록 + 보고 싶은 작품
import { useMemo } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import RecordList from "../components/RecordList";
import { useRecords } from "../hooks/useRecords";

const MyHomePage = () => {
  const { records, status, error, reload } = useRecords();

  // records가 바뀔 때만 다시 나눔 (useMemo)
  const { done, wish } = useMemo(
    () => ({
      done: records.filter((record) => record.status === "done"),
      wish: records.filter((record) => record.status === "wish"),
    }),
    [records]
  );

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <section className="page-head">
        <div>
          <h1>오늘은 뭘 봤나요?</h1>
          <p className="card-sub">지금까지 {done.length}개를 저장했어요.</p>
        </div>
        <Link to="/records/new" className="btn btn-primary">기록하기</Link>
      </section>

      {records.length === 0 ? (
        <EmptyState message="표시할 데이터가 없습니다. 최근에 본 것부터 하나 남겨 보세요.">
          <Link to="/discover" className="btn btn-outline">추천작에서 고르기</Link>
        </EmptyState>
      ) : (
        <>
          <section className="section">
            <div className="section-head">
              <h2 className="section-title">최근 기록</h2>
              <Link to="/records" className="text-link">전체 보기</Link>
            </div>
            {done.length > 0 ? <RecordList records={done.slice(0, 5)} /> : <EmptyState message="아직 감상을 남긴 작품이 없습니다." />}
          </section>
          {wish.length > 0 && (
            <section className="section">
              <div className="section-head">
                <h2 className="section-title">보고 싶어요</h2>
                <Link to="/records" state={{ tab: "wish" }} className="text-link">전체 보기</Link>
              </div>
              <RecordList records={wish.slice(0, 5)} />
            </section>
          )}
        </>
      )}
    </>
  );
};

export default MyHomePage;
