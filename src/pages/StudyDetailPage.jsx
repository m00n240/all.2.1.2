// 상세 (/studies/:id): 주소의 id로 기록 하나를 불러와 보여 줌 + 수정/삭제
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import { useToast } from "../context/ToastContext";
import { useStudy } from "../hooks/useStudy";
import { deleteStudy } from "../lib/studyApi";
import { formatDate } from "../lib/validate";

const StudyDetailPage = () => {
  const { id } = useParams(); // 주소 /studies/3 → id = "3"
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { study, status, error, reload } = useStudy(id);

  const [confirming, setConfirming] = useState(false); // 삭제 확인 상자 보이기
  const [deleting, setDeleting] = useState(false); // 삭제 중
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteStudy(id);
      showToast("기록을 삭제했어요.");
      navigate("/studies"); // 삭제 후 목록으로 이동 → 목록이 새로 불러와짐
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  };

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;
  if (status === "notfound")
    return (
      <EmptyState message="해당 기록을 찾을 수 없습니다.">
        <Link to="/studies" className="btn btn-outline">목록으로</Link>
      </EmptyState>
    );

  const { title, subject, content, minutes, studied_on } = study;

  return (
    <article className="detail">
      <Link to="/studies" className="back-link">← 목록으로</Link>
      <div className="card-top">
        <span className="badge">{subject}</span>
        <span className="card-date">{formatDate(studied_on)}</span>
      </div>
      <h1 className="detail-title">{title}</h1>
      <p className="card-meta">⏱ {minutes}분 공부</p>
      <p className="detail-content">{content}</p>

      {deleteError && <p className="form-error" role="alert">삭제에 실패했습니다: {deleteError}</p>}

      {/* confirming 상태에 따라 버튼이 바뀜 */}
      {confirming ? (
        <div className="confirm-box">
          <p>정말 삭제할까요? 삭제하면 되돌릴 수 없습니다.</p>
          <div className="form-actions">
            <Button variant="danger" loading={deleting} onClick={handleDelete}>
              {deleting ? "삭제 중..." : "삭제"}
            </Button>
            <Button variant="outline" onClick={() => setConfirming(false)} disabled={deleting}>
              취소
            </Button>
          </div>
        </div>
      ) : (
        <div className="form-actions">
          <Link to={`/studies/${id}/edit`} className="btn btn-primary">수정</Link>
          <Button variant="danger" onClick={() => setConfirming(true)}>삭제</Button>
        </div>
      )}
    </article>
  );
};

export default StudyDetailPage;
