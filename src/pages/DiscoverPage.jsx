// 추천작 (/discover): 많이 찾는 작품을 보고 바로 "봤어요" 또는 "보고 싶어요"
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import ChipGroup from "../components/ChipGroup";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import WorkGrid from "../components/WorkGrid";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useRecords } from "../hooks/useRecords";
import { useWorks } from "../hooks/useWorks";
import { getType, SEARCHABLE_TYPES } from "../lib/constants";
import { toDraft } from "../lib/draft";
import { createRecord } from "../lib/recordApi";

const toKey = ({ type, title }) => `${type}:${title}`;

const DiscoverPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [type, setType] = useState("movie");
  const { works, status, error, reload } = useWorks(type, "");
  const { records } = useRecords();
  const [added, setAdded] = useState([]); // 방금 담은 작품
  const [savingId, setSavingId] = useState(null); // 지금 저장 중인 작품

  // 이미 담은 작품인지 빨리 찾으려고 Set으로 만들어 둠
  const saved = useMemo(() => new Set([...records.map(toKey), ...added]), [records, added]);

  const addWish = async (work) => {
    setSavingId(work.id);
    try {
      const draft = toDraft(work);
      await createRecord(user.uid, { ...draft, status: "wish", watchedAt: "" });
      setAdded((now) => [...now, toKey(draft)]);
      showToast("보고 싶어요에 담았어요.");
    } catch (err) {
      showToast(`저장에 실패했습니다: ${err.message}`, "error");
    } finally {
      setSavingId(null);
    }
  };

  const renderActions = (work) =>
    saved.has(toKey(work)) ? (
      <span className="card-sub">이미 담았어요</span>
    ) : (
      <>
        <Button onClick={() => navigate("/records/new", { state: { work } })}>{getType(work.type).verb}</Button>
        <Button variant="outline" onClick={() => addWish(work)} disabled={savingId !== null}>{savingId === work.id ? "담는 중..." : "보고 싶어요"}</Button>
      </>
    );

  return (
    <section>
      <h1>혹시 이거 봤어요?</h1>
      <div className="toolbar">
        <ChipGroup label="작품 종류" options={SEARCHABLE_TYPES} value={type} onChange={setType} />
      </div>
      {status === "loading" && <Loading message="추천작을 가져오는 중..." />}
      {status === "error" && <ErrorState message={error} onRetry={reload} />}
      {status === "success" && works.length === 0 && <EmptyState message="표시할 데이터가 없습니다." />}
      {status === "success" && works.length > 0 && <WorkGrid works={works} renderActions={renderActions} />}
    </section>
  );
};

export default DiscoverPage;
