// 기록하기 (/records/new): 1단계 작품 고르기 → 2단계 폼 → 저장 → 상세로 이동
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import RecordForm from "../components/RecordForm";
import WorkPicker from "../components/WorkPicker";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { EMPTY_RECORD } from "../lib/constants";
import { createRecord } from "../lib/recordApi";
import { today } from "../lib/validate";
import { toDraft } from "../lib/draft";

const RecordNewPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  // draft: 폼에 채울 값. null이면 아직 작품을 안 고른 상태 (추천작에서 넘어왔으면 이미 골라져 있음)
  const [draft, setDraft] = useState(location.state?.work ? toDraft(location.state.work) : null);

  const handleCreate = async (record) => {
    const newId = await createRecord(user.uid, record); // 실패하면 에러가 RecordForm으로 전달됨
    showToast("저장했어요.");
    navigate(`/records/${newId}`, { replace: true }); // replace: 뒤로 가기를 눌러도 폼으로 안 돌아오게
  };

  if (!draft) {
    return (
      <section>
        <h1>뭘 봤나요?</h1>
        <WorkPicker onPick={(work) => setDraft(toDraft(work))} onManual={(type, title) => setDraft({ ...EMPTY_RECORD, type, title, watchedAt: today() })} />
      </section>
    );
  }
  return (
    <section>
      <button type="button" className="text-link back-link" onClick={() => setDraft(null)}>다른 작품 고르기</button>
      <h1>어땠나요?</h1>
      <RecordForm initialValues={draft} submitLabel="저장하기" onSubmit={handleCreate} onCancel={() => navigate("/records")} />
    </section>
  );
};

export default RecordNewPage;
