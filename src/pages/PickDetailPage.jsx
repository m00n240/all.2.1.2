// 작품 상세 (/picks/:id): 주소의 id로 작품 하나를 불러와 보여 줌 + 내가 등록한 것이면 수정/삭제
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import Poster from "../components/Poster";
import TypeBadge from "../components/TypeBadge";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePick } from "../hooks/usePick";
import { getTypeLabel, MOODS } from "../lib/constants";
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

  const { title, type, creator, image, imageSource, intro } = pick;
  const moods = MOODS.filter((mood) => pick.moods.includes(mood.value));
  const isMine = user?.uid === pick.uid; // 로그인한 사람이 등록한 작품인지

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
        <ul className="detail-moods">
          {moods.map((mood) => <li key={mood.value}><span aria-hidden="true">{mood.emoji}</span>{mood.label}</li>)}
        </ul>
        <h2 className="section-title">{getTypeLabel(type)} 소개</h2>
        <p className="intro-text">{intro}</p>

        {deleteError && <p className="form-error" role="alert">삭제에 실패했습니다: {deleteError}</p>}
        {/* 내가 등록한 작품일 때만 버튼이 보이고, confirming 상태에 따라 확인 상자로 바뀜 */}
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
