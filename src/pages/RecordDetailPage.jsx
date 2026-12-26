// 기록 상세 (/records/:id): 주소의 id로 기록 하나를 불러와 보여 줌 + 수정/삭제
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import StarRating from "../components/StarRating";
import TypeBadge from "../components/TypeBadge";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useRecord } from "../hooks/useRecord";
import { deleteRecord } from "../lib/recordApi";
import { formatDate } from "../lib/validate";

const RecordDetailPage = () => {
  const { id } = useParams(); // 주소 /records/abc → id = "abc"
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user } = useAuth(); // 로그인한 사람에게만 수정/삭제 버튼을 보여 줌
  const { record, status, error, reload } = useRecord(id);

  const [confirming, setConfirming] = useState(false); // 삭제 확인 상자 보이기
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteRecord(id);
      showToast("기록을 삭제했어요.");
      navigate("/records"); // 삭제 후 목록으로 → 목록이 새로 불러와짐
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
        <Link to="/records" className="btn btn-outline">목록으로</Link>
      </EmptyState>
    );

  const { title, type, rating, review, watchedAt, createdAt } = record;

  return (
    <article className="narrow detail">
      <Link to="/records" className="back-link">← 기록 목록</Link>
      <div className="detail-top">
        <TypeBadge type={type} />
        <StarRating value={rating} size="lg" />
      </div>
      <h1 className="detail-title">{title}</h1>
      <blockquote className="review-quote">{review}</blockquote>
      <p className="detail-meta">
        {watchedAt && <>본 날짜 {watchedAt.replaceAll("-", ". ")}. · </>}
        기록한 날 {formatDate(createdAt)}
      </p>

      {deleteError && <p className="form-error" role="alert">삭제에 실패했습니다: {deleteError}</p>}

      {/* 로그인 여부(user)와 confirming 상태에 따라 버튼이 바뀜 */}
      {!user ? (
        <p className="auth-guide">수정하거나 삭제하려면 <Link to="/login" state={{ from: `/records/${id}` }}>로그인</Link>하세요.</p>
      ) : confirming ? (
        <div className="confirm-box">
          <p>정말 삭제할까요? 삭제하면 되돌릴 수 없습니다.</p>
          <div className="form-actions">
            <Button variant="danger" loading={deleting} onClick={handleDelete}>
              {deleting ? "삭제 중..." : "삭제"}
            </Button>
            <Button variant="outline" onClick={() => setConfirming(false)} disabled={deleting}>취소</Button>
          </div>
        </div>
      ) : (
        <div className="form-actions">
          <Link to={`/records/${id}/edit`} className="btn btn-primary">수정</Link>
          <Button variant="danger" onClick={() => setConfirming(true)}>삭제</Button>
        </div>
      )}
    </article>
  );
};

export default RecordDetailPage;
