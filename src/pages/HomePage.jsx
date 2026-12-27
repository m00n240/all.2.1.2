// 홈 (/): 지금 기분을 고르고 "골라 줘"를 누르면 추천 하나를 뽑아 줌
import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ChipGroup from "../components/ChipGroup";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import PickCard from "../components/PickCard";
import PickList from "../components/PickList";
import { usePicks } from "../hooks/usePicks";
import { MOODS } from "../lib/constants";

const HomePage = () => {
  const { picks, status, error, reload } = usePicks();
  const [mood, setMood] = useState(""); // 고른 기분 ("" = 아무거나)
  const [chosen, setChosen] = useState(null); // 뽑힌 추천

  const candidates = picks.filter((pick) => !mood || pick.moods.includes(mood));

  const handleMoodChange = (nextMood) => {
    setMood(nextMood);
    setChosen(null); // 기분을 바꾸면 전에 뽑은 것은 지움
  };

  // 후보 중에서 아무거나 하나 (방금 뽑은 것은 빼고, 하나뿐이면 그대로)
  const handleDraw = () => {
    const others = candidates.filter((pick) => pick.id !== chosen?.id);
    const pool = others.length > 0 ? others : candidates;
    setChosen(pool[Math.floor(Math.random() * pool.length)]);
  };

  return (
    <>
      <section className="hero">
        <div>
          <h1>오늘 뭐 볼지,<br />대신 골라 드려요.</h1>
          <p>지금 기분만 고르세요. 먼저 본 사람들이 추천한 작품 중에서 하나를 뽑아 드려요.</p>
          <ChipGroup label="지금 기분" options={MOODS} value={mood} onChange={handleMoodChange} allLabel="아무거나" />
          <div className="hero-action">
            <Button onClick={handleDraw} disabled={candidates.length === 0}>{chosen ? "다른 거 골라 줘" : "골라 줘"}</Button>
            {status === "success" && <span className="hint">후보 {candidates.length}개</span>}
          </div>
        </div>
        <div className="draw" aria-live="polite">
          {chosen ? <PickCard pick={chosen} /> : <div className="draw-empty">여기에<br />나와요</div>}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2 className="section-title">방금 올라온 추천</h2>
          <Link to="/picks" className="text-link">전체 보기</Link>
        </div>
        {status === "loading" && <Loading />}
        {status === "error" && <ErrorState message={error} onRetry={reload} />}
        {status === "success" && picks.length === 0 && (
          <EmptyState message="표시할 데이터가 없습니다.">
            <Link to="/picks/new" className="btn btn-outline">첫 추천 남기기</Link>
          </EmptyState>
        )}
        {status === "success" && picks.length > 0 && <PickList picks={picks.slice(0, 6)} />}
      </section>
    </>
  );
};

export default HomePage;
