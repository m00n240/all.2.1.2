// 기록 수정 (/records/:id/edit): 기존 값을 불러와 폼에 채우고 → 저장 → 상세로 이동
import { useNavigate, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import RecordForm from "../components/RecordForm";
import { useToast } from "../context/ToastContext";
import { useRecord } from "../hooks/useRecord";
import { updateRecord } from "../lib/recordApi";

const RecordEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { record, status, error, reload } = useRecord(id);

  const handleUpdate = async (values) => {
    await updateRecord(id, values);
    showToast("기록을 수정했어요.");
    navigate(`/records/${id}`);
  };

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;
  if (status === "notfound") return <EmptyState message="해당 기록을 찾을 수 없습니다." />;

  const { title, type, rating, review, watchedAt = "" } = record;

  return (
    <section className="narrow">
      <h1>기록 수정</h1>
      <RecordForm
        initialValues={{ title, type, rating, review, watchedAt }}
        submitLabel="수정 저장"
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/records/${id}`)}
      />
    </section>
  );
};

export default RecordEditPage;
