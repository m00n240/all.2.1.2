// 추천하기 (/picks/new): 1단계 작품 찾기 → 2단계 폼 → 저장 → 상세로 이동
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PickForm from "../components/PickForm";
import WorkSearch from "../components/WorkSearch";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { EMPTY_PICK, TITLE_MAX } from "../lib/constants";
import { createPick } from "../lib/pickApi";

// 검색해서 고른 작품 → 폼에 채울 값으로 바꿈
const toDraft = ({ type, title, creator, year, image }) => ({
  ...EMPTY_PICK,
  type,
  title: title.slice(0, TITLE_MAX),
  creator: creator.slice(0, 100),
  year,
  image,
});

const PickNewPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [draft, setDraft] = useState(null); // 폼에 채울 값. null이면 아직 작품을 안 고른 상태

  const handleCreate = async (pick) => {
    const newId = await createPick(user.uid, pick); // 실패하면 에러가 PickForm으로 전달됨
    showToast("추천을 올렸어요.");
    navigate(`/picks/${newId}`, { replace: true }); // replace: 뒤로 가기를 눌러도 폼으로 안 돌아오게
  };

  if (!draft) {
    return (
      <section>
        <h1>뭘 추천할까요?</h1>
        <WorkSearch onPick={(work) => setDraft(toDraft(work))} onManual={(type, title) => setDraft({ ...EMPTY_PICK, type, title })} />
      </section>
    );
  }
  return (
    <section>
      <button type="button" className="text-link back-link" onClick={() => setDraft(null)}>다른 작품 고르기</button>
      <h1>왜 추천하나요?</h1>
      <PickForm initialValues={draft} submitLabel="추천 올리기" onSubmit={handleCreate} onCancel={() => navigate("/picks")} />
    </section>
  );
};

export default PickNewPage;
