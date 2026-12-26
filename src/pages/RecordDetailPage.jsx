// 기록 상세 (/records/:id): 주소의 id로 기록 하나를 불러와 보여 줌 + 수정/삭제
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import Poster from "../components/Poster";
import StarRating from "../components/StarRating";
import TypeBadge from "../components/TypeBadge";
import { useToast } from "../context/ToastContext";
import { useRecord } from "../hooks/useRecord";
import { getType, MOODS } from "../lib/constants";
import { deleteRecord } from "../lib/recordApi";
import { formatDate } from "../lib/validate";

const RecordDetailPage = () => {
  const { id } = useParams(); // 주소 /records/abc → id = "abc"
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { record, status, error, reload } = useRecord(id);

  const [confirming, setConfirming] = useState(false); // 삭제 확인 상자 보이기
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteRecord(id);
      showToast("삭제했어요.");
      navigate("/records", { replace: true }); // 삭제 후 목록으로 → 목록이 새로 불러와짐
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

  const { title, type, creator, year, image, rating, review, watchedAt, createdAt } = record;
  const isWish = record.status === "wish";
  const moods = MOODS.filter((mood) => record.moods.includes(mood.value));

  return (
    <article className="detail">
      <Poster title={title} type={type} image={image} size="large" />
      <div className="detail-body">
        <TypeBadge type={type} />
        <h1>{title}</h1>
        <p className="card-sub">{[creator, year].filter(Boolean).join(" · ")}</p>

        {isWish ? (
          <p>보고 싶어서 담아 둔 작품이에요.</p>
        ) : (
          <>
            <StarRating value={rating} size="lg" />
            {moods.length > 0 && (
              <ul className="detail-moods">
                {moods.map((mood) => <li key={mood.value}><span aria-hidden="true">{mood.emoji}</span>{mood.label}</li>)}
              </ul>
            )}
            {record.keywords.length > 0 && <p className="detail-keywords">좋았던 점: {record.keywords.join(", ")}</p>}
            {review && <blockquote className="review">{review}</blockquote>}
          </>
        )}
        <p className="card-sub">
          {watchedAt && `본 날짜 ${watchedAt.replaceAll("-", ". ")}. / `}저장한 날 {formatDate(createdAt)}
        </p>

        {deleteError && <p className="form-error" role="alert">삭제에 실패했습니다: {deleteError}</p>}
        {/* confirming 상태에 따라 버튼이 바뀜 */}
        {confirming ? (
          <div className="confirm-box">
            <p>정말 삭제할까요? 삭제하면 되돌릴 수 없습니다.</p>
            <div className="form-actions">
              <Button variant="danger" loading={deleting} onClick={handleDelete}>{deleting ? "삭제 중..." : "삭제"}</Button>
              <Button variant="outline" onClick={() => setConfirming(false)} disabled={deleting}>취소</Button>
            </div>
          </div>
        ) : (
          <div className="form-actions">
            {isWish && <Link to={`/records/${id}/edit`} state={{ finish: true }} className="btn btn-primary">{getType(type).verb}</Link>}
            <Link to={`/records/${id}/edit`} className="btn btn-outline">수정</Link>
            <Button variant="outline" onClick={() => setConfirming(true)}>삭제</Button>
          </div>
        )}
      </div>
    </article>
  );
};

export default RecordDetailPage;
