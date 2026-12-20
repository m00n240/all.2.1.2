// 새 기록 (/studies/new): 폼 → 저장 성공 → 알림 + 상세 페이지로 이동
import { useNavigate } from "react-router-dom";
import StudyForm from "../components/StudyForm";
import { useToast } from "../context/ToastContext";
import { EMPTY_STUDY } from "../lib/constants";
import { createStudy } from "../lib/studyApi";

const StudyNewPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleCreate = async (study) => {
    const saved = await createStudy(study); // 실패하면 에러가 StudyForm으로 전달됨
    showToast("새 기록을 저장했어요.");
    navigate(`/studies/${saved.id}`);
  };

  return (
    <section>
      <h1>새 기록</h1>
      <StudyForm initialValues={EMPTY_STUDY} submitLabel="등록하기" onSubmit={handleCreate} onCancel={() => navigate("/studies")} />
    </section>
  );
};

export default StudyNewPage;
