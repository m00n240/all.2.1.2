// 기록 수정 (/records/:id/edit): 기존 값을 불러와 폼에 채우고 → 저장 → 상세로 이동
import { useLocation, useNavigate, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import RecordForm from "../components/RecordForm";
import { useToast } from "../context/ToastContext";
import { useRecord } from "../hooks/useRecord";
import { EMPTY_RECORD } from "../lib/constants";
import { updateRecord } from "../lib/recordApi";
import { today } from "../lib/validate";

const RecordEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const { record, status, error, reload } = useRecord(id);

  const handleUpdate = async (values) => {
    await updateRecord(id, values);
    showToast("수정했어요.");
    navigate(`/records/${id}`, { replace: true });
  };

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;
  if (status === "notfound") return <EmptyState message="해당 기록을 찾을 수 없습니다." />;

  // 폼에서 쓰는 항목만 꺼냄 (id, uid, 저장 시간은 폼에서 바꾸지 않음)
  const initialValues = Object.fromEntries(Object.keys(EMPTY_RECORD).map((key) => [key, record[key] ?? EMPTY_RECORD[key]]));
  // "봤어요" 버튼으로 들어왔으면 감상 완료로 바꿔서 시작
  const isFinishing = location.state?.finish && record.status === "wish";
  const startValues = isFinishing ? { ...initialValues, status: "done", watchedAt: today() } : initialValues;

  return (
    <section>
      <h1>{isFinishing ? "어땠나요?" : "기록 수정"}</h1>
      <RecordForm initialValues={startValues} submitLabel="수정 저장" onSubmit={handleUpdate} onCancel={() => navigate(`/records/${id}`)} />
    </section>
  );
};

export default RecordEditPage;
