// 작품 상세 (/picks/:id): 주소의 id로 작품 하나를 불러와 보여 줌 + 내가 등록한 것이면 수정/삭제
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import FavoriteButton from "../components/FavoriteButton";
import Loading from "../components/Loading";
import PickSummary from "../components/PickSummary";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePick } from "../hooks/usePick";
import { deletePick } from "../lib/pickApi";

const PickDetailPage = () => {
  const { id } = useParams(); // 주소 /picks/abc → id = "abc"
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { pick, status, error, reload } = usePick(id);

  const [confirming, setConfirming] = useState(false); // 삭제 확인 상자 보이기
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError("");
    try {
      await deletePick(id);
      showToast("삭제했어요.");
      navigate("/picks", { replace: true }); // 삭제 후 목록으로 → 목록이 새로 불러와짐
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  };

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;
  if (status === "notfound")
    return (
      <EmptyState message="해당 작품을 찾을 수 없습니다.">
        <Link to="/picks" className="btn btn-outline">목록으로</Link>
      </EmptyState>
    );

  const isMine = user?.uid === pick.uid; // 로그인한 사람이 등록한 작품인지

  return (
    <PickSummary pick={pick}>
      <div className="form-actions">
        <FavoriteButton id={pick.id} title={pick.title} withLabel />
        {/* 내가 등록한 작품일 때만 수정·삭제 버튼이 보임 */}
        {isMine && !confirming && (
          <>
            <Link to={`/picks/${id}/edit`} className="btn btn-outline">수정</Link>
            <Button variant="outline" onClick={() => setConfirming(true)}>삭제</Button>
          </>
        )}
      </div>
      {deleteError && <p className="form-error" role="alert">삭제에 실패했습니다: {deleteError}</p>}
      {/* 삭제를 누르면 confirming 상태가 되고 확인 상자가 나타남 */}
      {isMine && confirming && (
        <div className="confirm-box">
          <p>정말 삭제할까요? 삭제하면 되돌릴 수 없습니다.</p>
          <div className="form-actions">
            <Button variant="danger" loading={deleting} onClick={handleDelete}>{deleting ? "삭제 중..." : "삭제"}</Button>
            <Button variant="outline" onClick={() => setConfirming(false)} disabled={deleting}>취소</Button>
          </div>
        </div>
      )}
    </PickSummary>
  );
};

export default PickDetailPage;
