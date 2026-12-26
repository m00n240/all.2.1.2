// 기록 목록 (/records): 종류 필터 + 별점 필터 + 정렬 + 제목 검색
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ChipGroup from "../components/ChipGroup";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import RecordList from "../components/RecordList";
import Select from "../components/Select";
import { useRecords } from "../hooks/useRecords";
import { SORTS, TYPES } from "../lib/constants";

// 별점 필터 보기: "4" = 4점 이상
const MIN_RATINGS = [
  { value: "5", label: "★ 5점만" },
  { value: "4", label: "★ 4점 이상" },
  { value: "3", label: "★ 3점 이상" },
];

const RecordListPage = () => {
  const { records, status, error, reload } = useRecords();
  // 필터 상태 4개
  const [type, setType] = useState("");
  const [minRating, setMinRating] = useState("");
  const [sort, setSort] = useState("latest");
  const [keyword, setKeyword] = useState("");

  // 데이터나 필터가 바뀔 때만 다시 거르고 정렬 (useMemo)
  const visible = useMemo(() => {
    const word = keyword.trim().toLowerCase();
    const filtered = records.filter(
      (record) =>
        (!type || record.type === type) &&
        (!minRating || record.rating >= Number(minRating)) &&
        (!word || record.title.toLowerCase().includes(word))
    );
    // 원본을 건드리지 않게 복사한 뒤 정렬 (별점이 같으면 최신순)
    return sort === "rating" ? [...filtered].sort((a, b) => b.rating - a.rating || b.createdAt - a.createdAt) : filtered;
  }, [records, type, minRating, sort, keyword]);

  return (
    <section>
      <div className="page-head">
        <h1>기록 목록</h1>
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
          <div className="toolbar">
            <ChipGroup label="종류 필터" options={TYPES} value={type} onChange={setType} allLabel="전체" />
            <div className="toolbar-row">
              <input className="search-input" type="search" aria-label="제목 검색" placeholder="제목 검색" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
              <Select id="min-rating" aria-label="별점 필터" options={MIN_RATINGS} placeholder="모든 별점" value={minRating} onChange={(event) => setMinRating(event.target.value)} />
              <Select id="sort" aria-label="정렬" options={SORTS} value={sort} onChange={(event) => setSort(event.target.value)} />
            </div>
          </div>
          <p className="filter-count">{visible.length}개</p>
          {visible.length === 0 ? <EmptyState message="조건에 맞는 기록이 없습니다." /> : <RecordList records={visible} />}
        </>
      )}
    </section>
  );
};

export default RecordListPage;
