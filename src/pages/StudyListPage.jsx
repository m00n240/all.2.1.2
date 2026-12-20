// 목록 (/studies): 검색 + 과목 필터 + 카드 목록
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import FilterBar from "../components/FilterBar";
import Loading from "../components/Loading";
import StudyList from "../components/StudyList";
import { useStudies } from "../hooks/useStudies";

const StudyListPage = () => {
  const { studies, status, error, reload } = useStudies();
  // 필터 상태는 이 페이지가 가지고, FilterBar에는 props로 내려 줌
  const [keyword, setKeyword] = useState("");
  const [subject, setSubject] = useState("");

  // 필터 결과: studies / keyword / subject 중 하나가 바뀔 때만 다시 계산 (useMemo)
  const filtered = useMemo(() => {
    const word = keyword.trim().toLowerCase();
    return studies
      .filter((study) => !subject || study.subject === subject)
      .filter((study) => !word || `${study.title} ${study.content}`.toLowerCase().includes(word));
  }, [studies, keyword, subject]);

  return (
    <section>
      <div className="page-head">
        <h1>기록 목록</h1>
        <Link to="/studies/new" className="btn btn-primary">+ 새 기록</Link>
      </div>

      {status === "loading" && <Loading />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && studies.length === 0 && (
        <EmptyState message="표시할 데이터가 없습니다.">
          <Link to="/studies/new" className="btn btn-primary">첫 기록 쓰기</Link>
        </EmptyState>
      )}
      {status === "success" && studies.length > 0 && (
        <>
          <FilterBar
            keyword={keyword}
            subject={subject}
            onKeywordChange={setKeyword}
            onSubjectChange={setSubject}
            count={filtered.length}
          />
          {filtered.length === 0 ? (
            <EmptyState message="조건에 맞는 기록이 없습니다." />
          ) : (
            <StudyList studies={filtered} />
          )}
        </>
      )}
    </section>
  );
};

export default StudyListPage;
