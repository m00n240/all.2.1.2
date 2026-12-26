// 내 기록 (/records): 감상 완료/보고 싶어요 + 종류 필터 + 정렬 + 제목 검색
import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ChipGroup from "../components/ChipGroup";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import RecordList from "../components/RecordList";
import Select from "../components/Select";
import { useRecords } from "../hooks/useRecords";
import { SORTS, STATUSES, TYPES } from "../lib/constants";

const RecordListPage = () => {
  const { records, status, error, reload } = useRecords();
  const location = useLocation();
  // 필터 상태 4개
  const [tab, setTab] = useState(location.state?.tab ?? "done"); // "done" | "wish"
  const [type, setType] = useState("");
  const [sort, setSort] = useState("latest");
  const [keyword, setKeyword] = useState("");

  // 데이터나 필터가 바뀔 때만 다시 거르고 정렬 (useMemo)
  const visible = useMemo(() => {
    const word = keyword.trim().toLowerCase();
    const filtered = records.filter(
      (record) =>
        record.status === tab &&
        (!type || record.type === type) &&
        (!word || record.title.toLowerCase().includes(word))
    );
    // filter가 새 배열을 만들어 주므로 정렬해도 원본 records는 그대로 (기본은 최신순으로 받아 옴)
    if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
    if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title, "ko"));
    return filtered;
  }, [records, tab, type, sort, keyword]);

  return (
    <section>
      <div className="page-head">
        <h1>내 기록</h1>
        <Link to="/records/new" className="btn btn-primary">기록하기</Link>
      </div>

      {status === "loading" && <Loading />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && records.length === 0 && (
        <EmptyState message="표시할 데이터가 없습니다.">
          <Link to="/records/new" className="btn btn-outline">첫 기록 남기기</Link>
        </EmptyState>
      )}
      {status === "success" && records.length > 0 && (
        <>
          <div className="toolbar">
            <ChipGroup label="기록 상태" options={STATUSES} value={tab} onChange={setTab} />
            <ChipGroup label="종류 필터" options={TYPES} value={type} onChange={setType} allLabel="전체" />
            <div className="toolbar-row">
              <input className="search-input" type="search" aria-label="제목 검색" placeholder="내 기록에서 제목 검색" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
              <Select id="sort" aria-label="정렬" options={SORTS} value={sort} onChange={(event) => setSort(event.target.value)} />
            </div>
          </div>
          <p className="hint">{visible.length}개</p>
          {visible.length === 0 ? <EmptyState message="조건에 맞는 기록이 없습니다." /> : <RecordList records={visible} />}
        </>
      )}
    </section>
  );
};

export default RecordListPage;
