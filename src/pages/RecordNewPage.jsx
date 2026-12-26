// 새 기록 (/records/new): 폼 → 저장 성공 → 알림 + 상세 페이지로 이동
import { useNavigate } from "react-router-dom";
import RecordForm from "../components/RecordForm";
import { useToast } from "../context/ToastContext";
import { EMPTY_RECORD } from "../lib/constants";
import { createRecord } from "../lib/recordApi";

const RecordNewPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleCreate = async (record) => {
    const newId = await createRecord(record); // 실패하면 에러가 RecordForm으로 전달됨
    showToast("기록을 저장했어요.");
    navigate(`/records/${newId}`);
  };

  return (
    <section className="narrow">
      <h1>새 기록</h1>
      <RecordForm initialValues={EMPTY_RECORD} submitLabel="기록하기" onSubmit={handleCreate} onCancel={() => navigate("/records")} />
    </section>
  );
};

export default RecordNewPage;
