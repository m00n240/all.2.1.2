// 홈 (/): 기분 고르기 → 종류 고르기 → 버튼 → 조건에 맞는 작품 한 편 추천
import { useState } from "react";
import { RotateCcw, Shuffle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ChipGroup from "../components/ChipGroup";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import FavoriteButton from "../components/FavoriteButton";
import PickList from "../components/PickList";
import PickSkeleton from "../components/PickSkeleton";
import PickSummary from "../components/PickSummary";
import { usePicks } from "../hooks/usePicks";
import { MOODS, TYPES } from "../lib/constants";

const HomePage = () => {
  const { picks, status, error, reload } = usePicks();
  const [mood, setMood] = useState(null); // 고른 기분 (null = 아직 안 고름, "" = 아무거나)
  const [type, setType] = useState(""); // 고른 종류 ("" = 상관없음)
  const [step, setStep] = useState("choose"); // "choose"(고르는 중) | "result"(추천 결과) | "none"(맞는 작품 없음)
  const [chosen, setChosen] = useState(null); // 추천된 작품

  // 고른 기분과 종류에 둘 다 맞는 작품들
  const candidates = picks.filter((pick) => (!mood || pick.moods.includes(mood)) && (!type || pick.type === type));

  // 후보 중에서 아무거나 하나 (방금 추천한 것은 빼고, 하나뿐이면 그대로)
  const handleDraw = () => {
    if (candidates.length === 0) return setStep("none");
    const others = candidates.filter((pick) => pick.id !== chosen?.id);
    const pool = others.length > 0 ? others : candidates;
    setChosen(pool[Math.floor(Math.random() * pool.length)]);
    setStep("result");
  };

  const handleReset = () => {
    setMood(null);
    setType("");
    setChosen(null);
    setStep("choose");
  };

  return (
    <>
      <section className="pick-panel" aria-live="polite">
        {step === "choose" && (
          <>
            <h1>오늘은 어떤 기분인가요?</h1>
            <p className="lead">기분을 알려주면 딱 맞는 작품을 골라드릴게요.</p>
            <h2 className="step-title"><span>1</span> 오늘의 기분</h2>
            <ChipGroup tile label="오늘의 기분" options={MOODS} value={mood} onChange={setMood} all={{ label: "아무거나 좋아", emoji: "✨" }} />
            <h2 className="step-title"><span>2</span> 보고 싶은 종류</h2>
            <ChipGroup label="보고 싶은 종류" options={TYPES} value={type} onChange={setType} all={{ label: "상관없음" }} />
            <div className="panel-action">
              <Button onClick={handleDraw} loading={status === "loading"} disabled={mood === null || status !== "success"}>
                <Sparkles size={20} aria-hidden="true" /> 내 취향에 딱 맞는 작품 찾기
              </Button>
              {mood === null && <p className="hint">먼저 기분을 골라 주세요.</p>}
            </div>
          </>
        )}

        {step === "result" && (
          <>
            <p className="lead">오늘은 이 작품 어때요?</p>
            <PickSummary pick={chosen}>
              <div className="form-actions">
                <Button onClick={handleDraw} disabled={candidates.length < 2}><Shuffle size={18} aria-hidden="true" /> 다른 작품 추천받기</Button>
                <FavoriteButton id={chosen.id} title={chosen.title} withLabel />
                <Button variant="outline" onClick={handleReset}><RotateCcw size={18} aria-hidden="true" /> 다시 선택하기</Button>
              </div>
              {candidates.length < 2 && <p className="hint">이 조건에 맞는 작품은 한 편뿐이에요.</p>}
            </PickSummary>
          </>
        )}

        {step === "none" && (
          <EmptyState message="이 기분에 맞는 작품이 아직 없어요. 다른 조건으로 골라 볼까요?">
            <Button onClick={handleReset}><RotateCcw size={18} aria-hidden="true" /> 조건 초기화</Button>
          </EmptyState>
        )}
      </section>

      <section>
        <div className="section-head">
          <h2>새로 들어온 작품</h2>
          <Link to="/picks" className="text-link">전체 보기</Link>
        </div>
        {status === "loading" && <PickSkeleton count={5} />}
        {status === "error" && <ErrorState message={error} onRetry={reload} />}
        {status === "success" && picks.length === 0 && <EmptyState message="표시할 데이터가 없습니다." />}
        {status === "success" && picks.length > 0 && <PickList picks={picks.slice(0, 5)} />}
      </section>
    </>
  );
};

export default HomePage;
