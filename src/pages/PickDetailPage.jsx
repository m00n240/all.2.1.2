// 추천 상세 (/picks/:id): 주소의 id로 추천 하나를 불러와 보여 줌 + 내가 쓴 것이면 수정/삭제
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import Poster from "../components/Poster";
import StarRating from "../components/StarRating";
import TypeBadge from "../components/TypeBadge";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePick } from "../hooks/usePick";
import { MOODS } from "../lib/constants";
import { deletePick, updatePick } from "../lib/pickApi";
import { formatDate } from "../lib/validate";

const PickDetailPage = () => {
  const { id } = useParams(); // 주소 /picks/abc → id = "abc"
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { pick, setPick, status, error, reload } = usePick(id);

  const [confirming, setConfirming] = useState(false); // 삭제 확인 상자 보이기
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // 내가 쓴 추천의 별을 누르면 저장하고, 화면의 별점도 바꿈
  const handleRate = async (rating) => {
    try {
      await updatePick(id, { rating });
      showToast(`별점을 ${rating}점으로 바꿨어요.`);
      setPick({ ...pick, rating });
    } catch (err) {
      showToast(`저장에 실패했습니다: ${err.message}`, "error");
    }
  };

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
      <EmptyState message="해당 추천을 찾을 수 없습니다.">
        <Link to="/picks" className="btn btn-outline">목록으로</Link>
      </EmptyState>
    );

  const { title, type, creator, image, imageSource, rating, reason, createdAt } = pick;
  const moods = MOODS.filter((mood) => pick.moods.includes(mood.value));
  const isMine = user?.uid === pick.uid; // 로그인한 사람이 쓴 추천인지

  return (
    <article className="detail">
      <div>
        <Poster title={title} type={type} image={image} size="large" />
        {image && imageSource && <p className="photo-source">사진 출처: {imageSource}</p>}
      </div>
      <div className="detail-body">
        <TypeBadge type={type} />
        <h1>{title}</h1>
        {creator && <p className="card-sub">{creator}</p>}
        {/* 내가 쓴 추천이면 onChange를 넘겨서 누를 수 있는 별이 되고, 아니면 보기 전용 */}
        <StarRating value={rating} size="lg" onChange={isMine ? handleRate : undefined} />
        <ul className="detail-moods">
          {moods.map((mood) => <li key={mood.value}><span aria-hidden="true">{mood.emoji}</span>{mood.label}</li>)}
        </ul>
        <blockquote className="review">{reason}</blockquote>
        <p className="card-sub">{formatDate(createdAt)} {isMine ? "내가 추천함" : "추천"}</p>

        {deleteError && <p className="form-error" role="alert">삭제에 실패했습니다: {deleteError}</p>}
        {/* 내가 쓴 추천일 때만 버튼이 보이고, confirming 상태에 따라 확인 상자로 바뀜 */}
        {isMine && !confirming && (
          <div className="form-actions">
            <Link to={`/picks/${id}/edit`} className="btn btn-outline">수정</Link>
            <Button variant="outline" onClick={() => setConfirming(true)}>삭제</Button>
          </div>
        )}
        {isMine && confirming && (
          <div className="confirm-box">
            <p>정말 삭제할까요? 삭제하면 되돌릴 수 없습니다.</p>
            <div className="form-actions">
              <Button variant="danger" loading={deleting} onClick={handleDelete}>{deleting ? "삭제 중..." : "삭제"}</Button>
              <Button variant="outline" onClick={() => setConfirming(false)} disabled={deleting}>취소</Button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default PickDetailPage;
