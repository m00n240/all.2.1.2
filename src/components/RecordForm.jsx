// 기록 추가/수정 폼 (추가 페이지와 수정 페이지가 같이 씀)
// props:
//   initialValues : 처음 값 (새 기록은 빈 값 + 고른 작품, 수정은 기존 값)
//   submitLabel   : 버튼 글자 ("저장하기" / "수정 저장")
//   onSubmit      : 검사를 통과하면 부를 함수 (Firebase에 저장, async)
//   onCancel      : 취소 버튼 함수
import { useState } from "react";
import { getKeywords, KEYWORD_MAX, MOOD_MAX, MOODS, REVIEW_MAX, STATUSES, TYPES } from "../lib/constants";
import { today, validateRecord } from "../lib/validate";
import Button from "./Button";
import ChipGroup from "./ChipGroup";
import Input from "./Input";
import PhotoField from "./PhotoField";
import Select from "./Select";
import SentenceHelper from "./SentenceHelper";
import StarRating from "./StarRating";
import StickerPicker from "./StickerPicker";
import TextArea from "./TextArea";

const RecordForm = ({ initialValues, submitLabel, onSubmit, onCancel }) => {
  // 폼 상태 (controlled input: 칸의 값 = state)
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false); // 한 번 제출을 눌렀는지
  const [submitting, setSubmitting] = useState(false); // 저장 중인지
  const [submitError, setSubmitError] = useState(""); // 저장 실패 문구

  const isDone = values.status === "done";

  // 값 바꾸기 → (제출 후라면) 바로 다시 검사. changes는 { 이름: 새 값 }
  const update = (changes) => {
    const next = { ...values, ...changes };
    setValues(next);
    if (submitted) setErrors(validateRecord(next));
  };
  const handleChange = (event) => update({ [event.target.name]: event.target.value });

  // 종류가 바뀌면 키워드 보기도 달라지므로, 새 종류에 없는 키워드는 뺌
  const handleTypeChange = (event) => {
    const type = event.target.value;
    const allowed = getKeywords(type).map((keyword) => keyword.value);
    update({ type, keywords: values.keywords.filter((keyword) => allowed.includes(keyword)) });
  };

  // 빈칸 문장을 감상 글 맨 뒤에 붙임 (최대 글자 수까지만)
  const addSentence = (sentence) => update({ review: [values.review.trim(), sentence].filter(Boolean).join("\n").slice(0, REVIEW_MAX) });

  // 제출: 새로고침 막기 → 검사 → 통과하면 저장
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateRecord(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");
    const record = { ...values, title: values.title.trim(), creator: values.creator.trim(), review: values.review.trim() };
    // "보고 싶어요"는 아직 안 봤으니 감상 내용을 비워서 저장
    const blank = { rating: 0, moods: [], keywords: [], review: "", watchedAt: "" };
    try {
      await onSubmit(isDone ? record : { ...record, ...blank });
    } catch (err) {
      setSubmitError(err.message); // 실패하면 버튼 위에 실패 사실을 보여 줌
      setSubmitting(false);
    }
  };

  return (
    <form className="form record-form" onSubmit={handleSubmit} noValidate>
      <PhotoField title={values.title} type={values.type} image={values.image} onChange={(image) => update({ image })} />

      <div className="form">
        <ChipGroup label="기록 상태" options={STATUSES} value={values.status} onChange={(status) => update({ status })} />

        <Input label="제목" id="title" name="title" value={values.title} onChange={handleChange} error={errors.title} />
        <div className="field-row">
          <Select label="종류" id="type" name="type" options={TYPES} value={values.type} onChange={handleTypeChange} error={errors.type} />
          <Input label="감독·작가 (선택)" id="creator" name="creator" maxLength={100} value={values.creator} onChange={handleChange} />
        </div>

        {isDone && (
          <>
            <StarRating value={values.rating} onChange={(rating) => update({ rating })} size="lg" error={errors.rating} />
            <StickerPicker label="어떤 기분이었나요?" options={MOODS} selected={values.moods} max={MOOD_MAX} onChange={(moods) => update({ moods })} />
            <StickerPicker label="뭐가 좋았나요?" options={getKeywords(values.type)} selected={values.keywords} max={KEYWORD_MAX} onChange={(keywords) => update({ keywords })} />
            <SentenceHelper onAdd={addSentence} />
            <TextArea label={`감상 (선택, ${values.review.length}/${REVIEW_MAX})`} id="review" name="review" rows="4" value={values.review} onChange={handleChange} error={errors.review} placeholder="안 써도 괜찮아요" />
            <Input label="본 날짜 (선택)" id="watchedAt" name="watchedAt" type="date" max={today()} value={values.watchedAt} onChange={handleChange} error={errors.watchedAt} />
          </>
        )}

        {Object.keys(errors).length > 0 && <p className="form-error" role="alert">빠진 내용이 있어요. 빨간 글씨를 확인해 주세요.</p>}
        {submitError && <p className="form-error" role="alert">저장에 실패했습니다: {submitError}</p>}
        <div className="form-actions">
          <Button type="submit" loading={submitting}>{submitting ? "저장 중..." : submitLabel}</Button>
          <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>취소</Button>
        </div>
      </div>
    </form>
  );
};

export default RecordForm;
