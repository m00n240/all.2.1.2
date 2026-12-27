// 작품 수정 (/picks/:id/edit): 기존 값을 불러와 폼에 채우고 → 저장 → 상세로 이동
import { Link, useNavigate, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import PickForm from "../components/PickForm";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePick } from "../hooks/usePick";
import { EMPTY_PICK } from "../lib/constants";
import { updatePick } from "../lib/pickApi";

const PickEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { pick, status, error, reload } = usePick(id);

  const handleUpdate = async (values) => {
    await updatePick(id, values);
    showToast("수정했어요.");
    navigate(`/picks/${id}`, { replace: true });
  };

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;
  if (status === "notfound") return <EmptyState message="해당 작품을 찾을 수 없습니다." />;
  if (pick.uid !== user.uid)
    return (
      <EmptyState message="내가 등록한 작품만 수정할 수 있습니다.">
        <Link to={`/picks/${id}`} className="btn btn-outline">돌아가기</Link>
      </EmptyState>
    );

  // 폼에서 쓰는 항목만 꺼냄 (id, uid, 저장 시간은 폼에서 바꾸지 않음)
  const { type, title, creator, image, imageSource, moods, intro } = { ...EMPTY_PICK, ...pick };

  return (
    <section>
      <h1>작품 수정</h1>
      <PickForm initialValues={{ type, title, creator, image, imageSource, moods, intro }} submitLabel="수정 저장" onSubmit={handleUpdate} onCancel={() => navigate(`/picks/${id}`)} />
    </section>
  );
};

export default PickEditPage;
