// 내 취향 (/stats): 기록을 세어서 보여 줌
import { useMemo } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import StatBars from "../components/StatBars";
import { useRecords } from "../hooks/useRecords";
import { getType, MOODS } from "../lib/constants";
import { getStats } from "../lib/stats";

const StatsPage = () => {
  const { records, status, error, reload } = useRecords();
  const stats = useMemo(() => getStats(records), [records]); // records가 바뀔 때만 다시 계산

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;
  if (stats.total === 0)
    return (
      <EmptyState message="표시할 데이터가 없습니다. 감상을 남기면 취향이 보여요.">
        <Link to="/records/new" className="btn btn-primary">기록하기</Link>
      </EmptyState>
    );

  const topMood = MOODS.find((mood) => mood.value === stats.moods[0]?.[0]);
  const busiest = Math.max(...stats.months, 1);

  return (
    <section>
      <h1>{topMood ? <>제일 자주 느낀 기분은 <span className="mark">{topMood.label}</span> {topMood.emoji}</> : "내 취향"}</h1>
      <dl className="summary">
        <div><dt>감상 완료</dt><dd>{stats.total}</dd></div>
        <div><dt>평균 별점</dt><dd>{stats.average}</dd></div>
        <div><dt>보고 싶어요</dt><dd>{stats.wish}</dd></div>
      </dl>
      <div className="stat-grid">
        <StatBars title="많이 본 종류" rows={stats.types.map(([type, count]) => ({ label: getType(type).label, count }))} />
        <StatBars title="자주 느낀 기분" emptyText="기분 스티커를 고르면 보여요." rows={stats.moods.map(([value, count]) => {
          const mood = MOODS.find((item) => item.value === value);
          return { label: `${mood.emoji} ${mood.label}`, count };
        })} />
        <StatBars title="좋아하는 포인트" emptyText="좋았던 점을 고르면 보여요." rows={stats.keywords.map(([label, count]) => ({ label, count }))} />
        <section className="stat-card">
          <h2 className="section-title">{stats.year}년 달마다</h2>
          <ol className="months">
            {stats.months.map((count, index) => (
              <li key={index} aria-label={`${index + 1}월 ${count}개`}>
                <span className="month-count">{count || ""}</span>
                <span className="month-bar" style={{ height: `${(count / busiest) * 100}px` }} />
                <span>{index + 1}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
};

export default StatsPage;
