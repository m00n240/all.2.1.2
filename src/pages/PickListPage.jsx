// 전체 작품 (/picks): 기분 + 종류 + 제목 검색을 함께 쓰는 필터, 정렬
import { useMemo, useState } from "react";
import { Dices, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import ChipGroup from "../components/ChipGroup";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import PickList from "../components/PickList";
import PickSkeleton from "../components/PickSkeleton";
import SearchInput from "../components/SearchInput";
import Select from "../components/Select";
import TypeTabs from "../components/TypeTabs";
import { usePicks } from "../hooks/usePicks";
import { MOODS, SORTS } from "../lib/constants";

const PickListPage = () => {
  const { picks, status, error, reload } = usePicks();
  const navigate = useNavigate();
  // 필터 상태 4개
  const [type, setType] = useState("");
  const [mood, setMood] = useState("");
  const [sort, setSort] = useState("latest");
  const [keyword, setKeyword] = useState("");
  const isFiltered = Boolean(type || mood || keyword);

  // 데이터나 필터가 바뀔 때만 다시 거르고 정렬 (useMemo)
  const visible = useMemo(() => {
    const word = keyword.trim().toLowerCase();
    // filter가 새 배열을 만들어 주므로 정렬해도 원본 picks는 그대로 (기본은 최신순으로 받아 옴)
    const filtered = picks.filter(
      (pick) =>
        (!type || pick.type === type) &&
        (!mood || pick.moods.includes(mood)) &&
        (!word || pick.title.toLowerCase().includes(word))
    );
    if (sort === "oldest") return filtered.reverse();
    if (sort === "title") return filtered.sort((a, b) => a.title.localeCompare(b.title, "ko"));
    return filtered;
  }, [picks, type, mood, sort, keyword]);

  const handleReset = () => {
    setType("");
    setMood("");
    setKeyword("");
  };

  // 지금 보이는 작품 중 하나를 골라 상세 페이지로 이동
  const handleDraw = () => navigate(`/picks/${visible[Math.floor(Math.random() * visible.length)].id}`);

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>오늘 뭐 볼까?</h1>
          <p className="lead">지금 기분에 어울리는 작품을 찾아보세요.</p>
        </div>
        <Button onClick={handleDraw} disabled={visible.length === 0}><Dices size={20} aria-hidden="true" /> 하나 골라 줘</Button>
      </div>

      <ChipGroup label="기분" options={MOODS} value={mood} onChange={setMood} all={{ label: "전체", emoji: "✨" }} />
      <div className="toolbar">
        <TypeTabs picks={picks} value={type} onChange={setType} />
        <SearchInput value={keyword} onChange={setKeyword} placeholder="어떤 작품을 찾고 있나요?" />
      </div>
      <div className="list-head">
        <p className="hint" role="status">{status === "success" && `${visible.length}편`}</p>
        {isFiltered && <button type="button" className="text-button" onClick={handleReset}><RotateCcw size={16} aria-hidden="true" /> 필터 초기화</button>}
        <Select id="sort" aria-label="정렬" options={SORTS} value={sort} onChange={(event) => setSort(event.target.value)} />
      </div>

      {status === "loading" && <PickSkeleton />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && picks.length === 0 && <EmptyState message="표시할 데이터가 없습니다." />}
      {status === "success" && picks.length > 0 && visible.length === 0 && (
        <EmptyState message="찾으시는 작품이 없어요">
          <Button variant="outline" onClick={handleReset}>필터 초기화</Button>
        </EmptyState>
      )}
      {visible.length > 0 && status === "success" && <PickList picks={visible} />}
    </section>
  );
};

export default PickListPage;
