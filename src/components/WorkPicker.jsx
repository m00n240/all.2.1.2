// 작품 고르기: 종류를 고르고 제목을 검색 → 결과에서 하나를 고름
// props: onPick(고른 작품을 부모에게 알려 주는 함수), onManual(직접 입력을 눌렀을 때, 종류와 제목을 넘김)
import { useState } from "react";
import { useWorks } from "../hooks/useWorks";
import { TYPES } from "../lib/constants";
import Button from "./Button";
import ChipGroup from "./ChipGroup";
import EmptyState from "./EmptyState";
import ErrorState from "./ErrorState";
import Loading from "./Loading";
import WorkGrid from "./WorkGrid";

const WorkPicker = ({ onPick, onManual }) => {
  const [type, setType] = useState("movie");
  const [keyword, setKeyword] = useState("");
  const { works, status, error, reload } = useWorks(type, keyword);

  // 웹툰은 검색해 주는 곳이 없어서, 누르면 바로 직접 입력으로 넘어감
  const handleTypeChange = (nextType) => (nextType === "webtoon" ? onManual(nextType, keyword.trim()) : setType(nextType));

  return (
    <>
      <div className="toolbar">
        <ChipGroup label="작품 종류" options={TYPES} value={type} onChange={handleTypeChange} />
        <input className="search-input search-large" type="search" aria-label="작품 제목 검색" placeholder="제목을 검색하세요" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
        <p className="hint">
          찾는 작품이 없다면{" "}
          <button type="button" className="text-link" onClick={() => onManual(type, keyword.trim())}>직접 입력하기</button>
        </p>
      </div>

      {status === "loading" && <Loading message="작품을 찾는 중..." />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && works.length === 0 && <EmptyState message="검색 결과가 없습니다. 제목을 짧게 줄여 보세요." />}
      {status === "success" && works.length > 0 && (
        <>
          <h2 className="section-title">{keyword.trim() ? "검색 결과" : "많이 찾는 작품"}</h2>
          <WorkGrid works={works} renderActions={(work) => <Button variant="outline" onClick={() => onPick(work)}>선택</Button>} />
        </>
      )}
    </>
  );
};

export default WorkPicker;
