// 전체 작품 (/picks): 종류 + 기분 필터, 정렬, 제목 검색
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ChipGroup from "../components/ChipGroup";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import PickList from "../components/PickList";
import Select from "../components/Select";
import { useAuth } from "../context/AuthContext";
import { usePicks } from "../hooks/usePicks";
import { MOODS, SORTS, TYPES } from "../lib/constants";

const PickListPage = () => {
  const { picks, status, error, reload } = usePicks();
  const { user } = useAuth();
  // 필터 상태 4개
  const [type, setType] = useState("");
  const [mood, setMood] = useState("");
  const [sort, setSort] = useState("latest");
  const [keyword, setKeyword] = useState("");

  // 데이터나 필터가 바뀔 때만 다시 거르고 정렬 (useMemo)
  const visible = useMemo(() => {
    const word = keyword.trim().toLowerCase();
    const filtered = picks.filter(
      (pick) =>
        (!type || pick.type === type) &&
        (!mood || pick.moods.includes(mood)) &&
        (!word || pick.title.toLowerCase().includes(word))
    );
    // filter가 새 배열을 만들어 주므로 정렬해도 원본 picks는 그대로 (기본은 최신순으로 받아 옴)
    return sort === "title" ? filtered.sort((a, b) => a.title.localeCompare(b.title, "ko")) : filtered;
  }, [picks, type, mood, sort, keyword]);

  return (
    <section>
      <div className="page-head">
        <h1>전체 작품</h1>
        {user && <Link to="/picks/new" className="btn btn-primary">작품 등록</Link>}
      </div>

      {status === "loading" && <Loading />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && picks.length === 0 && (
        <EmptyState message="표시할 데이터가 없습니다." />
      )}
      {status === "success" && picks.length > 0 && (
        <>
          <div className="toolbar">
            <ChipGroup label="종류 필터" options={TYPES} value={type} onChange={setType} allLabel="전체" />
            <div className="toolbar-row">
              <input className="search-input" type="search" aria-label="제목 검색" placeholder="제목 검색" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
              <Select id="mood" aria-label="기분 필터" options={MOODS} placeholder="모든 기분" value={mood} onChange={(event) => setMood(event.target.value)} />
              <Select id="sort" aria-label="정렬" options={SORTS} value={sort} onChange={(event) => setSort(event.target.value)} />
            </div>
          </div>
          <p className="hint list-count">{visible.length}개</p>
          {visible.length === 0 ? <EmptyState message="조건에 맞는 작품이 없습니다." /> : <PickList picks={visible} />}
        </>
      )}
    </section>
  );
};

export default PickListPage;
