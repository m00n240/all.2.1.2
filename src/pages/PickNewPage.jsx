// 추천하기 (/picks/new): 폼 → 저장 성공 → 알림 + 상세 페이지로 이동
import { useNavigate } from "react-router-dom";
import PickForm from "../components/PickForm";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { EMPTY_PICK } from "../lib/constants";
import { createPick } from "../lib/pickApi";

const PickNewPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleCreate = async (pick) => {
    const newId = await createPick(user.uid, pick); // 실패하면 에러가 PickForm으로 전달됨
    showToast("추천을 올렸어요.");
    navigate(`/picks/${newId}`, { replace: true }); // replace: 뒤로 가기를 눌러도 폼으로 안 돌아오게
  };

  return (
    <section>
      <h1>뭘 추천할까요?</h1>
      <PickForm initialValues={EMPTY_PICK} submitLabel="추천 올리기" onSubmit={handleCreate} onCancel={() => navigate("/picks")} />
    </section>
  );
};

export default PickNewPage;
